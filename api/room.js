import { randomInt } from 'node:crypto';
import { load, save, locked } from '../lib/store.js';
import { newRoom, setPlayers, tick, ops, view, Oops } from '../lib/room.js';
const out = (o, status = 200) => Response.json(o, { status, headers: { 'Cache-Control': 'no-store' } });
const miss = new Map(); // กันสุ่มเดาเลขห้อง
export async function POST(req) {
  try {
    const raw = await req.text(); if (raw.length > 8000) return out({ err: 'ข้อมูลยาวเกินไป' }, 413);
    let b; try { b = JSON.parse(raw); } catch { return out({ err: 'ข้อมูลไม่ถูกต้อง' }, 400); }
    const tok = b?.tok; if (typeof tok !== 'string' || !/^[\w-]{20,60}$/.test(tok)) return out({ err: 'ข้อมูลไม่ถูกต้อง' }, 400);
    const now = Date.now();
    if (b.op === 'create') {
      for (let i = 0; i < 8; i++) {
        const code = String(randomInt(100000, 1000000));
        if (await load(code)) continue;
        const r = newRoom(code, tok, now); setPlayers(r, tok, b.players); await save(r);
        return out({ st: view(r, tok, now) });
      }
      return out({ err: 'สร้างห้องไม่สำเร็จ ลองอีกครั้ง' }, 503);
    }
    const code = String(b.code ?? ''), ip = (req.headers.get('x-forwarded-for') || '').split(',')[0], m = miss.get(ip);
    if (m && now - m.at < 60e3 && m.n >= 20) return out({ err: 'ใส่เลขผิดหลายครั้ง รอสักครู่นะ' }, 429);
    const gone = () => { if (miss.size > 5000) miss.clear(); miss.set(ip, m && now - m.at < 60e3 ? { at: m.at, n: m.n + 1 } : { at: now, n: 1 }); return out({ err: 'ไม่พบห้องนี้ ตรวจเลขห้องอีกครั้ง', gone: true }, 404); };
    if (!/^\d{6}$/.test(code)) return gone();
    // ถามสถานะเฉยๆ และไม่มีอะไรต้องบันทึก: อ่านครั้งเดียว ไม่ล็อก ประหยัดโควตาที่เก็บ
    if (b.op === 'state') {
      const r = await load(code); if (!r) return gone();
      if (!(tok in r.devs)) return out({ err: 'เครื่องนี้ยังไม่ได้เข้าห้อง', out: true }, 403);
      if (now - r.devs[tok] <= 15e3 && !tick(r, now)) return out({ st: view(r, tok, now) });
    }
    return await locked(code, async () => {
      const r = await load(code); if (!r) return gone();
      const known = tok in r.devs; let ch = false;
      if (b.op === 'join') { setPlayers(r, tok, b.players); r.devs[tok] = now; ch = true; }
      else if (!known) return out({ err: 'เครื่องนี้ยังไม่ได้เข้าห้อง', out: true }, 403);
      if (now - r.devs[tok] > 15e3) { r.devs[tok] = now; ch = true; }
      if (b.op === 'state') {} else if (b.op !== 'join') {
        if (!Object.hasOwn(ops, b.op)) return out({ err: 'ข้อมูลไม่ถูกต้อง' }, 400);
        ops[b.op](r, tok, b, now); ch = true;
      }
      if (tick(r, now)) ch = true;
      if (ch) { r.v++; await save(r); }
      if (b.op === 'leave') return out({ ok: true });
      return out({ st: view(r, tok, now) });
    });
  } catch (e) {
    if (e instanceof Oops) return out({ err: e.message }, 409);
    console.error(e); return out({ err: 'ระบบขัดข้อง ลองอีกครั้ง' }, 500);
  }
}

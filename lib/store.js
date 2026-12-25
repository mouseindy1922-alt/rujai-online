// ที่เก็บห้อง: ใช้ Redis ถ้าตั้งค่าไว้ ไม่งั้นใช้ Runtime Cache ของ Vercel (เหมาะกับช่วงทดลอง)
import { getCache } from '@vercel/functions';
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = async (...cmd) => {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(cmd) });
  if (!r.ok) throw new Error('store ' + r.status);
  return (await r.json()).result;
};
const mem = new Map(); // สำเนาล่าสุดในเครื่องแม่ข่ายนี้ กันอ่านได้ค่าเก่ากว่า
const key = c => 'rujai:room:' + c;
const cache = () => getCache({ namespace: 'rujai' });
export const LIFE = 24 * 3600e3;

export async function load(code) {
  if (URL_) { const s = await redis('GET', key(code)); return s ? JSON.parse(s) : null; }
  const s = await cache().get(key(code)), c = s ? JSON.parse(s) : null, m = mem.get(code);
  const r = m && (!c || m.v > c.v) ? structuredClone(m) : c;
  return r && Date.now() - r.created < LIFE ? r : null;
}
export async function save(r) {
  const ttl = Math.max(60, Math.round((r.created + LIFE - Date.now()) / 1000));
  if (URL_) return redis('SET', key(r.code), JSON.stringify(r), 'EX', ttl);
  for (const [k, m] of mem) if (Date.now() - m.created > LIFE) mem.delete(k);
  mem.set(r.code, structuredClone(r));
  await cache().set(key(r.code), JSON.stringify(r), { ttl, name: 'room' });
}
// ให้แก้ห้องเดียวกันทีละคำสั่ง
const chain = new Map();
export async function locked(code, fn) {
  const prev = chain.get(code) || Promise.resolve();
  const run = prev.catch(() => {}).then(async () => {
    if (!URL_) return fn();
    const k = key(code) + ':lock', id = Math.random().toString(36).slice(2);
    for (let i = 0; i < 40; i++) {
      if (await redis('SET', k, id, 'NX', 'PX', 4000)) {
        try { return await fn(); } finally { if (await redis('GET', k) === id) await redis('DEL', k); }
      }
      await new Promise(f => setTimeout(f, 60));
    }
    throw new Error('busy');
  });
  chain.set(code, run);
  try { return await run; } finally { if (chain.get(code) === run) chain.delete(code); }
}

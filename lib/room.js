// กติกาของห้อง ไม่ยุ่งกับเครือข่าย
import '../public/q1.js';
import '../public/q2.js';
import '../public/q3.js';
import '../public/q4.js';
const Q = globalThis.Q, MC = globalThis.MODECATS;
export const OFF = 60e3, MAX = 10, FACES = 28;
const pickOf = a => a[Math.random() * a.length | 0];
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export class Oops extends Error {}
const need = (ok, msg) => { if (!ok) throw new Oops(msg); };
const online = (r, tok, now) => now - (r.devs[tok] || 0) < OFF;
const sub = r => r.order[r.t];

export const newRoom = (code, tok, now) => ({ code, v: 1, created: now, host: tok, devs: { [tok]: now }, phase: 'lobby', players: [], rounds: 2, time: 60, multi: false, m: 'fam', cats: MC.fam, used: [], log: [], emo: [], ei: 0, n: 0 });

export function setPlayers(r, tok, list) {
  need(r.phase === 'lobby', 'เกมเริ่มไปแล้ว รอจบรอบนี้ก่อนนะ');
  need(Array.isArray(list) && list.length > 0, 'ใส่ชื่ออย่างน้อย 1 คน');
  const others = r.players.filter(p => p.dev !== tok);
  // เครื่องที่เข้าจากลิงก์ใส่ได้คนเดียว เว้นแต่หัวหน้าห้องเปิดให้ (คนที่มีอยู่แล้วแก้ชื่อได้)
  need(tok === r.host || r.multi || list.length <= Math.max(1, r.players.length - others.length), 'ห้องนี้เข้าได้เครื่องละ 1 คน');
  need(others.length + list.length <= MAX, `ห้องนี้เหลือที่ว่าง ${MAX - others.length} คน`);
  const used = new Set(others.map(p => p.a));
  const mine = list.map((p, i) => {
    let a = Number.isInteger(p?.a) && p.a >= 0 && p.a < FACES ? p.a : 0;
    while (used.has(a)) a = (a + 1) % FACES;
    used.add(a);
    return { id: ++r.n, name: String(p?.name ?? '').replace(/[\p{Cc}\p{Cf}]/gu, '').trim().slice(0, 16) || 'ผู้เล่น ' + (others.length + i + 1), a, dev: tok };
  });
  r.players = [...others, ...mine];
}
function newQ(r) {
  const n = r.players.length, pool = Q.map((q, i) => i).filter(i => r.cats.includes(Q[i][0]) && !(Q[i][2] === 1 && n === 2));
  let left = pool.filter(i => !r.used.includes(i));
  if (!left.length) { r.used = r.used.filter(i => !pool.includes(i)); left = pool.filter(i => i !== r.q); }
  const own = left.filter(i => globalThis.OWN.includes(Q[i][0])); if (own.length && Math.random() < .45) left = own;
  r.q = pickOf(left); r.used.push(r.q);
  const o = Q[r.q][2];
  r.o = Array.isArray(o) ? null : shuf(r.players.map((p, i) => i).filter(i => !o || i !== sub(r))).slice(0, 6).map(i => r.players[i].name);
}
const nOpt = r => (r.o || Q[r.q][2]).length;
function turn(r, now) { r.phase = 'ask'; r.ans = null; r.g = {}; r.swaps = 0; newQ(r); r.dl = r.time ? now + Math.max(r.time, 60) * 1000 : 0; }
function next(r, now) {
  r.t++;
  if (r.t < r.order.length) turn(r, now);
  else { r.phase = r.log.length ? 'end' : 'lobby'; r.dl = 0; }
}
function reveal(r) { r.log.push({ s: sub(r), q: r.q, o: r.o, a: r.ans, g: r.g }); r.phase = 'reveal'; r.dl = 0; }
// เรื่องที่เกิดเอง: หมดเวลา คนหลุด เปลี่ยนหัวหน้าห้อง
export function tick(r, now) {
  let ch = false;
  if (!online(r, r.host, now)) {
    const h = r.players.find(p => online(r, p.dev, now));
    if (h && h.dev !== r.host) { r.host = h.dev; ch = true; }
  }
  const late = r.dl && now > r.dl + 1500;
  if (r.phase === 'ask' && (late || !online(r, r.players[sub(r)].dev, now))) { next(r, now); return true; }
  if (r.phase === 'guess') {
    const wait = r.players.filter((p, i) => i !== sub(r) && !(i in r.g));
    if (late || wait.every(p => !online(r, p.dev, now))) { reveal(r); return true; }
  }
  return ch;
}
export const ops = {
  cfg(r, tok, b) {
    need(tok === r.host && r.phase === 'lobby', 'เฉพาะหัวหน้าห้อง');
    if ([1, 2, 3].includes(b.rounds)) r.rounds = b.rounds;
    if ([0, 30, 60, 120].includes(b.time)) r.time = b.time;
    if (b.multi === 0 || b.multi === 1) r.multi = !!b.multi;
    if (Object.hasOwn(MC, b.m) && b.m !== r.m) { r.m = b.m; r.cats = MC[b.m]; }
    if (Array.isArray(b.cats)) r.cats = MC[r.m].filter(c => b.cats.includes(c));
  },
  start(r, tok, b, now) {
    need(tok === r.host, 'เฉพาะหัวหน้าห้อง'); if (r.phase !== 'lobby') return;
    need(r.players.length >= 2, 'ต้องมีอย่างน้อย 2 คน'); need(r.cats.length, 'เลือกแนวคำถามก่อน');
    r.order = [];
    for (let k = 0; k < r.rounds; k++) { const o = shuf(r.players.keys()); if (o[0] === r.order.at(-1)) o.push(o.shift()); r.order.push(...o); }
    r.t = 0; r.log = []; turn(r, now);
  },
  swap(r, tok, b) {
    if (r.phase !== 'ask' || b.t !== r.t || r.players[sub(r)].dev !== tok) return;
    need(r.swaps < 5, 'เปลี่ยนคำถามได้ 5 ครั้งต่อตา'); r.swaps++; newQ(r);
  },
  ans(r, tok, b, now) {
    if (r.phase !== 'ask' || b.t !== r.t || b.q !== r.q || r.players[sub(r)].dev !== tok) return;
    need(Number.isInteger(b.k) && b.k >= 0 && b.k < nOpt(r), 'คำตอบไม่ถูกต้อง');
    r.ans = b.k; r.phase = 'guess'; r.dl = r.time ? now + r.time * 1000 : 0;
  },
  guess(r, tok, b) {
    if (r.phase !== 'guess' || b.t !== r.t) return;
    const p = r.players[b.p];
    need(p && p.dev === tok && b.p !== sub(r) && Number.isInteger(b.k) && b.k >= 0 && b.k < nOpt(r), 'คำตอบไม่ถูกต้อง');
    if (!(b.p in r.g)) r.g[b.p] = b.k;
    if (Object.keys(r.g).length === r.players.length - 1) reveal(r);
  },
  force(r, tok, b, now) {
    need(tok === r.host, 'เฉพาะหัวหน้าห้อง'); if (b.t !== r.t) return;
    if (r.phase === 'ask') next(r, now); else if (r.phase === 'guess') reveal(r);
  },
  next(r, tok, b, now) { need(tok === r.host, 'เฉพาะหัวหน้าห้อง'); if (r.phase === 'reveal' && b.t === r.t) next(r, now); },
  again(r, tok) { need(tok === r.host, 'เฉพาะหัวหน้าห้อง'); if (r.phase === 'end') { r.phase = 'lobby'; r.log = []; r.dl = 0; } },
  kick(r, tok, b) {
    need(tok === r.host && r.phase === 'lobby', 'เฉพาะหัวหน้าห้อง');
    r.players = r.players.filter(p => p.id !== b.id || p.dev === tok);
  },
  players(r, tok, b) { setPlayers(r, tok, b.players); },
  emo(r, tok, b) {
    const p = r.players[b.p]; if (!p || p.dev !== tok || !(b.k >= 0 && b.k < 5) || !Number.isInteger(b.k)) return;
    r.emo = [...r.emo, { i: ++r.ei, p: b.p, k: b.k }].slice(-8);
  },
  leave(r, tok) { if (r.phase === 'lobby') r.players = r.players.filter(p => p.dev !== tok); delete r.devs[tok]; }
};
// ส่งให้แต่ละเครื่องเฉพาะสิ่งที่ควรเห็น คำตอบจะไม่ออกไปก่อนเฉลย
export function view(r, tok, now) {
  const inGame = r.phase !== 'lobby', s = inGame && r.t < r.order.length ? sub(r) : null;
  const seeQ = r.phase === 'guess' || r.phase === 'reveal' || (r.phase === 'ask' && r.players[s].dev === tok);
  return {
    code: r.code, v: r.v, phase: r.phase, host: tok === r.host, rounds: r.rounds, time: r.time, multi: !!r.multi, cats: r.cats, m: r.m,
    players: r.players.map(p => ({ id: p.id, name: p.name, a: p.a, me: p.dev === tok, on: online(r, p.dev, now), h: p.dev === r.host })),
    ...(inGame && {
      t: r.t, total: r.order.length, s, q: seeQ ? r.q : null, o: seeQ ? r.o : null,
      done: r.phase === 'guess' ? Object.keys(r.g).map(Number) : [], left: r.dl ? Math.max(0, r.dl - now) : null,
      sc: r.players.map((_, i) => r.log.filter(l => l.g[i] === l.a).length),
      log: r.phase === 'reveal' ? r.log.slice(-1) : r.phase === 'end' ? r.log : []
    }),
    emo: r.emo
  };
}

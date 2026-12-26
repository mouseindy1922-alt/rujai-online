// ---- วงที่เล่น: ครอบครัว / เพื่อน / คู่รัก ----
const MODE={
fam:{t:'ครอบครัว',f:[2,4],md:'happy',names:['พ่อ','แม่','ลูก','น้อง','ตา','ยาย','ปู่','ย่า','ลุง','ป้า'],we:'บ้านนี้',ours:'บ้านเรา',learn:'เรื่องที่เพิ่งรู้ในบ้าน',aw:['คนรู้ใจที่สุด','หนังสือเปิดของบ้าน','คนลึกลับประจำบ้าน','คู่หูของ'],col:['#ff5a6e','#22a558']},
fri:{t:'เพื่อน',f:[12,19],md:'happy',names:[...Array(10)].map((_,i)=>'เพื่อน '+(i+1)),we:'แก๊งนี้',ours:'แก๊งเรา',learn:'เรื่องที่เพิ่งรู้ในแก๊ง',aw:['เพื่อนรู้ใจเบอร์หนึ่ง','หนังสือเปิดของแก๊ง','คนลึกลับประจำแก๊ง','เพื่อนซี้ของ'],col:['#1f74c4','#7a3fe0']},
cou:{t:'คู่รัก',f:[0,1],md:'love',names:['เธอ','ฉัน',...[...Array(8)].map((_,i)=>'คนที่ '+(i+3))],we:'คู่นี้',ours:'เราสองคน',learn:'เรื่องที่เพิ่งรู้ของเรา',aw:['แฟนรู้ใจดีเด่น','คนเปิดใจหมดเปลือก','คนน่าค้นหา','คู่ใจของ'],col:['#d93b78','#d81e60']}};
let M='fam';const mo=()=>MODE[M]||MODE.fam,modeCats=m=>{const l=MODECATS[m]||MODECATS.fam;return CATS.filter(c=>l.includes(c[0]))};
// คำถามกลางเขียนไว้สำหรับบ้าน พอเล่นวงอื่นให้เปลี่ยนคำตาม
const WORDS=[['ใครในวงนี้มีข้อนั้น','ใครในวงนี้มีข้อนั้น','แฟนมีข้อนั้นไหม'],['อะไรทำให้เชื่อใจคนในวงนี้','อะไรทำให้เชื่อใจคนในวงนี้','อะไรทำให้เชื่อใจกัน'],['มีอะไรให้วงนี้ช่วยไหม','มีอะไรให้วงนี้ช่วยไหม','มีอะไรให้แฟนช่วยไหม'],['ลองซ้อมกับวงนี้ก่อนก็ได้','ลองซ้อมกับวงนี้ก่อนก็ได้','ลองซ้อมกับแฟนก่อนก็ได้'],['วงวันนี้กำลังพอดีไหม','วงวันนี้กำลังพอดีไหม','อยู่กันสองคนกำลังพอดีไหม'],['คนในวง','คนในวง','แฟน'],['ใครในบ้านกินรสเดียวกันบ้าง','ใครกินรสเดียวกันบ้าง','เราชอบรสเดียวกันไหม'],['กับข้าวฝีมือคนในบ้าน','ทำกินเองด้วยกัน','ทำกินเองด้วยกัน'],['เล่าให้คนในบ้านฟัง','เล่าในแชตกลุ่ม','เล่าให้แฟนฟัง'],['คนในบ้านหนึ่งคน','เพื่อนหนึ่งคน','แฟน'],['ผู้ใหญ่ในบ้านช่วยยืนยันหน่อย','มีรูปตอนเด็กให้ดูไหม','มีรูปตอนเด็กให้ดูไหม'],['ที่ซ่อนที่ดีที่สุดในบ้าน','ที่ซ่อนที่ดีที่สุดแถวนี้','ที่ซ่อนที่ดีที่สุดแถวนี้'],['กระปุกบ้านเรา','กระปุกกลุ่มเรา','กระปุกของเรา'],['ด้วยกันทั้งบ้าน','ด้วยกันทั้งกลุ่ม','ด้วยกัน'],['ถ้าทั้งบ้าน','ถ้าทั้งกลุ่ม','ถ้าเราสองคน'],['ตั้งวงครอบครัว','ตั้งวงดนตรีกัน','ตั้งวงดนตรีกัน'],['ทุกคนในบ้าน','ทุกคนในกลุ่ม','กันและกัน'],['คนอื่นในบ้านเหมือน','คนอื่นในกลุ่มเหมือน','อีกคนเหมือน'],['ใครในบ้าน','ใครในกลุ่ม','ใครในสองคนนี้'],['ที่สุดในบ้าน','ที่สุดในกลุ่ม','กว่ากัน'],['คนในบ้าน','เพื่อนในกลุ่ม','แฟน'],['ประจำบ้าน','ประจำกลุ่ม','ของเรา'],['บ้านเรา','กลุ่มเรา','เราสองคน']];
const say=t=>{const k={fri:1,cou:2}[M];if(k)for(const w of WORDS)t=t.replaceAll(w[0],w[k]);return t};
const modeBar=(m,d)=>`<div class="mode3" role="group" aria-label="เล่นกับใคร">${Object.entries(MODE).map(([k,x])=>`<button data-do="${d}" data-k="${k}" aria-pressed="${m==k}"><span>${x.f.map(f=>face(f,'a',m==k?'love':'happy')).join('')}</span>${x.t}</button>`).join('')}</div>`;
const COL=['#ff9cc2','#5fc8ff','#8fe8a8','#cdb2ff','#ffbd75','#ffe26b'];
const INK='#3a1a5e',CANDY=['#86d6ff','#8fe8a8','#ffd02e','#ffbd75','#cdb2ff','#ff9cc2']; // สีพื้นของแต่ละตัวละคร
const MAX=10,NAMES=['พ่อ','แม่','ลูก','น้อง','ตา','ยาย','ปู่','ย่า','ลุง','ป้า'],AV=[2,0,4,1,3,6,8,11,12,9];
// ตัวละคร: [สีหน้า, สีเข้ม, หู, ส่วนกลางหน้า]
const SM='<path d="M50 66q-6 8-12 3M50 66q6 8 12 3" fill="none" stroke="#3a1420" stroke-width="2.5" stroke-linecap="round"/>';
const nose='<path d="M45 60h10l-5 6z" fill="#3a1420"/>'+SM;
const MOUTH={love:'<path d="M39 67q11 17 22 0z" fill="#8c2340"/><path d="M45 74q5-4 10 0-5 5-10 0z" fill="#ff8fa8"/>',shock:'<ellipse cx="50" cy="73" rx="5" ry="6.5" fill="#8c2340"/>',think:'<path d="M45 71q5 2 10-1" fill="none" stroke="#3a1420" stroke-width="2.8" stroke-linecap="round"/>',sleepy:'<ellipse cx="50" cy="71" rx="3.4" ry="2.8" fill="#8c2340"/>'};
const EYE={
happy:'<circle r="6.4" fill="#2a1018"/><circle cx="2.2" cy="-2.4" r="2.4" fill="#fff"/><circle cx="-2.4" cy="2.4" r="1.2" fill="#fff"/>',
love:'<path d="M0 9C-13 0-9-10-3-8.500-1-8 0-6 0-5 0-6 1-8 3-8.500 9-10 13 0 0 9z" fill="#ff2e6e"/><circle cx="-4" cy="-4" r="1.700" fill="#fff"/>',
shock:'<circle r="8" fill="#fff" stroke="#2a1018" stroke-width="2.200"/><circle r="3" fill="#2a1018"/>',
think:'<circle cy="-1.500" r="6.200" fill="#2a1018"/><circle cx="2" cy="-4.500" r="2.500" fill="#fff"/>',
sleepy:'<path d="M-6.500 0q6.500 6 13 0" fill="none" stroke="#2a1018" stroke-width="2.800" stroke-linecap="round"/>'};
const XTRA={think:'<path d="M27 35q6-5 13-1M61 38q6-2 12 0" fill="none" stroke="#2a1018" stroke-width="2.600" stroke-linecap="round"/>',sleepy:'<path d="M80 22h9l-9 10h9M92 8h6l-6 7h6" fill="none" stroke="#3a1a5e" stroke-width="2.600" stroke-linejoin="round"/>',shock:'<path d="M84 34q7 9 0 13-7-4 0-13z" fill="#5cc4ff"/>'};
const A=[
['#f59a3e','#a34d10','<path d="M18 46 20 12 46 28zM82 46 80 12 54 28z" fill="#f59a3e"/><path d="M25 32 26 21 36 28zM75 32 74 21 64 28z" fill="#ffd3b0"/>','<path d="M47 24h6l-3 14z" fill="#a34d10"/>'+nose+'<path d="M12 58l16 3M12 68l16-2M88 58l-16 3M88 68l-16-2" stroke="#a34d10" stroke-width="2.5"/>'],
['#f7b6c6','#a83259','<ellipse cx="36" cy="20" rx="9" ry="20" fill="#f7b6c6"/><ellipse cx="64" cy="20" rx="9" ry="20" fill="#f7b6c6"/><ellipse cx="36" cy="20" rx="4" ry="13" fill="#e77f9c"/><ellipse cx="64" cy="20" rx="4" ry="13" fill="#e77f9c"/>',nose+'<path d="M46 71h8v7h-8z" fill="#fff"/>'],
['#a8693c','#6f3d1c','<circle cx="24" cy="28" r="14" fill="#a8693c"/><circle cx="76" cy="28" r="14" fill="#a8693c"/><circle cx="24" cy="28" r="7" fill="#e6b98f"/><circle cx="76" cy="28" r="7" fill="#e6b98f"/>','<ellipse cx="50" cy="66" rx="18" ry="14" fill="#f0cfa9"/>'+nose],
['#8db4d9','#2d5f91','<ellipse cx="14" cy="50" rx="16" ry="23" fill="#8db4d9"/><ellipse cx="86" cy="50" rx="16" ry="23" fill="#8db4d9"/><ellipse cx="14" cy="50" rx="9" ry="15" fill="#f3b9c4"/><ellipse cx="86" cy="50" rx="9" ry="15" fill="#f3b9c4"/>','<path d="M50 58v22q0 10 11 8" fill="none" stroke="#5f8fbd" stroke-width="13" stroke-linecap="round"/>'],
['#ffd84a','#946200','<path d="M50 22q-12-16-2-18 4 0 4 7 4-8 9-3 3 6-11 14z" fill="#e2543f"/>','<path d="M38 62 50 55 62 62 50 72z" fill="#ef7d1a"/><path d="M38 62h24" stroke="#a34d10" stroke-width="2"/>'],
['#7cc25b','#2c6e2b','<circle cx="29" cy="26" r="15" fill="#7cc25b"/><circle cx="71" cy="26" r="15" fill="#7cc25b"/>','<path d="M30 64q20 16 40 0" fill="none" stroke="#1f4d1e" stroke-width="4" stroke-linecap="round"/>'],
['#f3e2c7','#7b5233','<path d="M24 24Q0 28 8 64q14 4 18-20zM76 24q24 4 16 40-14 4-18-20z" fill="#8f5d38"/>','<circle cx="66" cy="50" r="14" fill="#c99566"/>'+nose+'<path d="M45 72h10v6q-5 7-10 0z" fill="#ee6f7f"/>'],
['#ff9fae','#b0324c','<path d="M20 40 18 14 44 26zM80 40 82 14 56 26z" fill="#ea7488"/>','<ellipse cx="50" cy="64" rx="15" ry="11" fill="#ea7488"/><circle cx="44" cy="64" r="3" fill="#7d2136"/><circle cx="56" cy="64" r="3" fill="#7d2136"/>'],
['#f7c04f','#8f4a0a','<circle cx="50" cy="52" r="47" fill="#b5651d"/><path d="M50 5v94M3 52h94M17 19l66 66M83 19 17 85" stroke="#8f4a0a" stroke-width="4"/><circle cx="24" cy="26" r="9" fill="#f7c04f"/><circle cx="76" cy="26" r="9" fill="#f7c04f"/>',nose],
['#f8f5ef','#4d4450','<circle cx="22" cy="27" r="14" fill="#453b45"/><circle cx="78" cy="27" r="14" fill="#453b45"/>','<ellipse cx="33" cy="51" rx="11" ry="13" fill="#8b7f88"/><ellipse cx="67" cy="51" rx="11" ry="13" fill="#8b7f88"/>'+nose],
['#35597f','#1f3d5c','<path d="M50 24q-8-16 4-20-2 8 8 8-4 4-6 12z" fill="#35597f"/>','<ellipse cx="37" cy="58" rx="17" ry="22" fill="#fff"/><ellipse cx="63" cy="58" rx="17" ry="22" fill="#fff"/><path d="M40 60h20L50 74z" fill="#f08a24"/>'],
['#9a5b34','#6a3818','<circle cx="13" cy="54" r="13" fill="#9a5b34"/><circle cx="87" cy="54" r="13" fill="#9a5b34"/><circle cx="13" cy="54" r="7" fill="#f0c9a0"/><circle cx="87" cy="54" r="7" fill="#f0c9a0"/>','<circle cx="36" cy="50" r="16" fill="#f0c9a0"/><circle cx="64" cy="50" r="16" fill="#f0c9a0"/><ellipse cx="50" cy="68" rx="25" ry="17" fill="#f0c9a0"/>'+nose],
['#e4632b','#93350f','<path d="M16 48 14 6 46 28zM84 48 86 6 54 28z" fill="#e4632b"/><path d="M15 24 14 6 29 17zM85 24 86 6 71 17z" fill="#4a2015"/>','<path d="M15 62q18-4 35 10 17-14 35-10-4 26-35 28-31-2-35-28z" fill="#fff4e6"/>'+nose],
['#a3adba','#4b5a6d','<circle cx="17" cy="34" r="19" fill="#a3adba"/><circle cx="83" cy="34" r="19" fill="#a3adba"/><circle cx="17" cy="34" r="11" fill="#f1c3cb"/><circle cx="83" cy="34" r="11" fill="#f1c3cb"/>','<ellipse cx="50" cy="59" rx="8" ry="12" fill="#3b3540"/><path d="M41 77q9 6 18 0" fill="none" stroke="#3b3540" stroke-width="2.5" stroke-linecap="round"/>'],
['#fbf4ea','#6b4a3a','<path d="M30 30Q18 22 22 8q8 10 18 14zM70 30q12-8 8-22-8 10-18 14z" fill="#d9b98a"/><ellipse cx="11" cy="42" rx="13" ry="8" fill="#7a4e36"/><ellipse cx="89" cy="42" rx="13" ry="8" fill="#7a4e36"/>','<path d="M58 23q28 4 27 32-14 14-26 2-8-16-1-34z" fill="#7a4e36"/><ellipse cx="66" cy="50" rx="9" ry="9" fill="#fbf4ea"/><ellipse cx="50" cy="71" rx="21" ry="14" fill="#f4b5b5"/><circle cx="42" cy="70" r="3" fill="#8c4a4a"/><circle cx="58" cy="70" r="3" fill="#8c4a4a"/>'],
['#8a68b0','#553a78','<path d="M18 44 16 10 44 26zM82 44 84 10 56 26z" fill="#6c4b93"/>','<circle cx="34" cy="50" r="16" fill="#fff"/><circle cx="66" cy="50" r="16" fill="#fff"/><path d="M43 60h14l-7 13z" fill="#f2a22c"/>'],
['#ffe3cf','#8a5a78','<circle cx="84.0" cy="54.0" r="14" fill="#d9ccff"/><circle cx="77.5" cy="74.0" r="14" fill="#d9ccff"/><circle cx="60.5" cy="86.3" r="14" fill="#d9ccff"/><circle cx="39.5" cy="86.3" r="14" fill="#d9ccff"/><circle cx="22.5" cy="74.0" r="14" fill="#d9ccff"/><circle cx="16.0" cy="54.0" r="14" fill="#d9ccff"/><circle cx="22.5" cy="34.0" r="14" fill="#d9ccff"/><circle cx="39.5" cy="21.7" r="14" fill="#d9ccff"/><circle cx="60.5" cy="21.7" r="14" fill="#d9ccff"/><circle cx="77.5" cy="34.0" r="14" fill="#d9ccff"/><ellipse cx="10" cy="54" rx="11" ry="7" fill="#f0b59c"/><ellipse cx="90" cy="54" rx="11" ry="7" fill="#f0b59c"/>','<circle cx="32" cy="27" r="11" fill="#e9e0ff"/><circle cx="50" cy="22" r="13" fill="#e9e0ff"/><circle cx="68" cy="27" r="11" fill="#e9e0ff"/>'+nose+''],
['#f7b55f','#8f5514','<circle cx="22" cy="28" r="12" fill="#f7b55f"/><circle cx="78" cy="28" r="12" fill="#f7b55f"/><circle cx="22" cy="28" r="6" fill="#ffb3c0"/><circle cx="78" cy="28" r="6" fill="#ffb3c0"/>','<path d="M42 22h16l-8 18z" fill="#fff3e0"/><circle cx="33" cy="70" r="15" fill="#fff3e0"/><circle cx="67" cy="70" r="15" fill="#fff3e0"/><ellipse cx="50" cy="68" rx="14" ry="11" fill="#fff3e0"/>'+nose+''],
['#a9b2c6','#4c5266','<path d="M16 44 16 12Q34 12 44 28zM84 44 84 12Q66 12 56 28z" fill="#a9b2c6"/><path d="M22 34 22 19Q31 20 36 28zM78 34 78 19Q69 20 64 28z" fill="#5a617a"/>','<path d="M14 52q10-14 32-6-2 18-20 18-10-2-12-12zM86 52q-10-14-32-6 2 18 20 18 10-2 12-12z" fill="#6d748d"/><ellipse cx="50" cy="69" rx="15" ry="12" fill="#f4f6fb"/>'+nose+''],
['#ff9d33','#a04a00','<circle cx="21" cy="29" r="14" fill="#ff9d33"/><circle cx="79" cy="29" r="14" fill="#ff9d33"/><circle cx="21" cy="29" r="7" fill="#fff0dc"/><circle cx="79" cy="29" r="7" fill="#fff0dc"/>','<path d="M50 24v14M40 26l3 9M60 26l-3 9M15 56l11 2M16 67l10-1M85 56l-11 2M84 67l-10-1" fill="none" stroke="#4a2412" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="50" cy="69" rx="17" ry="13" fill="#fff3e2"/>'+nose+''],
['#5fcf8b','#1d7a48','<path d="M24 34 20 14 36 24zM38 26 40 4 53 20zM53 22 64 5 67 26zM68 28 82 15 78 38z" fill="#ff8a3d"/>','<ellipse cx="50" cy="74" rx="24" ry="14" fill="#c9f3b4"/><ellipse cx="44" cy="62" rx="2" ry="2.6" fill="#1d5a38"/><ellipse cx="56" cy="62" rx="2" ry="2.6" fill="#1d5a38"/>'+SM+''],
['#c98bff','#6b2fb0','<circle cx="18" cy="84" r="10" fill="#b06df0"/><circle cx="34" cy="90" r="10" fill="#b06df0"/><circle cx="50" cy="92" r="10" fill="#b06df0"/><circle cx="66" cy="90" r="10" fill="#b06df0"/><circle cx="82" cy="84" r="10" fill="#b06df0"/>','<circle cx="32" cy="32" r="5" fill="#e2bfff"/><circle cx="70" cy="30" r="6" fill="#e2bfff"/><circle cx="52" cy="28" r="3.5" fill="#e2bfff"/>'+SM+''],
['#9bdc6e','#2f7d3f','<circle cx="50" cy="50" r="47" fill="#2f9e6e"/><path d="M50 3v20M8 28l18 10M92 28 74 38M4 58h12M96 58H84" fill="none" stroke="#1f7a53" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>','<ellipse cx="46" cy="62" rx="1.8" ry="2.2" fill="#2f5a22"/><ellipse cx="54" cy="62" rx="1.8" ry="2.2" fill="#2f5a22"/>'+SM+''],
['#ffe0ef','#a8437a','<path d="M18 40 16 14 38 26zM82 40 84 14 62 26z" fill="#ffe0ef"/><path d="M22 32 21 21 31 27zM78 32 79 21 69 27z" fill="#ff9cc2"/><circle cx="14" cy="50" r="11" fill="#86d6ff"/><circle cx="12" cy="66" r="10" fill="#cdb2ff"/><circle cx="20" cy="80" r="9" fill="#ff9cc2"/><path d="M42 26 50-1 58 26z" fill="#ffc93c"/><path d="M45 18l9-4M44 24l12-5" fill="none" stroke="#e69a00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>','<circle cx="36" cy="27" r="9" fill="#ff9cc2"/><circle cx="49" cy="24" r="9" fill="#cdb2ff"/><circle cx="62" cy="28" r="8" fill="#86d6ff"/><ellipse cx="45" cy="63" rx="1.8" ry="2.3" fill="#a8437a"/><ellipse cx="55" cy="63" rx="1.8" ry="2.3" fill="#a8437a"/>'+SM+''],
['#74b8ea','#235f95','<path d="M38 26Q46 2 66 2 58 14 64 28z" fill="#5aa0d6"/><path d="M16 58 0 76 20 74zM84 58l16 18-20-2z" fill="#5aa0d6"/>','<path d="M17 66q33 14 66 0-6 24-33 24T17 66z" fill="#fff"/><path d="M33 67q17 15 34 0-3 14-17 14T33 67z" fill="#8c2340"/><path d="M35 69l5 6 4-3 4 5 4-5 4 5 4-5 5-3z" fill="#fff"/>'],
['#ffd640','#8a6100','<ellipse cx="14" cy="34" rx="17" ry="11" fill="#cdeeff" transform="rotate(-32 14 34)"/><ellipse cx="86" cy="34" rx="17" ry="11" fill="#cdeeff" transform="rotate(32 86 34)"/><path d="M40 26Q36 10 28 9M60 26Q64 10 72 9" fill="none" stroke="#4a2f12" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="27" cy="9" r="5" fill="#4a2f12"/><circle cx="73" cy="9" r="5" fill="#4a2f12"/>','<path d="M23 34q27-16 54 0l3 6q-30-16-60 0z" fill="#4a2f12"/><path d="M22 77q28 12 56 0l-6 7q-22 9-44 0z" fill="#4a2f12"/>'+SM+''],
['#ffdcb5','#8a4f2a','<path d="M99.0 53.0 85.2 60.5 94.8 72.9 79.1 74.2 82.8 89.4 68.0 84.2 65.1 99.6 53.8 88.8 44.9 101.7 38.9 87.2 25.5 95.4 25.9 79.8 10.4 81.8 17.1 67.6 2.1 63.2 14.0 53.0 2.1 42.8 17.1 38.4 10.4 24.2 25.9 26.2 25.5 10.6 38.9 18.8 44.9 4.3 53.8 17.2 65.1 6.4 68.0 21.8 82.8 16.6 79.1 31.8 94.8 33.1 85.2 45.5z" fill="#9a5f3c"/>','<path d="M16 48Q18 24 50 22t34 26L74 36l-7 7-8-10-9 9-9-9-8 10-7-7z" fill="#9a5f3c"/>'+nose+''],
['#8d94ab','#474d63','<path d="M34 32Q5 36 7 5 19 20 40 21zM66 32Q95 36 93 5 81 20 60 21z" fill="#e3cb93"/><ellipse cx="10" cy="48" rx="12" ry="7" fill="#737a92"/><ellipse cx="90" cy="48" rx="12" ry="7" fill="#737a92"/>','<path d="M42 21q8 14 16 0-2 16-8 19-6-3-8-19z" fill="#5b617a"/><ellipse cx="50" cy="71" rx="23" ry="15" fill="#c5cad8"/><ellipse cx="42" cy="69" rx="3" ry="4" fill="#474d63"/><ellipse cx="58" cy="69" rx="3" ry="4" fill="#474d63"/><path d="M44 79q6 4 12 0" fill="none" stroke="#474d63" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>']];
const KIND=['แมว','กระต่าย','หมี','ช้าง','ลูกเจี๊ยบ','กบ','หมา','หมู','สิงโต','แพนด้า','เพนกวิน','ลิง','จิ้งจอก','โคอาลา','วัว','นกฮูก','แกะ','แฮมสเตอร์','แรคคูน','เสือ','ไดโนเสาร์','ปลาหมึก','เต่า','ยูนิคอร์น','ฉลาม','ผึ้ง','เม่น','ควาย']; // ชื่อตัวละคร
// อารมณ์: happy love shock think sleepy
const face=(i,c='a',md='happy')=>{const [f,,ear,m]=A[i],y=i==5?26:50,x=i==5?21:16;return `<svg class="${c} f-${md}" viewBox="0 0 100 100" aria-hidden="true">${ear}<ellipse cx="50" cy="56" rx="36" ry="34" fill="${f}"/><path d="M18 72q32 20 64 0-10 18-32 18T18 72z" fill="#0002"/><circle cx="25" cy="66" r="6.5" fill="#ff5a7a66"/><circle cx="75" cy="66" r="6.5" fill="#ff5a7a66"/>${md=='happy'?m:m.replace(SM,MOUTH[md])}<g transform="translate(${50-x} ${y})"><g class="ey">${EYE[md]}</g></g><g transform="translate(${50+x} ${y})"><g class="ey">${EYE[md]}</g></g>${i==5?'':XTRA[md]||''}</svg>`};
const heart='<svg class="h" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C-6 9 5-1 12 6c7-7 18 3 0 15z" fill="#e5383b"/></svg>';
const app=document.getElementById('app'),dlg=document.getElementById('dlg');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let S={v:'home',n:3,rounds:2,m:'fam',cats:modeCats('fam').map(c=>c[0]),kc:CATS.map(c=>c[0]),used:[],log:[],G:0,ps:NAMES.map((name,a)=>({name,a:AV[a]}))};
let pick=null;
const nm=i=>esc(S.ps[i].name.trim()||'ผู้เล่น '+(i+1)), candy=i=>CANDY[S.ps[i].a%6];
const P=()=>[...Array(S.n).keys()];
const sub=()=>S.order[S.t], GN=()=>Math.min(S.G||99,S.n-1), // จำนวนคนทายต่อตา
 guessers=()=>[...Array(GN()).keys()].map(j=>(sub()+1+((S.t/S.n|0)*GN()+j)%(S.n-1))%S.n);
const op=r=>(r.o||Q[r.q][2]).map?.(say)||[];
const qt=(q,i)=>say(Q[q][1]).replace(i==null?/\{n\} ?/:'{n}',()=>i==null?'คุณ':nm(i));
const got=i=>S.log.reduce((s,r)=>s+(r.s!=i&&r.g[i]===r.a),0);
const known=i=>S.log.reduce((s,r)=>s+(r.s==i?Object.values(r.g).filter(x=>x===r.a).length:0),0);
const save=()=>{try{localStorage.setItem('rujai1',JSON.stringify(S))}catch(e){}};
function newQ(){
  const pool=Q.map((q,i)=>i).filter(i=>S.cats.includes(Q[i][0])&&!(Q[i][2]===1&&S.n==2));
  let left=pool.filter(i=>!S.used.includes(i));
  if(!left.length){S.used=S.used.filter(i=>!pool.includes(i));left=pool.filter(i=>i!==S.q)}
  const own=left.filter(i=>OWN.includes(Q[i][0]));if(own.length&&Math.random()<.45)left=own;
  S.q=left[Math.random()*left.length|0];S.used.push(S.q);
  const o=Q[S.q][2];S.o=Array.isArray(o)?o:shuf(P().filter(i=>!o||i!=sub())).slice(0,6).map(i=>S.ps[i].name.trim()||'ผู้เล่น '+(i+1));
}
function turn(){newQ();S.ans=null;S.gi=0;S.g={};go('passS')}
function go(v){if(!counting||fx.className!='count')fx.innerHTML='';S.v=v;pick=null;draw();scrollTo(0,0);const h=app.querySelector('h1,h2');if(h&&v!='home'){h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})}}
// แถบล่างติดจอ: ปุ่มเมนูเล็ก + ปุ่มหลัก
const dock=(main,left='<button class="mn" data-do="sheet" aria-label="เมนูและคะแนน"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>')=>`<div class="dock"><div>${left}${main}</div></div>`;
const chip=(t,n)=>`<div class="chip">${t<=0?'':`ตาที่ ${t} จาก ${n}`}<i style="width:${t/n*100}%"></i></div>`;
const bar=()=>chip(S.t+1,S.order.length);
const stage=(c,a,md,h,p,btn,top)=>`<div class="stage" style="--page:${c}"><div class="in">${top}<div class="mid"><div class="spot">${face(a,'a',md)}</div><h2>${h}</h2><p>${p}</p></div></div>${dock(btn)}</div>`;
const pass=(i,t,p,b,d,md)=>stage(candy(i),S.ps[i].a,md,t,p,`<button class="go" data-do="${d}">${b}</button>`,bar());
const opts=()=>`<div class="opts">${op(S).map((o,k)=>`<button class="opt" style="--c:${COL[k]}" data-do="pick" data-k="${k}" aria-pressed="${pick===k}"><b>${esc(o)}</b></button>`).join('')}</div>`;
function result(){const tot=S.log.reduce((s,r)=>s+Object.keys(r.g).length,0),sum=P().reduce((s,i)=>s+got(i),0),pc=Math.round(sum/(tot||1)*100),per=i=>S.log.filter(r=>i in r.g).length,per2=i=>S.log.reduce((s,r)=>s+(r.s==i?Object.keys(r.g).length:0),0);
const mg=Math.max(...P().map(got)),mk=Math.max(...P().map(known)),lk=Math.min(...P().map(known));
const aw=i=>{if(mg&&got(i)==mg)return[mo().aw[0],`ทายถูก ${mg} จาก ${per(i)} ครั้ง`];
 if(mk&&known(i)==mk)return[mo().aw[1],`คนอื่นทายใจถูก ${mk} จาก ${per2(i)} ครั้ง`];
 if(known(i)==lk)return[mo().aw[2],lk?`คนอื่นทายใจถูกแค่ ${lk} จาก ${per2(i)} ครั้ง`:'ยังไม่มีใครทายใจถูกเลย'];
 const b=P().filter(j=>j!=i).map(j=>[S.log.filter(r=>r.s==j&&r.g[i]===r.a).length,j]).sort((a,b)=>b[0]-a[0])[0];
 return b[0]?[`${mo().aw[3]} ${nm(b[1])}`,`ทายใจ ${nm(b[1])} ถูก ${b[0]} ครั้ง`]:['ดาวรุ่งรอบหน้า','ยังมีเรื่องสนุกให้รู้จักกันอีกเยอะ']};
return{tot,sum,pc,aw}}
const BACK='<button class="mn" data-do="menu" aria-label="กลับหน้าแรก"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M14 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
// หลังคากระเบื้องสีรุ้ง
const RB=['#ff4f8b','#ff8a1f','#ffd21f','#2fc46b','#18a7e0','#8b5cf0'];
const roof=()=>{let t='';for(let r=3;r>=0;r--)for(let c=-1;c<13;c++){const x=c*34+(r%2)*17,y=r*23;t+=`<path d="M${x} ${y-14}h34v20a17 17 0 0 1-34 0z" fill="${RB[(c+1+r*2)%6]}"/>`}return `<svg class="roof" viewBox="0 0 400 92" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="rf"><path d="M66 0h268q8 0 14 7l50 78q4 7-6 7H8q-10 0-6-7L52 7q6-7 14-7z"/></clipPath></defs><g clip-path="url(#rf)"><path d="M0 0h400v92H0z" fill="#ff4f8b"/>${t}</g></svg>`};
// หน้าเฉลย ใช้ร่วมกันทั้งเครื่องเดียวและหลายเครื่อง
function revealView(r,ps,need,top,btn,extra){
  const G=Object.keys(r.g).map(Number),w=G.filter(i=>r.g[i]===r.a),N=i=>esc(ps[i].name.trim()||'ผู้เล่น '+(i+1));
  const h=!G.length?'ตานี้ไม่มีใครทันทาย':w.length==need?(need==1?`รู้ใจจริง! ${N(w[0])} ทายถูก`:'ทายถูกกันทุกคน!'):w.length>3?`ทายถูก ${w.length} คน`:w.length?`${w.map(N).join(' กับ ')} ทายถูก`:'ยังไม่มีใครรู้ข้อนี้!';
  return `<div class="play" style="--page:${CANDY[ps[r.s].a%6]}"><div class="in">${top}<div class="who">${face(ps[r.s].a,'a',w.length?'love':'shock')}<p>${esc(say(Q[r.q][1]).replace('{n}',()=>ps[r.s].name.trim()||'ผู้เล่น '+(r.s+1)))}</p></div><h2>${h}</h2>
<div class="opts res">${op(r).map((t,k)=>`<div class="opt ${k===r.a?'yes':'dim'} ${G.filter(i=>r.g[i]===k).length>3?'many':''}" style="--c:${COL[k]}"><b>${esc(t)}</b>${k===r.a?`<small>คำตอบของ ${N(r.s)}</small>`:''}<i>${G.filter(i=>r.g[i]===k).map(i=>`<span title="${N(i)}">${face(ps[i].a,'a',k===r.a?'love':'shock')}${k===r.a?`<em>+1</em>`:''}</span>`).join('')}</i></div>`).join('')}</div>
${extra}<p class="talk"><b>ชวนคุยต่อ</b> ${say(Q[r.q][3])}</p></div>${dock(btn)}</div>`}
// แผ่นเมนู: คะแนน + ออกจากเกมแบบกดค้าง
const openSheet=(rows,exit,word)=>{dlg.innerHTML=`<div class="ask low" role="dialog" aria-modal="true" aria-labelledby="mh"><div><h3 id="mh">หัวใจตอนนี้</h3><div class="score">${rows}</div><button class="go" data-do="stay">เล่นต่อ</button>${sndBtn(1)}<button class="hold" data-hold="${exit}"><span>กดค้าง 2 วินาทีเพื่อ${word}</span></button></div></div>`;dlg.querySelector('button').focus()};
// ---- เสียง: สร้างสดในเครื่อง ไม่มีไฟล์เสียง ----
let mute=false,ac=null;try{mute=localStorage.getItem('rujai-mute')=='1'}catch(e){}
const wake=()=>{if(mute)return;try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume()}catch(e){}};
for(const x of['pointerdown','keydown'])document.addEventListener(x,wake,true);
// โน้ต: ความถี่, เริ่มวินาทีที่, ยาว, ความดัง, รูปคลื่น, ความถี่ปลายทาง
function note(f,t=0,d=.12,v=.16,w='triangle',to){if(mute||!ac||ac.state!='running')return;const s=ac.currentTime+t,o=ac.createOscillator(),g=ac.createGain();o.type=w;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.012);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.03)}
const SFX={
pop:()=>note(420,0,.09,.13,'sine',760),
pick:k=>{const f=[523,587,659,784,880,988][k]||523;note(f,0,.14,.17);note(f*2,.03,.1,.05,'sine')},
lock:()=>{note(523,0,.1);note(784,.08,.18)},
tick:()=>{note(330,0,.16,.2,'square',300);note(660,0,.1,.08)},
yes:()=>[523,659,784,1047].forEach((f,i)=>note(f,i*.09,i==3?.45:.16,.18)),
no:()=>{note(392,0,.22,.15,'triangle',340);note(311,.2,.4,.15,'triangle',240)},
end:()=>[523,523,587,659,784,659,784,1047].forEach((f,i)=>note(f,i*.13,i==7?.6:.18,.17)),
join:()=>{note(659,0,.12,.14,'sine');note(988,.1,.22,.14,'sine')},
turn:()=>{note(784,0,.16,.18,'sine');note(1047,.15,.16,.18,'sine');note(1319,.3,.3,.18,'sine')},
emo:()=>note(700,0,.16,.12,'sine',1400)};
const play=(n,x)=>{try{SFX[n](x)}catch(e){}};
const sndIn=()=>`<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>${mute?'<path d="M17 9l5 6M22 9l-5 6" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/>':'<path d="M16.500 9q2 3 0 6M19.500 6.500q4 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/>'}</svg>`;
const sndBtn=(t='')=>`<button class="snd ${t?'big':''}" data-do="snd" aria-label="เสียง" aria-pressed="${!mute}">${sndIn()}${t?`<span>${mute?'เสียงปิดอยู่':'เสียงเปิดอยู่'}</span>`:''}</button>`;
// ลูกเล่นตอนเฉลย
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const fx=document.getElementById('fx');
function hearts(n=26){if(calm())return;fx.innerHTML=[...Array(n)].map(()=>`<i style="left:${Math.random()*100}%;--s:${.6+Math.random()*1.3};--r:${Math.random()*80-40}deg;animation-delay:${Math.random()*.7}s"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 21C-6 9 5-1 12 6c7-7 18 3 0 15z" fill="${RB[Math.random()*6|0]}"/></svg></i>`).join('');clearTimeout(hearts.t);hearts.t=setTimeout(()=>fx.innerHTML='',3200)}
const cheer=ok=>{if(ok){play('yes');hearts()}else play('no')};
let counting=0;
function count321(a,done){if(calm()){play('tick');done();return}const id=++counting;let n=3;const f=()=>{if(id!=counting)return;if(!n){fx.innerHTML='';fx.className='';done();return}fx.className='count';fx.innerHTML=`<div>${face(a,'a','think')}<b>${n}</b></div>`;play('tick');n--;setTimeout(f,650)};f()}
const V={
home:()=>{const k=S.n%3;return `<div class="play setup" style="--page:#ffd02e"><div class="in"><h1 class="t2">เล่นกับใครดี</h1>
${modeBar(S.m,"smode")}<div class="step"><button data-do="n" data-k="${S.n-1}" ${S.n<=2?'disabled':''} aria-label="ลดคน">−</button><p aria-live="polite"><b>${S.n}</b> คน</p><button data-do="n" data-k="${S.n+1}" ${S.n>=MAX?'disabled':''} aria-label="เพิ่มคน">+</button></div>
${roof()}<div class="wall"><div class="wins">${S.ps.slice(0,S.n).map((p,i)=>`<div class="win"><button class="pane" data-do="face" data-k="${i}" aria-label="เปลี่ยนตัวละครของ ${nm(i)}">${face(p.a)}</button><input id="name${i}" maxlength="16" autocomplete="off" aria-label="ชื่อผู้เล่น ${i+1}" value="${esc(p.name)}"></div>`).join('')}${S.n==MAX?'<svg class="door" viewBox="0 0 210 130" aria-hidden="true"><path d="M68 130V52q0-40 37-40t37 40v78z" fill="#fff6e3"/><path d="M76 130V54q0-33 29-33t29 33v76z" fill="#7a3fe0"/><path d="M88 58q0-22 17-22t17 22z" fill="#ffd978"/><circle cx="125" cy="88" r="4" fill="#ffc93c"/><path d="M20 104h32l-5 26H25zM158 104h32l-5 26h-22z" fill="#fff6e3"/><circle cx="36" cy="86" r="22" fill="#2f8f57"/><circle cx="174" cy="86" r="22" fill="#2f8f57"/><path d="M28 78h.1M44 84h.1M34 96h.1M166 78h.1M182 84h.1M172 96h.1" stroke="#ffc93c" stroke-width="8" stroke-linecap="round"/></svg>':k?`<button class="add ${k==1?'two':''}" data-do="n" data-k="${S.n+1}"><b>+</b>เพิ่มคน</button>`:''}</div></div>
<button class="setbtn" data-do="opts"><span><b>ตั้งค่าเกม</b><small>คนละ ${S.rounds} ครั้ง · ${S.cats.length==modeCats(S.m).length?`ทุกแนว ${qn(S.cats)} ข้อ`:S.cats.length?`${qn(S.cats)} ข้อที่เลือก`:'ยังไม่ได้เลือกแนว'}</small></span><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
<button class="txt" data-do="how">วิธีเล่น</button></div>
${dock(`<button class="go" data-do="start" ${S.cats.length?'':'disabled'}>${S.cats.length?`เริ่มเล่น ${S.n*S.rounds} ตา`:'เลือกแนวคำถามก่อน'}</button>`,BACK)}</div>`},
passS:()=>pass(sub(),`ส่งมือถือให้ ${nm(sub())}`,'ตานี้ทุกคนจะทายใจคุณ แอบตอบคนเดียวนะ','พร้อมแล้ว','ask'),
ask:()=>`<div class="play" style="--page:${candy(sub())}"><div class="in">${bar()}<div class="who">${face(S.ps[sub()].a,'a','think')}<p>${nm(sub())} ตอบตามจริง<br>อย่าให้ใครเห็น</p></div><h2>${qt(S.q)}</h2>${opts()}<button class="txt" data-do="swap">เปลี่ยนคำถาม</button></div>${dock(`<button class="go" data-do="lock" ${pick==null?'disabled':''}>ล็อกคำตอบ</button>`)}</div>`,
passG:()=>{const i=guessers()[S.gi];return pass(i,`ส่งมือถือให้ ${nm(i)}`,`มาทายใจ ${nm(sub())} กัน`,'พร้อมทายแล้ว','guess')},
guess:()=>{const i=guessers()[S.gi];return `<div class="play" style="--page:${candy(i)}"><div class="in">${bar()}<div class="who">${face(S.ps[i].a,'a','think')}<p>${nm(i)} คิดว่า ${nm(sub())}<br>เลือกข้อไหน</p></div><h2>${qt(S.q,sub())}</h2>${opts()}</div>${dock(`<button class="go" data-do="lockG" ${pick==null?'disabled':''}>ทายข้อนี้</button>`)}</div>`},
ready:()=>pass(sub(),'เรียกทุกคนมาดูพร้อมกัน',`วางมือถือไว้ตรงกลาง แล้วให้ ${nm(sub())} เป็นคนกด`,'เฉลย!','reveal','love'),
reveal:()=>{const r=S.log[S.log.length-1];return revealView(r,S.ps,S.n-1<1?1:GN(),bar(),`<button class="go" data-do="next">${S.t+1<S.order.length?'ตาต่อไป':'ดูผลของ'+mo().ours}</button>`,'')},
end:()=>{const {tot,sum,pc,aw}=result();
return `<div class="play" style="--page:#ffd02e"><div class="in"><h1>${mo().we}รู้ใจกัน ${pc}%</h1><div class="meter"><div style="width:${pc}%"></div></div><p>ทายถูกรวม ${sum} จาก ${tot} ครั้ง</p>
${P().sort((a,b)=>got(b)-got(a)).map(i=>{const a=aw(i);return `<div class="aw">${face(S.ps[i].a,"a",got(i)?"love":"happy")}<div><h3>${a[0]}</h3><p>${nm(i)} ${heart} ${got(i)}<br>${a[1]}</p></div></div>`}).join('')}
<h2 style="margin-top:28px">${mo().learn}</h2>
${P().map(i=>{const L=S.log.filter(r=>r.s==i);return L.length?`<div class="know"><div class="kh">${face(S.ps[i].a)}<h3>${nm(i)}</h3></div>${L.map(r=>`<div class="kq"><p>${qt(r.q,i)}</p><p>${nm(i)} ตอบว่า <b>${esc(op(r)[r.a])}</b></p></div>`).join('')}</div>`:''}).join('')}
<h2>เก็บไว้เป็นความทรงจำ</h2><div class="saves"><button data-do="pic">เซฟเป็นชุดรูปเต็มจอ 9:16 (${1+setOf().length} รูป)</button><button data-do="picAll">เซฟรูปยาวรูปเดียว</button><button data-do="copy">คัดลอกเป็นข้อความ</button></div>
</div>${ON?onEnd():dock('<button class="go" data-do="start">เล่นอีกรอบ</button>',BACK.replace('data-do="menu"','data-do="home"').replace('กลับหน้าแรก','เปลี่ยนคนเล่น'))}</div>`}
};

// ---- เซฟผลเป็นรูปและข้อความ ----
let ON=false,shot=null;
// บันทึกไฟล์ลงเครื่อง: iPhone ใช้หน้าแชร์ (มีปุ่มบันทึกรูป) เครื่องอื่นดาวน์โหลด
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
const filesOf=l=>l.map(x=>new File([x.blob],x.name,{type:'image/png'})),canSend=l=>{try{return !!navigator.canShare?.({files:filesOf(l)})}catch(e){return false}};
const down=x=>{const a=document.createElement('a'),u=URL.createObjectURL(x.blob);a.href=u;a.download=x.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)};
const dl={async save(l){if(IOS&&canSend(l))await navigator.share({files:filesOf(l)});else for(const x of l){down(x);if(l.length>1)await new Promise(f=>setTimeout(f,500))}}};
const raw=i=>S.ps[i].name.trim()||'ผู้เล่น '+(i+1);
const plain=(q,i)=>say(Q[q][1]).replace('{n}',()=>raw(i));
const un=t=>{const e=document.createElement('textarea');e.innerHTML=t;return e.value};
const day=()=>new Date().toLocaleDateString('th-TH',{day:'numeric',month:'long',year:'numeric'});
const img=i=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>ok(m);m.onerror=no;m.src='data:image/svg+xml,'+encodeURIComponent(face(S.ps[i].a).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" '))});
const roofC=(c,x0,x1,x2,x3,y0,y1)=>{c.save();c.beginPath();c.moveTo(x1,y0);c.lineTo(x2,y0);c.lineTo(x3,y1);c.lineTo(x0,y1);c.closePath();c.clip();c.fillStyle='#ff4f8b';c.fillRect(x0,y0,x3-x0,y1-y0);const w=90,h=(y1-y0)/4;for(let r=4;r>=0;r--)for(let k=-1;k<13;k++){const x=x0+k*w+(r%2)*w/2,y=y0+r*h;c.fillStyle=RB[(k+1+r*2)%6];c.beginPath();c.moveTo(x,y-h);c.lineTo(x+w,y-h);c.lineTo(x+w,y);c.arc(x+w/2,y,w/2,0,Math.PI);c.fill()}c.restore()};
const pill=(c,t,x,y,f,h)=>{c.font=f;const w=c.measureText(t).width+70;c.fillStyle='#fff';c.beginPath();c.roundRect?c.roundRect(x-w/2,y-h*.72,w,h,h/2):c.rect(x-w/2,y-h*.72,w,h);c.fill();c.fillStyle='#ec2a6e';c.textAlign='center';c.fillText(t,x,y)};
const seg=window.Intl?.Segmenter?new Intl.Segmenter('th',{granularity:'word'}):null;
function wrap(c,t,w){const out=[];let l='';for(const p of seg?[...seg.segment(t)].map(x=>x.segment):t.split(/(?<= )/)){if(l&&c.measureText(l+p).width>w){out.push(l.trim());l=p}else l+=p}if(l.trim())out.push(l.trim());return out}
async function paint(all){
  try{await Promise.all(['600 60px Mitr','600 32px Anuphan','400 32px Anuphan'].map(f=>document.fonts.load(f,'รู้ใจ')))}catch(e){}
  const W=1080,M=70,T='Mitr,Anuphan,sans-serif',B='Anuphan,"Noto Sans Thai",sans-serif',{tot,sum,pc,aw}=result();
  const im=await Promise.all(P().map(img)),cv=document.createElement('canvas'),c=cv.getContext('2d');
  // วาดสองรอบ: รอบแรกวัดความสูง รอบสองวาดจริง
  const run=()=>{
    let y=0;const box=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill()};
    const text=(t,x,y,f,col,al='left')=>{c.font=f;c.fillStyle=col;c.textAlign=al;c.fillText(t,x,y)};
    c.fillStyle='#ffd02e';c.fillRect(0,0,W,cv.height);
    text('รู้ใจกันแค่ไหน',W/2,110,`600 48px ${T}`,INK,'center');text(day(),W/2,162,`400 32px ${B}`,INK,'center');
    roofC(c,30,210,W-210,W-30,205,350);pill(c,`${mo().we}รู้ใจกัน ${pc}%`,W/2,303,`600 60px ${T}`,100);
    y=350;
    const cols=S.n==4||S.n==2?2:S.n>6&&S.n!=9?4:3,rows=Math.ceil(S.n/cols),cw=(W-2*M-40)/cols,rh=330;
    box(50,y,W-100,rows*rh+30,0,mo().col[0]);
    P().forEach(i=>{const row=i/cols|0,left=Math.min(cols,S.n-row*cols),x=W/2-left*cw/2+(i%cols)*cw+cw/2,yy=y+30+row*rh;
      box(x-105,yy,210,180,[90,90,12,12],'#fff1c4');c.drawImage(im[i],x-80,yy+16,160,160);
      let fs=36;c.font=`600 ${fs}px ${T}`;while(c.measureText(raw(i)).width>cw-20&&fs>20)c.font=`600 ${--fs}px ${T}`;
      text(raw(i),x,yy+228,c.font,'#fff','center');
      const a=un(aw(i)[0]);fs=30;c.font=`600 ${fs}px ${B}`;while(c.measureText(a).width>cw-14&&fs>18)c.font=`600 ${--fs}px ${B}`;
      text(a,x,yy+270,c.font,'#fff0b8','center');
      text(`ทายถูก ${got(i)} ครั้ง`,x,yy+306,`400 26px ${B}`,'#fff','center')});
    y+=rows*rh+30;
    if(!all){box(0,y,W,150,0,mo().col[1]);text(`ทายถูกรวม ${sum} จาก ${tot} ครั้ง`,W/2,y+90,`600 38px ${T}`,'#fff','center');return y+150}
    y+=80;text(mo().learn,M,y,`600 46px ${T}`,INK);y+=36;
    for(const i of P()){
      const L=S.log.filter(r=>r.s==i);if(!L.length)continue;
      c.font=`400 32px ${B}`;const qs=L.map(r=>wrap(c,plain(r.q,i),W-2*M-20)),h=140+qs.reduce((a,q)=>a+q.length*44+100,0);
      box(M-20,y,W-2*M+40,h,28,'#fffaf0');c.drawImage(im[i],M+4,y+16,110,110);
      text(raw(i),M+134,y+86,`600 42px ${T}`,INK);let t=y+140;
      L.forEach((r,k)=>{box(M+10,t,W-2*M-20,3,0,'#fff0b8');let u=t+48;for(const l of qs[k]){text(l,M+10,u,`400 32px ${B}`,INK);u+=44}
        const lead=raw(i)+' ตอบว่า ';text(lead,M+10,u+6,`400 30px ${B}`,'#7a3fe0');const x=M+10+c.measureText(lead).width+8,a=op(r)[r.a];
        let fs=38;c.font=`600 ${fs}px ${T}`;while(x+c.measureText(a).width>W-M-10&&fs>22)c.font=`600 ${--fs}px ${T}`;text(a,x,u+6,c.font,'#d81e60');
        t+=qs[k].length*44+100});
      y+=h+18}
    return y+40};
  cv.width=W;cv.height=10;const H=run();cv.height=H;run();return cv}
// ชุดรูป 9:16 (1080x1920): รูปแรกคือบ้าน ต่อด้วยคนละรูป รูปละไม่เกิน 3 ข้อ
const PER=3,setOf=()=>P().flatMap(i=>{const L=S.log.filter(r=>r.s==i),o=[];for(let k=0;k<L.length;k+=PER)o.push([i,L.slice(k,k+PER)]);return o});
async function paintSet(){
  try{await Promise.all(['600 60px Mitr','600 32px Anuphan','400 32px Anuphan'].map(f=>document.fonts.load(f,'รู้ใจ')))}catch(e){}
  const W=1080,H=1920,T='Mitr,Anuphan,sans-serif',B='Anuphan,"Noto Sans Thai",sans-serif',{tot,sum,pc,aw}=result(),im=await Promise.all(P().map(img));
  const page=f=>{const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.fillStyle='#ffd02e';c.fillRect(0,0,W,H);
    f(c,(x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill()},
      (t,x,y,size,col,max=960,al='center',wt=600,ff=T)=>{do c.font=`${wt} ${size}px ${ff}`;while(c.measureText(t).width>max&&--size>18);c.fillStyle=col;c.textAlign=al;c.fillText(t,x,y);return c.measureText(t).width});return cv};
  const out=[page((c,box,text)=>{
    text('รู้ใจกันแค่ไหน',W/2,190,84,INK);text(day(),W/2,262,38,INK,900,'center',400,B);
    box(50,560,W-100,1000,0,mo().col[0]);
    roofC(c,20,210,W-210,W-20,330,580);pill(c,`${mo().we}รู้ใจกัน ${pc}%`,W/2,494,`600 76px ${T}`,130);
    const cols=S.n<3||S.n==4||S.n==3?2:S.n==10?4:3,R=Math.ceil(S.n/cols),cw=(W-140)/cols,ch=Math.min(480,940/R),b=Math.min(cw-30,ch-150),y0=590+(970-R*ch)/2;
    P().forEach(i=>{const row=i/cols|0,left=Math.min(cols,S.n-row*cols),x=W/2-left*cw/2+(i%cols)*cw+cw/2,y=y0+row*ch;
      box(x-b/2,y,b,b*.9,[b*.44,b*.44,12,12],'#fff1c4');c.drawImage(im[i],x-b*.39,y+b*.08,b*.78,b*.78);
      const t=y+b*.9;text(raw(i),x,t+52,46,'#fff',cw-20);text(un(aw(i)[0]),x,t+94,34,'#fff0b8',cw-14,'center',600,B);text(`ทายถูก ${got(i)} ครั้ง`,x,t+130,28,'#fff',cw-14,'center',400,B)});
    box(0,1560,W,360,0,mo().col[1]);text(`ทายถูกรวม ${sum} จาก ${tot} ครั้ง`,W/2,1720,60,'#fff');text('เลื่อนดู'+mo().learn,W/2,1800,38,'#fff',900,'center',400,B)})];
  for(const [i,L] of setOf())out.push(page((c,box,text)=>{
    box(0,0,W,H,0,'#fff0b0');box(0,0,W,760,0,candy(i));
    text(mo().learn,W/2,116,46,INK);
    box(W/2-200,170,400,370,[180,180,20,20],'#ffffff');c.drawImage(im[i],W/2-160,200,320,320);
    text(raw(i),W/2,640,84,INK);text(un(aw(i)[0]),W/2,706,42,INK,960,'center',600,B);
    const k=L.length,fq=[52,46,40][k-1],fa=[84,70,60][k-1],h=[440,400,318][k-1],g=26;let y=800+(1010-k*h-(k-1)*g)/2;
    for(const r of L){box(50,y,W-100,h,34,'#fffaf0');c.font=`400 ${fq}px ${B}`;let q=wrap(c,plain(r.q,i),W-190);for(let w=W-230;w>400;w-=40){const z=wrap(c,plain(r.q,i),w);if(z.length>q.length)break;q=z}const lh=fq*1.32,all=q.length*lh+fa*1.5+44;let t=y+(h-all)/2+fq;
      for(const l of q){text(l,W/2,t,fq,INK,W-180,'center',400,B);t+=lh}
      text(raw(i)+' ตอบว่า',W/2,t+2,34,'#7a3fe0',W-180,'center',400,B);t+=fa*1.25;text(op(r)[r.a],W/2,t,fa,'#d81e60',W-180);y+=h+g}
    text(`รู้ใจกันแค่ไหน  ${day()}`,W/2,1876,32,INK,900,'center',400,B)}));
  return out}
const close=()=>{dlg.innerHTML=''};
async function show(all){
  dlg.innerHTML='<div class="ask"><div>กำลังวาดรูป…</div></div>';
  try{const cvs=all?[await paint(true)]:await paintSet(),n=cvs.length;
    shot=[];for(const [k,cv] of cvs.entries())shot.push({blob:await new Promise(f=>cv.toBlob(f,'image/png')),name:all?'rujai-long.png':`rujai-${String(k+1).padStart(2,'0')}.png`,at:k});shot.i=0;
    dlg.innerHTML=`<div class="ask" role="dialog" aria-modal="true" aria-labelledby="sh"><div class="shot"><h3 id="sh">${n>1?`รูปที่ 1 จาก ${n}`:'รูปพร้อมแล้ว'}</h3><div class="view ${n>1?'reel':''}" id="reel" tabindex="0">${cvs.map((cv,k)=>`<img alt="รูปผลเกม ${k+1}" src="${cv.toDataURL('image/png')}">`).join('')}</div><p id="msg" aria-live="polite">${HOLD}</p><button id="dlb" class="go" data-do="dl">บันทึกรูปนี้</button><div class="row">${n>1?'<button data-do="dlAll">บันทึกทุกรูป</button>':''}${canSend(shot)?'<button data-do="send">แชร์</button>':''}</div><div class="row">${n>1?'<button data-do="prev">ก่อนหน้า</button><button data-do="nxt">ถัดไป</button>':''}<button data-do="stay">ปิด</button></div></div></div>`;
    const e=document.getElementById('reel');if(n>1)e.addEventListener('scroll',()=>{const k=Math.round(e.scrollLeft/e.clientWidth);if(k!=shot.i){shot.i=k;document.getElementById('sh').textContent=`รูปที่ ${k+1} จาก ${n}`;document.getElementById('msg').textContent=shot[k].done?'รูปนี้บันทึกแล้ว':HOLD}},{passive:true});
  }catch(e){dlg.innerHTML='<div class="ask"><div><h3>วาดรูปไม่สำเร็จ</h3><p>ลองอีกครั้ง หรือใช้ปุ่มคัดลอกเป็นข้อความแทน</p><div class="row"><button data-do="stay">ปิด</button></div></div></div>'}}
const HOLD='แตะค้างที่รูปเพื่อบันทึกหรือแชร์ก็ได้';
const slide=d=>{const e=document.getElementById('reel');e.scrollTo({left:(shot.i+d)*e.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
const record=()=>{const {tot,sum,pc,aw}=result();return [`รู้ใจกันแค่ไหน (${day()})`,`${mo().we}รู้ใจกัน ${pc}% ทายถูกรวม ${sum} จาก ${tot} ครั้ง`,'',...P().map(i=>`${raw(i)}: ${un(aw(i)[0])} ทายถูก ${got(i)} ครั้ง`),'',mo().learn,'',...S.log.flatMap((r,k)=>[`${k+1}. ${plain(r.q,r.s)}`,`${raw(r.s)} ตอบว่า: ${op(r)[r.a]}`,...P().filter(i=>i in r.g).map(i=>`- ${raw(i)} ทาย: ${op(r)[r.g[i]]}${r.g[i]===r.a?' (ถูก)':''}`),''])].join('\n')};
function tint(){const e=app.querySelector('[style*="--page"]'),c=e?e.style.getPropertyValue('--page'):app.querySelector('.ground')?'#35c66f':'#ffd02e';document.documentElement.style.background=c;document.querySelector('meta[name=theme-color]').content=e?c:'#ffd02e'}
function draw(){M=S.m;app.innerHTML=V[S.v]();tint();save()}
// เลือกแนวคำถาม: หมวดใหญ่ 5 ใบ และแนวย่อยที่พับไว้
let fine=false;
const groupsOf=m=>{const l=modeCats(m).map(c=>c[0]);return (GROUPS[m]||GROUPS.fam).map(g=>[...g.slice(0,4),g[4].filter(k=>l.includes(k))])},qn=l=>Q.filter(q=>l.includes(q[0])).length;
const flip=(m,cats,k)=>{const g=groupsOf(m)[k][4];return g.every(c=>cats.includes(c))?cats.filter(c=>!g.includes(c)):[...cats,...g.filter(c=>!cats.includes(c))]};
const catPick=(m,cats,dg,dc)=>`<h3>อยากถามแนวไหน</h3><div class="grp">${groupsOf(m).map(([t,d,a,md,l],k)=>{const n=l.filter(c=>cats.includes(c)).length,all=n==l.length;return `<button data-do="${dg}" data-k="${k}" aria-pressed="${all?'true':n?'mixed':'false'}">${face(a,'a',n?md:'sleepy')}<span><b>${t}</b><small>${d}</small><i>${all?`เปิด ${qn(l)} ข้อ`:n?`เปิดบางส่วน ${qn(l.filter(c=>cats.includes(c)))} ข้อ`:'ปิดอยู่'}</i></span></button>`}).join('')}</div><button class="txt fine-b" data-do="finer" aria-expanded="${fine}">${fine?'ซ่อนแนวย่อย':'เลือกละเอียดทีละแนว'}</button>${fine?groupsOf(m).map(([t,,,,l])=>`<p class="fg">${t}</p><div class="row sm">${l.map(c=>`<button data-do="${dc}" data-k="${c}" aria-pressed="${cats.includes(c)}">${CATS.find(x=>x[0]==c)[1]}</button>`).join('')}</div>`).join(''):''}`;
const optSheet=()=>{const w=document.getElementById('os'),y=w?.scrollTop||0,f=document.activeElement?.dataset||{};
dlg.innerHTML=`<div class="ask low" role="dialog" aria-modal="true" aria-labelledby="oh"><div id="os" class="${w?'still':''}"><h2 id="oh">ตั้งค่าเกม</h2>
<h3>แต่ละคนตอบเรื่องตัวเอง</h3><div class="row">${[1,2,3].map(k=>`<button data-do="rounds" data-k="${k}" aria-pressed="${S.rounds==k}">${k} ครั้ง</button>`).join('')}</div>
${S.n<5?'':`<h3>แต่ละตาให้กี่คนทาย</h3><div class="row">${[[2,'2 คน'],[3,'3 คน'],[0,'ทุกคน']].map(k=>`<button data-do="g" data-k="${k[0]}" aria-pressed="${S.G==k[0]}">${k[1]}</button>`).join('')}</div><p>วงใหญ่เลือก 2-3 คน เกมจะไว ทุกคนได้ทายเท่ากัน</p>`}
${catPick(S.m,S.cats,'grp','cat')}
<div class="done"><button class="go" data-do="stay">เรียบร้อย</button></div></div></div>`;
document.getElementById('os').scrollTop=y;(f.do&&dlg.querySelector(`[data-do="${f.do}"]${f.k?`[data-k="${f.k}"]`:''}`)||dlg.querySelector('button')).focus({preventScroll:true})};
const keep=()=>{const y=scrollY,s=document.getElementById('os');draw();scrollTo(0,y);if(s)optSheet()};
const D={
n:k=>{const was=S.n;S.n=+k;if(S.n>6&&was<=6){S.G=3;S.rounds=1}else if(S.n<5||S.n<=6&&was>6)S.G=0;keep()},g:k=>{S.G=+k;keep()},rounds:k=>{S.rounds=+k;keep()},
opts:optSheet,
how:()=>{dlg.innerHTML='<div class="ask low" role="dialog" aria-modal="true" aria-labelledby="wh"><div><h2 id="wh">วิธีเล่น</h2><ol class="steps"><li>เจ้าของตาแอบเลือกคำตอบเกี่ยวกับตัวเอง</li><li>ส่งมือถือให้คนอื่นทายทีละคน ห้ามแอบดู</li><li>เฉลยพร้อมกัน ใครทายถูกได้หัวใจ 1 ดวง</li></ol><button class="go" data-do="stay">เข้าใจแล้ว</button></div></div>';dlg.querySelector('button').focus()},
face:k=>{dlg.innerHTML=`<div class="ask" role="dialog" aria-modal="true" aria-labelledby="fh"><div><h3 id="fh">เลือกตัวละครให้ ${nm(k)}</h3><div class="pick">${A.map((_,a)=>{const w=P().find(i=>S.ps[i].a==a);return `<button data-do="setface" data-k="${k},${a}" aria-pressed="${w==k}" aria-label="${KIND[a]}">${face(a)}<small>${w==null?KIND[a]:`<b>${nm(w)}</b>`}</small></button>`}).join('')}</div><div class="row"><button data-do="stay" style="background:var(--soft);color:inherit">ปิด</button></div></div></div>`},
setface:v=>{const [k,a]=v.split(',').map(Number),w=P().find(i=>S.ps[i].a==a);if(w!=null)S.ps[w].a=S.ps[k].a;S.ps[k].a=a;dlg.innerHTML='';keep()},
cat:k=>{const c=S.cats;if(c.includes(k))S.cats=c.filter(x=>x!=k);else c.push(k);keep()},
grp:k=>{S.cats=flip(S.m,S.cats,+k);keep()},
finer:()=>{fine=!fine;if(typeof scr!='undefined'&&scr=='room'){const y=scrollY;paintRoom();scrollTo(0,y);app.querySelector('.fine-b')?.focus({preventScroll:true})}else keep()},
smode:k=>{if(k==S.m)return;const was=MODE[S.m].names;S.ps.forEach((p,i)=>{if(!p.name.trim()||p.name==was[i])p.name=MODE[k].names[i]});S.m=k;S.cats=modeCats(k).map(c=>c[0]);if(k=='cou'){S.n=2;S.G=0}keep()},
start:()=>{const seen=new Set;for(const p of S.ps.slice(0,S.n)){while(seen.has(p.a))p.a=(p.a+1)%A.length;seen.add(p.a)}
 S.order=[];for(let r=0;r<S.rounds;r++){let o=shuf(P());if(o[0]===S.order[S.order.length-1])o.push(o.shift());S.order.push(...o)}S.t=0;S.log=[];turn()},
ask:()=>go('ask'),guess:()=>go('guess'),
pick:k=>{pick=+k;app.querySelectorAll('.opt').forEach((b,i)=>b.setAttribute('aria-pressed',i==pick));app.querySelector('.go').disabled=false},
swap:()=>{newQ();go('ask')},
lock:()=>{if(pick==null)return;S.ans=pick;go('passG')},
lockG:()=>{if(pick==null)return;S.g[guessers()[S.gi]]=pick;S.gi++;go(S.gi<GN()?'passG':'ready')},
reveal:()=>{if(S.v!='ready')return;S.log.push({s:sub(),q:S.q,o:S.o,a:S.ans,g:S.g});S.v='reveal';save();count321(S.ps[sub()].a,()=>{go('reveal');cheer(Object.values(S.g).includes(S.ans))})},
next:()=>{if(S.t+1<S.order.length){S.t++;turn()}else{go('end');play('end');hearts(40)}},
sheet:()=>openSheet(P().map(i=>`<div>${face(S.ps[i].a)}${nm(i)}<br>${heart} ${got(i)}</div>`).join(''),'home','ออกจากเกม'),
home:()=>{dlg.innerHTML='';go('home')},
stay:close,
snd:()=>{mute=!mute;try{localStorage.setItem('rujai-mute',mute?'1':'0')}catch(e){}wake();document.querySelectorAll('.snd').forEach(b=>{b.outerHTML=sndBtn(b.classList.contains('big')?1:'')});document.querySelector('.snd.big')?.focus();setTimeout(()=>play('join'),60)},
pic:()=>show(false),picAll:()=>show(true),
dlAll:async()=>{const m=document.getElementById('msg');try{await dl.save([...shot]);shot.forEach(x=>x.done=1);if(m)m.textContent=`บันทึกครบ ${shot.length} รูปแล้ว`}catch(e){if(m)m.textContent='ยังบันทึกไม่ครบ ลองบันทึกทีละรูปได้'}},
send:()=>navigator.share({files:filesOf([...shot])}).catch(()=>{}),
prev:()=>slide(-1),nxt:()=>slide(1),
dl:async()=>{const m=document.getElementById('msg'),x=shot[shot.i];try{await dl.save([x]);x.done=1;if(m)m.textContent=shot.i+1<shot.length?'บันทึกแล้ว กดถัดไปเพื่อเซฟรูปต่อไป':'บันทึกแล้ว'}catch(e){if(m)m.textContent='ยังไม่ได้บันทึก แตะค้างที่รูปเพื่อบันทึกแทนได้'}},
copy:async()=>{const t=record();let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){ok=false}
 dlg.innerHTML=`<div class="ask" role="dialog" aria-modal="true" aria-labelledby="ch"><div class="shot"><h3 id="ch">${ok?'คัดลอกแล้ว':'เลือกข้อความแล้วคัดลอก'}</h3><p>วางใน LINE หรือโน้ตได้เลย</p><textarea id="rec" readonly aria-label="คำตอบทั้งหมด"></textarea><div class="row"><button data-do="stay">ปิด</button></div></div></div>`;
 const e=document.getElementById('rec');e.value=t;if(!ok)e.select()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(!b||b.disabled)return;const d=b.dataset.do;if(/^o?pick$/.test(d))play('pick',+b.dataset.k);else if(/^(lock|lockG|oans|oguess)$/.test(d))play('lock');else if(!/^(reveal|snd|oemo)$/.test(d))play('pop');D[d](b.dataset.k)});
document.addEventListener('keydown',e=>{if(e.key=='Escape')dlg.innerHTML=''});
document.addEventListener('input',e=>{const m=/^name(\d)$/.exec(e.target.id);if(m){S.ps[m[1]].name=e.target.value;save()}});
// ปุ่มออก: กดค้าง 2 วินาที (คีย์บอร์ดและโปรแกรมอ่านจอ กดสองครั้ง)
{let t=0,b=null;const stop=()=>{clearTimeout(t);b?.classList.remove('on');b=null};
document.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-hold]');if(!h)return;b=h;h.classList.add('on');t=setTimeout(()=>{const k=h.dataset.hold;stop();dlg.innerHTML='';D[k]()},2000)});
for(const x of['pointerup','pointercancel','pointerleave'])document.addEventListener(x,stop);
document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-hold]'))e.preventDefault()});
document.addEventListener('click',e=>{const h=e.target.closest('[data-hold]');if(h&&e.detail===0){if(h.dataset.sure){dlg.innerHTML='';D[h.dataset.hold]()}else{h.dataset.sure=1;h.firstChild.textContent='กดอีกครั้งเพื่อออก'}}})}
function start(d){
  let o=d&&d.ps?d:null;
  if(!o)try{o=JSON.parse(localStorage.getItem('rujai1'))}catch(e){}
  if(o&&o.ps&&V[o.v])Object.assign(S,o);
  if(!MODE[S.m])S.m='fam';
  {const ok=modeCats(S.m).map(c=>c[0]),kc=o?.kc||Q.slice(0,260).map(q=>q[0]),was=S.cats.length;if(was)S.cats=[...S.cats,...ok.filter(c=>!kc.includes(c)&&!S.cats.includes(c))];S.kc=CATS.map(c=>c[0]);S.cats=S.cats.filter(c=>ok.includes(c));if(was&&!S.cats.length)S.cats=ok}
  while(S.ps.length<MAX){const i=S.ps.length,u=S.ps.map(p=>p.a);S.ps.push({name:NAMES[i],a:A.findIndex((_,a)=>!u.includes(a))})}
  if(S.v=='ask')S.v='passS';if(S.v=='guess')S.v='passG';
  draw();
}

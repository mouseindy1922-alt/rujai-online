// โหมดหลายเครื่อง: ห้องเล่นด้วยเลข 6 หลัก
const EMO=['❤️','😂','😮','👏','🙈'];
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const mk=()=>[...crypto.getRandomValues(new Uint8Array(18))].map(b=>b.toString(16).padStart(2,'0')).join('');
let TOK=store.get('rujai-tok');if(!TOK){TOK=mk();store.set('rujai-tok',TOK)}
let scr='menu',R=null,room=null,mine=[{name:'',a:2}],goal='create',okd={},pend=null,opk=null,ends=0,emoSeen=0,fails=0,sending=false,timer=0,inst=null,qrLib=null,msg='';
try{const m=JSON.parse(store.get('rujai-me'));if(Array.isArray(m)&&m.length)mine=m.slice(0,10).map(p=>({name:String(p.name||''),a:p.a%A.length||0}))}catch(e){}
const keepMe=()=>store.set('rujai-me',JSON.stringify(mine));
const el=id=>document.getElementById(id);
const fmt=c=>c.slice(0,3)+' '+c.slice(3);
const link=()=>location.origin+'/?r='+room,xlink=()=>link()+'&openExternalBrowser=1'; // ให้ LINE เปิดในเบราว์เซอร์จริง
const APP=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,UA=navigator.userAgent,INAPP=/\bLine\//i.test(UA)?'LINE':/FBAN|FBAV|FB_IAB|Messenger/i.test(UA)?'Facebook':/Instagram/i.test(UA)?'Instagram':/BytedanceWebview|musical_ly|TikTok/i.test(UA)?'TikTok':'';
// ใครเพิ่มคนในเครื่องตัวเองได้: คนสร้างห้อง หรือเมื่อหัวหน้าห้องเปิดให้
const canAdd=()=>goal=='create'||goal=='edit'&&!!R&&(R.host||R.multi);
const pl=i=>R.players[i],pn=i=>esc(pl(i).name),myIdx=()=>R.players.map((p,i)=>p.me?i:-1).filter(i=>i>=0);
const setRoom=c=>{room=c;store.set('rujai-room',c)};

async function api(op,x={}){
  const r=await fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,code:room,tok:TOK,...x})});
  const j=await r.json().catch(()=>({}));
  if(!r.ok){const e=new Error(j.err||'ระบบขัดข้อง ลองอีกครั้ง');e.gone=j.gone||j.out;e.known=!!j.err;throw e}
  return j;
}
function off(e){fails++;if(fails>1||e)el('net').hidden=false}
async function poll(){
  clearTimeout(timer);if(!room||scr!='room')return;
  if(document.hidden)return;
  const c=room;
  if(!sending)try{const j=await api('state');if(room!==c)return;fails=0;el('net').hidden=true;take(j.st);
    // คำตอบที่ส่งไปแล้วแต่ยังไม่ขึ้น ให้ส่งซ้ำ
    if(pend&&R){const p=pend;if(p.t!==R.t||R.phase!==p.ph||p.ph=='guess'&&R.done.includes(p.x.p))pend=null;else if(Date.now()-p.at>2500){p.at=Date.now();act(p.op,p.x,true)}}
  }catch(e){if(e.gone){leaveLocal('ห้องนี้ปิดไปแล้ว หรือเครื่องนี้ยังไม่ได้เข้าห้อง');return}off()}
  clearTimeout(timer);timer=setTimeout(poll,fails?3000:R&&R.phase=='end'?3000:R&&R.phase=='lobby'?2000:1500);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)poll()});
async function act(op,x={},quiet){
  sending=true;
  try{const j=await api(op,x);fails=0;el('net').hidden=true;if(j.st)take(j.st);return true}
  catch(e){if(e.gone&&scr=='room'){leaveLocal(e.message);return false}if(e.known){if(!quiet)tell(e.message)}else off(1);return false}
  finally{sending=false}
}
function tell(t){dlg.innerHTML=`<div class="ask" role="alertdialog" aria-modal="true"><div><h3>${esc(t)}</h3><div class="row"><button data-do="stay" style="background:var(--go)">ตกลง</button></div></div></div>`;dlg.querySelector('button').focus()}
function leaveLocal(t){clearTimeout(timer);room=null;R=null;ON=false;store.set('rujai-room',null);el('net').hidden=true;scr='menu';show2();if(t)tell(t)}
let last='',crowd=0;
function take(st){
  if(R&&st.code===R.code&&st.v<R.v)return;
  const first=!R;R=st;ends=st.left!=null?Date.now()+st.left:0;
  for(const e of st.emo)if(e.i>emoSeen){if(!first)fly(e);emoSeen=e.i}
  const {emo,left,v,...rest}=st,k=JSON.stringify(rest);if(k===last&&scr=='room'&&app.firstChild)return;
  const moved=!first&&(k.replace(/"done".*/,'')!==last.replace(/"done".*/,''));last=k;
  const y=scrollY,was=take.ph,ph=st.phase+st.t;const same=ph===take.ph;take.ph=ph;if(!same)opk=null;
  const show=()=>{if(scr!='room'||!R)return;paintRoom();scrollTo(0,same?y:0);if(!same)focusHead()};
  if(scr=='room'){if(!same&&!first&&st.phase=='reveal'&&was=='guess'+st.t)count321(pl(st.s).a,()=>{show();if(R&&R.phase=='reveal')cheer(Object.values(R.log[0].g).includes(R.log[0].a))});else{if(!same){counting++;fx.className='';fx.innerHTML=''}show();if(!same&&!first&&st.phase=='end'){play('end');hearts(40)}
    // เตือนเมื่อถึงคิวเรา หรือมีคนเข้าห้อง
    if(!same&&!first&&(st.phase=='ask'&&pl(st.s).me||st.phase=='guess'&&st.players.some((p,i)=>p.me&&i!=st.s))){play('turn');if(!mute)navigator.vibrate?.(60)}
    else if(st.phase=='lobby'&&!first&&st.players.length>crowd)play('join')}
  crowd=st.players.length}
}
const focusHead=()=>{const h=app.querySelector('h1,h2');if(h){h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})}};
function fly(e){play('emo');const p=pl(e.p),d=document.createElement('div');d.className='fly';d.style.left=8+Math.random()*70+'vw';d.innerHTML=EMO[e.k]+`<small>${esc(p?p.name:'')}</small>`;document.body.append(d);setTimeout(()=>d.remove(),2600)}
setInterval(()=>{const b=el('tb');if(!b||!ends||!R)return;const s=Math.max(0,ends-Date.now());b.style.width=Math.min(100,s/(R.phase=='ask'?Math.max(R.time,60):R.time)/10)+'%';el('ts').textContent=Math.ceil(s/1000)},250);
const clock=()=>ends?`<div class="time"><div><i id="tb" style="width:100%"></i></div><b id="ts">${Math.ceil(Math.max(0,ends-Date.now())/1000)}</b></div>`:'';
const obar=()=>chip(R.t+1,R.total),oc=i=>CANDY[pl(i).a%6];
const emos=()=>`<div class="emo" role="group" aria-label="ส่งอารมณ์">${EMO.map((e,k)=>`<button data-do="oemo" data-k="${k}" aria-label="ส่ง ${e}">${e}</button>`).join('')}</div>`;
const crew=(f=()=>'')=>`<div class="crew">${R.players.map((p,i)=>`<div class="${p.on?'':'off'} ${R.done?.includes(i)?'ok':''}">${face(p.a,'a',!p.on?'sleepy':R.done?.includes(i)?'love':'think')}${esc(p.name)}<small>${f(p,i)||(p.on?'':'หลุดอยู่')}</small></div>`).join('')}</div>`;
const bopts=(o,d='opick')=>`<div class="opts">${o.map((t,k)=>`<button class="opt" style="--c:${COL[k]}" data-do="${d}" data-k="${k}" aria-pressed="${opk===k}"><b>${esc(t)}</b></button>`).join('')}</div>`;
const optOf=()=>op(R);
const ask=(q,n)=>esc(n==null?say(Q[q][1]).replace(/\{n\} ?/,'คุณ'):say(Q[q][1]).replace('{n}',()=>n));
const cover=(i,t)=>stage(oc(i),pl(i).a,'happy',`ส่งเครื่องให้ ${pn(i)}`,t,`<button class="go" data-do="ocover" data-k="${i}">พร้อมแล้ว</button>`,obar());
const waitDock=t=>dock(R.host?`<button class="go alt" data-do="oforce">${t}</button>`:'<p class="hint">รอเพื่อนๆ แป๊บนึงนะ</p>');

const phone=(a,c)=>`<svg viewBox="0 0 60 96" aria-hidden="true"><rect x="2" y="2" width="56" height="92" rx="13" fill="#3a1a5e"/><rect x="7" y="9" width="46" height="78" rx="8" fill="${c}"/><svg x="8" y="22" width="44" height="44" viewBox="0 0 100 100">${face(a).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg><rect x="16" y="72" width="28" height="8" rx="4" fill="#fff"/></svg>`;
const O={
menu:()=>`<div class="sky menu">${sndBtn()}<b class="cl c1"></b><b class="cl c2"></b><b class="cl c3"></b><div class="in top"><h1 class="logo" aria-label="รู้ใจกันแค่ไหน">${['a','b','c'].map(k=>`<span class="${k}" aria-hidden="true"><i>รู้ใจ</i><i>กัน</i><i>แค่</i><i>ไหน</i></span>`).join('')}</h1><img class="hs" src="/house.svg" alt="" width="804" height="780"></div></div>
<div class="ground"><div class="in"><p class="ribbon"><i>เกมทายใจ</i> เล่นได้ <b>2-10</b> คน</p>${room?`<button class="go" data-do="oback" style="margin-bottom:14px">กลับเข้าห้อง ${fmt(room)}</button>`:''}
<div class="modes"><button class="mode m1" data-do="ocreate"><span class="ph">${phone(0,'#86d6ff')}${phone(4,'#cdb2ff')}</span><b>เล่นหลายเครื่อง</b><small>สร้างห้อง ชวนเพื่อน</small></button><button class="mode m2" data-do="solo"><span class="ph">${phone(2,'#8fe8a8')}</span><b>เล่นเครื่องเดียว</b><small>ส่งมือถือต่อกัน</small></button></div>
<form class="join" id="jf"><input class="code" id="jc" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="มีเลขห้อง ใส่ตรงนี้" aria-label="เลขห้อง 6 หลัก"><button>เข้าห้อง</button></form>
${APP?'':'<button class="get" data-do="inst"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m-5-4 5 5 5-5M4 20h16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>ติดตั้งเกมลงมือถือ</button>'}
<p class="fine">ห้องจะลบเองภายใน 24 ชั่วโมง คำตอบเห็นเฉพาะคนในห้อง</p></div></div>`,
who:()=>`<div class="play" style="--page:#86d6ff"><div class="in"><p class="cap">${goal=='create'?'สร้างห้องใหม่':goal=='edit'?canAdd()?'แก้คนในเครื่องนี้':'แก้ชื่อของคุณ':`เข้าห้อง ${fmt(goal)}`}</p>
<h2>${canAdd()?'ใครเล่นที่เครื่องนี้':'คุณชื่ออะไร'}</h2><p>แตะตัวละครเพื่อเปลี่ยน${canAdd()?' ใช้เครื่องร่วมกันหลายคนก็ได้':''}</p>
${mine.map((p,i)=>`<div class="lp"><button class="av" data-do="oface" data-k="${i}" aria-label="เปลี่ยนตัวละครคนที่ ${i+1}">${face(p.a)}</button><input id="me${i}" maxlength="16" autocomplete="off" placeholder="ชื่อเล่น" aria-label="ชื่อคนที่ ${i+1}" value="${esc(p.name)}">${mine.length>1?`<button class="x" data-do="odel" data-k="${i}" aria-label="ลบคนที่ ${i+1}">ลบ</button>`:''}</div>`).join('')}
${canAdd()&&mine.length<10?'<button data-do="oadd" style="width:100%;margin-top:10px">+ เพิ่มคนในเครื่องนี้</button>':''}
<p id="werr" role="alert" style="margin-top:12px;font-weight:600">${esc(msg)}</p>
</div>${dock(`<button class="go" data-do="ogo">${goal=='create'?'สร้างห้อง':goal=='edit'?'บันทึก':'เข้าห้อง'}</button>`,BACK.replace('data-do="menu"','data-do="owback"'))}</div>`,
lobby:()=>`<div class="play" style="--page:#ffd02e"><div class="in">
<div class="ticket"><p>เลขห้อง</p><div class="num">${fmt(R.code)}</div><div class="qr" id="qr" hidden></div><p>คนใกล้ๆ สแกน QR คนไกลส่งลิงก์</p>
<div class="row"><a class="btn" href="https://line.me/R/msg/text/?${encodeURIComponent(`มาเล่น "รู้ใจกันแค่ไหน" กัน เลขห้อง ${R.code} ${xlink()}`)}" target="_blank" rel="noopener">ส่งทาง LINE</a><button data-do="oshare">${navigator.share?'แชร์ลิงก์':'คัดลอกลิงก์'}</button></div></div>
<h2 style="margin-top:20px">${R.host?'เล่นกับใครดี':`วง${mo().t}`}</h2>${R.host?modeBar(R.m,'omode'):''}<h2 style="margin-top:20px">อยู่ในห้องแล้ว ${R.players.length} คน</h2>
<div class="crew">${R.players.map(p=>`<div class="${p.on?'':'off'}">${face(p.a)}${esc(p.name)}<small>${[p.h?'หัวหน้าห้อง':'',p.me?'เครื่องนี้':'',p.on?'':'หลุดอยู่'].filter(Boolean).join(' · ')}</small>${R.host&&!p.me?`<button data-do="okick" data-k="${p.id}" aria-label="เอา ${esc(p.name)} ออก">เอาออก</button>`:''}</div>`).join('')}</div>
<button data-do="oedit" style="width:100%">${R.host||R.multi?'แก้ชื่อ หรือเพิ่มคนในเครื่องนี้':'แก้ชื่อของฉัน'}</button>
${R.host?`<div class="set"><h3>แต่ละคนตอบเรื่องตัวเองกี่ครั้ง</h3><div class="row">${[1,2,3].map(k=>`<button data-do="ocfg" data-k="rounds,${k}" aria-pressed="${R.rounds==k}">${k} ครั้ง</button>`).join('')}</div>
<h3>เวลาทายต่อข้อ</h3><div class="row">${[[30,'30 วินาที'],[60,'1 นาที'],[120,'2 นาที'],[0,'ไม่จับเวลา']].map(([k,t])=>`<button data-do="ocfg" data-k="time,${k}" aria-pressed="${R.time==k}">${t}</button>`).join('')}</div>
<h3>เครื่องที่เข้ามาจากลิงก์</h3><div class="row">${[[0,'เครื่องละ 1 คน'],[1,'หลายคนต่อเครื่อง']].map(([k,t])=>`<button data-do="ocfg" data-k="multi,${k}" aria-pressed="${+R.multi==k}">${t}</button>`).join('')}</div>
<h3>แนวคำถาม</h3><div class="row">${modeCats(R.m).map(c=>`<button data-do="ocat" data-k="${c[0]}" aria-pressed="${R.cats.includes(c[0])}">${c[1]}</button>`).join('')}<button data-do="ocat" data-k="*" style="flex-basis:100%">${R.cats.length==modeCats(R.m).length?'ล้างทั้งหมด แล้วเลือกเอง':'เลือกทุกแนว'}</button></div></div>
`:''}</div>${dock(R.host?`<button class="go" data-do="ostart" ${R.players.length<2||!R.cats.length?'disabled':''}>${R.players.length<2?'รออีกอย่างน้อย 1 คน':!R.cats.length?'เลือกแนวคำถามก่อน':`เริ่มเล่น ${R.players.length*R.rounds} ตา`}</button>`:`<p class="hint">รอ ${esc(R.players.find(p=>p.h)?.name||'หัวหน้าห้อง')} กดเริ่มเกม</p>`,BACK.replace('data-do="menu"','data-do="oleave"').replace('กลับหน้าแรก','ออกจากห้อง'))}</div>`,
ask:()=>{const s=R.s,m=myIdx();
  if(!pl(s).me)return `<div class="play" style="--page:${oc(s)}"><div class="in">${obar()}<div class="wait"><div class="spot">${face(pl(s).a,'a','think')}</div><h2>รอ ${pn(s)} แอบตอบ</h2><p>เดี๋ยวได้ทายพร้อมกันทุกคน</p>${clock()}</div>${emos()}</div>${waitDock('ข้ามตานี้')}</div>`;
  if(m.length>1&&!okd[`${R.t}a${s}`])return cover(s,'ตานี้ทุกคนจะทายใจคุณ แอบตอบคนเดียวนะ');
  if(pend?.ph=='ask'&&pend.t==R.t)return `<div class="play" style="--page:${oc(s)}"><div class="in">${obar()}<div class="wait"><div class="spot">${face(pl(s).a,'a','love')}</div><h2>กำลังส่งคำตอบ…</h2></div></div></div>`;
  return `<div class="play" style="--page:${oc(s)}"><div class="in">${obar()}<div class="who">${face(pl(s).a,'a','think')}<p>${pn(s)} ตอบตามจริง<br>อย่าให้ใครเห็น</p></div>${clock()}<h2>${ask(R.q)}</h2>${bopts(optOf())}<button class="txt" data-do="oswap">เปลี่ยนคำถาม</button></div>${dock(`<button class="go" data-do="oans" ${opk==null?'disabled':''}>ล็อกคำตอบ</button>`)}</div>`},
guess:()=>{const s=R.s,m=myIdx(),i=m.find(i=>i!=s&&!R.done.includes(i)&&!(pend?.ph=='guess'&&pend.t==R.t&&pend.x.p==i));
  if(i==null){const left=R.players.filter((p,j)=>j!=s&&!R.done.includes(j)).length;
    return `<div class="play" style="--page:${oc(s)}"><div class="in">${obar()}<div class="who">${face(pl(s).a,'a','think')}<p>${ask(R.q,pl(s).name)}</p></div><h2>${left?`รออีก ${left} คนทาย`:'กำลังเฉลย…'}</h2>${clock()}${crew((p,j)=>j==s?'เจ้าของคำตอบ':R.done.includes(j)?'ทายแล้ว':'กำลังคิด')}${emos()}</div>${waitDock('เฉลยเลย ไม่ต้องรอ')}</div>`}
  if(m.length>1&&!okd[`${R.t}g${i}`])return cover(i,`มาทายใจ ${pn(s)} กัน`);
  return `<div class="play" style="--page:${oc(i)}"><div class="in">${obar()}<div class="who">${face(pl(i).a,'a','think')}<p>${pn(i)} คิดว่า ${pn(s)}<br>เลือกข้อไหน</p></div>${clock()}<h2>${ask(R.q,pl(s).name)}</h2>${bopts(optOf())}</div>${dock(`<button class="go" data-do="oguess" data-k="${i}" ${opk==null?'disabled':''}>ทายข้อนี้</button>`)}</div>`},
reveal:()=>revealView(R.log[0],R.players,R.players.length-1,obar(),R.host?`<button class="go" data-do="onext">${R.t+1<R.total?'ตาต่อไป':'ดูผลของ'+mo().ours}</button>`:`<p class="hint">รอ ${esc(R.players.find(p=>p.h)?.name||'หัวหน้าห้อง')} กดไปต่อ</p>`,emos()),
end:()=>{ON=true;S={...S,v:'end',n:R.players.length,ps:R.players.map(p=>({name:p.name,a:p.a})),m:R.m,rounds:R.rounds,log:R.log};return V.end()}
};
const onEnd=()=>dock(R.host?'<button class="go" data-do="oagain">เล่นอีกรอบ</button>':'<p class="hint">รอหัวหน้าห้องเริ่มรอบใหม่</p>',BACK.replace('data-do="menu"','data-do="oleave"').replace('กลับหน้าแรก','ออกจากห้อง'));
function paintRoom(){M=R.m;
  if(!myIdx().length&&R.phase=='lobby'){goal='edit';scr='who';msg='เครื่องนี้ยังไม่มีคนเล่นในห้อง ใส่ชื่อแล้วกดบันทึก';show2();return}
  ON=R.phase=='end';app.innerHTML=O[R.phase]();tint();if(R.phase=='lobby')qr()}
function show2(){if(scr=='room'){paintRoom();return}app.innerHTML=O[scr]();tint();scrollTo(0,0);if(scr!='menu')focusHead()}
async function qr(){
  try{qrLib??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';s.integrity='sha384-8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k';s.crossOrigin='anonymous';s.onload=()=>ok(qrcode);s.onerror=no;document.head.append(s)});
    const f=await qrLib,b=el('qr');if(!b)return;const q=f(0,'M');q.addData(link());q.make();b.innerHTML=q.createSvgTag({scalable:true,margin:0});b.hidden=false}catch(e){qrLib=null}}
const readMe=()=>{mine.forEach((p,i)=>{const e=el('me'+i);if(e)p.name=e.value})};
const freeFace=()=>{const u=mine.map(p=>p.a);return A.findIndex((_,a)=>!u.includes(a))};
function enter(){scr='room';okd={};pend=null;opk=null;last='';history.state?.g?history.replaceState({g:1},'','/'):history.replaceState(null,'','/');guard();if(R)take.ph='';poll()}
function wantJoin(c){c=String(c).replace(/\D/g,'');if(c.length!=6){tell('เลขห้องมี 6 หลัก');return}goal=c;mine=mine.slice(0,1);msg='';scr='who';show2()}

const inPlay=()=>scr=='solo'?!['home','end'].includes(S.v):scr=='room'&&R&&['ask','guess','reveal'].includes(R.phase);
const guard=()=>{if(!history.state?.g)history.pushState({g:1},'','/')};
const soloSheet=D.sheet;
Object.assign(D,{
menu:()=>{scr='menu';ON=false;show2()},
sheet:()=>scr=='room'?openSheet(R.players.map((p,i)=>`<div>${face(p.a)}${esc(p.name)}<br>${heart} ${R.sc[i]}</div>`).join(''),'oleaveYes','ออกจากห้อง'):soloSheet(),
solo:()=>{ON=false;scr='solo';start();scrollTo(0,0);guard()},
ocreate:()=>{goal='create';msg='';scr='who';show2();guard()},
owback:()=>{readMe();if(goal=='edit'&&myIdx().length){scr='room';last='';poll();show2()}else if(goal=='edit'){D.oleaveYes()}else D.menu()},
oback:()=>{R=null;app.innerHTML='<div class="in"><h2>กำลังกลับเข้าห้อง…</h2></div>';enter()},
oadd:()=>{readMe();mine.push({name:'',a:freeFace()});show2();el('me'+(mine.length-1)).focus()},
odel:k=>{readMe();mine.splice(k,1);show2()},
oface:k=>{readMe();dlg.innerHTML=`<div class="ask" role="dialog" aria-modal="true" aria-labelledby="fh"><div><h3 id="fh">เลือกตัวละคร</h3><div class="pick">${A.map((_,a)=>`<button data-do="osetface" data-k="${k},${a}" aria-pressed="${mine[k].a==a}" aria-label="${KIND[a]}">${face(a)}<small>${KIND[a]}</small></button>`).join('')}</div><div class="row"><button data-do="stay" style="background:var(--soft);color:inherit">ปิด</button></div></div></div>`},
osetface:v=>{const [k,a]=v.split(',').map(Number),w=mine.find(p=>p.a==a);if(w)w.a=mine[k].a;mine[k].a=a;dlg.innerHTML='';show2()},
ogo:async()=>{readMe();if(mine.some(p=>!p.name.trim())){msg='ใส่ชื่อให้ครบทุกคนก่อนนะ';el('werr').textContent=msg;return}
  keepMe();const b=app.querySelector('.go');b.disabled=true;const old=room;
  try{if(goal!='create'&&goal!='edit')room=goal;const j=await api(goal=='create'?'create':goal=='edit'?'players':'join',{players:mine});
    if(goal!='edit'){R=null;emoSeen=0}setRoom(j.st.code);scr='room';okd={};pend=null;opk=null;last='';take.ph='';take(j.st);history.state?.g?history.replaceState({g:1},'','/'):history.replaceState(null,'','/');guard();clearTimeout(timer);timer=setTimeout(poll,1500)}
  catch(e){if(goal!='edit')room=old;const m=e.known?e.message:'ต่อเน็ตไม่ได้ ลองอีกครั้ง';msg='';const w=el('werr');if(w)w.textContent=m;b.disabled=false}},
oedit:()=>{const m=R.players.filter(p=>p.me);mine=m.map(p=>({name:p.name,a:p.a}));goal='edit';msg='';scr='who';show2()},
oshare:async()=>{const t={title:'รู้ใจกันแค่ไหน',text:`มาเล่นรู้ใจกันแค่ไหน เลขห้อง ${R.code}`,url:xlink()};if(navigator.share){navigator.share(t).catch(()=>{});return}try{await navigator.clipboard.writeText(link());tell('คัดลอกลิงก์แล้ว')}catch(e){tell(link())}},
okick:k=>act('kick',{id:+k}),
ocfg:v=>{const [k,x]=v.split(',');act('cfg',{[k]:+x})},
ocat:k=>act('cfg',{cats:k=='*'?(R.cats.length==modeCats(R.m).length?[]:modeCats(R.m).map(c=>c[0])):R.cats.includes(k)?R.cats.filter(c=>c!=k):[...R.cats,k]}),
ostart:()=>act('start'),
omode:k=>act('cfg',{m:k}),
ocover:k=>{okd[`${R.t}${R.phase=='ask'?'a':'g'}${k}`]=1;opk=null;paintRoom();scrollTo(0,0)},
opick:k=>{opk=+k;app.querySelectorAll('.opt').forEach((b,i)=>b.setAttribute('aria-pressed',i==opk));app.querySelector('.go').disabled=false},
oswap:()=>{opk=null;act('swap',{t:R.t})},
oans:()=>{if(opk==null)return;const x={t:R.t,q:R.q,k:opk};opk=null;pend={op:'ans',ph:'ask',t:R.t,x,at:Date.now()};paintRoom();act('ans',x)},
oguess:k=>{if(opk==null)return;const x={t:R.t,p:+k,k:opk};opk=null;pend={op:'guess',ph:'guess',t:R.t,x,at:Date.now()};paintRoom();scrollTo(0,0);act('guess',x)},
oforce:()=>act('force',{t:R.t}),onext:()=>act('next',{t:R.t}),oagain:()=>act('again'),
oemo:k=>{const m=myIdx();if(m.length)act('emo',{p:m[0],k:+k},true)},
oleave:()=>{dlg.innerHTML=`<div class="ask" role="dialog" aria-modal="true" aria-labelledby="qh"><div><h3 id="qh">ออกจากห้องไหม</h3><p>${R.phase=='lobby'||R.phase=='end'?'กลับเข้ามาใหม่ได้ด้วยเลขห้องเดิม':'เกมยังไม่จบ ถ้าออกแล้วจะกลับเข้าตานี้ไม่ได้'}</p><div class="row"><button data-do="stay">อยู่ต่อ</button><button data-do="oleaveYes">ออก</button></div></div></div>`;dlg.querySelector('button').focus()},
oleaveYes:()=>{dlg.innerHTML='';api('leave').catch(()=>{});leaveLocal()},
inst:()=>{if(inst){inst.prompt();inst=null;return}
  const i=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    share=i('M12 15V3m-4 4 4-4 4 4M7 11H5v10h14V11h-2'),plus=i('M4 4h16v16H4zM12 8v8m-4-4h8'),dots='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5h.01M12 12h.01M12 19.5h.01" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>',ok=i('M4 13l5 5L20 6'),out=i('M14 4h6v6m0-6-9 9M10 5H4v15h15v-6');
  let h='ติดตั้งเกมลงมือถือ',s,b='';
  if(INAPP){h=`เปิดนอก ${INAPP} ก่อนนะ`;s=[[out,IOS&&INAPP!='LINE'?'กดเมนูมุมจอ แล้วเลือก "เปิดใน Safari" หรือ "เปิดในเบราว์เซอร์"':'กดปุ่มข้างล่าง เกมจะเปิดในเบราว์เซอร์'],[plus,'แล้วกดปุ่มติดตั้งเกมอีกครั้ง']];
    if(!IOS||INAPP=='LINE')b=`<a class="btn go" href="${INAPP=='LINE'?location.origin+'/?openExternalBrowser=1':`intent://${location.host}/#Intent;scheme=https;package=com.android.chrome;end`}">เปิดในเบราว์เซอร์</a>`}
  else if(IOS)s=[[share,'กดปุ่มแชร์ (ถ้าไม่เห็น ให้กด ⋯ ก่อน)'],[plus,'เลื่อนหา "เพิ่มไปยังหน้าจอโฮม"'],[ok,'กด "เพิ่ม" ไอคอนเกมจะอยู่บนหน้าจอ']];
  else s=[[dots,'กดเมนู ⋮ มุมบนขวาของ Chrome'],[plus,'เลือก "ติดตั้งแอป" หรือ "เพิ่มลงในหน้าจอหลัก"'],[ok,'กด "ติดตั้ง" ไอคอนเกมจะอยู่บนหน้าจอ']];
  dlg.innerHTML=`<div class="ask" role="dialog" aria-modal="true" aria-labelledby="ih"><div><h3 id="ih">${h}</h3><ol class="steps">${s.map(([a,t])=>`<li>${a}<span>${t}</span></li>`).join('')}</ol><p class="fine">ไม่ต้องโหลดจากสโตร์ กินที่น้อยมาก</p><div class="row col">${b}<button data-do="stay">ปิด</button></div></div></div>`;dlg.querySelector('.row>*').focus()}
});
// ปัดย้อนกลับโดยไม่ตั้งใจ จะไม่หลุดจากเกม
addEventListener('popstate',()=>{if(dlg.firstChild&&!inPlay()){dlg.innerHTML='';guard();return}
  if(inPlay()){guard();if(!dlg.firstChild)D.sheet()}else if(scr=='room'){guard();D.oleave()}else if(scr!='menu'){if(scr=='who')D.owback();else D.menu()}});
document.addEventListener('submit',e=>{if(e.target.id=='jf'){e.preventDefault();wantJoin(el('jc').value)}});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e});
addEventListener('appinstalled',()=>{inst=null;tell('ติดตั้งแล้ว เปิดจากไอคอนบนหน้าจอได้เลย')});
if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('/sw.js').catch(()=>{});
{const c=new URLSearchParams(location.search).get('r'),old=store.get('rujai-room');if(/^\d{6}$/.test(old||''))room=old;
  if(c&&c!==room)wantJoin(c);else if(c&&room)D.oback();else show2()}

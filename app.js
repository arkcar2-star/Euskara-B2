/* EUSKARA B2 – ZURE BIDEA · app.js
   Sin dependencias. Estado en localStorage; audios en IndexedDB. */
(function(){
'use strict';
const D = window.DATA;
Object.assign(D.tags, {irakurmena:'Comprensión lectora', entzumena:'Comprensión auditiva', hiztegia:'Vocabulario'});
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY = 864e5;
const today = (d=new Date()) => { const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4); return z.toISOString().slice(0,10); };
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const pct = (a,b) => b ? Math.round(a/b*100) : 0;

/* ---------- STORAGE ---------- */
const KEY='eb2_state_v1'; let mem=null;
const store = {
  get(){ try{ return JSON.parse(localStorage.getItem(KEY)); }catch(e){ return mem; } },
  set(v){ try{ localStorage.setItem(KEY, JSON.stringify(v)); }catch(e){ mem=v; } }
};
const fresh = () => ({ v:1, created:Date.now(), settings:{theme:'auto',hearts:false,goal:50,rate:.9},
  xp:0, days:{}, items:{}, tags:{}, errors:{}, units:{}, vocab:{}, diag:{}, unlocked:0,
  writings:{}, speak:{}, sims:[], badges:{}, done:{} });
let S = Object.assign(fresh(), store.get() || {});
let saveT; const save = () => { clearTimeout(saveT); saveT=setTimeout(()=>store.set(S),150); };
const dayRec = (k=today()) => (S.days[k] ||= {xp:0, sec:0, n:0, speak:0, review:0});

/* IndexedDB para audios (grabaciones y audios propios) */
const idb = {
  db:null,
  open(){ return new Promise((res)=>{ if(this.db) return res(this.db); try{ const r=indexedDB.open('eb2_audio',1);
    r.onupgradeneeded=()=>r.result.createObjectStore('a'); r.onsuccess=()=>{this.db=r.result;res(this.db)}; r.onerror=()=>res(null);}catch(e){res(null)} }); },
  async put(k,v){ const db=await this.open(); if(!db) return false; return new Promise(r=>{const t=db.transaction('a','readwrite');t.objectStore('a').put(v,k);t.oncomplete=()=>r(true);t.onerror=()=>r(false);}); },
  async get(k){ const db=await this.open(); if(!db) return null; return new Promise(r=>{const q=db.transaction('a').objectStore('a').get(k);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null);}); }
};

/* ---------- THEME ---------- */
const HOST_THEME=document.documentElement.dataset.theme||'';
function applyTheme(){ const t=S.settings.theme; const dark = t==='dark' || (t==='auto' && (HOST_THEME ? HOST_THEME==='dark' : matchMedia('(prefers-color-scheme: dark)').matches));
  document.documentElement.dataset.theme = dark?'dark':'light';
  const m=document.querySelector('meta[name=theme-color]'); if(m) m.content = dark?'#0D1014':'#F4F5F2'; }
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

/* ---------- REGISTRO DE ÍTEMS ---------- */
const ITEMS = {};
D.grammar.forEach(g => g.ex.forEach((e,i)=> ITEMS[`${g.id}.${i}`] = {...e, src:g.id}));
D.diagnostics.forEach(d => d.items.forEach((e,i)=> ITEMS[`${d.id}.${i}`] = {...e, src:d.id}));
D.reading.forEach(r => r.q.forEach((e,i)=> ITEMS[`${r.id}.q${i}`] = {t:'mc', ...e, tag:'irakurmena', src:r.id}));
D.listening.forEach(l => l.q.forEach((e,i)=> ITEMS[`${l.id}.q${i}`] = {...e, tag:'entzumena', src:l.id, ex:e.ex||'Revisa la transcripción.'}));
D.vocab.forEach(v => v.words.forEach((w,j)=>{
  const others = shuffle(v.words.filter(x=>x!==w)).slice(0,3).map(x=>x[1]);
  const o = shuffle([w[1],...others]);
  ITEMS[`${v.id}.w${j}.mc`] = {t:'mc', q:`«${w[0]}» significa…`, o, a:o.indexOf(w[1]), tag:'hiztegia', src:v.id, ex:`${w[0]} = ${w[1]}. ${w[2]}`};
  ITEMS[`${v.id}.w${j}.in`] = {t:'in', q:`Escribe en euskera: «${w[1]}»`, a:[w[0], ...(w[4]?[w[4]]:[])], tag:'hiztegia', src:v.id, ex:`${w[0]} — ${w[2]} (${w[3]})`};
}));

/* ---------- RUTA ---------- */
const LEVELS = [
  {eu:'A2 berreskurapena', es:'Recuperación A2', lab:'A2', nodes:['g:g1','v:v1','g:g2','v:v2','g:g4','r:r1','l:l1']},
  {eu:'B1 finkatzea', es:'Consolidación B1', lab:'B1', nodes:['g:g3','v:v3','v:v4','g:g7','r:r2','l:l2','s:s1','w:w1']},
  {eu:'B1 aurreratua', es:'B1 avanzado', lab:'B1+', nodes:['g:g5','g:g8','v:v5','v:v6','v:v10','r:r3','l:l3','w:w2','s:s2']},
  {eu:'B2 prestaketa', es:'Preparación B2', lab:'B2', nodes:['g:g6','g:g9','g:g10','v:v7','v:v8','v:v9','r:r4','r:r5','l:l4','l:l5','w:w3','w:w4','w:w5','s:s3','s:s4','s:s5']},
  {eu:'Simulakroak', es:'Simulacros', lab:'B2', nodes:['sim:sim1']}
];
const find = (type,id) => ({g:D.grammar,v:D.vocab,r:D.reading,l:D.listening,w:D.writing,s:D.speaking}[type]||[]).find(x=>x.id===id) || (type==='sim'?D.sim:null);
const nodeInfo = key => { const [t,id]=key.split(':'); const o=find(t,id);
  const ico={g:'📐',v:'🗂️',r:'📖',l:'🎧',w:'✍️',s:'🗣️',sim:'🏁'}[t];
  const kind={g:'Gramatika',v:'Hiztegia',r:'Irakurmena',l:'Entzumena',w:'Idazmena',s:'Mintzamena',sim:'Simulakroa'}[t];
  const route={g:'grammar',v:'vocab',r:'read',l:'listen',w:'write',s:'speak',sim:'sim'}[t];
  return {t,id,o,ico,kind,title:o.eu,route:`#${route}-${id}`}; };
const levelOf = key => LEVELS.findIndex(L=>L.nodes.includes(key));
function nodeDone(key){ const [t,id]=key.split(':'); const u=S.units[id];
  if(t==='g'||t==='v') return !!(u && u.best>=.7);
  if(t==='r'||t==='l') return !!(u && u.best>=.6);
  if(t==='w') return !!(S.writings[id] && S.writings[id].submitted);
  if(t==='s') return !!(S.speak[id] && S.speak[id].done);
  if(t==='sim') return S.sims.length>0;
  return false; }
function nodeUnlocked(key){ const li=levelOf(key); if(li<0) return true; if(li>S.unlocked) return false;
  const nodes=LEVELS[li].nodes, i=nodes.indexOf(key); return i===0 || nodeDone(key) || nodeDone(nodes[i-1]); }
function levelGate(li){ // condiciones para pasar del nivel li al siguiente
  const L=LEVELS[li]; const core=L.nodes.filter(k=>/^[gv]:/.test(k));
  const allDone=L.nodes.every(nodeDone);
  const avg = core.length ? core.reduce((s,k)=>s+((S.units[k.split(':')[1]]||{}).best||0),0)/core.length : 1;
  const tagsHere=[...new Set(core.filter(k=>k[0]==='g').flatMap(k=>find('g',k.split(':')[1]).ex.map(e=>e.tag)))];
  let pc=0,pw=0; tagsHere.forEach(t=>{const x=S.tags[t]; if(x){pc+=x.pc;pw+=x.pw;}});
  const prod = pc+pw ? pc/(pc+pw) : (tagsHere.length?0:1);
  const pend = Object.values(S.errors).filter(e=>!e.fixed && (tagsHere.includes(e.tag) || core.some(k=>e.src===k.split(':')[1]))).length;
  const ok = allDone && avg>=.8 && prod>=.7 && pend<=5;
  return {allDone, avg, prod, pend, ok};
}
function checkLevelUp(){ let up=false; while(S.unlocked < LEVELS.length-1 && levelGate(S.unlocked).ok){ S.unlocked++; up=true; }
  if(up){ toast(`🎉 Nivel desbloqueado: ${LEVELS[S.unlocked].es}`); save(); } }
const estLevel = () => { const d1=S.diag.d1?.score, d2=S.diag.d2?.score;
  const base=['A2','B1','B1+','B2 (prestaketa)','B2 (simulakroak)'][S.unlocked];
  if(d1==null) return 'Sin evaluar'; if(S.unlocked===0) return d1>=.6?'A2+':'A2'; return base; };

/* ---------- SRS + ERRORES + XP ---------- */
const INTERVALS=[0, 1, 3, 7, 16, 35]; // días
const norm = s => String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()
  .replace(/[«»"“”'’.,;:!?¿¡()]/g,' ').replace(/-/g,' ').replace(/\s+/g,' ').trim();
function isCorrect(ex, ans, mode){ mode=mode||ex.t;
  if(mode==='mc') return ans===ex.a;
  const acc = mode==='in' && ex.t==='mc' ? [ex.o[ex.a]] : ex.a;
  return acc.some(a=>norm(a)===norm(ans)); }
function correctText(ex, mode){ mode=mode||ex.t; if(ex.t==='mc') return ex.o[ex.a]; return ex.a[0] + (ex.a.length>1 && mode==='in' ? `  (también: ${ex.a.slice(1).join(' / ')})` : ''); }
function record(id, ex, ok, userAns, mode, xpGain){
  mode=mode||ex.t; const prod = mode!=='mc';
  const it = S.items[id] ||= {box:0,due:0,c:0,w:0};
  if(ok){ it.c++; it.box=Math.min(5,it.box+1); } else { it.w++; it.box=0; }
  it.due = Date.now() + INTERVALS[it.box]*DAY - (ok?0:1); it.last=Date.now();
  const tg = S.tags[ex.tag] ||= {c:0,w:0,pc:0,pw:0,recent:[]};
  if(prod){ ok?tg.pc++:tg.pw++; } else { ok?tg.c++:tg.w++; }
  tg.recent.push(ok?1:0); if(tg.recent.length>12) tg.recent.shift();
  const er = S.errors[id];
  if(!ok){
    const ua = mode==='mc' ? (ex.o[userAns] ?? '(sin respuesta)') : userAns;
    if(er){ er.count++; er.last=Date.now(); er.fixed=false; er.streak=0; if(!er.user.includes(ua)) er.user.push(ua); er.user=er.user.slice(-4); }
    else S.errors[id]={q:ex.q, user:[ua], correct:correctText(ex), ex:ex.ex||'', tag:ex.tag, src:ex.src, first:Date.now(), last:Date.now(), count:1, streak:0, fixed:false};
  } else if(er && !er.fixed){ er.streak=(er.streak||0)+1; if(er.streak>=2 && (prod || ex.t==='mc')){ er.fixed=true; er.fixedAt=Date.now(); S.done.fixed=(S.done.fixed||0)+1; } }
  if(ok && xpGain) addXP(xpGain);
  dayRec().n++;
  save();
}
function addXP(n){ S.xp+=n; dayRec().xp+=n; save(); }
const xpLevel = () => Math.floor(Math.sqrt(S.xp/60))+1;
const xpForLevel = l => 60*(l-1)*(l-1);
function streak(){ let n=0, d=new Date(); if(!(S.days[today(d)]?.xp)) d=new Date(d-DAY);
  while(S.days[today(d)]?.xp>0){ n++; d=new Date(d-DAY); } return n; }
function mastered(tag){ const t=S.tags[tag]; if(!t) return false; const r=t.recent;
  return t.pc>=4 && r.length>=6 && r.reduce((a,b)=>a+b,0)/r.length>=.8; }
function dueItems(){ const now=Date.now();
  const ids = Object.keys(S.items).filter(id=>ITEMS[id] && S.items[id].due<=now);
  const errs = Object.keys(S.errors).filter(id=>ITEMS[id] && !S.errors[id].fixed);
  const set=[...new Set([...errs, ...ids])];
  set.sort((a,b)=>((S.errors[b]?.count||0)-(S.errors[a]?.count||0)) || (S.items[a]?.box||0)-(S.items[b]?.box||0));
  return set; }
// Convertir opción múltiple en producción (escribir sin opciones) cuando sea posible
function prodMode(ex){ if(ex.t!=='mc') return ex.t; const c=ex.o[ex.a]; return (/___/.test(ex.q) && c.split(/\s+/).length<=3) ? 'in' : 'mc'; }

/* ---------- INSIGNIAS ---------- */
const BADGES = [
  {id:'first', e:'🌱', n:'Lehen urratsa', d:'Primera lección', t:()=>Object.keys(S.units).length>0},
  {id:'diag', e:'🧭', n:'Abiapuntua', d:'Diagnóstico hecho', t:()=>!!S.diag.d1},
  {id:'s3', e:'🔥', n:'3 egun', d:'Racha de 3 días', t:()=>streak()>=3},
  {id:'s7', e:'⚡', n:'Astea', d:'Racha de 7 días', t:()=>streak()>=7},
  {id:'s30', e:'🏔️', n:'Hilabetea', d:'Racha de 30 días', t:()=>streak()>=30},
  {id:'x500', e:'⭐', n:'500 XP', d:'500 XP acumulados', t:()=>S.xp>=500},
  {id:'x2000', e:'🌟', n:'2000 XP', d:'2000 XP acumulados', t:()=>S.xp>=2000},
  {id:'fix10', e:'🛠️', n:'Akats-ehiztaria', d:'10 errores corregidos', t:()=>(S.done.fixed||0)>=10},
  {id:'write', e:'✍️', n:'Idazlea', d:'Primera redacción', t:()=>Object.values(S.writings).some(w=>w.submitted)},
  {id:'speak', e:'🎙️', n:'Hiztuna', d:'10 prácticas orales', t:()=>(S.done.speak||0)>=10},
  {id:'nnk', e:'🧩', n:'NOR-NORI-NORK', d:'Dominar NOR-NORI-NORK', t:()=>mastered('nnk')},
  {id:'hip', e:'🔮', n:'Baldintzak', d:'Dominar el condicional hipotético', t:()=>mastered('bald_hip')},
  {id:'b1', e:'🥈', n:'B1', d:'Desbloquear B1', t:()=>S.unlocked>=1},
  {id:'b2', e:'🥇', n:'B2 bidean', d:'Desbloquear preparación B2', t:()=>S.unlocked>=3},
  {id:'sim', e:'🏁', n:'Simulakroa', d:'Primer simulacro completo', t:()=>S.sims.length>0}
];
function checkBadges(){ BADGES.forEach(b=>{ if(!S.badges[b.id] && b.t()){ S.badges[b.id]=Date.now(); toast(`${b.e} Insignia: ${b.n}`); } }); save(); }

/* ---------- UI HELPERS ---------- */
function ask(msg, yes, okLabel='Sí'){ document.querySelector('.modal')?.remove(); const m=document.createElement('div'); m.className='modal';
  m.innerHTML=`<div class="card pop"><p style="font-weight:650">${esc(msg)}</p><div class="grid2" style="margin-top:14px"><button class="btn sec" data-n>Cancelar</button><button class="btn" data-y>${esc(okLabel)}</button></div></div>`;
  m.querySelector('[data-n]').onclick=()=>m.remove(); m.querySelector('[data-y]').onclick=()=>{m.remove(); yes();}; document.body.appendChild(m); }
function sheet(html){ document.querySelector('.modal')?.remove(); const m=document.createElement('div'); m.className='modal'; m.innerHTML=`<div class="card pop" style="max-height:80vh;overflow:auto">${html}<button class="btn sec" style="margin-top:12px" onclick="this.closest('.modal').remove()">Cerrar</button></div>`; document.body.appendChild(m); return m; }
let toastT; function toast(msg){ document.querySelector('.toast')?.remove(); const t=document.createElement('div'); t.className='toast'; t.textContent=msg; document.body.appendChild(t); clearTimeout(toastT); toastT=setTimeout(()=>t.remove(),2600); }
const back = (href='#home', label='') => `<div class="top"><a class="icon-btn" href="${href}" aria-label="Atrás">‹</a><div class="tiny">${esc(label)}</div><span style="width:40px"></span></div>`;
const gapQ = q => esc(q).replace(/___/g,'<span class="gap"></span>');
const ring = (p,label) => `<div class="ring" style="--p:${p}"><span>${label??p+'%'}</span></div>`;

/* ---------- VOZ (TTS) ---------- */
let euVoice=null;
function loadVoices(){ try{ const v=speechSynthesis.getVoices(); euVoice = v.find(x=>/^eu([-_]|$)/i.test(x.lang)) || null; }catch(e){ euVoice=null; } }
if('speechSynthesis' in window){ loadVoices(); speechSynthesis.onvoiceschanged=loadVoices; }
function say(text){ if(!euVoice){ toast('Este dispositivo no tiene voz en euskera. Usa un audio propio o la transcripción.'); return false; }
  speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text); u.voice=euVoice; u.lang=euVoice.lang; u.rate=S.settings.rate; speechSynthesis.speak(u); return true; }
const sayBtn = t => euVoice ? `<button class="icon-btn" onclick='A.say(${JSON.stringify(t).replace(/'/g,"&#39;")})' aria-label="Escuchar">🔊</button>` : '';

/* =========================================================
   PANTALLAS
   ========================================================= */
const V = {};

V.home = () => {
  const d=dayRec(), st=streak(), goal=S.settings.goal, lv=xpLevel();
  const nextNode = LEVELS.slice(0,S.unlocked+1).flatMap(L=>L.nodes).find(k=>nodeUnlocked(k)&&!nodeDone(k));
  const nn = nextNode && nodeInfo(nextNode);
  const due = dueItems().length, errs=Object.values(S.errors).filter(e=>!e.fixed).length;
  const totalNodes = LEVELS.flatMap(L=>L.nodes).length, doneNodes=LEVELS.flatMap(L=>L.nodes).filter(nodeDone).length;
  const weekXP = [...Array(7)].map((_,i)=>S.days[today(new Date(Date.now()-(6-i)*DAY))]?.xp||0).reduce((a,b)=>a+b,0);
  const minutes = Math.round(Object.values(S.days).reduce((a,b)=>a+(b.sec||0),0)/60);
  const q = D.quickQuestions[new Date().getDate()%D.quickQuestions.length];
  return `
  <div class="top"><div><div class="tiny">Nire ikasketa</div><h1>Kaixo! 👋</h1></div>
    <div class="row"><span class="pill">🔥 ${st}</span><span class="pill">⭐ ${S.xp}</span></div></div>
  <div class="stack fade">
  ${!S.diag.d1 ? `<div class="card hero"><div class="tiny" style="color:#fff">Lehen urratsa</div><h2 style="margin:4px 0">Empieza con el diagnóstico</h2>
    <p class="muted">15 preguntas para saber desde dónde partes. No damos por hecho un B1.</p><button class="btn sec" onclick="location.hash='#diag-d1'">Hasi diagnostikoa</button></div>` : ''}
  <div class="card ${S.diag.d1?'hero':''}">
    <div class="row between"><div><div class="tiny" ${S.diag.d1?'style="color:#fff"':''}>Maila estimatua</div><h2>${esc(estLevel())} → B2</h2></div>${ring(pct(doneNodes,totalNodes))}</div>
    <div style="margin-top:12px" class="bar"><i style="width:${pct(doneNodes,totalNodes)}%"></i></div>
    <p class="small ${S.diag.d1?'muted':'muted'}">${doneNodes}/${totalNodes} lecciones · Nivel de la ruta: ${LEVELS[S.unlocked].es}</p>
  </div>
  <div class="card"><div class="row between"><h3>Gaurko helburuak</h3><span class="small muted">${d.xp}/${goal} XP</span></div>
    <div class="bar" style="margin:10px 0"><i style="width:${Math.min(100,pct(d.xp,goal))}%"></i></div>
    <div class="list">
      <div class="item"><span>${d.xp>=goal?'✅':'⬜'}</span><span>Conseguir ${goal} XP</span></div>
      <div class="item"><span>${d.speak?'✅':'⬜'}</span><span>Practicar expresión oral</span></div>
      <div class="item"><span>${d.review?'✅':'⬜'}</span><span>Hacer un repaso (errepasoa)</span></div>
    </div></div>
  ${nn ? `<div class="card tap" onclick="location.hash='${nn.route}'"><div class="tiny">Gomendatutako ikasgaia</div>
    <div class="row" style="margin-top:8px"><div class="ico">${nn.ico}</div><div style="flex:1"><div class="eu">${esc(nn.title)}</div><div class="small muted">${nn.kind} · ${esc(nn.o.es)}</div></div><span>›</span></div></div>`:''}
  <div class="grid2">
    <div class="card tap" onclick="location.hash='#review'"><div class="ico">🔁</div><h3 style="margin-top:8px">Errepasoa</h3><div class="small muted">${due} pendientes</div></div>
    <div class="card tap" onclick="location.hash='#errors'"><div class="ico" style="background:var(--badSoft)">🎯</div><h3 style="margin-top:8px">Nire akatsak</h3><div class="small muted">${errs} sin corregir</div></div>
  </div>
  <div class="card tap" onclick="location.hash='#quick'"><div class="tiny">Gaurko galdera · Mintzamena</div>
    <p class="eu" style="font-size:18px;margin:6px 0">«${esc(q)}»</p><div class="small muted">Responde en voz alta 60 s. Grábate y escúchate.</div></div>
  <div class="grid3">
    <div class="card stat"><b>Lv ${lv}</b><span>Nivel XP</span></div>
    <div class="card stat"><b>${weekXP}</b><span>XP semana</span></div>
    <div class="card stat"><b>${minutes}′</b><span>Estudio</span></div>
  </div>
  </div>`;
};

V.path = () => {
  const lv = LEVELS.map((L,li)=>{
    const unlocked = li<=S.unlocked; const g = levelGate(li);
    const nodes = L.nodes.map(k=>{ const n=nodeInfo(k), done=nodeDone(k), un=unlocked&&nodeUnlocked(k);
      const cur = un && !done; const u=S.units[n.id];
      return `<div class="node ${done?'done':''} ${cur?'cur':''} ${un?'':'locked'}" onclick="${un?`location.hash='${n.route}'`:`A.toast('🔒 Completa la lección anterior')`}">
        <span class="dot"></span><div class="ico" style="width:38px;height:38px">${un?n.ico:'🔒'}</div>
        <div style="flex:1;min-width:0"><div class="eu small" style="font-size:15px">${esc(n.title)}</div><div class="small muted">${n.kind}${u&&u.best!=null?` · ${Math.round(u.best*100)}%`:''}</div></div>${done?'✅':''}</div>`; }).join('');
    const gate = li<LEVELS.length-1 && li===S.unlocked ? `<div class="card flat small" style="margin-top:8px"><b>Para desbloquear el siguiente nivel:</b>
      <div>${g.allDone?'✅':'⬜'} Completar todas las lecciones</div><div>${g.avg>=.8?'✅':'⬜'} Media en gramática/vocabulario ≥ 80% (ahora ${Math.round(g.avg*100)}%)</div>
      <div>${g.prod>=.7?'✅':'⬜'} Acierto escribiendo sin opciones ≥ 70% (ahora ${Math.round(g.prod*100)}%)</div>
      <div>${g.pend<=5?'✅':'⬜'} Máximo 5 errores pendientes de este nivel (ahora ${g.pend})</div></div>`:'';
    return `<div class="level-h ${unlocked?'':'locked'}"><span class="n">${li+1}</span><div><h3>${L.es}</h3><div class="small muted eu">${L.eu}</div></div></div>
      <div class="path">${nodes}</div>${gate}`; }).join('');
  return `<div class="top"><div><div class="tiny">Ikasbidea</div><h1>Ruta</h1></div><span class="pill">${esc(estLevel())}</span></div>
  <div class="card flat"><div class="row between"><div><h3>Diagnostikoak</h3><div class="small muted">Te sitúan en la ruta. Puedes repetirlos.</div></div></div>
    <div class="grid2" style="margin-top:10px">${D.diagnostics.map(d=>`<button class="btn sec sm" style="width:100%" onclick="location.hash='#diag-${d.id}'">${d.id.toUpperCase()} ${S.diag[d.id]?`· ${Math.round(S.diag[d.id].score*100)}%`:''}</button>`).join('')}</div></div>
  ${lv}`;
};

V.practice = () => {
  const sec = (h,e,s,c) => `<div class="card tap" onclick="location.hash='${h}'"><div class="row"><div class="ico">${e}</div><div style="flex:1"><h3>${s}</h3><div class="small muted">${c}</div></div><span>›</span></div></div>`;
  return `<div class="top"><div><div class="tiny">Praktika</div><h1>Practicar</h1></div></div><div class="stack fade">
  ${sec('#speakhub','🗣️','Mintzamena','Expresión oral · prioritaria')}
  ${sec('#grammarhub','📐','Gramatika','10 unidades con explicación y ejercicios')}
  ${sec('#vocabhub','🗂️','Hiztegia','Tarjetas con repetición espaciada')}
  ${sec('#readhub','📖','Irakurmena','Comprensión lectora')}
  ${sec('#listenhub','🎧','Entzumena','Comprensión auditiva')}
  ${sec('#writehub','✍️','Idazmena','Expresión escrita con rúbrica')}
  ${sec('#sim-sim1','🏁','Simulakroa B2','Examen completo de entrenamiento')}
  ${sec('#review','🔁','Errepasoa','Repaso espaciado de lo que fallas')}
  </div>`;
};

const hubList = (arr, type, route) => arr.map(o=>{ const key=`${type}:${o.id}`; const un=nodeUnlocked(key); const u=S.units[o.id]; const done=nodeDone(key);
  return `<div class="item ${un?'':'locked'}" style="cursor:pointer" onclick="${un?`location.hash='#${route}-${o.id}'`:`A.toast('🔒 Se desbloquea en la ruta (${LEVELS[levelOf(key)]?.es||''})')`}">
    <div class="ico">${un?(done?'✅':'•'):'🔒'}</div><div style="flex:1"><div class="eu">${esc(o.eu)}</div><div class="small muted">${esc(o.es)} · ${o.lvl}${u&&u.best!=null?` · ${Math.round(u.best*100)}%`:''}</div></div><span>›</span></div>`; }).join('');
V.grammarhub = () => `${back('#practice','Gramatika')}<h1>Gramatika</h1><p class="muted">Explicación en español, práctica en euskera.</p><div class="card list">${hubList(D.grammar,'g','grammar')}</div>`;
V.vocabhub = () => `${back('#practice','Hiztegia')}<h1>Hiztegia</h1><p class="muted">Tarjetas + ejercicios. Lo que fallas vuelve en el repaso.</p><div class="card list">${hubList(D.vocab,'v','vocab')}</div>`;
V.readhub = () => `${back('#practice','Irakurmena')}<h1>Irakurmena</h1><div class="card list">${hubList(D.reading,'r','read')}</div>`;
V.listenhub = () => `${back('#practice','Entzumena')}<h1>Entzumena</h1>${voiceNotice()}<div class="card list">${hubList(D.listening,'l','listen')}</div>`;
V.writehub = () => `${back('#practice','Idazmena')}<h1>Idazmena</h1><div class="card list">${hubList(D.writing,'w','write')}</div>`;
V.speakhub = () => `${back('#practice','Mintzamena')}<h1>Mintzamena</h1><p class="muted">Lo más importante: hablar cada día, aunque sea poco.</p>
  <div class="stack">
  <div class="card tap hero" onclick="location.hash='#quick'"><h3>⚡ Erantzun azkarra</h3><p class="muted">Pregunta aleatoria · 15 s para pensar · 60 s para hablar.</p></div>
  <div class="card tap" onclick="location.hash='#antiblock'"><div class="row"><div class="ico">🧱</div><div><h3>Blokeoaren aurka</h3><div class="small muted">Expresiones para no quedarte en blanco</div></div></div></div>
  <div class="card list">${hubList(D.speaking,'s','speak')}</div></div>`;
function voiceNotice(){ return euVoice ? `<div class="notice">🔊 Voz en euskera detectada: ${esc(euVoice.name)}.</div>` :
  `<div class="notice">Este dispositivo no tiene una voz en euskera, así que no se simula la pronunciación. Puedes <b>subir tu propio audio</b> en cada ejercicio (p. ej. grabado por alguien o descargado de un recurso oficial) o trabajar con la transcripción.</div>`; }

/* ---------- GRAMÁTICA: explicación ---------- */
V.grammar = id => { const g=find('g',id); if(!g) return V.notfound();
  if(!nodeUnlocked('g:'+id)) return locked();
  const u=S.units[id];
  return `${back('#grammarhub', g.lvl)}<h1 class="eu">${esc(g.eu)}</h1><p class="muted">${esc(g.es)}</p>
  <div class="stack fade"><div class="card explain">${g.html}</div>
  <div class="card"><h3>Adibideak</h3>${g.examples.map(e=>`<div class="ex-line row between"><div><div class="eu">${esc(e[0])}</div><div class="small muted">${esc(e[1])}</div></div>${sayBtn(e[0])}</div>`).join('')}</div>
  ${u?`<div class="card flat small">Mejor resultado: <b>${Math.round(u.best*100)}%</b> · Intentos: ${u.attempts} · Escritura sin opciones: ${Math.round((u.prod||0)*100)}%</div>`:''}
  <button class="btn" onclick="A.startUnit('${id}')">Hasi ariketak (${g.ex.length})</button></div>`; };
const locked = () => `${back('#path')}<div class="card center"><div class="big-emoji">🔒</div><h2>Bloqueado</h2><p class="muted">Completa la lección anterior de la ruta.</p></div>`;
V.notfound = () => `${back()}<p>No encontrado.</p>`;

/* ---------- MOTOR DE LECCIONES ---------- */
let L=null;
function startLesson(cfg){ // cfg: {title, items:[{id,ex,mode}], back, onDone(result)}
  L = {...cfg, i:0, queue:cfg.items.slice(), first:{}, firstMode:{}, hearts: S.settings.hearts?5:null, xp:0, retried:new Set(), sel:null, built:[], answered:false, start:Date.now()};
  location.hash = '#lesson';
  if(location.hash==='#lesson') render();
}
V.lesson = () => { if(!L) return V.home();
  const cur=L.queue[L.i]; if(!cur) return lessonEnd();
  const ex=cur.ex, mode=cur.mode||ex.t, total=L.items.length, doneN=Object.keys(L.first).length;
  let body='';
  if(mode==='mc'){ body = `<div class="opts">${ex.o.map((o,i)=>`<button class="opt ${L.sel===i?'sel':''}" onclick="A.pick(${i})">${esc(o)}</button>`).join('')}</div>`; }
  else if(mode==='in'){ body = `<input id="ans" class="txt" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Idatzi hemen…" onkeydown="if(event.key==='Enter')A.check()">
     ${ex.hint?`<p class="small muted" style="margin-top:8px">Pista: ${esc(ex.hint)}</p>`:''}`; }
  else if(mode==='ord'){ if(!cur.pool) cur.pool=shuffle(ex.w.map((w,i)=>({w,i})));
     body = `<div class="answer-area chips" id="built">${L.built.map((b,k)=>`<button class="chip" onclick="A.unbuild(${k})">${esc(cur.pool[b].w)}</button>`).join('')}</div>
     <div class="chips">${cur.pool.map((p,k)=>`<button class="chip ${L.built.includes(k)?'used':''}" onclick="A.build(${k})">${esc(p.w)}</button>`).join('')}</div>`; }
  const label = mode==='mc' ? (/___/.test(ex.q)?'Elige la forma correcta':'Elige la respuesta') : mode==='in' ? 'Escribe sin opciones' : 'Ordena la frase en euskera';
  return `<div class="lesson-top"><a class="icon-btn" href="#" onclick="return A.quitLesson()">✕</a><div class="bar"><i style="width:${pct(doneN,total)}%"></i></div>
    ${L.hearts!=null?`<span class="hearts">❤️ ${L.hearts}</span>`:''}</div>
  <div class="fade"><div class="tiny">${label}${L.retried.has(cur.id)&&L.first[cur.id]!==undefined?' · Repetición':''}</div>
  <div class="q">${gapQ(ex.q)}</div>${body}
  <div style="height:16px"></div><button class="btn" id="checkBtn" onclick="A.check()" ${mode==='mc'&&L.sel==null||mode==='ord'&&!L.built.length?'disabled':''}>Egiaztatu</button></div>`;
};
function lessonCheck(){ if(!L||L.answered) return; const cur=L.queue[L.i], ex=cur.ex, mode=cur.mode||ex.t;
  let ans; if(mode==='mc'){ if(L.sel==null) return; ans=L.sel; } else if(mode==='in'){ ans=($('#ans')?.value||'').trim(); if(!ans) return; } else { ans=L.built.map(k=>cur.pool[k].w).join(' '); }
  const ok = isCorrect(ex, ans, mode); L.answered=true;
  const firstTry = L.first[cur.id]===undefined;
  if(firstTry){ L.first[cur.id]=ok; L.firstMode[cur.id]=mode; }
  const gain = ok ? (firstTry ? (mode==='mc'?10:15) : 5) : 0; L.xp+=gain;
  record(cur.id, ex, ok, ans, mode, gain);
  if(!ok){ if(L.hearts!=null) L.hearts--; if(!L.retried.has(cur.id)){ L.retried.add(cur.id); L.queue.push(cur); } }
  if(mode==='mc') document.querySelectorAll('.opt').forEach((b,i)=>{ if(i===ex.a) b.classList.add('ok'); else if(i===L.sel && !ok) b.classList.add('bad'); });
  if(!ok) document.querySelector('.q')?.classList.add('shake');
  const fb=document.createElement('div'); fb.className='feedback '+(ok?'ok':'bad');
  fb.innerHTML=`<div class="in"><h2>${ok?(firstTry?'Oso ondo! 🎉':'Orain bai! ✔︎'):'Ez da zuzena'}</h2>
    ${!ok?`<div class="exp"><b>Respuesta correcta:</b> <span class="eu">${esc(correctText(ex,mode))}</span></div>`:''}
    ${ex.ex?`<div class="exp">${esc(ex.ex)}</div>`:''}${ok&&gain?`<div class="small" style="margin-bottom:8px">+${gain} XP</div>`:''}
    <button class="btn ${ok?'':'red'}" id="nextBtn" onclick="A.next()">Jarraitu</button></div>`;
  document.body.appendChild(fb); setTimeout(()=>$('#nextBtn')?.focus(),50);
  $('#checkBtn') && ($('#checkBtn').style.visibility='hidden');
}
function lessonNext(){ document.querySelector('.feedback')?.remove(); if(!L) return;
  if(L.hearts!==null && L.hearts<=0){ L.failed=true; L.i=L.queue.length; }
  else L.i++;
  L.sel=null; L.built=[]; L.answered=false; render(); window.scrollTo(0,0); }
function lessonEnd(){
  const ids=Object.keys(L.first), ok=ids.filter(i=>L.first[i]).length, score= ids.length? ok/L.items.length : 0;
  const prodIds=ids.filter(i=>L.firstMode[i]!=='mc'), prod = prodIds.length ? prodIds.filter(i=>L.first[i]).length/prodIds.length : null;
  if(!L.ended){ L.ended=true; L.result={score, prod, failed:!!L.failed}; L.onDone && L.onDone(L.result); checkLevelUp(); checkBadges(); save(); }
  const wrong = ids.filter(i=>!L.first[i]).map(i=>L.items.find(x=>x.id===i));
  return `<div class="center fade" style="padding-top:30px"><div class="big-emoji pop">${L.failed?'💔':score>=.8?'🏆':score>=.6?'💪':'📚'}</div>
    <h1 style="margin-top:10px">${L.failed?'Sin vidas':score>=.8?'Bikain!':score>=.6?'Ondo!':'Jarraitu lanean'}</h1>
    <p class="muted">${esc(L.title)}</p></div>
  <div class="grid3" style="margin:18px 0"><div class="card stat center"><b>${Math.round(score*100)}%</b><span>Acierto</span></div>
    <div class="card stat center"><b>+${L.xp}</b><span>XP</span></div><div class="card stat center"><b>${prod==null?'—':Math.round(prod*100)+'%'}</b><span>Sin opciones</span></div></div>
  ${score<.7&&!L.failed?`<div class="notice">Necesitas un 70% para completar la lección. Repasa la explicación y repite.</div>`:''}
  ${wrong.length?`<div class="card" style="margin-top:12px"><h3>Para repasar</h3>${wrong.map(w=>`<div class="ex-line"><div class="small muted">${esc(w.ex.q)}</div><div class="eu">${esc(correctText(w.ex))}</div></div>`).join('')}</div>`:''}
  <div class="stack" style="margin-top:16px"><button class="btn" onclick="A.endLesson()">Jarraitu</button>
  ${L.retry?`<button class="btn sec" onclick="A.retryLesson()">Repetir</button>`:''}</div>`;
}
function startUnit(id){ const g=find('g',id);
  // Orden: primero opción múltiple, luego producción
  const items = g.ex.map((ex,i)=>({id:`${id}.${i}`, ex, mode:ex.t}));
  items.sort((a,b)=>(a.mode==='mc'?0:1)-(b.mode==='mc'?0:1));
  startLesson({title:g.eu, items, back:`#grammar-${id}`, retry:()=>startUnit(id), onDone:r=>unitDone(id,r)});
}
function unitDone(id,r){ const u=S.units[id] ||= {best:0,attempts:0,prod:0};
  u.attempts++; if(!r.failed) u.best=Math.max(u.best, r.score); if(r.prod!=null) u.prod=Math.max(u.prod||0, r.prod); u.last=Date.now(); save(); }

/* ---------- REPASO ---------- */
V.review = () => { const due=dueItems();
  return `${back('#home','Errepasoa')}<h1>Errepasoa</h1><p class="muted">Repetición espaciada: lo que fallas vuelve hoy; lo que aciertas, cada vez más tarde (1, 3, 7, 16, 35 días). Siempre que se puede, te pido escribir sin opciones.</p>
  <div class="card stat center" style="margin:14px 0"><b>${due.length}</b><span>pendientes hoy</span></div>
  ${due.length?`<button class="btn" onclick="A.startReview()">Hasi errepasoa (${Math.min(15,due.length)})</button>`:`<div class="card center"><div class="big-emoji">✨</div><p>Nada pendiente. ¡Haz una lección nueva!</p></div>`}`; };
function startReview(ids){ ids = ids || dueItems().slice(0,15);
  if(!ids.length) return toast('Nada que repasar');
  const items = ids.map(id=>({id, ex:ITEMS[id], mode:prodMode(ITEMS[id])}));
  startLesson({title:'Errepasoa', items:shuffle(items), back:'#home', onDone:()=>{ dayRec().review=1; save(); }}); }

/* ---------- ERRORES ---------- */
let errFilter='all';
V.errors = () => { const list=Object.entries(S.errors).filter(([id,e])=>errFilter==='all'?!e.fixed:errFilter==='fixed'?e.fixed:(!e.fixed&&e.tag===errFilter)).sort((a,b)=>b[1].count-a[1].count||b[1].last-a[1].last);
  const tagCount={}; Object.values(S.errors).filter(e=>!e.fixed).forEach(e=>tagCount[e.tag]=(tagCount[e.tag]||0)+1);
  const fmt = t => new Date(t).toLocaleDateString('es-ES',{day:'numeric',month:'short'});
  return `<div class="top"><div><div class="tiny">Nire akatsak</div><h1>Mis errores</h1></div><span class="pill">🎯 ${Object.values(S.errors).filter(e=>!e.fixed).length}</span></div>
  <div class="chips" style="margin-bottom:12px"><button class="chip ${errFilter==='all'?'sel':''}" style="${errFilter==='all'?'border-color:var(--pri)':''}" onclick="A.errF('all')">Pendientes</button>
   ${Object.entries(tagCount).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<button class="chip" style="${errFilter===t?'border-color:var(--pri)':''}" onclick="A.errF('${t}')">${esc(D.tags[t]||t)} · ${n}</button>`).join('')}
   <button class="chip" style="${errFilter==='fixed'?'border-color:var(--pri)':''}" onclick="A.errF('fixed')">Corregidos</button></div>
  ${list.length && errFilter!=='fixed'?`<button class="btn" style="margin-bottom:12px" onclick="A.reviewErrors()">Errepasatu akats hauek (${Math.min(15,list.length)})</button>`:''}
  ${list.length?list.map(([id,e])=>`<div class="card" style="margin-bottom:10px"><div class="row between"><span class="badge ${e.fixed?'':'red'}">${esc(D.tags[e.tag]||e.tag)}</span><span class="small muted">×${e.count} · ${fmt(e.first)}${e.last!==e.first?' → '+fmt(e.last):''}</span></div>
    <p style="margin-top:8px">${gapQ(e.q)}</p>
    <div class="small">Tu respuesta: <span style="color:var(--bad);font-weight:700">${e.user.map(esc).join(' · ')}</span></div>
    <div class="small">Correcta: <span style="color:var(--ok);font-weight:700">${esc(e.correct)}</span></div>
    ${e.ex?`<div class="small muted" style="margin-top:4px">${esc(e.ex)}</div>`:''}${e.fixed?`<div class="small" style="margin-top:4px">✅ Corregido (2 aciertos seguidos)</div>`:''}</div>`).join('')
   :`<div class="card center"><div class="big-emoji">🎯</div><p class="muted">${errFilter==='fixed'?'Aún no has corregido errores.':'Sin errores pendientes aquí.'}</p></div>`}`; };

/* ---------- VOCABULARIO ---------- */
let FC=null;
V.vocab = id => { const v=find('v',id); if(!v) return V.notfound(); if(!nodeUnlocked('v:'+id)) return locked();
  const u=S.units[id]; const known=v.words.filter((w,j)=>(S.vocab[`${id}.${j}`]?.box||0)>=2).length;
  return `${back('#vocabhub',v.lvl)}<h1 class="eu">${esc(v.eu)}</h1><p class="muted">${esc(v.es)} · ${v.words.length} palabras</p>
  <div class="grid2" style="margin:14px 0"><div class="card stat"><b>${known}/${v.words.length}</b><span>Asentadas</span></div><div class="card stat"><b>${u?Math.round(u.best*100)+'%':'—'}</b><span>Mejor test</span></div></div>
  <div class="stack"><button class="btn" onclick="A.flash('${id}')">🃏 Tarjetas</button>
  <button class="btn sec" onclick="A.vocabQuiz('${id}')">✏️ Ejercicios (reconocer + escribir)</button>
  <div class="card list">${v.words.map(w=>`<div class="item"><div style="flex:1"><div class="eu">${esc(w[0])}</div><div class="small muted">${esc(w[1])}${w[4]?` · ≈ ${esc(w[4])}`:''}</div></div>${sayBtn(w[0])}</div>`).join('')}</div></div>`; };
function flash(id){ const v=find('v',id); const order=v.words.map((w,j)=>j).sort((a,b)=>(S.vocab[`${id}.${a}`]?.box||0)-(S.vocab[`${id}.${b}`]?.box||0));
  FC={id, order, i:0, flip:false, dir: Math.random()<.5?'eu':'es'}; location.hash='#flash'; }
V.flash = () => { if(!FC) return V.home(); const v=find('v',FC.id); const j=FC.order[FC.i];
  if(j==null) return `${back('#vocab-'+FC.id)}<div class="card center"><div class="big-emoji">🗂️</div><h2>Bukatuta!</h2><p class="muted">Ahora haz los ejercicios para fijarlas.</p><button class="btn" onclick="A.vocabQuiz('${FC.id}')">Ejercicios</button></div>`;
  const w=v.words[j]; const front = FC.dir==='eu'?w[0]:w[1];
  return `${back('#vocab-'+FC.id, `${FC.i+1}/${v.words.length}`)}
  <div class="card flash" onclick="A.flip()"><div class="tiny">${FC.dir==='eu'?'Euskara → ?':'Español → ?'}</div>
   <div class="w ${FC.dir==='eu'?'eu':''}" style="margin:10px 0">${esc(front)}</div>
   ${FC.flip?`<div class="fade"><div style="font-size:22px;font-weight:700">${esc(FC.dir==='eu'?w[1]:w[0])}</div><hr><div class="eu">${esc(w[2])}</div><div class="small muted">${esc(w[3])}</div>${w[4]?`<div class="small" style="margin-top:6px">Sinonimoa / lotua: <b>${esc(w[4])}</b></div>`:''}</div>`:`<div class="small muted">Toca para girar</div>`}
  </div>${sayBtn(w[0])?`<div class="center" style="margin:10px">${sayBtn(w[0])}</div>`:''}
  ${FC.flip?`<div class="grid2" style="margin-top:14px"><button class="btn red" onclick="A.fcAns(0)">Ez nekien</button><button class="btn" onclick="A.fcAns(1)">Banekien</button></div>`:''}`; };
function vocabQuiz(id){ const v=find('v',id);
  const items=[...v.words.map((w,j)=>({id:`${id}.w${j}.mc`, ex:ITEMS[`${id}.w${j}.mc`], mode:'mc'})), ...shuffle(v.words.map((w,j)=>({id:`${id}.w${j}.in`, ex:ITEMS[`${id}.w${j}.in`], mode:'in'}))).slice(0,6)];
  startLesson({title:v.eu, items:[...shuffle(items.slice(0,v.words.length)), ...items.slice(v.words.length)], back:'#vocab-'+id, retry:()=>vocabQuiz(id), onDone:r=>unitDone(id,r)}); }

/* ---------- LECTURA / AUDICIÓN (cuestionario en página) ---------- */
let QZ={};
function quizBlock(key, qs, prefix){ const st=QZ[key] ||= {ans:{}, submitted:false};
  return qs.map((q,i)=>{ const t=q.t||'mc'; const a=st.ans[i]; const sub=st.submitted; const ok = sub && isCorrect({...q,t}, a, t);
    return `<div class="card" style="margin-bottom:10px"><div class="tiny">${i+1}. galdera</div><p class="eu" style="margin:6px 0 10px">${gapQ(q.q)}</p>
    ${t==='mc'?`<div class="opts">${q.o.map((o,k)=>`<button class="opt ${a===k?'sel':''} ${sub&&k===q.a?'ok':''} ${sub&&a===k&&k!==q.a?'bad':''}" ${sub?'disabled':''} onclick="A.qzPick('${key}',${i},${k})">${esc(o)}</button>`).join('')}</div>`
      :`<input class="txt" ${sub?'disabled':''} value="${esc(a||'')}" oninput="A.qzIn('${key}',${i},this.value)" placeholder="Idatzi…" autocapitalize="off" autocorrect="off" spellcheck="false">${sub&&!ok?`<div class="small" style="margin-top:6px;color:var(--ok)">✔︎ ${esc(q.a[0])}</div>`:''}`}
    ${sub&&q.ex?`<div class="small muted" style="margin-top:8px">${ok?'✅':'❌'} ${esc(q.ex)}</div>`:sub?`<div class="small" style="margin-top:8px">${ok?'✅':'❌'}</div>`:''}</div>`; }).join('')
   + (st.submitted?`<div class="card stat center"><b>${st.score}%</b><span>Resultado</span></div>`:`<button class="btn" onclick="A.qzSubmit('${key}','${prefix}')">Zuzendu</button>`);
}
function qzSubmit(key, prefix, force){ const st=QZ[key]; const src = prefix.startsWith('r')?find('r',prefix):find('l',prefix);
  const qs=src.q; if(!force && Object.keys(st.ans).filter(k=>st.ans[k]!==''&&st.ans[k]!=null).length<qs.length) return ask('Hay preguntas sin responder. ¿Corregir igualmente?', ()=>qzSubmit(key,prefix,true), 'Corregir');
  let ok=0; qs.forEach((q,i)=>{ const t=q.t||'mc'; const a=st.ans[i]; const good=a!=null && a!=='' && isCorrect({...q,t},a,t); if(good) ok++;
    record(`${prefix}.q${i}`, ITEMS[`${prefix}.q${i}`], good, a==null?'(sin respuesta)':a, t, good?10:0); });
  st.submitted=true; st.score=pct(ok,qs.length);
  const u=S.units[prefix] ||= {best:0,attempts:0}; u.attempts++; u.best=Math.max(u.best, ok/qs.length); save(); checkLevelUp(); checkBadges(); render(); }
V.read = id => { const r=find('r',id); if(!r) return V.notfound(); if(!nodeUnlocked('r:'+id)) return locked();
  return `${back('#readhub', r.lvl+' · '+r.type)}<h1 class="eu">${esc(r.eu)}</h1><p class="muted">${esc(r.es)}</p>
  <div class="card text-block eu" style="font-weight:450;margin:14px 0">${esc(r.text)}</div>
  ${quizBlock(id, r.q, id)}${QZ[id]?.submitted?`<button class="btn sec" style="margin-top:10px" onclick="A.qzReset('${id}')">Repetir</button>`:''}`; };
V.listen = id => { const l=find('l',id); if(!l) return V.notfound(); if(!nodeUnlocked('l:'+id)) return locked();
  const st=QZ[id] ||= {ans:{}, submitted:false};
  return `${back('#listenhub', l.lvl)}<h1 class="eu">${esc(l.eu)}</h1><p class="muted">${esc(l.es)}</p>
  <div class="card stack" style="margin:14px 0">
   <div id="audioSlot" class="small muted">Cargando audio propio…</div>
   ${euVoice?`<button class="btn sec" onclick='A.say(${JSON.stringify(l.script.replace(/— /g,''))})'>🔊 Escuchar con la voz del dispositivo</button>`:''}
   <label class="btn sec" style="text-align:center">📁 Añadir mi audio<input type="file" accept="audio/*" hidden onchange="A.uploadAudio('${id}',this)"></label>
   ${!euVoice?`<div class="notice small">Sin voz en euskera en este dispositivo. Sube un audio, pide a alguien que lea la transcripción y grábala, o úsala como lectura.</div>`:''}
  </div>
  <div class="card" style="margin-bottom:12px"><h3>Oharrak (toma de notas)</h3><textarea class="txt" style="min-height:90px" placeholder="Apunta datos clave: horas, números, nombres…" oninput="A.notes('${id}',this.value)">${esc(S.done['notes_'+id]||'')}</textarea></div>
  ${quizBlock(id, l.q, id)}
  <details class="card" style="margin-top:12px" ${st.submitted?'open':''}><summary>Transkripzioa</summary><div class="text-block eu" style="margin-top:10px;font-weight:450">${esc(l.script)}</div></details>
  ${st.submitted?`<button class="btn sec" style="margin-top:10px" onclick="A.qzReset('${id}')">Repetir</button>`:''}`; };
async function mountAudio(id){ const slot=$('#audioSlot'); if(!slot) return; const b=await idb.get('audio:'+id);
  slot.innerHTML = b ? `<audio controls style="width:100%" src="${URL.createObjectURL(b)}"></audio>` : 'Sin audio propio todavía.'; }

/* ---------- ESCRITURA ---------- */
const ALL_CONNECTORS = ['hala ere','beraz','izan ere','gainera','aldiz','berriz','horregatik','alde batetik','bestetik','lehenik eta behin','bigarrenik','azkenik','laburbilduz','ondorioz','horren ondorioz','adibidez','esate baterako','nire ustez','nire iritziz','ordea','hau da','amaitzeko','bestalde','hasteko','beste alde batetik','dena den','edonola ere'];
const RUBRIC = [['Egokitasuna','Cumple la tarea, el registro y la extensión'],['Koherentzia','Ideas ordenadas en párrafos con sentido'],['Kohesioa','Conectores variados y bien usados'],['Zuzentasuna','Auxiliares, concordancia, ortografía'],['Aberastasuna','Vocabulario y estructuras variadas (B2)']];
const wc = t => (t.trim().match(/\S+/g)||[]).length;
function textStats(t){ const n=norm(t); const used=ALL_CONNECTORS.filter(c=>(' '+n+' ').includes(' '+norm(c)+' '));
  const paras=t.split(/\n\s*\n/).filter(p=>p.trim()).length; const words=(n.match(/[a-zñ]{4,}/g)||[]);
  const freq={}; words.forEach(w=>freq[w]=(freq[w]||0)+1); const rep=Object.entries(freq).filter(([w,c])=>c>=4).sort((a,b)=>b[1]-a[1]).slice(0,5);
  return {used, paras, rep}; }
V.write = id => { const w=find('w',id); if(!w) return V.notfound(); if(!nodeUnlocked('w:'+id)) return locked();
  const st=S.writings[id] ||= {text:'', rubric:{}, checks:{}};
  return `${back('#writehub', w.lvl)}<h1 class="eu">${esc(w.eu)}</h1><p class="muted">${esc(w.es)} · ${w.min}–${w.max} hitz</p>
  <div class="card" style="margin:14px 0"><div class="tiny">Ataza</div><p class="eu">${esc(w.task)}</p></div>
  <details class="card" style="margin-bottom:10px"><summary>Estructura recomendada</summary><div style="margin-top:8px">${w.structure.map((s,i)=>`<label class="row" style="padding:4px 0"><input type="checkbox" ${st.checks[i]?'checked':''} onchange="A.wCheck('${id}',${i},this.checked)"> <span class="eu small">${esc(s)}</span></label>`).join('')}</div></details>
  <details class="card" style="margin-bottom:10px"><summary>Expresiones y conectores útiles</summary><div style="margin-top:8px">${w.phrases.map(p=>`<div class="eu small" style="padding:3px 0">• ${esc(p)}</div>`).join('')}<div class="chips" style="margin-top:8px">${w.connectors.map(c=>`<span class="badge">${esc(c)}</span>`).join('')}</div></div></details>
  <textarea id="wtxt" class="txt" placeholder="Idatzi zure testua hemen…" oninput="A.wInput('${id}',this.value)" spellcheck="false">${esc(st.text)}</textarea>
  <div id="wstats" style="margin-top:10px">${wStatsHTML(id)}</div>
  <div class="card" style="margin-top:12px"><h3>Autoevaluación (rúbrica)</h3><p class="small muted">Puntúa con honestidad (1–4). Esta app no corrige textos libres como un examinador: para eso, enséñaselo a tu profesor/a del euskaltegi.</p>
   ${RUBRIC.map((r,i)=>`<div style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="row between"><b class="small">${r[0]}</b><div class="seg" style="width:170px">${[1,2,3,4].map(n=>`<button class="${st.rubric[i]===n?'on':''}" onclick="A.wRub('${id}',${i},${n})">${n}</button>`).join('')}</div></div><div class="small muted">${r[1]}</div></div>`).join('')}
  </div>
  <div class="notice" style="margin-top:12px"><b>Antes de entregar, revisa tú mismo:</b> ¿auxiliar singular/plural según el objeto? ¿sujeto con -k en verbos transitivos? ¿-nik tras verbo negativo? ¿ortografía tz/ts/tx y la h?</div>
  <button class="btn" style="margin-top:12px" onclick="A.wSubmit('${id}')">${st.submitted?'Guardar de nuevo':'Entregar'}</button>`; };
function wStatsHTML(id){ const w=find('w',id); const t=S.writings[id]?.text||''; const n=wc(t); const s=textStats(t);
  const col = n<w.min?'var(--bad)':n>w.max?'var(--gold)':'var(--ok)';
  return `<div class="row between small"><b style="color:${col}">${n} hitz</b><span class="muted">Objetivo ${w.min}–${w.max} · ${s.paras} párrafos</span></div>
   <div class="bar" style="margin:6px 0"><i style="width:${Math.min(100,pct(n,w.max))}%;background:${col}"></i></div>
   <div class="small">Conectores detectados (${s.used.length}): ${s.used.length?s.used.map(c=>`<span class="badge">${esc(c)}</span>`).join(' '):'<span class="muted">ninguno todavía</span>'}</div>
   ${s.rep.length?`<div class="small muted" style="margin-top:4px">Palabras repetidas: ${s.rep.map(([w,c])=>`${esc(w)} ×${c}`).join(', ')}</div>`:''}`; }

/* ---------- ORAL ---------- */
let REC=null, SP=null;
const recSupported = () => !!(navigator.mediaDevices && window.MediaRecorder);
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
V.speak = id => { const s=find('s',id); if(!s) return V.notfound(); if(!nodeUnlocked('s:'+id)) return locked();
  SP ||= {}; if(SP.id!==id) SP={id, i:0};
  const q=s.qs[SP.i];
  return `${back('#speakhub', s.lvl)}<h1 class="eu">${esc(s.eu)}</h1><p class="muted">${esc(s.es)}</p>
  <div class="card" style="margin:14px 0"><p class="eu">${esc(s.intro)}</p></div>
  <details class="card" style="margin-bottom:10px"><summary>Gidoia (guion orientativo)</summary><div style="margin-top:8px">${s.script.map(x=>`<div class="eu small" style="padding:3px 0">• ${esc(x)}</div>`).join('')}</div></details>
  <details class="card" style="margin-bottom:12px"><summary>🧱 Expresiones anti-bloqueo</summary><div style="margin-top:8px">${D.antiBlock.slice(0,8).map(a=>`<div class="small" style="padding:3px 0"><b class="eu">${esc(a[0])}</b> — <span class="muted">${esc(a[1])}</span></div>`).join('')}</div></details>
  <div class="card center"><div class="tiny">${SP.i+1}/${s.qs.length}</div><p class="eu" style="font-size:20px;margin:10px 0">${esc(q)}</p>${sayBtn(q)}
   ${recorderHTML(`${id}.${SP.i}`, s.time)}</div>
  <div class="grid2" style="margin-top:12px"><button class="btn sec" ${SP.i===0?'disabled':''} onclick="A.spMove(-1)">‹ Anterior</button>
   ${SP.i<s.qs.length-1?`<button class="btn" onclick="A.spMove(1)">Siguiente ›</button>`:`<button class="btn" onclick="A.spDone('${id}')">Terminar ✔︎</button>`}</div>`; };
function recorderHTML(key, target){
  return `<div style="margin:16px 0"><div class="timer" id="tmr">0:00</div><div class="small muted">Objetivo: ${Math.floor(target/60)}:${String(target%60).padStart(2,'0')}</div></div>
   ${recSupported()?`<button class="rec" id="recBtn" onclick="A.rec('${key}',${target})">●</button>`:`<button class="btn sec" onclick="A.timerOnly(${target})">▶︎ Iniciar cronómetro</button><p class="small muted">Tu navegador no permite grabar; habla en voz alta con el cronómetro.</p>`}
   <div id="recOut" style="margin-top:12px"></div>
   ${SR?`<p class="small muted">Si el navegador reconoce euskera, verás la transcripción abajo. Si no, solo se guarda el audio.</p>`:`<p class="small muted">Transcripción automática no disponible en este navegador.</p>`}`; }
async function recToggle(key, target){
  if(REC){ REC.stop(); return; }
  try{
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    const mr = new MediaRecorder(stream); const chunks=[]; const t0=Date.now();
    REC = {mr, stream, t0, key, int:setInterval(()=>{ const s=Math.floor((Date.now()-t0)/1000); const el=$('#tmr'); if(el){ el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; el.style.color = s>=target?'var(--ok)':''; } },250)};
    let transcript='';
    if(SR){ try{ const r=new SR(); r.lang='eu-ES'; r.continuous=true; r.interimResults=true;
      r.onresult=e=>{ transcript=[...e.results].map(x=>x[0].transcript).join(' '); const o=$('#trans'); if(o) o.textContent=transcript; };
      r.onerror=e=>{ const o=$('#trans'); if(o) o.textContent = '(Transcripción no disponible: '+e.error+')'; };
      r.start(); REC.sr=r; }catch(e){} }
    mr.ondataavailable=e=>chunks.push(e.data);
    mr.onstop=async()=>{ clearInterval(REC.int); REC.stream.getTracks().forEach(t=>t.stop()); try{REC.sr&&REC.sr.stop()}catch(e){}
      const secs=Math.round((Date.now()-REC.t0)/1000); REC=null;
      const blob=new Blob(chunks,{type:mr.mimeType||'audio/mp4'}); await idb.put('rec:'+key, blob);
      $('#recBtn')?.classList.remove('on');
      const out=$('#recOut'); if(out) out.innerHTML=`<audio controls style="width:100%" src="${URL.createObjectURL(blob)}"></audio>
        <div class="small muted" style="margin-top:6px">${secs} s grabados</div>
        <div class="card flat" style="margin-top:8px;text-align:left"><b class="small">¿Cómo ha ido?</b><div class="seg" style="margin-top:6px">${['😣 Bloqueo','😐 Regular','🙂 Bien','😎 Fluido'].map((x,i)=>`<button onclick="A.selfRate(${i});this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${x}</button>`).join('')}</div></div>`;
      speakLogged(secs); };
    mr.start(); $('#recBtn')?.classList.add('on'); $('#recOut').innerHTML = SR?`<div class="card flat small" style="text-align:left"><b>Transcripción:</b> <span id="trans" class="eu">…</span></div>`:'';
  }catch(e){ toast('Micrófono no disponible aquí: uso solo el cronómetro. Habla en voz alta igualmente.'); timerOnly(target); }
}
function timerOnly(target){ const t0=Date.now(); clearInterval(window.__t); window.__t=setInterval(()=>{ const s=Math.floor((Date.now()-t0)/1000); const el=$('#tmr'); if(!el){clearInterval(window.__t);return;} el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; if(s===target){ el.style.color='var(--ok)'; speakLogged(s);} },250); }
function speakLogged(secs){ if(secs<10) return; dayRec().speak=1; S.done.speak=(S.done.speak||0)+1; addXP(Math.min(20, 5+Math.floor(secs/15))); checkBadges(); save(); }
V.quick = () => { const q = SP?.quick || (SP={...(SP||{}), quick:D.quickQuestions[Math.floor(Math.random()*D.quickQuestions.length)]}).quick;
  return `${back('#speakhub','Erantzun azkarra')}<h1>Erantzun azkarra</h1><p class="muted">15 s para pensar (usa una expresión anti-bloqueo para arrancar) y habla 60 s sin parar. No importa equivocarse: importa no callarse.</p>
  <div class="card center" style="margin-top:14px"><p class="eu" style="font-size:22px;margin:8px 0">${esc(q)}</p>${sayBtn(q)}
   <div class="small muted">Arranque sugerido: <b class="eu">${esc(D.antiBlock[Math.floor(Math.random()*D.antiBlock.length)][0])}</b></div>
   ${recorderHTML('quick', 60)}</div>
  <button class="btn sec" style="margin-top:12px" onclick="A.newQuick()">🔀 Otra pregunta</button>`; };
V.antiblock = () => `${back('#speakhub','Blokeoaren aurka')}<h1>Blokeoaren aurka</h1><p class="muted">Apréndete 5 de memoria. Cuando te quedes en blanco, di una: ganas tiempo y sigues hablando.</p>
  <div class="card list" style="margin-top:12px">${D.antiBlock.map(a=>`<div class="item"><div style="flex:1"><div class="eu">${esc(a[0])}</div><div class="small muted">${esc(a[1])}</div></div>${sayBtn(a[0])}</div>`).join('')}</div>
  <div class="card" style="margin-top:12px"><h3>Método en 3 pasos</h3><p class="small">1) <b>Arranca</b> con una fórmula («Nire ustez…»). 2) <b>Estructura</b>: idea + ejemplo + conclusión. 3) Si falta una palabra, <b>descríbela</b> («ez dut hitza gogoratzen, baina…») en lugar de parar.</p></div>`;

/* ---------- DIAGNÓSTICO ---------- */
V.diag = id => { const d=D.diagnostics.find(x=>x.id===id); if(!d) return V.notfound(); const prev=S.diag[id];
  return `${back('#path','Diagnostikoa')}<h1>${esc(d.eu)}</h1><p class="muted">${esc(d.es)} · ${d.items.length} preguntas · mezcla de opción múltiple y escritura sin opciones. Sin vidas ni pistas.</p>
  ${prev?`<div class="card stat" style="margin:14px 0"><b>${Math.round(prev.score*100)}%</b><span>Último resultado (${new Date(prev.date).toLocaleDateString('es-ES')})</span></div>`:''}
  <div class="notice" style="margin:14px 0">Responde sin mirar apuntes. Los fallos se guardan en «Nire akatsak» y entran en tu repaso.</div>
  <button class="btn" onclick="A.startDiag('${id}')">Hasi</button>`; };
function startDiag(id){ const d=D.diagnostics.find(x=>x.id===id); const keep=S.settings.hearts; S.settings.hearts=false;
  startLesson({title:d.eu, items:d.items.map((ex,i)=>({id:`${id}.${i}`, ex, mode:ex.t})), back:'#path', onDone:r=>{
    S.diag[id]={score:r.score, date:Date.now()};
    if(id==='d1' && r.score>=.85 && S.unlocked<1){ S.unlocked=1; toast('Nivel inicial: Consolidación B1'); }
    if(id==='d2' && r.score>=.75 && (S.diag.d1?.score||0)>=.85 && S.unlocked<2){ S.unlocked=2; toast('Nivel inicial: B1 avanzado'); }
    save(); }});
  S.settings.hearts=keep; L.retried=new Set(d.items.map((_,i)=>`${id}.${i}`)); /* sin repeticiones en diagnóstico */ }

/* ---------- SIMULACRO ---------- */
let SIM=null;
V.sim = () => { const sim=D.sim; SIM ||= {tab:0, rd:{}, ls:{}, wr:['',''], wrub:[{},{}], sp:[{},{}], t0:{}, done:false};
  const tabs=['Irakurmena','Entzumena','Idazmena','Mintzamena','Emaitzak'];
  let body='';
  if(SIM.tab===0){ body=`<div class="small muted">Tiempo orientativo: ${sim.reading.minutes} min</div><h3 class="eu" style="margin:8px 0">${esc(sim.reading.title)}</h3><div class="card text-block eu" style="font-weight:450">${esc(sim.reading.text)}</div><div style="height:12px"></div>${simQ('rd', sim.reading.q)}`; }
  if(SIM.tab===1){ body=`<div class="small muted">Tiempo orientativo: ${sim.listening.minutes} min</div><h3 class="eu" style="margin:8px 0">${esc(sim.listening.title)}</h3>
    <div class="card stack"><div id="audioSlot" class="small muted"></div>${euVoice?`<button class="btn sec" onclick='A.say(${JSON.stringify(sim.listening.script)})'>🔊 Escuchar (voz del dispositivo)</button>`:''}
    <label class="btn sec" style="text-align:center">📁 Añadir mi audio<input type="file" accept="audio/*" hidden onchange="A.uploadAudio('sim1',this)"></label>
    ${!euVoice?`<details><summary class="small">No hay voz en euskera: ver transcripción (úsala como lectura rápida)</summary><div class="text-block eu small" style="margin-top:8px">${esc(sim.listening.script)}</div></details>`:''}</div><div style="height:12px"></div>${simQ('ls', sim.listening.q)}`; }
  if(SIM.tab===2){ body=sim.writing.map((w,i)=>{ const n=wc(SIM.wr[i]); return `<div class="card" style="margin-bottom:12px"><div class="tiny">${esc(w.title)} · ${w.min}–${w.max} hitz · ${w.minutes} min</div><p class="eu">${esc(w.task)}</p>
    <textarea class="txt" style="min-height:160px" oninput="A.simW(${i},this.value)">${esc(SIM.wr[i])}</textarea><div class="small" id="simwc${i}" style="margin:6px 0">${n} hitz</div>
    ${rubricSeg('wrub',i)}</div>`; }).join(''); }
  if(SIM.tab===3){ body=sim.speaking.map((s,i)=>`<div class="card center" style="margin-bottom:12px"><div class="tiny">${esc(s.title)}</div><p class="eu" style="font-size:18px">${esc(s.task)}</p>${i===SIM.spI?recorderHTML('sim.'+i, s.time):`<button class="btn sec" onclick="A.simSp(${i})">Preparar grabación</button>`}<div style="text-align:left">${rubricSeg('sp',i)}</div></div>`).join(''); }
  if(SIM.tab===4){ const r=simScores(); body=`<div class="grid2">${Object.entries(r.parts).map(([k,v])=>`<div class="card stat center"><b>${v==null?'—':v+'%'}</b><span>${k}</span></div>`).join('')}</div>
    <div class="card" style="margin-top:12px"><h3>Recomendaciones</h3>${r.recs.map(x=>`<p class="small">• ${x}</p>`).join('')}</div>
    <button class="btn" style="margin-top:12px" onclick="A.simSave()">Guardar resultado</button>
    ${S.sims.length?`<div class="card" style="margin-top:12px"><h3>Historial</h3>${S.sims.slice(-5).reverse().map(s=>`<div class="small ex-line">${new Date(s.date).toLocaleDateString('es-ES')} · ${Object.entries(s.parts).map(([k,v])=>`${k}: ${v??'—'}%`).join(' · ')}</div>`).join('')}</div>`:''}`; }
  return `${back('#practice','Simulakroa')}<h1>${esc(sim.eu)}</h1>
  <div class="notice" style="margin:10px 0">⚠️ <b>Simulacro propio de entrenamiento, no es un examen oficial.</b> Las partes y los tiempos son orientativos. Consulta el formato y los modelos oficiales vigentes en <a href="https://www.habe.euskadi.eus" target="_blank" rel="noopener">habe.euskadi.eus</a>.</div>
  <div class="seg" style="margin-bottom:14px;overflow-x:auto">${tabs.map((t,i)=>`<button class="${SIM.tab===i?'on':''}" onclick="A.simTab(${i})" style="font-size:12px">${t}</button>`).join('')}</div>${body}`; };
function simQ(k, qs){ const st=SIM[k]; const sub=st.__sub;
  return qs.map((q,i)=>`<div class="card" style="margin-bottom:10px"><p class="eu">${i+1}. ${esc(q.q)}</p><div class="opts">${q.o.map((o,j)=>`<button class="opt ${st[i]===j?'sel':''} ${sub&&j===q.a?'ok':''} ${sub&&st[i]===j&&j!==q.a?'bad':''}" ${sub?'disabled':''} onclick="A.simPick('${k}',${i},${j})">${esc(o)}</button>`).join('')}</div></div>`).join('')
   + (sub?`<div class="card stat center"><b>${pct(qs.filter((q,i)=>st[i]===q.a).length, qs.length)}%</b><span>Resultado</span></div>`:`<button class="btn" onclick="A.simCorrect('${k}')">Zuzendu atal hau</button>`); }
function rubricSeg(k,i){ return RUBRIC.map((r,j)=>`<div class="row between" style="padding:5px 0"><span class="small"><b>${r[0]}</b></span><div class="seg" style="width:160px">${[1,2,3,4].map(n=>`<button class="${SIM[k][i][j]===n?'on':''}" onclick="A.simRub('${k}',${i},${j},${n})">${n}</button>`).join('')}</div></div>`).join(''); }
function simScores(){ const sim=D.sim; const sc=(k,qs)=> SIM[k].__sub ? pct(qs.filter((q,i)=>SIM[k][i]===q.a).length, qs.length) : null;
  const rub = (k)=>{ const v=SIM[k].flatMap(o=>Object.values(o)); return v.length? Math.round(v.reduce((a,b)=>a+b,0)/(v.length*4)*100) : null; };
  const parts={Irakurmena:sc('rd',sim.reading.q), Entzumena:sc('ls',sim.listening.q), Idazmena:rub('wrub'), Mintzamena:rub('sp')};
  const recs=[]; const weak=Object.entries(parts).filter(([k,v])=>v!=null).sort((a,b)=>a[1]-b[1]);
  if(weak[0]) recs.push(`Tu punto más débil en este simulacro: <b>${weak[0][0]}</b> (${weak[0][1]}%).`);
  if(parts.Mintzamena!=null && parts.Mintzamena<70) recs.push('Haz «Erantzun azkarra» a diario y graba exposiciones de 2–3 min.');
  if(parts.Idazmena!=null && parts.Idazmena<70) recs.push('Escribe una redacción por semana usando al menos 5 conectores distintos y revisa la concordancia de auxiliares.');
  const wt=Object.entries(S.tags).map(([t,x])=>[t,(x.w+x.pw)/Math.max(1,x.c+x.pc+x.w+x.pw)]).filter(x=>x[1]>.3).sort((a,b)=>b[1]-a[1]).slice(0,3);
  if(wt.length) recs.push('Estructuras a reforzar según tus respuestas: '+wt.map(([t])=>esc(D.tags[t]||t)).join(', ')+'.');
  if(Object.values(parts).some(v=>v==null)) recs.push('Completa y corrige todas las partes para tener un resultado global.');
  if(!recs.length) recs.push('Buen resultado. Sigue con simulacros y prepara el examen oficial con los modelos de HABE.');
  return {parts, recs}; }

/* ---------- PERFIL ---------- */
V.profile = () => { const lv=xpLevel(); const next=xpForLevel(lv+1), cur=xpForLevel(lv);
  const weeks=12, cells=[]; const start=new Date(Date.now()-(weeks*7-1)*DAY);
  const pad = (start.getDay()+6)%7; for(let i=0;i<pad;i++) cells.push('<i style="visibility:hidden"></i>');
  for(let i=0;i<weeks*7;i++){ const k=today(new Date(start.getTime()+i*DAY)); const x=S.days[k]?.xp||0; cells.push(`<i title="${k}: ${x} XP" class="${x>=S.settings.goal?'l3':x>=S.settings.goal/2?'l2':x>0?'l1':''}"></i>`); }
  const wk=[...Array(7)].map((_,i)=>{ const d=new Date(Date.now()-(6-i)*DAY); return {l:['Al','Ar','Az','Og','Or','Lr','Ig'][(d.getDay()+6)%7], x:S.days[today(d)]?.xp||0, t:i===6}; });
  const mx=Math.max(20,...wk.map(w=>w.x));
  const tagKeys=Object.keys(D.tags).filter(t=>!['irakurmena','entzumena','hiztegia'].includes(t));
  return `<div class="top"><div><div class="tiny">Profila</div><h1>Progreso</h1></div><a class="icon-btn" href="#ezarpenak">⚙️</a></div>
  <div class="stack fade">
  <div class="card hero"><div class="row between"><div><div class="tiny" style="color:#fff">Maila ${lv}</div><h2>${S.xp} XP</h2></div><div class="big-emoji" style="font-size:44px">🏅</div></div>
   <div class="bar" style="margin-top:10px"><i style="width:${pct(S.xp-cur,next-cur)}%"></i></div><div class="small muted">${next-S.xp} XP para el nivel ${lv+1}</div></div>
  <div class="grid3"><div class="card stat"><b>🔥 ${streak()}</b><span>Racha</span></div><div class="card stat"><b>${Math.round(Object.values(S.days).reduce((a,b)=>a+(b.sec||0),0)/60)}′</b><span>Estudio total</span></div><div class="card stat"><b>${S.done.speak||0}</b><span>Prácticas orales</span></div></div>
  <div class="card"><h3>Esta semana</h3><div class="bars" style="margin-top:10px">${wk.map(w=>`<div class="${w.t?'today':''}"><span>${w.x||''}</span><b style="height:${Math.max(4,w.x/mx*80)}px"></b><span>${w.l}</span></div>`).join('')}</div></div>
  <div class="card"><h3>Calendario de actividad</h3><div class="heat" style="margin-top:10px">${cells.join('')}</div></div>
  <div class="card"><h3>Dominio por estructura</h3><p class="small muted">Medalla = ≥4 aciertos escribiendo sin opciones y ≥80% en los últimos intentos. Acertar tests no basta.</p>
   <div class="grid3" style="margin-top:10px">${tagKeys.map(t=>{ const x=S.tags[t]; const m=mastered(t); const acc=x?pct(x.c+x.pc, x.c+x.pc+x.w+x.pw):null;
     return `<div class="medal ${m?'on':''}"><span class="e">${m?'🥇':'🎖️'}</span><span>${esc(D.tags[t])}</span><span class="muted">${acc==null?'—':acc+'%'}${x?` · ✍️${x.pc}`:''}</span></div>`; }).join('')}</div></div>
  <div class="card"><h3>Insignias</h3><div class="grid3" style="margin-top:10px">${BADGES.map(b=>`<div class="medal ${S.badges[b.id]?'on':''}"><span class="e">${b.e}</span><span>${b.n}</span><span class="muted">${b.d}</span></div>`).join('')}</div></div>
  </div>`; };
V.ezarpenak = () => { const s=S.settings;
  return `${back('#profile','Ezarpenak')}<h1>Ajustes</h1><div class="stack" style="margin-top:14px">
  <div class="card"><h3>Tema</h3><div class="seg" style="margin-top:8px">${[['auto','Auto'],['light','Claro'],['dark','Oscuro']].map(([k,l])=>`<button class="${s.theme===k?'on':''}" onclick="A.set('theme','${k}')">${l}</button>`).join('')}</div></div>
  <div class="card"><h3>Objetivo diario</h3><div class="seg" style="margin-top:8px">${[30,50,100,150].map(n=>`<button class="${s.goal===n?'on':''}" onclick="A.set('goal',${n})">${n} XP</button>`).join('')}</div></div>
  <div class="card"><div class="row between"><div><h3>Vidas (corazones)</h3><div class="small muted">5 por lección. Opcional.</div></div><div class="seg" style="width:130px"><button class="${s.hearts?'on':''}" onclick="A.set('hearts',true)">Sí</button><button class="${!s.hearts?'on':''}" onclick="A.set('hearts',false)">No</button></div></div></div>
  <div class="card"><h3>Voz y audio</h3>${voiceNotice()}<div class="small muted" style="margin-top:8px">Micrófono: ${recSupported()?'grabación disponible ✅':'grabación no disponible ❌'} · Transcripción: ${SR?'el navegador tiene reconocimiento de voz (el euskera puede no estar soportado)':'no disponible'}</div></div>
  <div class="card"><h3>Copia de seguridad</h3><p class="small muted">Tu progreso se guarda solo en este dispositivo. Exporta para pasarlo del ordenador al iPhone o al revés.</p>
   <div class="grid2" style="margin-top:8px"><button class="btn sec sm" style="width:100%" onclick="A.exportData()">⬇️ Exportar</button><label class="btn sec sm" style="width:100%;text-align:center">⬆️ Importar archivo<input type="file" accept="application/json" hidden onchange="A.importData(this)"></label></div><button class="btn ghost" onclick="A.pasteImport()">Pegar copia (texto)</button></div>
  <div class="card"><h3>Instalar en el iPhone</h3><p class="small">Safari → botón Compartir → «Añadir a pantalla de inicio». Funciona sin conexión cuando se sirve como PWA (ver README).</p></div>
  <button class="btn red" onclick="A.reset()">Borrar todo el progreso</button>
  <p class="small muted center">Euskara B2 – Zure bidea · v1.0 · Sin cuentas ni servidores</p></div>`; };

/* =========================================================
   ROUTER
   ========================================================= */
const TABS=[['#home','🏠','Hasiera'],['#path','🧭','Ruta'],['#practice','🎯','Praktika'],['#errors','❗','Akatsak'],['#profile','📊','Profila']];
const ACTIVE_ROUTES=['lesson','grammar','vocab','flash','read','listen','write','speak','quick','sim','diag','review'];
let route='home';
function render(){ const h=(location.hash||'#home').slice(1).split('-'); route=h[0]||'home'; const arg=h[1];
  if(route!=='lesson') document.querySelector('.feedback')?.remove();
  const fn=V[route]||V.home; $('#view').innerHTML=fn(arg);
  const hideNav = route==='lesson' || route==='flash';
  $('#nav').style.display = hideNav?'none':'';
  $('#nav').innerHTML=`<div class="in">${TABS.map(t=>`<a href="${t[0]}" class="${t[0].slice(1)===route||(t[0]==='#practice'&&/hub|^grammar|^vocab|^read|^listen|^write|^speak|^quick|^sim|^antiblock/.test(route))?'on':''}"><span class="i">${t[1]}</span>${t[2]}</a>`).join('')}</div>`;
  if(route==='listen') mountAudio(arg); if(route==='sim' && SIM?.tab===1) mountAudio('sim1');
  if(route==='lesson' && L && L.queue[L.i] && (L.queue[L.i].mode||L.queue[L.i].ex.t)==='in') setTimeout(()=>$('#ans')?.focus(),60);
}
window.addEventListener('hashchange', ()=>{ if(REC) try{REC.mr.stop()}catch(e){} render(); window.scrollTo(0,0); });
setInterval(()=>{ if(document.visibilityState==='visible' && ACTIVE_ROUTES.includes(route)){ dayRec().sec+=15; save(); } }, 15000);

/* =========================================================
   ACCIONES
   ========================================================= */
window.A = {
  toast, say,
  startUnit, startReview, startDiag, flash, vocabQuiz,
  pick(i){ if(L.answered) return; L.sel=i; document.querySelectorAll('.opt').forEach((b,k)=>b.classList.toggle('sel',k===i)); $('#checkBtn').disabled=false; },
  build(k){ if(L.answered||L.built.includes(k)) return; L.built.push(k); render(); },
  unbuild(i){ if(L.answered) return; L.built.splice(i,1); render(); },
  check: lessonCheck, next: lessonNext,
  quitLesson(){ ask('¿Salir de la lección? Lo respondido ya se ha guardado.', ()=>{ const b=L?.back||'#home'; L=null; document.querySelector('.feedback')?.remove(); location.hash=b; }, 'Salir'); return false; },
  endLesson(){ const b=L?.back||'#home'; L=null; location.hash=b; },
  retryLesson(){ const r=L.retry; L=null; r(); },
  reviewErrors(){ const ids=Object.entries(S.errors).filter(([id,e])=>!e.fixed && ITEMS[id] && (errFilter==='all'||e.tag===errFilter)).sort((a,b)=>b[1].count-a[1].count).slice(0,15).map(x=>x[0]); startReview(ids); },
  errF(f){ errFilter=f; render(); },
  flip(){ FC.flip=!FC.flip; render(); },
  fcAns(ok){ const j=FC.order[FC.i]; const k=`${FC.id}.${j}`; const it=S.vocab[k] ||= {box:0,c:0,w:0};
    if(ok){ it.c++; it.box=Math.min(5,it.box+1); addXP(2); } else { it.w++; it.box=0; }
    FC.i++; FC.flip=false; FC.dir=Math.random()<.5?'eu':'es'; save(); render(); },
  qzPick(key,i,k){ QZ[key].ans[i]=k; render(); },
  qzIn(key,i,v){ QZ[key].ans[i]=v; },
  qzSubmit, qzReset(key){ delete QZ[key]; render(); },
  async uploadAudio(id,inp){ const f=inp.files[0]; if(!f) return; const ok=await idb.put('audio:'+id, f); toast(ok?'Audio guardado en este dispositivo':'No se pudo guardar (el audio funcionará solo en esta sesión)');
    const slot=$('#audioSlot'); if(slot) slot.innerHTML=`<audio controls style="width:100%" src="${URL.createObjectURL(f)}"></audio>`; },
  notes(id,v){ S.done['notes_'+id]=v; save(); },
  wInput(id,v){ S.writings[id].text=v; save(); const el=$('#wstats'); if(el) el.innerHTML=wStatsHTML(id); },
  wCheck(id,i,v){ S.writings[id].checks[i]=v; save(); },
  wRub(id,i,n){ S.writings[id].rubric[i]=n; save(); render(); },
  wSubmit(id, force){ const w=find('w',id), st=S.writings[id]; const n=wc(st.text);
    if(!force && n<w.min) return ask(`Tienes ${n} palabras y el mínimo es ${w.min}. En el examen se restan puntos. ¿Guardar igualmente?`, ()=>A.wSubmit(id,true), 'Guardar');
    if(Object.keys(st.rubric).length<RUBRIC.length) return toast('Completa la autoevaluación (5 criterios)');
    const first=!st.submitted; st.submitted=n>=w.min; st.date=Date.now(); st.words=n; if(first&&st.submitted) addXP(40);
    S.units[id]={best: Object.values(st.rubric).reduce((a,b)=>a+b,0)/(RUBRIC.length*4), attempts:((S.units[id]||{}).attempts||0)+1};
    save(); checkLevelUp(); checkBadges(); toast(st.submitted?'Idazlana gordeta ✔︎':'Guardado (no cuenta como completado hasta llegar al mínimo de palabras)'); render(); },
  rec: recToggle, timerOnly,
  selfRate(i){ S.done.selfRates=(S.done.selfRates||[]).concat([[Date.now(),i]]).slice(-100); save(); },
  spMove(d){ SP.i+=d; render(); },
  spDone(id){ S.speak[id]={done:true, date:Date.now()}; addXP(25); dayRec().speak=1; save(); checkLevelUp(); checkBadges(); toast('Mintzamena osatuta ✔︎'); location.hash='#speakhub'; },
  newQuick(){ SP={...(SP||{}), quick:null}; render(); },
  simTab(i){ SIM.tab=i; SIM.spI=null; render(); },
  simPick(k,i,j){ SIM[k][i]=j; render(); },
  simCorrect(k){ SIM[k].__sub=true; const qs=k==='rd'?D.sim.reading.q:D.sim.listening.q; qs.forEach((q,i)=>{ if(SIM[k][i]===q.a) addXP(5); }); render(); },
  simW(i,v){ SIM.wr[i]=v; const el=$('#simwc'+i); if(el) el.textContent=wc(v)+' hitz'; },
  simRub(k,i,j,n){ SIM[k][i][j]=n; render(); },
  simSp(i){ SIM.spI=i; render(); },
  simSave(){ const r=simScores(); S.sims.push({date:Date.now(), parts:r.parts}); addXP(60); save(); checkLevelUp(); checkBadges(); toast('Simulakroa gordeta ✔︎'); SIM=null; render(); },
  set(k,v){ S.settings[k]=v; save(); applyTheme(); render(); },
  exportData(){ const txt=JSON.stringify(S); try{ const b=new Blob([txt],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=`euskara-b2-${today()}.json`; a.click(); }catch(e){}
    const m=sheet(`<h3>Copia de seguridad</h3><p class="small muted">Si no se ha descargado un archivo, copia este texto y guárdalo (p. ej. en Notas). Para restaurar: Ajustes → Pegar copia.</p><textarea class="txt" readonly style="min-height:140px;font-size:12px">${esc(txt)}</textarea><button class="btn" style="margin-top:10px" id="cpy">📋 Copiar</button>`);
    m.querySelector('#cpy').onclick=async()=>{ try{ await navigator.clipboard.writeText(txt); toast('Copiado ✔︎'); }catch(e){ m.querySelector('textarea').select(); toast('Selecciona y copia manualmente'); } }; },
  importData(inp){ const f=inp.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>{ try{ const d=JSON.parse(r.result); if(!d||!d.settings) throw 0; S=Object.assign(fresh(),d); store.set(S); applyTheme(); toast('Progreso importado ✔︎'); render(); }catch(e){ toast('Archivo no válido'); } }; r.readAsText(f); },
  reset(){ ask('¿Seguro? Se borrará todo tu progreso de este dispositivo.', ()=>{ S=fresh(); store.set(S); applyTheme(); location.hash='#home'; render(); }, 'Borrar'); },
  pasteImport(){ const m=sheet(`<h3>Pegar copia de seguridad</h3><textarea class="txt" id="impTxt" style="min-height:160px;font-size:13px" placeholder="Pega aquí el texto JSON exportado"></textarea><button class="btn" style="margin-top:10px" id="impGo">Importar</button>`);
    m.querySelector('#impGo').onclick=()=>{ try{ const d=JSON.parse(m.querySelector('#impTxt').value); if(!d||!d.settings) throw 0; S=Object.assign(fresh(),d); store.set(S); applyTheme(); m.remove(); toast('Progreso importado ✔︎'); render(); }catch(e){ toast('Texto no válido'); } }; }
};

/* ---------- INICIO ---------- */
applyTheme(); render(); checkBadges();
if('serviceWorker' in navigator && location.protocol.startsWith('http') && !window.__NO_SW){
  navigator.serviceWorker.register('sw.js').catch(()=>{});
}
window.__EB2 = {ITEMS, S:()=>S, L:()=>L, isCorrect, norm, LEVELS, nodeInfo};
})();

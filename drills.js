/* ENTRENAMIENTO INTENSIVO — ejercicios generados a partir de paradigmas verificados (euskera batua).
   Se añaden como unidades extra de gramática (x1…). Todo es producción: escribir sin opciones. */
(function(){
const D = window.DATA;
const P = ['ni','zu','hura','gu','zuek','haiek'];
const ABS = {ni:'Ni',zu:'Zu',hura:'Hura',gu:'Gu',zuek:'Zuek',haiek:'Haiek'};
const ERG = {ni:'Nik',zu:'Zuk',hura:'Hark',gu:'Guk',zuek:'Zuek',haiek:'Haiek'};
const DAT = {ni:'niri',zu:'zuri',hura:'hari',gu:'guri',zuek:'zuei',haiek:'haiei'};
const cap = s => s.charAt(0).toUpperCase()+s.slice(1);

/* ---------- Paradigmas ---------- */
const NOR = {pres:{ni:'naiz',zu:'zara',hura:'da',gu:'gara',zuek:'zarete',haiek:'dira'},
             past:{ni:'nintzen',zu:'zinen',hura:'zen',gu:'ginen',zuek:'zineten',haiek:'ziren'}};
const NORK = {
  pres_sg:{ni:'dut',zu:'duzu',hura:'du',gu:'dugu',zuek:'duzue',haiek:'dute'},
  pres_pl:{ni:'ditut',zu:'dituzu',hura:'ditu',gu:'ditugu',zuek:'dituzue',haiek:'dituzte'},
  past_sg:{ni:'nuen',zu:'zenuen',hura:'zuen',gu:'genuen',zuek:'zenuten',haiek:'zuten'},
  past_pl:{ni:'nituen',zu:'zenituen',hura:'zituen',gu:'genituen',zuek:'zenituzten',haiek:'zituzten'}};
const NORI = {
  pres_sg:{ni:'zait',zu:'zaizu',hura:'zaio',gu:'zaigu',zuek:'zaizue',haiek:'zaie'},
  pres_pl:{ni:'zaizkit',zu:'zaizkizu',hura:'zaizkio',gu:'zaizkigu',zuek:'zaizkizue',haiek:'zaizkie'},
  past_sg:{ni:'zitzaidan',zu:'zitzaizun',hura:'zitzaion',gu:'zitzaigun',zuek:'zitzaizuen',haiek:'zitzaien'},
  past_pl:{ni:'zitzaizkidan',zu:'zitzaizkizun',hura:'zitzaizkion',gu:'zitzaizkigun',zuek:'zitzaizkizuen',haiek:'zitzaizkien'}};
/* NOR-NORI-NORK: [NORK][NORI] */
const NNK_PRES = {
  ni:{zu:'dizut',hura:'diot',zuek:'dizuet',haiek:'diet'},
  zu:{ni:'didazu',hura:'diozu',gu:'diguzu',haiek:'diezu'},
  hura:{ni:'dit',zu:'dizu',hura:'dio',gu:'digu',zuek:'dizue',haiek:'die'},
  gu:{zu:'dizugu',hura:'diogu',zuek:'dizuegu',haiek:'diegu'},
  zuek:{ni:'didazue',hura:'diozue',gu:'diguzue',haiek:'diezue'},
  haiek:{ni:'didate',zu:'dizute',hura:'diote',gu:'digute',zuek:'dizuete',haiek:'diete'}};
const zki = f => f.replace(/^di/, 'dizki');
const NNK_PAST = {
  ni:{zu:'nizun',hura:'nion',zuek:'nizuen',haiek:'nien'},
  zu:{ni:'zenidan',hura:'zenion',gu:'zenigun',haiek:'zenien'},
  hura:{ni:'zidan',zu:'zizun',hura:'zion',gu:'zigun',zuek:'zizuen',haiek:'zien'},
  gu:{zu:'genizun',hura:'genion',zuek:'genizuen',haiek:'genien'},
  zuek:{ni:'zenidaten',hura:'zenioten',gu:'zeniguten',haiek:'zenieten'},
  haiek:{ni:'zidaten',zu:'zizuten',hura:'zioten',gu:'ziguten',zuek:'zizueten',haiek:'zieten'}};
const HIP = {
  nor_c:{ni:'banintz',zu:'bazina',hura:'balitz',gu:'bagina',zuek:'bazinete',haiek:'balira'},
  nor_r:{ni:'nintzateke',zu:'zinateke',hura:'litzateke',gu:'ginateke',zuek:'zinatekete',haiek:'lirateke'},
  nork_c:{ni:'banu',zu:'bazenu',hura:'balu',gu:'bagenu',zuek:'bazenute',haiek:'balute'},
  nork_r:{ni:'nuke',zu:'zenuke',hura:'luke',gu:'genuke',zuek:'zenukete',haiek:'lukete'},
  pl_c:{ni:'banitu',zu:'bazenitu',hura:'balitu',gu:'bagenitu',zuek:'bazenituzte',haiek:'balituzte'},
  pl_r:{ni:'nituzke',zu:'zenituzke',hura:'lituzke',gu:'genituzke',zuek:'zenituzkete',haiek:'lituzkete'}};
/* Menpekoak: [aux, -ela, -en, -nik, -lako] */
const SUB = {
  da:['dela','den','denik','delako'], du:['duela','duen','duenik','duelako'], dut:['dudala','dudan','dudanik','dudalako'],
  duzu:['duzula','duzun','duzunik','duzulako'], dugu:['dugula','dugun','dugunik','dugulako'], dute:['dutela','duten','dutenik','dutelako'],
  dira:['direla','diren','direnik','direlako'], gara:['garela','garen','garenik','garelako'], naiz:['naizela','naizen','naizenik','naizelako'],
  dago:['dagoela','dagoen','dagoenik','dagoelako'], daude:['daudela','dauden','daudenik','daudelako'], zait:['zaidala','zaidan','zaidanik','zaidalako'],
  zen:['zela','zen','zenik','zelako'], zuen:['zuela','zuen','zuenik','zuelako'], ditu:['dituela','dituen','dituenik','dituelako']};

/* ---------- Generadores ---------- */
const units = []; let seq = 0;
const item = (q,a,tag,hint,ex) => ({t:'in', q, a:Array.isArray(a)?a:[a], tag, hint, ex});
const table = (title, rows, cols) => `<table><tr><th></th>${cols.map(c=>`<th>${c}</th>`).join('')}</tr>${rows.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
function unit(eu, es, lvl, html, ex){ seq++; units.push({id:'x'+seq, eu:'Entrenamendua: '+eu, es:'Entrenamiento intensivo · '+es, lvl, drill:true,
  html:`<p class="tip">🏋️ Unidad de <b>entrenamiento intensivo</b>: todo se escribe sin opciones, como en el examen. Los fallos pasan a «Nire akatsak» y al repaso espaciado.</p>${html}`, examples:[], ex}); }
const chunk = (arr,n) => { const o=[]; for(let i=0;i<arr.length;i+=n) o.push(arr.slice(i,i+n)); return o; };

/* 1. NOR */
unit('NOR orainaldia eta lehenaldia','NOR presente y pasado','A2',
  table('',P.map(p=>[p,NOR.pres[p],NOR.past[p]]),['Presente','Pasado']),
  [...P.map(p=>item(`Gaur ${ABS[p].toLowerCase()==='ni'?'ni':ABS[p].toLowerCase()} goiz etorri ___.`, NOR.pres[p], 'nor', `NOR · presente · ${p}`, `${p} → ${NOR.pres[p]}`)),
   ...P.map(p=>item(`Atzo ${ABS[p].toLowerCase()} berandu iritsi ___.`, NOR.past[p], 'nor', `NOR · pasado · ${p}`, `${p} → ${NOR.past[p]}`))]);

/* 2-3. NOR-NORK */
[['pres','Gaur','presente','orainaldia'],['past','Atzo','pasado','lehenaldia']].forEach(([k,adv,es,eu])=>{
  unit(`NOR-NORK ${eu} (sing./plural)`, `NOR-NORK ${es}: singular y plural`, 'A2',
    table('',P.map(p=>[ERG[p].toLowerCase(),NORK[k+'_sg'][p],NORK[k+'_pl'][p]]),['Objeto sing.','Objeto plural']),
    [...P.map(p=>item(`${adv} ${ERG[p].toLowerCase()} liburua erosi ___.`, NORK[k+'_sg'][p], 'nork', `NOR-NORK · ${es} · ${ERG[p].toLowerCase()} · objeto singular`, `${ERG[p]} + objeto singular → ${NORK[k+'_sg'][p]}`)),
     ...P.map(p=>item(`${adv} ${ERG[p].toLowerCase()} bi liburu erosi ___.`, NORK[k+'_pl'][p], 'sgpl', `NOR-NORK · ${es} · ${ERG[p].toLowerCase()} · objeto plural`, `«bi liburu» es plural: ${ERG[p]} → ${NORK[k+'_pl'][p]}`))]);
});

/* 4-5. NOR-NORI */
[['pres','Orain','presente','orainaldia'],['past','Txikitan','pasado','lehenaldia']].forEach(([k,adv,es,eu])=>{
  unit(`NOR-NORI ${eu} (gustatu, ahaztu…)`, `NOR-NORI ${es}`, 'B1',
    table('',P.map(p=>[DAT[p],NORI[k+'_sg'][p],NORI[k+'_pl'][p]]),['Sing.','Plural']),
    [...P.map(p=>item(`${adv} ${DAT[p]} kafea asko gustatzen ___.`, NORI[k+'_sg'][p], 'nori', `NOR-NORI · ${es} · ${DAT[p]} · singular`, `${DAT[p]} + algo singular → ${NORI[k+'_sg'][p]}`)),
     ...P.map(p=>item(`${adv} ${DAT[p]} sagarrak asko gustatzen ___.`, NORI[k+'_pl'][p], 'nori', `NOR-NORI · ${es} · ${DAT[p]} · plural`, `${DAT[p]} + algo plural (sagarrak) → ${NORI[k+'_pl'][p]}`))]);
});

/* 6-11. NOR-NORI-NORK */
const pairs = []; P.forEach(s=>Object.keys(NNK_PRES[s]).forEach(d=>pairs.push([s,d])));
const nnkTable = map => table('', P.map(s=>[ERG[s].toLowerCase(), ...P.map(d=>map[s][d]||'—')]), P.map(d=>'→ '+DAT[d]));
const nnkItem = (s,d,form,adv,obj,es,objEs) => item(`${adv} ${ERG[s].toLowerCase()} ${DAT[d]} ${obj} eman ___.`, form, 'nnk', `NOR-NORI-NORK · ${es} · ${ERG[s].toLowerCase()} → ${DAT[d]} · ${objEs}`, `${ERG[s]} → ${DAT[d]}, ${objEs}, ${es} → ${form}`);
chunk(pairs,15).forEach((ch,i)=>unit(`NOR-NORI-NORK orainaldia ${i+1}`, `NOR-NORI-NORK presente, objeto singular (${i+1}/2)`, 'B1', nnkTable(NNK_PRES),
  ch.map(([s,d])=>nnkItem(s,d,NNK_PRES[s][d],'Gaur','opari bat','presente','objeto singular'))));
chunk(pairs,15).forEach((ch,i)=>unit(`NOR-NORI-NORK pluralean ${i+1}`, `NOR-NORI-NORK presente, objeto plural -zki- (${i+1}/2)`, 'B1',
  `<p>Objeto plural → se añade <b>-zki-</b>: diot → <b>dizkiot</b>, dit → <b>dizkit</b>.</p>`+nnkTable(Object.fromEntries(P.map(s=>[s,Object.fromEntries(Object.entries(NNK_PRES[s]).map(([d,f])=>[d,zki(f)]))]))),
  ch.map(([s,d])=>nnkItem(s,d,zki(NNK_PRES[s][d]),'Gaur','bi opari','presente','objeto plural'))));
chunk(pairs,15).forEach((ch,i)=>unit(`NOR-NORI-NORK lehenaldia ${i+1}`, `NOR-NORI-NORK pasado, objeto singular (${i+1}/2)`, 'B2', nnkTable(NNK_PAST),
  ch.map(([s,d])=>nnkItem(s,d,NNK_PAST[s][d],'Atzo','opari bat','pasado','objeto singular'))));

/* 12-14. Baldintza hipotetikoak */
const adjAb = p => ['gu','zuek','haiek'].includes(p)?'aberatsak':'aberatsa';
unit('Baldintza hipotetikoak: NOR','Condicional hipotético con NOR (izan, joan, etorri…)','B1',
  table('',P.map(p=>[p,HIP.nor_c[p],HIP.nor_r[p]]),['Condición','Resultado']),
  [...P.map(p=>item(`(${ABS[p]}) ${adjAb(p)} ___, ez ${HIP.nor_r[p]} lanera joango.`, HIP.nor_c[p], 'bald_hip', `condición · NOR · ${p}`, `${p} → ${HIP.nor_c[p]} (si fuera/fuéramos…)`)),
   ...P.map(p=>item(`(${ABS[p]}) ${adjAb(p)} ${HIP.nor_c[p]}, ez ___ lanera joango.`, HIP.nor_r[p], 'bald_hip', `resultado · NOR · ${p}`, `Joan es NOR: ${p} → ${HIP.nor_r[p]}`))]);
unit('Baldintza hipotetikoak: NOR-NORK','Condicional hipotético con NOR-NORK','B1',
  table('',P.map(p=>[ERG[p].toLowerCase(),HIP.nork_c[p],HIP.nork_r[p]]),['Condición','Resultado']),
  [...P.map(p=>item(`(${ERG[p]}) denbora gehiago ___, bidaia bat egingo ${HIP.nork_r[p]}.`, [HIP.nork_c[p],'izango '+HIP.nork_c[p]], 'bald_hip', `condición · NOR-NORK · ${ERG[p].toLowerCase()}`, `${ERG[p]} → ${HIP.nork_c[p]} (también «izango ${HIP.nork_c[p]}»)`)),
   ...P.map(p=>item(`(${ERG[p]}) denbora gehiago ${HIP.nork_c[p]}, bidaia bat egingo ___.`, HIP.nork_r[p], 'bald_hip', `resultado · NOR-NORK · ${ERG[p].toLowerCase()}`, `Egin es NOR-NORK: ${ERG[p]} → ${HIP.nork_r[p]}`))]);
unit('Baldintza hipotetikoak: objektu plurala','Condicional hipotético con objeto plural','B2',
  table('',P.map(p=>[ERG[p].toLowerCase(),HIP.pl_c[p],HIP.pl_r[p]]),['Condición','Resultado']),
  [...P.map(p=>item(`(${ERG[p]}) liburu horiek erosiko ___, gustura irakurriko ${HIP.pl_r[p]}.`, HIP.pl_c[p], 'bald_hip', `condición · objeto plural · ${ERG[p].toLowerCase()}`, `Objeto plural (liburu horiek): ${ERG[p]} → ${HIP.pl_c[p]}`)),
   ...P.map(p=>item(`(${ERG[p]}) liburu horiek erosiko ${HIP.pl_c[p]}, gustura irakurriko ___.`, HIP.pl_r[p], 'bald_hip', `resultado · objeto plural · ${ERG[p].toLowerCase()}`, `Objeto plural: ${ERG[p]} → ${HIP.pl_r[p]}`))]);

/* 15-18. Menpekoak */
const BASE = [['Jon etxean','dago'],['trena berandu iritsiko','da'],['Mirenek lana amaitu','du'],['haiek euskaraz hitz egiten','dute'],
  ['ikasleak etorri','dira'],['zuk arrazoia','duzu'],['nik azterketa gainditu','dut'],['gu goiz aterako','gara'],
  ['nagusiak txostena bidali','zuen'],['bilera luzea izan','zen'],['dendak itxita','daude'],['euskara asko gustatzen','zait']];
const subTable = table('', Object.entries(SUB).map(([k,v])=>[k,...v]), ['-ela','-en','-nik','-lako']);
unit('Menpekoak: -ela','Subordinadas con -ela (uste dut…, esan du…)','B1', subTable,
  BASE.map(([s,a])=>item(`Uste dut ${s} ___ (${a}).`, SUB[a][0], 'ela', `-ela · ${a}`, `${a} → ${SUB[a][0]}`)));
unit('Menpekoak: -en (zehar-galderak)','Interrogativas indirectas con -en (ez dakit ea…)','B1', subTable,
  BASE.map(([s,a])=>item(`Ez dakit ea ${s} ___ (${a}).`, SUB[a][1], 'en', `-en · ${a}`, `Pregunta indirecta: ${a} → ${SUB[a][1]}`)));
unit('Menpekoak: -nik','Subordinadas con -nik (ez dut uste…)','B2', subTable,
  BASE.map(([s,a])=>item(`Ez dut uste ${s} ___ (${a}, usa -nik).`, SUB[a][2], 'nik', `-nik · ${a}`, `Principal negativa: ${a} → ${SUB[a][2]}`)));
unit('Kausazkoak: -lako','Causales con -lako (porque…)','B1', subTable,
  BASE.map(([s,a])=>item(`Hori diot ${s} ___ (${a} + porque).`, SUB[a][3], 'kausa', `-lako · ${a}`, `${a} → ${SUB[a][3]}`)));

D.grammar.push(...units);
D.drillCount = units.reduce((n,u)=>n+u.ex.length,0);
})();

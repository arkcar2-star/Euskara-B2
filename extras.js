/* EXTRAS: audio real y recursos oficiales. Se inyecta en las pantallas de audición, oral y simulacro. */
(function(){
const RES = [
  ['🎧','Modelos de examen B2 con audios oficiales (EOI Euskadi)','https://www.euskadi.eus/azterketak-hizkuntza-eskola-ofizialak/web01-a3hheoi/eu/','Ejercicios, audios MP3 y soluciones de examen reales.'],
  ['✅','Soluciones del modelo B2 (EOI Euskadi)','https://www.euskadi.eus/contenidos/informacion/dic6_modelos_de_examen/es_def/adjuntos/euskara/B2/Euskara_B2_Erantzun_Zuzenak_v2_Orig.pdf','Para corregirte después de hacer el modelo.'],
  ['🗣️','Modelo de prueba oral B2 (2HE)','https://euskadi.eus/contenidos/informacion/azterketaren_ereduak_2he/es_def/adjuntos/2HE-MI_2018.1.pdf','Temas y criterios reales: fluidez, corrección y riqueza.'],
  ['📚','Ikasbil (HABE): vídeos, audios y textos por nivel','https://www.ikasbil.eus','Audio auténtico de hablantes nativos, gratis.'],
  ['🏛️','HABE: convocatorias y exámenes oficiales','https://www.habe.euskadi.eus','Fechas, inscripción y formato vigente.'],
  ['📻','EITB: radio y televisión en euskera','https://www.eitb.eus','Escucha 10 minutos al día de noticias en euskera.']
];
const hasEu = () => { try { return speechSynthesis.getVoices().some(v=>/^eu([-_]|$)/i.test(v.lang)); } catch(e){ return false; } };
function card(){
  const tip = hasEu() ? '' : `<div class="notice" style="margin-bottom:10px"><b>🔊 Voz neuronal en euskera gratis:</b> en el PC abre la app con <b>Microsoft Edge</b>. Edge suele incluir las voces Ainhoa y Ander (eu-ES) y la app las usa automáticamente para audiciones, ejemplos y vocabulario. En el iPhone no hay voz en euskera: usa los audios oficiales de abajo.</div>`;
  return `<div class="card" id="eb2-res" style="margin:12px 0"><h3>Audio real y recursos oficiales</h3>${tip}
    <div class="list">${RES.map(r=>`<a class="item" href="${r[2]}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><div class="ico">${r[0]}</div><div style="flex:1"><div class="eu" style="font-size:15px">${r[1]}</div><div class="small muted">${r[3]}</div></div><span>↗</span></a>`).join('')}</div></div>`;
}
function inject(){
  const r=(location.hash||'#home').slice(1).split('-')[0];
  if(!['listenhub','listen','speakhub','sim'].includes(r)) return;
  const v=document.getElementById('view'); if(!v || v.querySelector('#eb2-res')) return;
  const h1=v.querySelector('h1'); if(h1) h1.insertAdjacentHTML('afterend', card()); else v.insertAdjacentHTML('afterbegin', card());
}
window.addEventListener('hashchange', ()=>setTimeout(inject,30));
new MutationObserver(()=>inject()).observe(document.getElementById('view'), {childList:true});
if('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', ()=>{ document.getElementById('eb2-res')?.remove(); inject(); });
inject();
})();

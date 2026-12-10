/* GRAMATIKA — 10 unidades. Explicaciones en español, ejercicios en euskera batua.
   Tipos: mc (opción múltiple), in (escribir sin opciones), ord (ordenar palabras).
   tag = estructura que se mide para el dominio. */
window.DATA = window.DATA || {};
DATA.tags = {
  nor: 'NOR (izan)', nork: 'NOR-NORK (ukan)', sgpl: 'Singular / plural', nori: 'NOR-NORI',
  nnk: 'NOR-NORI-NORK', aspektua: 'Tiempos y aspecto', sintetikoak: 'Verbos sintéticos',
  bald_erreala: 'Condicional real (ba-)', bald_hip: 'Condicional hipotético',
  bald_iragana: 'Condicional pasado', ela: 'Subordinadas -ela', en: 'Interrogativas -en',
  nik: 'Subordinadas -nik', tzea: 'Estructura -tzea', tzeko: 'Estructura -tzeko',
  kontzesiboak: 'Concesivas (arren / nahiz eta)', erlatiboak: 'Relativas', konparazioak: 'Comparativas',
  lokailuak: 'Conectores', ortografia: 'Ortografía batua', formala: 'Registro formal', kausa: 'Causales -lako'
};

DATA.grammar = [
{
  id: 'g1', eu: 'NOR: izan eta aditz iragangaitzak', es: 'NOR: el verbo izan y los verbos intransitivos', lvl: 'A2',
  html: `
<p>Los verbos <b>intransitivos</b> (no tienen objeto directo) usan el auxiliar <b>izan</b>. El sujeto va en <b>absolutivo</b> (sin marca): <i>ni, zu, hura, gu, zuek, haiek</i>.</p>
<table><tr><th>NOR</th><th>Presente</th><th>Pasado</th></tr>
<tr><td>ni</td><td>naiz</td><td>nintzen</td></tr>
<tr><td>zu</td><td>zara</td><td>zinen</td></tr>
<tr><td>hura</td><td>da</td><td>zen</td></tr>
<tr><td>gu</td><td>gara</td><td>ginen</td></tr>
<tr><td>zuek</td><td>zarete</td><td>zineten</td></tr>
<tr><td>haiek</td><td>dira</td><td>ziren</td></tr></table>
<p>Verbos típicos con NOR: <i>izan, etorri, joan, geratu, iritsi, jaio, bizi izan, atera (salir), ibili, ezkondu</i>.</p>
<p class="tip">🔑 Truco: si puedes preguntar <b>«¿qué?»</b> al verbo (¿qué compras?), normalmente es NOR-NORK. Si no (¿qué vas? ✗), es NOR.</p>
<p class="tip">⚠️ <b>Egon</b> (estar) es sintético: <i>nago, zaude, dago, gaude, zaudete, daude</i> · pasado <i>nengoen, zeunden, zegoen, geunden, zeundeten, zeuden</i>.</p>`,
  examples: [
    ['Ni Donostian bizi naiz.', 'Vivo en Donostia.'],
    ['Atzo berandu iritsi ginen.', 'Ayer llegamos tarde.'],
    ['Nire gurasoak Bilbon jaio ziren.', 'Mis padres nacieron en Bilbao.'],
    ['Gaur nekatuta nago.', 'Hoy estoy cansado.']
  ],
  ex: [
    {t:'mc', q:'Ni Donostiakoa ___.', o:['naiz','da','dut','gara'], a:0, tag:'nor', ex:'Sujeto «ni» + verbo izan en presente → naiz.'},
    {t:'mc', q:'Gu atzo goiz atera ___ lanetik.', o:['ginen','genuen','gara','ziren'], a:0, tag:'nor', ex:'«Atera» (salir) es intransitivo aquí; sujeto «gu», pasado → ginen.'},
    {t:'in', q:'Haiek bihar etorriko ___.', a:['dira'], tag:'nor', hint:'NOR, haiek, presente', ex:'Etorri es NOR. Haiek → dira. El futuro se forma con -ko + auxiliar en presente.'},
    {t:'in', q:'Zuek atzo berandu iritsi ___.', a:['zineten'], tag:'nor', hint:'NOR, zuek, pasado', ex:'Zuek en pasado → zineten (presente: zarete).'},
    {t:'in', q:'Nire anaia 1995ean jaio ___.', a:['zen'], tag:'nor', hint:'NOR, hura, pasado', ex:'Hura en pasado → zen.'},
    {t:'mc', q:'Zu non bizi ___?', o:['zara','zaude','duzu','da'], a:0, tag:'nor', ex:'«Bizi izan» es NOR: zu → zara. «Zaude» es de egon (estar).'},
    {t:'in', q:'Gaur oso nekatuta ___ (egon, ni).', a:['nago'], tag:'sintetikoak', hint:'egon, ni, presente', ex:'Egon sintético: ni → nago.'},
    {t:'mc', q:'Gaur goizean Bilbora joan ___ (gu).', o:['gara','dugu','ditugu','dira'], a:0, tag:'nor', ex:'Joan es NOR. Pasado reciente (gaur) → presente perfecto: joan gara.'},
    {t:'in', q:'Zu eta biok lankideak ___.', a:['gara'], tag:'nor', hint:'«zu eta biok» = nosotros dos', ex:'«Zu eta biok» = gu → gara.'},
    {t:'ord', q:'Mis amigos se quedaron en casa.', w:['Nire','lagunak','etxean','geratu','ziren'], a:['Nire lagunak etxean geratu ziren','Nire lagunak geratu ziren etxean','Etxean geratu ziren nire lagunak'], tag:'nor', ex:'Sujeto plural (haiek) + NOR pasado → ziren. Orden neutro: sujeto + lugar + verbo.'}
  ]
},
{
  id: 'g2', eu: 'NOR-NORK: ukan, singularra eta plurala', es: 'NOR-NORK: el auxiliar ukan, singular y plural', lvl: 'A2',
  html: `
<p>Los verbos <b>transitivos</b> usan el auxiliar <b>ukan</b>. El sujeto lleva <b>ergativo (-k)</b>: <i>nik, zuk, hark, guk, zuek, haiek</i>.</p>
<table><tr><th>NORK</th><th>Objeto sing.</th><th>Objeto plural</th><th>Pasado sing.</th><th>Pasado plural</th></tr>
<tr><td>nik</td><td>dut</td><td>ditut</td><td>nuen</td><td>nituen</td></tr>
<tr><td>zuk</td><td>duzu</td><td>dituzu</td><td>zenuen</td><td>zenituen</td></tr>
<tr><td>hark</td><td>du</td><td>ditu</td><td>zuen</td><td>zituen</td></tr>
<tr><td>guk</td><td>dugu</td><td>ditugu</td><td>genuen</td><td>genituen</td></tr>
<tr><td>zuek</td><td>duzue</td><td>dituzue</td><td>zenuten</td><td>zenituzten</td></tr>
<tr><td>haiek</td><td>dute</td><td>dituzte</td><td>zuten</td><td>zituzten</td></tr></table>
<p class="tip">🔑 El auxiliar concuerda con <b>el objeto</b> (singular/plural) y con <b>el sujeto</b>. <i>Nik liburua erosi <b>dut</b> / Nik liburuak erosi <b>ditut</b>.</i></p>
<p class="tip">⚠️ Con números (bi, hiru…) el objeto es plural: <i>bi kafe hartu <b>ditut</b></i>.</p>
<p><b>Trampa clásica de -ak:</b> <i>mutilak</i> puede ser «el chico» (ergativo singular, -a + -k) o «los chicos» (absolutivo plural). El auxiliar te lo dice:</p>
<ul><li><i>Mutil<b>ak</b> ogia erosi <b>du</b></i> → un chico (ergativo sing.).</li>
<li><i>Mutil<b>ek</b> ogia erosi <b>dute</b></i> → varios chicos (ergativo plural = <b>-ek</b>).</li>
<li><i>Mutil<b>ak</b> etorri <b>dira</b></i> → varios chicos (NOR plural).</li></ul>`,
  examples: [
    ['Nik kafe bat hartu dut.', 'He tomado un café.'],
    ['Guk atzo sarrerak erosi genituen.', 'Ayer compramos las entradas.'],
    ['Langileek eskaerak bidali dituzte.', 'Los trabajadores han enviado los pedidos.']
  ],
  ex: [
    {t:'mc', q:'Nik kafe bat ___.', o:['dut','ditut','naiz','du'], a:0, tag:'nork', ex:'Sujeto nik, objeto singular → dut.'},
    {t:'mc', q:'Nik bi kafe ___.', o:['dut','ditut','dute','dituzu'], a:1, tag:'sgpl', ex:'Con un número, el objeto es plural → ditut.'},
    {t:'in', q:'Zuk liburuak erosi ___?', a:['dituzu'], tag:'sgpl', hint:'zuk + objeto plural', ex:'Zuk + objeto plural (liburuak) → dituzu.'},
    {t:'in', q:'Guk atzo autoa garbitu ___.', a:['genuen'], tag:'nork', hint:'guk, pasado, objeto sing.', ex:'Guk + pasado + objeto singular → genuen.'},
    {t:'in', q:'Langileek eskaerak bidali ___.', a:['dituzte'], tag:'sgpl', hint:'haiek + objeto plural', ex:'Langileek = ergativo plural (haiek); eskaerak = plural → dituzte.'},
    {t:'mc', q:'Atzo zuk mezu asko bidali ___.', o:['zenituen','zenuen','dituzu','zinen'], a:0, tag:'sgpl', ex:'«Mezu asko» es plural; zuk, pasado → zenituen.'},
    {t:'mc', q:'Ikasleek azterketa gainditu ___.', o:['dute','dituzte','du','dira'], a:0, tag:'nork', ex:'Sujeto plural (ikasleek = haiek), objeto singular (azterketa) → dute.'},
    {t:'in', q:'Nik gakoak galdu ___.', a:['ditut'], tag:'sgpl', hint:'nik + objeto plural', ex:'Gakoak (las llaves) = plural → ditut.'},
    {t:'mc', q:'«Mutilak ogia erosi du.» ¿Cuántos chicos han comprado pan?', o:['Uno','Varios'], a:0, tag:'sgpl', ex:'«du» = hark. Mutilak aquí es ergativo singular (mutila + -k).'},
    {t:'mc', q:'«Mutilek ogia erosi dute.» ¿Cuántos chicos?', o:['Uno','Varios'], a:1, tag:'sgpl', ex:'-ek = ergativo plural, y el auxiliar dute lo confirma.'},
    {t:'ord', q:'Compramos las entradas ayer.', w:['Guk','atzo','sarrerak','erosi','genituen'], a:['Guk atzo sarrerak erosi genituen','Guk sarrerak atzo erosi genituen','Atzo guk sarrerak erosi genituen'], tag:'sgpl', ex:'Sarrerak es plural → genituen.'}
  ]
},
{
  id: 'g3', eu: 'NOR-NORI eta NOR-NORI-NORK', es: 'NOR-NORI y NOR-NORI-NORK (dativo)', lvl: 'B1',
  html: `
<p><b>NOR-NORI</b>: verbos como <i>gustatu, ahaztu, iruditu, gertatu, tokatu</i>. La cosa es NOR y la persona afectada NORI (dativo: <i>niri, zuri, hari, guri, zuei, haiei</i>).</p>
<table><tr><th>NORI</th><th>Sing.</th><th>Plural</th><th>Pasado sing.</th></tr>
<tr><td>niri</td><td>zait</td><td>zaizkit</td><td>zitzaidan</td></tr>
<tr><td>zuri</td><td>zaizu</td><td>zaizkizu</td><td>zitzaizun</td></tr>
<tr><td>hari</td><td>zaio</td><td>zaizkio</td><td>zitzaion</td></tr>
<tr><td>guri</td><td>zaigu</td><td>zaizkigu</td><td>zitzaigun</td></tr>
<tr><td>zuei</td><td>zaizue</td><td>zaizkizue</td><td>zitzaizuen</td></tr>
<tr><td>haiei</td><td>zaie</td><td>zaizkie</td><td>zitzaien</td></tr></table>
<p><b>NOR-NORI-NORK</b>: dar, decir, enviar, explicar… a alguien (<i>eman, esan, bidali, azaldu, eskatu, erantzun</i>). Formas más útiles (objeto singular, presente):</p>
<table><tr><th>NORK → NORI</th><th>Forma</th><th>Objeto plural</th><th>Pasado</th></tr>
<tr><td>nik → hari</td><td>diot</td><td>dizkiot</td><td>nion</td></tr>
<tr><td>zuk → hari</td><td>diozu</td><td>dizkiozu</td><td>zenion</td></tr>
<tr><td>hark → hari</td><td>dio</td><td>dizkio</td><td>zion</td></tr>
<tr><td>hark → niri</td><td>dit</td><td>dizkit</td><td>zidan</td></tr>
<tr><td>zuk → niri</td><td>didazu</td><td>dizkidazu</td><td>zenidan</td></tr>
<tr><td>nik → zuri</td><td>dizut</td><td>dizkizut</td><td>nizun</td></tr>
<tr><td>hark → guri</td><td>digu</td><td>dizkigu</td><td>zigun</td></tr>
<tr><td>haiek → guri</td><td>digute</td><td>dizkigute</td><td>ziguten</td></tr>
<tr><td>nik → haiei</td><td>diet</td><td>dizkiet</td><td>nien</td></tr>
<tr><td>guk → haiei</td><td>diegu</td><td>dizkiegu</td><td>genien</td></tr></table>
<p class="tip">🔑 Plural del objeto → se añade <b>-zki-</b>: diot → di<b>zki</b>ot.</p>`,
  examples: [
    ['Euskara asko gustatzen zait.', 'Me gusta mucho el euskera.'],
    ['Gakoak ahaztu zaizkit.', 'Se me han olvidado las llaves.'],
    ['Bezeroari arazoa azaldu diot.', 'Le he explicado el problema al cliente.'],
    ['Nagusiak txostena bidali dit.', 'El jefe me ha enviado el informe.']
  ],
  ex: [
    {t:'mc', q:'Euskara asko gustatzen ___.', o:['zait','dut','naiz','zaizkit'], a:0, tag:'nori', ex:'Gustatu es NOR-NORI. Lo que gusta (euskara) es singular → zait.'},
    {t:'mc', q:'Mendiko ibilaldiak asko gustatzen ___.', o:['zaizkit','zait','ditut','dira'], a:0, tag:'nori', ex:'Lo que gusta es plural (ibilaldiak) → zaizkit.'},
    {t:'in', q:'Gakoak ahaztu ___ (niri).', a:['zaizkit'], tag:'nori', hint:'NOR plural, NORI niri', ex:'Gakoak = plural → zaizkit.'},
    {t:'in', q:'Nik amari loreak eman ___.', a:['dizkiot'], tag:'nnk', hint:'nik → hari, objeto plural', ex:'Nik → amari (hari), loreak plural → dizkiot.'},
    {t:'in', q:'Nik amari opari bat eman ___.', a:['diot'], tag:'nnk', hint:'nik → hari, objeto sing.', ex:'Objeto singular → diot.'},
    {t:'mc', q:'Nagusiak (niri) txostena bidali ___.', o:['dit','diot','dio','didazu'], a:0, tag:'nnk', ex:'Hark → niri, objeto singular → dit.'},
    {t:'in', q:'Zuk (niri) egia esan ___?', a:['didazu'], tag:'nnk', hint:'zuk → niri', ex:'Zuk → niri → didazu.'},
    {t:'in', q:'Guk bezeroei erantzun ___.', a:['diegu'], tag:'nnk', hint:'guk → haiei', ex:'Erantzun lleva dativo: guk → bezeroei (haiei) → diegu.'},
    {t:'mc', q:'Atzo (nik) zuri mezu bat bidali ___.', o:['nizun','dizut','zidan','nion'], a:0, tag:'nnk', ex:'Nik → zuri, pasado → nizun.'},
    {t:'mc', q:'Bezeroak (guri) kexa bat jarri ___.', o:['digu','diogu','dio','gaitu'], a:0, tag:'nnk', ex:'Hark → guri → digu.'},
    {t:'in', q:'Gaur lankideari laguntza eskatu ___ (nik).', a:['diot'], tag:'nnk', hint:'nik → hari', ex:'Eskatu (pedir) a alguien: nik → hari → diot.'},
    {t:'ord', q:'Le he explicado el problema al cliente.', w:['Bezeroari','arazoa','azaldu','diot'], a:['Bezeroari arazoa azaldu diot','Arazoa bezeroari azaldu diot'], tag:'nnk', ex:'Nik → bezeroari (hari) → diot.'}
  ]
},
{
  id: 'g4', eu: 'Aditz-denborak eta aspektua', es: 'Presente, pasado, futuro y aspecto', lvl: 'A2',
  html: `
<p>En euskera el tiempo depende de <b>la forma del verbo principal</b> (aspecto) + <b>el auxiliar</b> (presente o pasado).</p>
<table><tr><th>Forma</th><th>Uso</th><th>Ejemplo</th></tr>
<tr><td>-tzen / -ten</td><td>habitual</td><td>Egunero lanera <b>joaten</b> naiz.</td></tr>
<tr><td>participio</td><td>acabado</td><td>Gaur lanera <b>joan</b> naiz.</td></tr>
<tr><td>-ko / -go</td><td>futuro</td><td>Bihar lanera <b>joango</b> naiz.</td></tr></table>
<p>Con auxiliar en <b>pasado</b>: <i>joaten nintzen</i> (iba), <i>joan nintzen</i> (fui), <i>joango nintzen</i> (iría / iba a ir).</p>
<p class="tip">🔑 <b>Gaur</b> (hoy) → auxiliar presente: <i>Gaur goizean joan naiz</i>. <b>Atzo / iaz</b> → auxiliar pasado: <i>Atzo joan nintzen</i>.</p>
<p>Verbos sintéticos frecuentes: <b>jakin</b> (dakit, dakizu, daki… · pasado nekien), <b>egon</b> (nago… · nengoen), <b>joan</b> (noa, zoaz, doa…), <b>etorri</b> (nator, zatoz, dator…), <b>eduki</b> (daukat, daukazu, dauka…).</p>`,
  examples: [
    ['Txikitan euskaraz hitz egiten nuen.', 'De pequeño hablaba en euskera.'],
    ['Iaz Londresera joan nintzen.', 'El año pasado fui a Londres.'],
    ['Hurrengo astean azterketa egingo dut.', 'La semana que viene haré el examen.']
  ],
  ex: [
    {t:'mc', q:'Gaur goizean medikuarenera joan ___.', o:['naiz','nintzen','nengoen','noa'], a:0, tag:'aspektua', ex:'«Gaur» → auxiliar en presente: joan naiz.'},
    {t:'mc', q:'Iaz Londresera joan ___.', o:['nintzen','naiz','nago','dut'], a:0, tag:'aspektua', ex:'«Iaz» (el año pasado) → pasado: joan nintzen.'},
    {t:'in', q:'Bihar goizean lanera ___ naiz (joan).', a:['joango'], tag:'aspektua', hint:'futuro', ex:'Futuro: participio + -ko/-go → joango.'},
    {t:'in', q:'Egunero autobusez ___ naiz (etorri).', a:['etortzen'], tag:'aspektua', hint:'habitual', ex:'Habitual: -tzen → etortzen.'},
    {t:'in', q:'Txikitan euskaraz hitz egiten ___ (nik).', a:['nuen'], tag:'aspektua', hint:'NOR-NORK, nik, pasado', ex:'Hitz egin es NOR-NORK; habitual en pasado → hitz egiten nuen.'},
    {t:'in', q:'Bihar lan asko ___ dugu (egin).', a:['egingo'], tag:'aspektua', hint:'futuro', ex:'Egin → egingo.'},
    {t:'mc', q:'Zer ___ zuk horri buruz?', o:['dakizu','dakit','daki','jakin'], a:0, tag:'sintetikoak', ex:'Jakin sintético: zuk → dakizu.'},
    {t:'in', q:'Atzo oso nekatuta ___ (egon, ni).', a:['nengoen'], tag:'sintetikoak', hint:'egon, pasado', ex:'Egon pasado: ni → nengoen.'},
    {t:'mc', q:'Hurrengo astean Euskotrenen azterketa ___ dut.', o:['egingo','egiten','egin','egina'], a:0, tag:'aspektua', ex:'Futuro → egingo dut.'},
    {t:'ord', q:'Antes trabajaba en un taller.', w:['Lehen','tailer','batean','lan','egiten','nuen'], a:['Lehen tailer batean lan egiten nuen','Lehen lan egiten nuen tailer batean'], tag:'aspektua', ex:'Habitual en pasado: lan egiten nuen.'}
  ]
},
{
  id: 'g5', eu: 'Baldintzak: errealak eta hipotetikoak', es: 'Condicionales reales e hipotéticos', lvl: 'B1',
  html: `
<p><b>1. Condicional real</b> (posible): <b>ba-</b> + auxiliar en presente. La principal en futuro o presente.</p>
<p><i>Bihar euria egiten <b>badu</b>, etxean geratuko naiz.</i> (ba + du) · <i>Garaiz iristen <b>banaiz</b>, deituko dizut.</i></p>
<p><b>2. Condicional hipotético</b> (poco probable o irreal en el presente):</p>
<table><tr><th></th><th>Condición (NOR)</th><th>Resultado (NOR)</th><th>Condición (NORK)</th><th>Resultado (NORK)</th></tr>
<tr><td>ni</td><td>banintz</td><td>nintzateke</td><td>banu</td><td>nuke</td></tr>
<tr><td>zu</td><td>bazina</td><td>zinateke</td><td>bazenu</td><td>zenuke</td></tr>
<tr><td>hura</td><td>balitz</td><td>litzateke</td><td>balu</td><td>luke</td></tr>
<tr><td>gu</td><td>bagina</td><td>ginateke</td><td>bagenu</td><td>genuke</td></tr>
<tr><td>zuek</td><td>bazinete</td><td>zinatekete</td><td>bazenute</td><td>zenukete</td></tr>
<tr><td>haiek</td><td>balira</td><td>lirateke</td><td>balute</td><td>lukete</td></tr></table>
<p>Objeto plural en NORK: banitu, bazenitu, balitu… → nituzke, zenituzke, lituzke…</p>
<p class="tip">🔑 Con <b>izan / ukan</b> solos: <i>Aberatsa <b>banintz</b>… / Diru gehiago <b>banu</b>…</i> Con otros verbos: <b>-ko + ba-</b>: <i>Etorri<b>ko</b> balitz…, erosi<b>ko</b> banu…</i>. El resultado también lleva -ko: <i>joan<b>go</b> nintzateke, erosi<b>ko</b> nuke</i>.</p>`,
  examples: [
    ['Diru gehiago banu, etxe bat erosiko nuke.', 'Si tuviera más dinero, compraría una casa.'],
    ['Zu nire lekuan egongo bazina, zer egingo zenuke?', 'Si estuvieras en mi lugar, ¿qué harías?'],
    ['Euskara ondo jakingo banu, Euskotrenen lan egingo nuke.', 'Si supiera bien euskera, trabajaría en Euskotren.']
  ],
  ex: [
    {t:'mc', q:'Diru gehiago ___, etxe bat erosiko nuke.', o:['banu','badut','banuen','nuke'], a:0, tag:'bald_hip', ex:'Hipotético con ukan, ni → banu.'},
    {t:'mc', q:'Aberatsa ___, ez nuke lanik egingo.', o:['banintz','banaiz','nintzateke','bada'], a:0, tag:'bald_hip', ex:'Hipotético con izan, ni → banintz.'},
    {t:'in', q:'Denbora ___, zurekin etorriko nintzateke (izan/ukan, ni).', a:['banu','izango banu'], tag:'bald_hip', hint:'condición hipotética, nik', ex:'«Tener tiempo» = denbora izan (NOR-NORK) → banu (o «izango banu»).'},
    {t:'in', q:'Zu nire lekuan egongo ___, zer egingo zenuke?', a:['bazina'], tag:'bald_hip', hint:'NOR, zu', ex:'Egon es NOR: zu → bazina.'},
    {t:'in', q:'Euskara ondo jakingo banu, Euskotrenen lan egingo ___.', a:['nuke'], tag:'bald_hip', hint:'resultado, nik', ex:'Lan egin es NOR-NORK: resultado ni → nuke.'},
    {t:'in', q:'Bihar euria egiten ___, etxean geratuko naiz.', a:['badu'], tag:'bald_erreala', hint:'condicional real', ex:'Real/posible: ba + du → badu.'},
    {t:'mc', q:'Gaur garaiz iristen ___, deituko dizut.', o:['banaiz','banintz','naiz','bada'], a:0, tag:'bald_erreala', ex:'Real: ba + naiz → banaiz.'},
    {t:'in', q:'Hori jakingo bagenu, ez ___ etorriko (gu).', a:['ginateke'], tag:'bald_hip', hint:'resultado NOR, gu', ex:'Etorri es NOR: resultado gu → ginateke.'},
    {t:'mc', q:'Haiek gonbidatuko balute, joango ___ (gu).', o:['ginateke','genuke','gara','ginen'], a:0, tag:'bald_hip', ex:'Joan es NOR: gu → ginateke.'},
    {t:'mc', q:'Liburu horiek erosiko ___, asko ikasiko zenuke.', o:['bazenitu','bazenu','badituzu','zenituzke'], a:0, tag:'bald_hip', ex:'Zuk + objeto plural (liburu horiek) → bazenitu.'},
    {t:'ord', q:'Si tuviera coche, iría a trabajar en coche.', w:['Autoa','banu','lanera','autoz','joango','nintzateke'], a:['Autoa banu lanera autoz joango nintzateke','Autoa banu autoz joango nintzateke lanera','Autoa banu autoz lanera joango nintzateke'], tag:'bald_hip', ex:'Condición: banu. Resultado con joan (NOR): joango nintzateke.'}
  ]
},
{
  id: 'g6', eu: 'Baldintza iraganak', es: 'Condicionales hipotéticos en pasado', lvl: 'B2',
  html: `
<p>Para hablar de algo que <b>no ocurrió</b> (si hubiera…, habría…):</p>
<p><b>Condición:</b> participio (+ <i>izan</i>) + forma <b>ba-</b> hipotética: <i>etorri (izan) <b>banintz</b>, ikasi (izan) <b>banu</b></i>.</p>
<p><b>Resultado:</b> -ko + auxiliar en pasado. Hay dos formas válidas:</p>
<ul><li>Más frecuente: <i>gaindituko <b>nuen</b>, joango <b>nintzen</b></i></li>
<li>Más formal: <i>gaindituko <b>nukeen</b>, joango <b>nintzatekeen</b></i></li></ul>
<table><tr><th></th><th>NOR</th><th>NORK</th></tr>
<tr><td>ni</td><td>nintzen / nintzatekeen</td><td>nuen / nukeen</td></tr>
<tr><td>zu</td><td>zinen / zinatekeen</td><td>zenuen / zenukeen</td></tr>
<tr><td>hura</td><td>zen / zatekeen</td><td>zuen / zukeen</td></tr>
<tr><td>gu</td><td>ginen / ginatekeen</td><td>genuen / genukeen</td></tr></table>
<p class="tip">⚠️ Diferencia clave: <i>Etorri<b>ko</b> balitz</i> = si viniera (presente/futuro). <i>Etorri (izan) balitz</i> = si hubiera venido (pasado).</p>
<p class="tip">🗣️ En las respuestas escritas de esta app se aceptan las dos formas del resultado.</p>`,
  examples: [
    ['Gehiago ikasi izan banu, azterketa gaindituko nuen.', 'Si hubiera estudiado más, habría aprobado el examen.'],
    ['Lehenago esan izan bazenit, lagunduko nizun.', 'Si me lo hubieras dicho antes, te habría ayudado.'],
    ['Garaiz atera bagina, ez genuen trena galduko.', 'Si hubiéramos salido a tiempo, no habríamos perdido el tren.']
  ],
  ex: [
    {t:'mc', q:'Gehiago ikasi izan ___, azterketa gaindituko nuen.', o:['banu','badut','banuen','nuke'], a:0, tag:'bald_iragana', ex:'Condición hipotética, nik → banu.'},
    {t:'in', q:'Lehenago esan izan bazenit, lagunduko ___ (nik zuri).', a:['nizun','nizukeen'], tag:'bald_iragana', hint:'resultado pasado, nik → zuri', ex:'Nik → zuri en pasado → nizun (formal: nizukeen).'},
    {t:'mc', q:'Garaiz atera bagina, trena ez ___ galduko.', o:['genuen','genuke','dugu','gara'], a:0, tag:'bald_iragana', ex:'Galdu es NOR-NORK; resultado pasado gu → genuen (también genukeen).'},
    {t:'in', q:'Euria egin ez balu, hondartzara joango ___ (gu).', a:['ginen','ginatekeen'], tag:'bald_iragana', hint:'NOR, gu, pasado', ex:'Joan es NOR: ginen (formal: ginatekeen).'},
    {t:'mc', q:'«Etorri balitz» significa…', o:['si hubiera venido','si viniera','si viene'], a:0, tag:'bald_iragana', ex:'Participio sin -ko → pasado (si hubiera venido).'},
    {t:'mc', q:'«Si viniera mañana…» se dice:', o:['Bihar etorriko balitz','Bihar etorri balitz','Bihar etortzen bada'], a:0, tag:'bald_hip', ex:'Hipotético presente/futuro: -ko + balitz.'},
    {t:'in', q:'Zuk deitu izan ___, joango nintzen.', a:['bazenu'], tag:'bald_iragana', hint:'condición, zuk', ex:'Deitu es NOR-NORK: zuk → bazenu.'},
    {t:'in', q:'Haiek abisatu izan balute, ez ___ etorriko (ni).', a:['nintzen','nintzatekeen'], tag:'bald_iragana', hint:'NOR, ni, pasado', ex:'Etorri es NOR: nintzen (formal: nintzatekeen).'},
    {t:'mc', q:'Atzo ikusi banu, esango ___ (nik hari).', o:['nion','diot','dio','nizun'], a:0, tag:'bald_iragana', ex:'Nik → hari, pasado → nion (también niokeen).'},
    {t:'ord', q:'Si hubiera sabido euskera, habría conseguido el trabajo.', w:['Euskara','jakin','izan','banu','lana','lortuko','nuen'], a:['Euskara jakin izan banu lana lortuko nuen','Euskara jakin izan banu lortuko nuen lana'], tag:'bald_iragana', ex:'Condición: jakin izan banu. Resultado: lortuko nuen.'}
  ]
},
{
  id: 'g7', eu: 'Menpekoak: -ela, -en, -nik', es: 'Subordinadas con -ela, -en y -nik', lvl: 'B1',
  html: `
<p><b>-ela</b> (que…): tras <i>uste dut, esan du, badakit, iruditzen zait</i>.</p>
<p><b>-en</b>: preguntas indirectas (<i>ez dakit <b>non</b> dagoen</i>) y relativas.</p>
<p><b>-nik</b>: cuando el verbo principal de pensar/decir está <b>en negativo</b>: <i>Ez dut uste etorriko de<b>nik</b>.</i></p>
<table><tr><th>Auxiliar</th><th>-ela</th><th>-en</th><th>-nik</th></tr>
<tr><td>da</td><td>dela</td><td>den</td><td>denik</td></tr>
<tr><td>du</td><td>duela</td><td>duen</td><td>duenik</td></tr>
<tr><td>dut</td><td>dudala</td><td>dudan</td><td>dudanik</td></tr>
<tr><td>duzu</td><td>duzula</td><td>duzun</td><td>duzunik</td></tr>
<tr><td>naiz</td><td>naizela</td><td>naizen</td><td>naizenik</td></tr>
<tr><td>dira</td><td>direla</td><td>diren</td><td>direnik</td></tr>
<tr><td>dute</td><td>dutela</td><td>duten</td><td>dutenik</td></tr>
<tr><td>dago</td><td>dagoela</td><td>dagoen</td><td>dagoenik</td></tr>
<tr><td>zait</td><td>zaidala</td><td>zaidan</td><td>zaidanik</td></tr></table>
<p class="tip">🔑 Fíjate: <b>-t</b> final se convierte en <b>-d-</b>: du<b>t</b> → du<b>d</b>ala.</p>
<p class="tip">ℹ️ Con verbo principal negativo, en la lengua hablada también se oye -ela; en los exámenes conviene usar <b>-nik</b>.</p>`,
  examples: [
    ['Uste dut bihar euria egingo duela.', 'Creo que mañana lloverá.'],
    ['Ez dakit non dagoen geltokia.', 'No sé dónde está la estación.'],
    ['Ez dut uste arrazoia dutenik.', 'No creo que tengan razón.']
  ],
  ex: [
    {t:'mc', q:'Uste dut bihar euria egingo ___.', o:['duela','duen','duenik','du'], a:0, tag:'ela', ex:'Afirmativo «uste dut» → -ela: duela.'},
    {t:'in', q:'Esan didate azterketa zaila ___ (da).', a:['dela'], tag:'ela', hint:'-ela', ex:'da → dela.'},
    {t:'in', q:'Ez dakit non ___ geltokia (dago).', a:['dagoen'], tag:'en', hint:'pregunta indirecta', ex:'Pregunta indirecta (non) → -en: dagoen.'},
    {t:'in', q:'Ez dut uste hori egia ___ (da, usa -nik).', a:['denik'], tag:'nik', hint:'principal negativo', ex:'«Ez dut uste» → -nik: denik.'},
    {t:'mc', q:'Galdetu dit zergatik berandu iritsi ___.', o:['naizen','naizela','naizenik','naiz'], a:0, tag:'en', ex:'Pregunta indirecta (zergatik) → -en: naizen.'},
    {t:'in', q:'Badakit zuk arrazoia ___ (duzu).', a:['duzula'], tag:'ela', hint:'-ela', ex:'duzu → duzula.'},
    {t:'mc', q:'Ez da egia gerenteak hori esan ___.', o:['duenik','duela','duen','du'], a:0, tag:'nik', ex:'«Ez da egia» (negativo) → -nik: duenik.'},
    {t:'in', q:'Ez dakit noiz etorriko ___ (dira).', a:['diren'], tag:'en', hint:'pregunta indirecta', ex:'Noiz → -en: diren.'},
    {t:'in', q:'Ez dut esan lan hau gustatzen ___ (zait, usa -nik).', a:['zaidanik'], tag:'nik', hint:'zait + -nik', ex:'zait → zaidanik (la -t pasa a -d-).'},
    {t:'mc', q:'Iruditzen zait nagusia haserre ___.', o:['dagoela','dagoen','dagoenik','dago'], a:0, tag:'ela', ex:'«Iruditzen zait» afirmativo → -ela: dagoela.'},
    {t:'ord', q:'No creo que tengan razón.', w:['Ez','dut','uste','arrazoia','dutenik'], a:['Ez dut uste arrazoia dutenik'], tag:'nik', ex:'Negativo + -nik: dutenik.'}
  ]
},
{
  id: 'g8', eu: '-tzea, -tzeko eta kontzesiboak', es: '-tzea, -tzeko y concesivas (arren, nahiz eta)', lvl: 'B1',
  html: `
<p><b>-tzea</b> convierte el verbo en sustantivo («el hecho de…»): <i>Euskara ikas<b>tea</b> garrantzitsua da. Gustatzen zait irakur<b>tzea</b>.</i></p>
<p><b>-tzeko</b> expresa <b>finalidad</b> («para…») o <b>mandatos indirectos</b>: <i>Euskaltegira noa euskara ikas<b>teko</b>. Esan dit goiz etor<b>tzeko</b>.</i></p>
<p class="tip">🔑 La terminación depende del verbo: ikasi → ikas<b>tea</b>, etorri → etor<b>tzea</b>, joan → joa<b>tea</b>, egin → egi<b>tea</b>, ulertu → uler<b>tzea</b>.</p>
<p><b>Concesivas</b> («aunque»):</p>
<ul><li><b>participio + arren</b>: <i>Nekatuta egon <b>arren</b>, lanera joan zen.</i></li>
<li><b>nahiz eta + participio</b>: <i><b>Nahiz eta</b> euria egin, kalera atera ginen.</i></li>
<li>También con auxiliar + -en: <i>Nahiz eta euria ari duen…</i> / <i>nekatuta nagoen arren…</i></li></ul>`,
  examples: [
    ['Euskara ikastea garrantzitsua da niretzat.', 'Aprender euskera es importante para mí.'],
    ['Euskaltegian izena eman dut B2 lortzeko.', 'Me he matriculado en el euskaltegi para conseguir el B2.'],
    ['Berandu iritsi arren, lana amaitu zuen.', 'Aunque llegó tarde, terminó el trabajo.']
  ],
  ex: [
    {t:'mc', q:'Euskara ___ garrantzitsua da niretzat.', o:['ikastea','ikasteko','ikasten','ikasi'], a:0, tag:'tzea', ex:'Sujeto de la frase («el aprender») → ikastea.'},
    {t:'mc', q:'Euskaltegian izena eman dut B2 ___.', o:['lortzeko','lortzea','lortzen','lortu'], a:0, tag:'tzeko', ex:'Finalidad (para conseguir) → lortzeko.'},
    {t:'in', q:'Nagusiak esan dit bihar goizago ___ (etorri).', a:['etortzeko'], tag:'tzeko', hint:'mandato indirecto', ex:'Mandato indirecto → -tzeko: etortzeko.'},
    {t:'in', q:'Gustatzen zait mendira ___ (joan).', a:['joatea'], tag:'tzea', hint:'-tzea', ex:'Joan → joatea.'},
    {t:'mc', q:'Nekatuta ___, lanera joan zen.', o:['egon arren','egonda','egoteko','egotea'], a:0, tag:'kontzesiboak', ex:'Concesiva («aunque estaba») → egon arren. «Egonda» sería causal/modal.'},
    {t:'in', q:'___ eta euria egin, hondartzara joan ginen.', a:['nahiz'], tag:'kontzesiboak', hint:'aunque…', ex:'«Nahiz eta» + participio = aunque.'},
    {t:'mc', q:'Asko ikasi ___, ez zuen azterketa gainditu.', o:['arren','eta','ba','-ko'], a:0, tag:'kontzesiboak', ex:'Participio + arren = aunque.'},
    {t:'in', q:'Ez da erraza lana eta ikasketak ___ (uztartu).', a:['uztartzea'], tag:'tzea', hint:'-tzea', ex:'Uztartu (compaginar) → uztartzea.'},
    {t:'mc', q:'Telefonoa erabiltzen dut hitzak ___.', o:['errepasatzeko','errepasatzea','errepasatzen','errepasatu'], a:0, tag:'tzeko', ex:'Finalidad → errepasatzeko.'},
    {t:'ord', q:'Aunque llegó tarde, terminó el trabajo.', w:['Berandu','iritsi','arren','lana','amaitu','zuen'], a:['Berandu iritsi arren lana amaitu zuen'], tag:'kontzesiboak', ex:'Participio + arren al inicio.'}
  ]
},
{
  id: 'g9', eu: 'Erlatiboak eta konparazioak', es: 'Relativas y comparativas', lvl: 'B1',
  html: `
<p><b>Relativas</b>: el verbo con <b>-n</b> va <b>antes</b> del sustantivo.</p>
<p><i>Atzo erosi nuen liburua</i> (el libro que compré ayer) · <i>Lan egiten du<b>dan</b> enpresa</i> (la empresa en la que trabajo) · <i>Hor dago<b>en</b> gizona</i>.</p>
<p class="tip">🔑 Si el auxiliar ya acaba en -n (nuen, genuen, zen), no cambia: <i>Atzo ezagutu genuen lankidea</i>.</p>
<p><b>Comparativas</b>:</p>
<table><tr><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>A B <b>baino</b> -ago</td><td>Bilbo Donostia baino handiagoa da.</td></tr>
<tr><td>A B <b>bezain</b> + adj.</td><td>Nire etxea zurea bezain handia da.</td></tr>
<tr><td>B <b>adina</b> + sust.</td><td>Ez dut zuk adina diru.</td></tr>
<tr><td>Superlativo <b>-en</b></td><td>Herriko jatetxerik onena.</td></tr></table>
<p class="tip">⚠️ Irregulares: on → hobea (mejor) → onena; asko → gehiago.</p>`,
  examples: [
    ['Lan egiten dudan enpresak 50 langile ditu.', 'La empresa en la que trabajo tiene 50 trabajadores.'],
    ['Trena autobusa baino azkarragoa da.', 'El tren es más rápido que el autobús.'],
    ['Hau da herriko jatetxerik onena.', 'Este es el mejor restaurante del pueblo.']
  ],
  ex: [
    {t:'mc', q:'Atzo erosi ___ liburua oso ona da.', o:['nuen','nuela','nuenik','dut'], a:0, tag:'erlatiboak', ex:'Relativa: nuen ya acaba en -n → nuen liburua.'},
    {t:'in', q:'Lan egiten ___ enpresak 50 langile ditu (dut).', a:['dudan'], tag:'erlatiboak', hint:'relativa de dut', ex:'dut → dudan.'},
    {t:'in', q:'Hor ___ gizona nire nagusia da (dago).', a:['dagoen'], tag:'erlatiboak', hint:'relativa', ex:'dago → dagoen.'},
    {t:'mc', q:'Bilbo Donostia ___ handiagoa da.', o:['baino','bezain','adina','gehiago'], a:0, tag:'konparazioak', ex:'Comparativo de superioridad: B baino -ago.'},
    {t:'in', q:'Trena autobusa baino ___ da (azkar).', a:['azkarragoa'], tag:'konparazioak', hint:'comparativo', ex:'azkar + -ago + -a → azkarragoa (la r se duplica).'},
    {t:'in', q:'Nire etxea zurea ___ handia da (igual de).', a:['bezain'], tag:'konparazioak', hint:'igualdad + adjetivo', ex:'Igualdad con adjetivo → bezain.'},
    {t:'in', q:'Hau da herriko jatetxerik ___ (on, superlativo).', a:['onena'], tag:'konparazioak', hint:'superlativo', ex:'on → onena.'},
    {t:'mc', q:'Ez dut zuk ___ diru.', o:['adina','baino','bezain','gehiena'], a:0, tag:'konparazioak', ex:'Igualdad con sustantivo → adina.'},
    {t:'in', q:'Atzo ezagutu ___ lankideak Euskotrenen egiten du lan (genuen).', a:['genuen'], tag:'erlatiboak', hint:'relativa de genuen', ex:'Genuen ya acaba en -n: no cambia.'},
    {t:'ord', q:'El tren que sale a las ocho llega a Hendaia.', w:['Zortzietan','ateratzen','den','trena','Hendaiara','iristen','da'], a:['Zortzietan ateratzen den trena Hendaiara iristen da'], tag:'erlatiboak', ex:'Relativa antes del nombre: «zortzietan ateratzen den trena».'}
  ]
},
{
  id: 'g10', eu: 'Lokailuak, erregistro formala eta ortografia', es: 'Conectores, registro formal y ortografía', lvl: 'B2',
  html: `
<p><b>Conectores imprescindibles para B2</b>:</p>
<table><tr><th>Euskera</th><th>Español</th></tr>
<tr><td>hala ere</td><td>sin embargo</td></tr><tr><td>beraz</td><td>por lo tanto</td></tr>
<tr><td>izan ere</td><td>de hecho / es que</td></tr><tr><td>gainera</td><td>además</td></tr>
<tr><td>aldiz / berriz</td><td>en cambio</td></tr><tr><td>horregatik</td><td>por eso</td></tr>
<tr><td>alde batetik… bestetik…</td><td>por un lado… por otro…</td></tr>
<tr><td>lehenik eta behin</td><td>en primer lugar</td></tr><tr><td>azkenik</td><td>por último</td></tr>
<tr><td>laburbilduz</td><td>en resumen</td></tr><tr><td>ondorioz</td><td>como consecuencia</td></tr>
<tr><td>-(e)lako</td><td>porque (va pegado al verbo)</td></tr></table>
<p><b>Registro formal</b>: saludo <i>Arduradun agurgarria:</i> / <i>Jaun/Andre agurgarria:</i>; despedida <i>Agur bero bat</i> / <i>Zure erantzunaren zain</i>.</p>
<p><b>Ortografía batua</b>: <b>tz / ts / tx</b> y <b>z / s / x</b> son sonidos distintos; la <b>h</b> se escribe (hiru, hamar, hezkuntza). Repasa: <i>beharrezkoa, gizartea, laguntza, hezkuntza, etxea, bizitza</i>.</p>`,
  examples: [
    ['Nekatuta nago; hala ere, lanera joango naiz.', 'Estoy cansado; sin embargo, iré a trabajar.'],
    ['Ez naiz lanera joan gaixorik nagoelako.', 'No he ido a trabajar porque estoy enfermo.'],
    ['Arduradun agurgarria: idazten dizuet…', 'Estimado/a responsable: les escribo…']
  ],
  ex: [
    {t:'mc', q:'Nekatuta nago; ___, lanera joango naiz.', o:['hala ere','beraz','izan ere','adibidez'], a:0, tag:'lokailuak', ex:'Contraste → hala ere (sin embargo).'},
    {t:'mc', q:'Euria ari du; ___, ez gara hondartzara joango.', o:['beraz','hala ere','adibidez','gainera'], a:0, tag:'lokailuak', ex:'Consecuencia → beraz.'},
    {t:'mc', q:'Ez naiz joango; ___, gaixorik nago.', o:['izan ere','beraz','aldiz','azkenik'], a:0, tag:'lokailuak', ex:'Justificación («es que») → izan ere.'},
    {t:'mc', q:'¿Cuál está bien escrita?', o:['beharrezkoa','beharresko','beharezkoa'], a:0, tag:'ortografia', ex:'behar + -rr- + -ezkoa → beharrezkoa.'},
    {t:'mc', q:'¿Cuál está bien escrita?', o:['hezkuntza','ezkuntza','heskuntza'], a:0, tag:'ortografia', ex:'Con h y z: hezkuntza.'},
    {t:'mc', q:'¿Cuál está bien escrita?', o:['gizartea','gisartea','jizartea'], a:0, tag:'ortografia', ex:'gizartea (con z).'},
    {t:'in', q:'Ez naiz lanera joan gaixorik ___ (nago + porque).', a:['nagoelako'], tag:'kausa', hint:'-lako', ex:'nago + -elako → nagoelako.'},
    {t:'mc', q:'Saludo adecuado para una carta de reclamación:', o:['Arduradun agurgarria:','Kaixo, tio!','Aupa!'], a:0, tag:'formala', ex:'Registro formal → Arduradun agurgarria:'},
    {t:'mc', q:'Alde batetik, merkea da; ___, oso azkarra.', o:['bestetik','beraz','hala ere','azkenik'], a:0, tag:'lokailuak', ex:'«Alde batetik… bestetik…» = por un lado… por otro.'},
    {t:'in', q:'Zure ___ eskertzen dizut (ayuda).', a:['laguntza'], tag:'ortografia', hint:'ayuda', ex:'laguntza (con tz).'},
    {t:'mc', q:'«Laburbilduz» significa…', o:['en resumen','por ejemplo','además'], a:0, tag:'lokailuak', ex:'Laburbilduz = en resumen.'}
  ]
}
];

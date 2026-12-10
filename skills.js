/* IRAKURMENA, ENTZUMENA, IDAZMENA, MINTZAMENA, DIAGNOSTIKOAK, SIMULAKROA.
   Todos los textos son de elaboración propia para practicar (no oficiales). */
window.DATA = window.DATA || {};

DATA.reading = [
{ id:'r1', lvl:'A2', eu:'Mezu bat lagun bati', es:'Un correo a una amiga', type:'Mezu elektronikoa',
  text:`Kaixo, Ane:

Zer moduz zaude? Nik berri on bat daukat: datorren hilean euskaltegian izena emango dut. Txikitan euskaraz ikasi nuen eskolan, baina hamaika urte daramatzat ia hitz egin gabe, eta asko ahaztu zait. Hala ere, gehiena ulertzen dut; arazoa hitz egitean dut, blokeatu egiten naiz.

Euskaltegiko ikastaroa arratsaldez izango da, astelehenetik ostegunera, seietatik zortzietara. Lanetik bostetan ateratzen naiz; beraz, garaiz iritsiko naiz.

Zuk euskara ondo dakizu. Astean behin kafe bat hartu eta euskaraz hitz egingo genuke? Asko lagunduko lidake.

Besarkada bat,
Jon`,
  q:[
    {q:'Noiz emango du izena Jonek euskaltegian?', o:['Datorren hilean','Gaur bertan','Datorren urtean'], a:0, ex:'«datorren hilean euskaltegian izena emango dut».'},
    {q:'Zein da Jonen arazo nagusia?', o:['Ez du ezer ulertzen','Hitz egitean blokeatu egiten da','Ez du denborarik'], a:1, ex:'«arazoa hitz egitean dut, blokeatu egiten naiz».'},
    {q:'Zer ordutan amaitzen da ikastaroa?', o:['Seietan','Zortzietan','Bostetan'], a:1, ex:'«seietatik zortzietara».'},
    {q:'Zergatik iritsiko da garaiz?', o:['Lanetik bostetan ateratzen delako','Euskaltegia etxe ondoan dagoelako','Ez duelako lanik'], a:0, ex:'«Lanetik bostetan ateratzen naiz; beraz, garaiz iritsiko naiz».'},
    {q:'Zer proposatzen dio Aneri?', o:['Elkarrekin euskaltegira joatea','Astean behin euskaraz hitz egitea','Klaseak ematea'], a:1, ex:'«Astean behin kafe bat hartu eta euskaraz hitz egingo genuke?».'},
    {q:'«Asko ahaztu zait» significa…', o:['He olvidado mucho','He aprendido mucho','Me gusta mucho'], a:0, ex:'Ahaztu (NOR-NORI) = olvidar(se).'}
  ]},
{ id:'r2', lvl:'B1', eu:'Albistea: trenak maizago', es:'Noticia: trenes más frecuentes', type:'Albistea (asmatua)',
  text:`Euskotrenek iragarri duenez, datorren urtarriletik aurrera trenak maizago ibiliko dira Donostia eta Hendaia artean. Orain arte, trenak hamabost minuturo irteten ziren; aurrerantzean, berriz, hamar minuturo irtengo dira goizeko zazpietatik bederatzietara eta arratsaldeko bostetatik zazpietara, hau da, bidaiari gehien dagoen orduetan.

Enpresaren arduradunen esanetan, neurri horri esker jendetza gutxituko da, eta bidaiariek erosoago bidaiatu ahal izango dute. Gainera, zenbait geltokitan igogailu berriak jarriko dituzte, mugikortasun urriko pertsonek irisgarritasun hobea izan dezaten.

Bidaiarien elkarteek albistea ondo hartu dute, baina gogorarazi dute atzerapenak oraindik ere ohikoak direla eta ordutegiak betetzea dela benetako erronka.

(Albiste hau ariketa egiteko asmatua da.)`,
  q:[
    {q:'Noiztik aldatuko da maiztasuna?', o:['Datorren urtarriletik','Gaur bertatik','Udatik aurrera'], a:0, ex:'«datorren urtarriletik aurrera».'},
    {q:'Orain arte, zenbatero irteten ziren trenak?', o:['Hamar minuturo','Hamabost minuturo','Ordu erdiro'], a:1, ex:'«hamabost minuturo irteten ziren».'},
    {q:'Noiz irtengo dira hamar minuturo?', o:['Egun osoan','Bidaiari gehien dagoen orduetan','Asteburuetan'], a:1, ex:'7:00–9:00 eta 17:00–19:00, «bidaiari gehien dagoen orduetan».'},
    {q:'Zertarako jarriko dituzte igogailuak?', o:['Mugikortasun urriko pertsonentzat','Trenak azkarrago ibiltzeko','Langileentzat'], a:0, ex:'«mugikortasun urriko pertsonek irisgarritasun hobea izan dezaten».'},
    {q:'Zer diote bidaiarien elkarteek?', o:['Neurriaren aurka daude','Ondo iruditzen zaie, baina atzerapenak arazo dira','Ez dute ezer esan'], a:1, ex:'Albistea ondo hartu dute, baina atzerapenak ohikoak direla diote.'},
    {q:'«Aurrerantzean» significa…', o:['Antes','En adelante / a partir de ahora','Por desgracia'], a:1, ex:'Aurrerantzean = de ahora en adelante.'}
  ]},
{ id:'r3', lvl:'B1', eu:'Erreklamazio-gutuna', es:'Carta de reclamación', type:'Gutun formala',
  text:`Arduradun agurgarria:

Zuei idazten dizuet joan den urriaren 3an zuen webgunean egin nuen eskaera dela eta. Bainugelarako altzari bat erosi nuen, eta, zuen orrialdean jartzen zuenez, bost egun baliodunetan jaso behar nuen. Hala ere, hiru aste igaro dira, eta oraindik ez dut ezer jaso.

Hainbat aldiz deitu dut bezeroarentzako arreta-zerbitzura, baina inork ez dit erantzun. Bi mezu elektroniko ere bidali ditut, eta ez dut erantzunik jaso.

Horregatik, honako hau eskatzen dizuet: eskaera lehenbailehen bidaltzea edo, bestela, ordaindutako dirua osorik itzultzea. Datorren astea amaitu baino lehen erantzunik jasotzen ez badut, erreklamazio ofiziala jarriko dut kontsumo-bulegoan.

Zuen erantzunaren zain,
Agur bero bat,

Miren Etxeberria`,
  q:[
    {q:'Noiz egin zuen Mirenek eskaera?', o:['Urriaren 3an','Hiru aste lehenago, irailean','Atzo'], a:0, ex:'«joan den urriaren 3an».'},
    {q:'Zenbat denboran jaso behar zuen altzaria?', o:['Hiru astean','Bost egun baliodunetan','Hilabete batean'], a:1, ex:'«bost egun baliodunetan jaso behar nuen».'},
    {q:'Zer egin du Mirenek orain arte?', o:['Dendara joan da','Deitu eta bi mezu bidali ditu','Ez du ezer egin'], a:1, ex:'Hainbat aldiz deitu du eta bi mezu bidali ditu.'},
    {q:'Zer eskatzen du?', o:['Beste altzari bat','Eskaera bidaltzea edo dirua itzultzea','Deskontu bat'], a:1, ex:'«eskaera lehenbailehen bidaltzea edo… dirua osorik itzultzea».'},
    {q:'Zer gertatuko da erantzunik jasotzen ez badu?', o:['Erreklamazio ofiziala jarriko du','Berriro erosiko du','Abokatu bati deituko dio'], a:0, ex:'«erreklamazio ofiziala jarriko dut».'},
    {q:'«Lehenbailehen» significa…', o:['Cuanto antes','Por primera vez','Más tarde'], a:0, ex:'Lehenbailehen = cuanto antes.'}
  ]},
{ id:'r4', lvl:'B1+', eu:'Telelana: askatasuna ala bakardadea?', es:'Teletrabajo: ¿libertad o soledad?', type:'Iritzi-artikulua',
  text:`Pandemiaz geroztik, langile askok etxetik egiten dute lan, astean egun batzuetan behintzat. Batzuen ustez, telelanak abantaila handiak ditu: ez da lanera joan-etorririk egin behar, denbora eta dirua aurrezten dira, eta errazagoa da lana eta familia uztartzea.

Hala ere, denek ez dute iritzi bera. Zenbait langilek diote etxean bakarrik lan egiteak bakardadea sor dezakeela eta zailagoa dela lankideekin harremana zaintzea. Gainera, lanaren eta bizitza pertsonalaren arteko muga lausotu egiten da: ordenagailua beti piztuta dagoenez, batzuek ez dute inoiz deskonektatzen.

Nire ustez, gakoa oreka da. Lanpostu guztiek ez dute telelana ahalbidetzen, eta ahalbidetzen dutenetan eredu mistoa da egokiena: astean bizpahiru egun etxetik eta gainerakoak bulegoan. Horrela, telelanaren onurak aprobetxatu ahal izango ditugu, harremanak galdu gabe.`,
  q:[
    {q:'Zein abantaila aipatzen dira?', o:['Soldata handiagoa','Denbora eta dirua aurreztea, lana eta familia uztartzea','Bulego handiagoak'], a:1, ex:'Lehen paragrafoan aipatzen dira.'},
    {q:'Zer arrisku aipatzen du testuak?', o:['Bakardadea','Istripuak','Kutsadura'], a:0, ex:'«bakardadea sor dezakeela».'},
    {q:'«Muga lausotu egiten da» esan nahi du…', o:['El límite se difumina','El límite se refuerza','El límite desaparece por ley'], a:0, ex:'Lausotu = difuminarse.'},
    {q:'Zein da egilearen proposamena?', o:['Telelana debekatzea','Eredu mistoa','Beti etxetik lan egitea'], a:1, ex:'«eredu mistoa da egokiena».'},
    {q:'Egilearen ustez…', o:['Lanpostu guztietan egin daiteke telelana','Telelana ez da lanpostu guztietarako','Telelanak ez du abantailarik'], a:1, ex:'«Lanpostu guztiek ez dute telelana ahalbidetzen».'},
    {q:'«Uztartu» significa…', o:['Compaginar','Abandonar','Separar'], a:0, ex:'Uztartu = compaginar, combinar.'}
  ]},
{ id:'r5', lvl:'B2', eu:'Euskara lan-munduan: oztopoa ala aukera?', es:'Euskera en el mundo laboral', type:'Testu argudiatzailea',
  text:`Azken urteotan, gero eta lanpostu gehiagotan eskatzen da euskara-maila jakin bat, batez ere administrazio publikoan eta herritarrei zuzenean arreta ematen dieten zerbitzuetan. Hizkuntza-eskakizun horiek eztabaida sortu dute gizartean.

Batzuek diote eskakizunak oztopo bihurtzen direla euskaraz ez dakiten hautagaientzat, nahiz eta lanerako prestakuntza ona izan. Haien iritziz, gaitasun teknikoak izan beharko luke irizpide nagusia.

Beste batzuek, ordea, gogorarazten dute herritarrek eskubidea dutela bi hizkuntza ofizialetako edozeinetan arreta jasotzeko. Ikuspegi horretatik, euskara jakitea ez da apaingarri hutsa, lanpostuaren beraren baldintza baizik, bereziki bezeroekin edo bidaiariekin komunikatzea funtsezkoa denean.

Edonola ere, eztabaidaren gainetik, datu bat argia da: euskara-ziurtagiri bat izateak ateak irekitzen ditu. Hori dela eta, helduen euskalduntzea ez da soilik hizkuntza bat ikastea; etorkizuneko aukerak zabaltzea ere bada.`,
  q:[
    {q:'Non eskatzen da batez ere euskara?', o:['Industrian','Administrazio publikoan eta herritarrentzako zerbitzuetan','Kirol-elkarteetan'], a:1, ex:'Lehen paragrafoa.'},
    {q:'Zer diote eskakizunen aurka daudenek?', o:['Gaitasun teknikoak izan beharko lukeela irizpide nagusia','Euskara ez dela ofiziala','Ez dagoela hautagairik'], a:0, ex:'Bigarren paragrafoa.'},
    {q:'Zein da aldekoen argudio nagusia?', o:['Euskara erraza dela','Herritarrek bi hizkuntzetako edozeinetan arreta jasotzeko eskubidea dutela','Soldata handiagoak direla'], a:1, ex:'Hirugarren paragrafoa.'},
    {q:'«…ez da apaingarri hutsa, baldintza baizik». «Baizik» significa…', o:['sino','además','porque'], a:0, ex:'ez … baizik = no … sino.'},
    {q:'Zein da egilearen ondorioa?', o:['Eskakizunak kendu behar direla','Ziurtagiriak aukerak zabaltzen dituela','Euskara ikastea alferrikakoa dela'], a:1, ex:'Azken paragrafoa.'},
    {q:'Zer testu mota da?', o:['Argudiatzailea','Narratiboa','Errezeta'], a:0, ex:'Bi ikuspegi aurkeztu eta ondorio bat ematen du.'}
  ]}
];

DATA.listening = [
{ id:'l1', lvl:'A2', eu:'Geltokiko iragarpena', es:'Aviso en la estación',
  script:`Arreta, mesedez. Hendaiarako trena hamar minutuko atzerapenarekin iritsiko da, trenbidean izandako arazo tekniko baten ondorioz. Trena bigarren nasatik aterako da, eta ez lehenengotik, ohi bezala. Barkatu eragozpenak. Gogoratu txartela balioztatu behar duzuela trenera igo aurretik.`,
  q:[
    {t:'mc', q:'Zenbat atzerapen du trenak?', o:['Bost minutu','Hamar minutu','Ordu erdi'], a:1},
    {t:'mc', q:'Zergatik?', o:['Arazo tekniko bat dagoelako','Greba dagoelako','Euria ari duelako'], a:0},
    {t:'mc', q:'Zein nasatatik aterako da?', o:['Lehenengotik','Bigarrenetik','Hirugarrenetik'], a:1},
    {t:'in', q:'Barkatu ___.', a:['eragozpenak']}
  ]},
{ id:'l2', lvl:'B1', eu:'Telefono-deia: medikuarekin hitzordua', es:'Llamada: cita con el médico',
  script:`— Egun on, osasun-zentroa, esan.
— Egun on. Hitzordua eskatu nahi nuke familiako medikuarekin.
— Ados. Zure izena eta txartelaren zenbakia, mesedez?
— Jon Arrieta. Zenbakia ez daukat eskura, baina jaiotze-data emango dizut: 1999ko martxoaren 12a.
— Primeran. Datorren astelehenean, hamarrak eta erdietan, ondo datorkizu?
— Goizez lanean nago. Arratsaldez ez dago tarterik?
— Asteazkenean, bostetan.
— Ezin hobeto. Eskerrik asko.
— Ez horregatik. Egun on.`,
  q:[
    {t:'mc', q:'Zer nahi du Jonek?', o:['Hitzordua medikuarekin','Txartel berria','Botikak'], a:0},
    {t:'mc', q:'Zer ematen du txartelaren zenbakiaren ordez?', o:['Helbidea','Jaiotze-data','Telefonoa'], a:1},
    {t:'mc', q:'Zergatik ez zaio astelehena ondo etortzen?', o:['Goizez lanean dagoelako','Oporretan dagoelako','Gaixorik dagoelako'], a:0},
    {t:'mc', q:'Noiz izango da hitzordua?', o:['Astelehenean, 10:30ean','Asteazkenean, 17:00etan','Ostiralean, 17:00etan'], a:1}
  ]},
{ id:'l3', lvl:'B1', eu:'Lan-elkarrizketa', es:'Entrevista de trabajo',
  script:`— Arratsalde on. Eseri, mesedez. Hasteko, zergatik aurkeztu zara lanpostu honetara?
— Arratsalde on. Bezeroekin lan egitea gustatzen zait, eta uste dut nire esperientzia baliagarria izan daitekeela. Azken bost urteotan biltegi batean aritu naiz, eskaerak prestatzen eta garraiolariekin harremanetan.
— Eta euskara? Zer maila duzu?
— Txikitan ikasi nuen, eta ondo ulertzen dut. Orain euskaltegian nabil B2 maila lortzeko, eta egunero praktikatzen dut.
— Txandaka lan egiteko prest zaude?
— Bai, arazorik gabe. Gaueko txandak ere egin izan ditut.`,
  q:[
    {t:'mc', q:'Zenbat urte daramatza biltegian?', o:['Bi','Bost','Hamar'], a:1},
    {t:'mc', q:'Zer esaten du euskarari buruz?', o:['Ez duela ezer ulertzen','Ondo ulertzen duela eta B2 prestatzen ari dela','C1 duela'], a:1},
    {t:'mc', q:'Txandak egiteko prest dago?', o:['Bai, eta gaueko txandak ere egin izan ditu','Ez, goizez bakarrik','Ez daki'], a:0},
    {t:'in', q:'Garraiolariekin ___ egon da (en contacto).', a:['harremanetan']}
  ]},
{ id:'l4', lvl:'B1', eu:'Irratia: eguraldia', es:'Radio: el tiempo',
  script:`Eta orain, eguraldia. Gaur goizean hodeiak nagusituko dira Gipuzkoan, eta arratsaldean euria egingo du, batez ere kostaldean. Tenperaturak jaitsi egingo dira: Donostian hamabi gradu inguru izango ditugu. Bihar, berriz, eguzkia aterako da, eta giroa epelagoa izango da. Asteburuan haize indartsua espero da itsasertzean; beraz, kontuz ibili.`,
  q:[
    {t:'mc', q:'Zer gertatuko da gaur arratsaldean?', o:['Eguzkia aterako da','Euria egingo du','Elurra egingo du'], a:1},
    {t:'mc', q:'Zenbat gradu izango dira Donostian?', o:['Hamabi inguru','Hogei inguru','Bost inguru'], a:0},
    {t:'mc', q:'Nolakoa izango da bihar?', o:['Euritsua','Eguzkitsua eta epelagoa','Hotzagoa'], a:1},
    {t:'in', q:'Asteburuan haize ___ espero da.', a:['indartsua']}
  ]},
{ id:'l5', lvl:'B2', eu:'Eztabaida: bizikletak hirian', es:'Debate: bicis en la ciudad',
  script:`— Nire ustez, hirian bidegorri gehiago behar ditugu. Bizikleta azkarra, merkea eta osasungarria da.
— Ados nago neurri batean, baina oinezkoen segurtasuna ere kontuan hartu behar da. Espaloietatik doazen bizikletak arriskutsuak dira.
— Horregatik, hain zuzen ere, bidegorriak behar ditugu: bizikletak espaloietatik atera eta bide seguruak eskaintzeko.
— Bai, baina bidegorriak egiteko lekua behar da, eta horrek aparkalekuak kentzea esan nahi du.
— Agian hori da hiri osasuntsuago bat izateko ordaindu beharreko prezioa.`,
  q:[
    {t:'mc', q:'Zer defendatzen du lehen hizlariak?', o:['Bidegorri gehiago','Aparkaleku gehiago','Bizikletak debekatzea'], a:0},
    {t:'mc', q:'Zer kezkatzen du bigarren hizlaria?', o:['Bizikleten prezioa','Oinezkoen segurtasuna','Kutsadura'], a:1},
    {t:'mc', q:'Zein «prezio» aipatzen da?', o:['Aparkalekuak kentzea','Zergak igotzea','Autobusak kentzea'], a:0},
    {t:'mc', q:'«Hain zuzen ere» significa…', o:['Precisamente','Sin embargo','Quizás'], a:0}
  ]}
];

DATA.writing = [
{ id:'w1', lvl:'B1', eu:'Mezu formala: informazio eske', es:'Correo formal pidiendo información', min:120, max:150,
  task:'Euskotrenen lan-eskaintza bat ikusi duzu webgunean. Idatzi mezu formal bat Giza Baliabideen sailari: aurkeztu zure burua, galdetu betekizunei (hizkuntza-eskakizuna barne), epeei eta hautaketa-prozesuari buruz, eta eskatu informazio gehiago.',
  structure:['Agurra: «Arduradun agurgarria:»','Zergatik idazten duzun','Zure aurkezpen laburra','2–3 galdera zehatz','Eskerrak eta agur formala'],
  phrases:['Zuei idazten dizuet … dela eta.','Jakin nahiko nuke …','Eskertuko nizueke informazio gehiago bidaliko bazenidate.','Zuen erantzunaren zain, agur bero bat.'],
  connectors:['lehenik eta behin','gainera','bestalde','azkenik']},
{ id:'w2', lvl:'B1', eu:'Erreklamazio-gutuna', es:'Carta de reclamación', min:150, max:200,
  task:'Online erosi duzun tren-txartela bi aldiz kobratu dizute. Idatzi erreklamazio-gutun bat: azaldu zer gertatu den (data, zenbatekoa), zer egin duzun dagoeneko eta zer eskatzen duzun.',
  structure:['Agur formala','Gertatutakoa: data, zenbatekoa, nola','Egin dituzun urratsak','Zure eskaera argia','Epea eta ondorioak','Agur formala'],
  phrases:['… dela eta idazten dizuet.','Hala ere, … ikusi dut.','Horregatik, honako hau eskatzen dizuet: …','… erantzunik jasotzen ez badut, …'],
  connectors:['hala ere','horregatik','gainera','beraz']},
{ id:'w3', lvl:'B1+', eu:'Iritzia: telelana', es:'Opinión: el teletrabajo', min:150, max:200,
  task:'Zure enpresak telelana ezarri nahi du. Idatzi zure iritzia barne-aldizkarirako: abantailak, desabantailak eta zure proposamena.',
  structure:['Sarrera: gaia aurkeztu','Abantailak (adibideekin)','Desabantailak','Zure iritzia eta proposamena','Ondorioa'],
  phrases:['Nire ustez, …','Alde batetik, …; bestetik, …','Ez dut uste … denik.','Laburbilduz, …'],
  connectors:['alde batetik','bestetik','hala ere','gainera','laburbilduz','nire ustez']},
{ id:'w4', lvl:'B2', eu:'Testu argudiatzailea: euskara lanean', es:'Texto argumentativo: el euskera en el trabajo', min:200, max:250,
  task:'«Herritarrekin harremana duten lanpostu guztietan euskara eskatu beharko litzateke.» Idatzi testu argudiatzaile bat: aurkeztu bi ikuspegiak, eman argudioak eta adibideak, eta amaitu zure ondorioarekin.',
  structure:['Sarrera eta tesia','Aldeko argudioak','Aurkako argudioak','Zure iritzia, arrazoituta','Ondorioa'],
  phrases:['Gaur egun, gero eta …','Batzuek diote …; beste batzuek, ordea, …','Esate baterako, …','Horren ondorioz, …','Amaitzeko, …'],
  connectors:['ordea','izan ere','esate baterako','horren ondorioz','hala ere','amaitzeko']},
{ id:'w5', lvl:'B2', eu:'Txostena: biltegiko segurtasuna', es:'Informe: seguridad en el almacén', min:200, max:250,
  task:'Zure biltegian istripu txiki batzuk izan dira azken hilabeteotan. Idatzi txosten bat arduradunarentzat: egoera deskribatu, arazoen arrazoiak azaldu eta hobekuntza-neurriak proposatu.',
  structure:['Izenburua eta helburua','Egoeraren deskribapena (datuak)','Arrazoiak','Proposamenak (zerrenda)','Ondorioak'],
  phrases:['Txosten honen helburua … da.','Azken hiru hilabeteetan …','Arazo nagusia … da.','Honako neurri hauek proposatzen ditugu: …'],
  connectors:['lehenik eta behin','bigarrenik','ondorioz','beraz','azkenik']}
];

DATA.antiBlock = [
  ['Nire ustez… / Nire iritziz…','En mi opinión…'],
  ['Galdera interesgarria da hori.','Es una pregunta interesante. (gana tiempo)'],
  ['Utzidazu pixka bat pentsatzen.','Déjame pensar un poco.'],
  ['Nola esango nuke…','¿Cómo lo diría…?'],
  ['Ez dut hitza gogoratzen, baina…','No recuerdo la palabra, pero…'],
  ['Beste modu batera esanda…','Dicho de otro modo…'],
  ['Hau da…','Es decir…'],
  ['Adibidez… / Esate baterako…','Por ejemplo…'],
  ['Alde batetik…, bestetik…','Por un lado…, por otro…'],
  ['Ez dakit ziur, baina uste dut…','No estoy seguro, pero creo que…'],
  ['Lehenik eta behin… / Azkenik…','En primer lugar… / Por último…'],
  ['Laburbilduz…','En resumen…'],
  ['Errepikatuko zenuke, mesedez?','¿Lo repetirías, por favor?'],
  ['Zer esan nahi duzu horrekin?','¿Qué quieres decir con eso?']
];

DATA.quickQuestions = [
  'Zer egiten duzu zure lanean?','Nolakoa da zure egun arrunt bat?','Zergatik ikasi nahi duzu euskara?',
  'Zer egin zenuen joan den asteburuan?','Zer egingo zenuke loteria tokatuko balitzaizu?','Nolakoa da zure auzoa?',
  'Zer egitea gustatzen zaizu zure denbora librean?','Zein da eskolako zure oroitzapenik onena?',
  'Telefono mugikorra gehiegi erabiltzen dugu? Zergatik?','Nolakoa litzateke zure lanpostu ideala?',
  'Zer aldatuko zenuke zure hirian?','Hobe da hirian ala herri txiki batean bizitzea?',
  'Zer egin beharko litzateke gazteek euskara gehiago erabil dezaten?','Kontatu lanean izan duzun arazo bat eta nola konpondu zenuen.',
  'Zer egingo zenuke bezero bat oso haserre etorriko balitzaizu?','Zein abantaila eta desabantaila ditu garraio publikoak?',
  'Zer egingo duzu datorren udan?','Zer aholku emango zenioke euskara ikasten hasi den bati?'
];

DATA.speaking = [
{ id:'s1', lvl:'B1', eu:'Zure burua aurkeztu (lan-elkarrizketa)', es:'Presentarte en una entrevista', kind:'interview',
  intro:'Hautaketa-prozesu bateko elkarrizketan zaude. Erantzun galdera bakoitzari 45–60 segundoan.',
  qs:['Aurkeztu zure burua, mesedez.','Zein da zure lan-esperientzia?','Zergatik nahi duzu Euskotrenen lan egin?','Zein dira zure indarguneak eta ahulguneak?','Nola moldatzen zara presiopean?'],
  script:['Ni … naiz, … urte ditut eta Donostian bizi naiz.','Gaur egun … lan egiten dut, … arduratzen naiz.','Lanpostu honek interesatzen nau … delako.','Nire indargunea … da; hobetu beharrekoa, berriz, …'],
  time:60},
{ id:'s2', lvl:'B1', eu:'Bidaiari bati informazioa eman', es:'Informar a un pasajero (rol)', kind:'roleplay',
  intro:'Geltokian lan egiten duzu. Bidaiari batek galderak egiten dizkizu. Erantzun modu adeitsuan.',
  qs:['Barkatu, zein ordutan ateratzen da hurrengo trena Hendaiara?','Txartela makinan eros dezaket, ala txarteldegian?','Trenak atzerapena du? Zergatik?','Gurpil-aulkiarekin nola igo naiteke trenera?','Eta itzultzeko azken trena?'],
  script:['Noski, lagunduko dizut.','Hurrengo trena … ateratzen da … nasatik.','Barkatu eragozpenak: … dela eta, atzerapena dago.','Igogailua … dago; nahi baduzu, lagunduko dizut.'],
  time:45},
{ id:'s3', lvl:'B2', eu:'Bakarrizketa: telelana (2–3 min)', es:'Exposición de 2–3 minutos', kind:'monologue',
  intro:'Hitz egin 2–3 minutuz gai honi buruz: «Telelana: etorkizuna ala moda?». Erabili egitura: sarrera – abantailak – desabantailak – iritzia – ondorioa.',
  qs:['Telelana: etorkizuna ala moda? Zure iritzia eman eta arrazoitu.'],
  script:['Gaur hitz egingo dut … buruz.','Lehenik eta behin, abantailak aipatuko ditut: …','Bestalde, desabantaila batzuk ere baditu: …','Nire ustez, …','Laburbilduz, …'],
  time:180},
{ id:'s4', lvl:'B2', eu:'Eztabaida: autoak hirigunean', es:'Debate: coches en el centro', kind:'debate',
  intro:'Eztabaida batean zaude. Zure iritzia defendatu eta beste ikuspegiei erantzun.',
  qs:['Autoak hirigunean debekatu beharko lirateke? Zer uste duzu?','Baina dendariek diote bezeroak galduko dituztela. Zer erantzungo zenieke?','Eta herri txikietatik datozenek? Nola etorriko lirateke?','Zein konponbide proposatuko zenuke?'],
  script:['Ez nago guztiz ados; izan ere, …','Ulertzen dut zure ikuspegia, baina …','Adibidez, beste hiri batzuetan …','Konponbide bat … izan liteke.'],
  time:60},
{ id:'s5', lvl:'B2', eu:'Bezero haserre bati erantzun', es:'Atender a un cliente enfadado', kind:'roleplay',
  intro:'Bezero bat oso haserre dago: bere eskaera ez da iritsi. Lasaitu, entzun eta konponbide bat eskaini.',
  qs:['Hiru aste daramatzat zain! Zer gertatzen da hemen?','Bi aldiz deitu dut eta inork ez dit erantzun!','Orain zer egingo duzue?','Eta dirua itzultzea nahi badut?'],
  script:['Ulertzen dut zure haserrea; barkatu eragozpenak.','Utzidazu zure eskaera begiratzen.','Arazoa … izan da. Konpontzeko, …','Nahi baduzu, dirua osorik itzuliko dizugu.'],
  time:45}
];

/* DIAGNOSTIKOAK */
DATA.diagnostics = [
{ id:'d1', eu:'1. diagnostikoa (A2–B1)', es:'Recuperación A2–B1', items:[
  {t:'mc', q:'Ni Donostian bizi ___.', o:['naiz','dut','nago','da'], a:0, tag:'nor', ex:'Bizi izan → NOR: naiz.'},
  {t:'in', q:'Zuk zenbat anai-arreba ___?', a:['dituzu'], tag:'sgpl', ex:'Zenbat → plural: dituzu.'},
  {t:'mc', q:'Atzo zinemara joan ___ (gu).', o:['ginen','genuen','gara','ziren'], a:0, tag:'nor', ex:'Joan (NOR), gu, pasado → ginen.'},
  {t:'in', q:'Nik egunero kafea ___ dut (hartu).', a:['hartzen'], tag:'aspektua', ex:'Habitual → hartzen.'},
  {t:'mc', q:'Txokolatea asko gustatzen ___.', o:['zait','dut','zaizkit','naiz'], a:0, tag:'nori', ex:'Gustatu, singular → zait.'},
  {t:'in', q:'Haiek bihar etorriko ___.', a:['dira'], tag:'nor', ex:'Haiek → dira.'},
  {t:'mc', q:'Nik ogiak erosi ___.', o:['ditut','dut','dituzte','naiz'], a:0, tag:'sgpl', ex:'Ogiak plural → ditut.'},
  {t:'in', q:'Gaur nekatuta ___ (egon, ni).', a:['nago'], tag:'sintetikoak', ex:'Egon → nago.'},
  {t:'mc', q:'«Mutilak ogia erosi du.» ¿Cuántos chicos?', o:['Uno','Varios'], a:0, tag:'sgpl', ex:'du = hark → uno.'},
  {t:'in', q:'Gaur amari lorea eman ___ (nik).', a:['diot'], tag:'nnk', ex:'Nik → hari → diot.'},
  {t:'mc', q:'¿Cuál está bien escrita?', o:['hezkuntza','ezkuntza','heskuntza'], a:0, tag:'ortografia', ex:'hezkuntza.'},
  {t:'mc', q:'Euskara ikasten ari ___ (ni).', o:['naiz','dut','nago','da'], a:0, tag:'aspektua', ex:'-tzen ari + izan → ari naiz.'},
  {t:'in', q:'Bihar lanera ___ naiz (joan).', a:['joango'], tag:'aspektua', ex:'Futuro → joango.'},
  {t:'mc', q:'Iaz zuk etxea saldu ___.', o:['zenuen','duzu','zenituen','zinen'], a:0, tag:'nork', ex:'Zuk, pasado, objeto sing. → zenuen.'},
  {t:'mc', q:'Liburu hau hura ___ hobea da.', o:['baino','bezain','adina','gehiago'], a:0, tag:'konparazioak', ex:'Comparativo → baino.'}
]},
{ id:'d2', eu:'2. diagnostikoa (B1–B2)', es:'Consolidación B1–B2', items:[
  {t:'mc', q:'Diru gehiago ___, bidaiatuko nuke.', o:['banu','badut','banuen','nuke'], a:0, tag:'bald_hip', ex:'Hipotético nik → banu.'},
  {t:'in', q:'Ez dut uste hori egia ___ (da, usa -nik).', a:['denik'], tag:'nik', ex:'Negativo → denik.'},
  {t:'in', q:'Ez dakit non ___ (dago).', a:['dagoen'], tag:'en', ex:'Pregunta indirecta → dagoen.'},
  {t:'mc', q:'Nekatuta ___, lanera joan zen.', o:['egon arren','egonda','egoteko','egotea'], a:0, tag:'kontzesiboak', ex:'Concesiva → egon arren.'},
  {t:'in', q:'Euskara ___ garrantzitsua da (ikasi).', a:['ikastea'], tag:'tzea', ex:'-tzea → ikastea.'},
  {t:'in', q:'Nik zuri liburuak ekarri ___.', a:['dizkizut'], tag:'nnk', ex:'Nik → zuri, plural → dizkizut.'},
  {t:'mc', q:'Lehenago esan izan bazenit, lagunduko ___.', o:['nizun','dizut','nuke','zidan'], a:0, tag:'bald_iragana', ex:'Pasado nik → zuri → nizun.'},
  {t:'in', q:'Atzo ikusi ___ filma ona zen (genuen).', a:['genuen'], tag:'erlatiboak', ex:'Relativa: genuen no cambia.'},
  {t:'mc', q:'Ez naiz etorriko; ___, gaixorik nago.', o:['izan ere','beraz','hala ere','adibidez'], a:0, tag:'lokailuak', ex:'Justificación → izan ere.'},
  {t:'in', q:'Uste dut arrazoia ___ (duzu).', a:['duzula'], tag:'ela', ex:'-ela → duzula.'},
  {t:'mc', q:'Bezeroek (guri) kexak bidali ___.', o:['dizkigute','digute','dizkigu','dizkiete'], a:0, tag:'nnk', ex:'Haiek → guri, plural → dizkigute.'},
  {t:'in', q:'Zu nire lekuan egongo ___, zer egingo zenuke?', a:['bazina'], tag:'bald_hip', ex:'NOR, zu → bazina.'},
  {t:'mc', q:'Gakoak ahaztu ___.', o:['zaizkit','zait','ditut','dut'], a:0, tag:'nori', ex:'Plural NOR-NORI → zaizkit.'},
  {t:'in', q:'Euskaltegian izena eman dut B2 ___ (lortu).', a:['lortzeko'], tag:'tzeko', ex:'Finalidad → lortzeko.'},
  {t:'mc', q:'Hau da herriko jatetxerik ___.', o:['onena','hobea','ona','onago'], a:0, tag:'konparazioak', ex:'Superlativo → onena.'}
]}
];

/* SIMULAKROA (propio, no oficial) */
DATA.sim = {
  id:'sim1', eu:'B2 simulakro orokorra', es:'Simulacro general B2 (propio)',
  reading:{ title:'Herri txikietako merkataritza: bizirik irauteko erronka', minutes:30,
    text:`Azken hamarkadan, herri txikietako denda asko itxi egin dira. Arrazoiak askotarikoak dira: merkataritza-gune handiak hirien inguruan zabaldu dira, eta internet bidezko erosketak gero eta ohikoagoak dira. Ondorioz, kale nagusiak hustu egin dira, eta herritarrek, batez ere adinekoek, gero eta zailtasun handiagoak dituzte oinarrizko produktuak etxetik gertu erosteko.

Hala ere, egoera ez da guztiz iluna. Zenbait herritan, dendariek elkarlanean jardutea erabaki dute: kanpaina bateratuak antolatzen dituzte, etxez etxeko banaketa eskaintzen dute eta, are gehiago, webgune komun bat sortu dute beren produktuak sarean saltzeko. Udalek ere badute zeresanik: zerga-hobariak eman ditzakete, edo lokal hutsak alokairu merkean eskaini ekintzaile gazteei.

Adituen arabera, gakoa ez da internetekin lehiatzea, bertako dendek bakarrik eskain dezaketena indartzea baizik: hurbiltasuna, konfiantza eta tratu pertsonala. Bezeroak dendariaren izena dakienean eta dendariak bezeroaren beharrak ezagutzen dituenean, harreman hori ez da erraz ordezkatzen.`,
    q:[
      {q:'Zergatik itxi dira denda asko?', o:['Merkataritza-gune handiengatik eta online erosketengatik','Alokairuak jaitsi direlako','Herritarrek ez dutelako dirurik'], a:0},
      {q:'Nork ditu zailtasun gehien?', o:['Gazteek','Adinekoek','Dendariek'], a:1},
      {q:'Zer egin dute zenbait dendarik?', o:['Dendak saldu','Elkarlanean jardun','Prezioak igo'], a:1},
      {q:'Zer egin dezakete udalek?', o:['Zerga-hobariak eman eta lokalak merke utzi','Dendak itxi','Internet debekatu'], a:0},
      {q:'Adituen ustez, zein da gakoa?', o:['Internetekin lehiatzea','Bertako balioak indartzea (hurbiltasuna, konfiantza)','Merkataritza-gune gehiago egitea'], a:1},
      {q:'«Are gehiago» significa…', o:['Es más / incluso','Sin embargo','Por lo tanto'], a:0}
    ]},
  listening:{ title:'Irratia: bizikleta elektrikoen zerbitzu berria (asmatua)', minutes:15,
    script:`Egun on, entzule guztioi. Gaur Udalak aurkeztu du hiriko bizikleta elektrikoen zerbitzu berria. Datorren martxotik aurrera, berrogei geltoki egongo dira hirian zehar, eta abonamendua urtean hogeita hamar euro izango da. Lehen hogeita hamar minutuak doakoak izango dira; hortik aurrera, ordu erdi bakoitzeko euro bat ordaindu beharko da. Izena udalaren webgunean edo herritarren arretarako bulegoetan eman ahal izango da.`,
    q:[
      {q:'Noiztik egongo da zerbitzua?', o:['Martxotik','Urtarriletik','Udatik'], a:0},
      {q:'Zenbat geltoki egongo dira?', o:['Hogeita hamar','Berrogei','Hamar'], a:1},
      {q:'Zenbat balio du abonamenduak?', o:['30 € urtean','40 € urtean','1 € egunean'], a:0},
      {q:'Nola dira lehen 30 minutuak?', o:['Doakoak','Euro batekoak','Bi eurokoak'], a:0},
      {q:'Non eman daiteke izena?', o:['Webgunean edo arreta-bulegoetan','Geltokietan bakarrik','Telefonoz bakarrik'], a:0}
    ]},
  writing:[
    { title:'Idazlan laburra', min:80, max:120, minutes:25, task:'Idatzi mezu formal bat Udalari: zure kaleko argiak hondatuta daude aspalditik. Azaldu arazoa eta eskatu konpontzeko.'},
    { title:'Idazlan luzea', min:200, max:250, minutes:50, task:'Iritzi-artikulua: «Herri txikietako dendak: nola lagundu haiei?». Aurkeztu egoera, eman zure iritzia argudioekin eta proposatu neurriak.'}
  ],
  speaking:[
    { title:'Bakarrizketa (3 min)', time:180, task:'Zure ustez, nola bultza daiteke euskararen erabilera lantokietan? Eman adibideak eta zure esperientzia.'},
    { title:'Elkarreragina', time:60, task:'Zure lankide batek dio euskara ez dela beharrezkoa biltegi batean lan egiteko. Erantzun eta eztabaidatu.'}
  ]
};

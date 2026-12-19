/* CONTINGUT del joc de mates: camins (un per perfil), capítols, escenes, problemes i premis.
   Per ampliar el joc, n'hi ha prou de tocar aquest fitxer. Cada parada és [activitat, quantes, opcions]:
   compta, troba i fes {min, max, forma} · mes {max, menys} · forma, color, gran · seq {min, max} · falten · desc {max} · suma i resta {max} (amb dibuixos)
   des i escriu {min, max} (desenes i unitats) · comp {min, max, menor} · recta {min, max} · op {tipus: suma|resta|mix, forma: d0|du|dd|up|dp o una llista} (up i dp = portant-ne) · prob {tipus: suma|resta|tria, porta} */
globalThis.CONTINGUT = (() => {
  // Ànims entre parades (qui parla i què diu). {k} = parades fetes.
  const ANIMS = [['u', 'Molt bé! Ja en portem {k}.'], ['a', 'Quina feina més ben feta!'], ['b', 'Som-hi, que ja falta menys!'], ['u', 'Fem una respiració i continuem.'], ['a', 'Comptes molt bé!'], ['b', 'Una mica més i ho tindrem!']];

  // Problemes del camí dels grans: {x} i {y} són els números; {a}, {b}, {u}, els noms dels personatges
  const PROBLEMES = {
    suma: [
      ['{a} té {x} estrelles. En troba {y} més. Quantes estrelles té ara?', '⭐'],
      ['Al bosc hi ha {x} bolets vermells i {y} de blancs. Quants bolets hi ha en total?', '🍄'],
      ['{b} recull {x} flors al matí i {y} a la tarda. Quantes flors ha recollit?', '🌸'],
      ['{u} fa {x} salts i després {y} salts més. Quants salts ha fet?', '🦄'],
      ['A la biblioteca del castell hi ha {x} llibres. En porten {y} més. Quants llibres hi ha ara?', '📚'],
      ['{a} posa {x} pomes a la cistella i {b} n\'hi posa {y}. Quantes pomes hi ha?', '🍎']],
    resta: [
      ['{a} té {x} globus. Se n\'escapen {y}. Quants globus li queden?', '🎈'],
      ['Hi ha {x} galetes al plat. {u} se\'n menja {y}. Quantes galetes queden?', '🍪'],
      ['{b} té {x} cromos i en regala {y} a {a}. Quants cromos li queden?', '🃏'],
      ['Al llac hi ha {x} ànecs. Se\'n van volant {y}. Quants ànecs queden?', '🦆'],
      ['El tren porta {x} viatgers. A l\'estació en baixen {y}. Quants viatgers queden al tren?', '🚂'],
      ['La botiga té {x} gelats. En ven {y}. Quants gelats queden?', '🍦']]
  };

  // Premis per pintar (els dibuixos són els del joc de lectura, en un altre ordre)
  const PREMIS_REGNE = [['corona', 'peça', 'Corona'], ['u-lluna', 'unicorn', 'Lluna'], ['ninot', 'peça', 'Ninot de neu'], ['u-tresor', 'unicorn', 'Tresor'], ['patins', 'peça', 'Patins'],
    ['u-cristall', 'unicorn', 'Cristall'], ['avet', 'peça', 'Avet nevat'], ['u-aurora', 'unicorn', 'Aurora'], ['fanal', 'peça', 'Fanal'], ['u-trevol', 'unicorn', 'Trèvol'],
    ['trineu', 'peça', 'Trineu'], ['u-perla', 'unicorn', 'Perla'], ['pont', 'peça', 'Pont de gel'], ['u-brisa', 'unicorn', 'Brisa'], ['torre', 'peça', 'Torre'], ['u-floc', 'unicorn', 'Floc'], ['porta', 'peça', 'Gran porta'], ['u-grisa', 'unicorn', 'Boira'], ['vestit', 'peça', 'Vestit de gala'], ['castell', 'peça', 'Castell de gel']].map(([id, tipus, nom]) => ({ id, tipus, nom }));
  const PREMIS_BOSC = [['mussol', 'Mussol'], ['bolet', 'Bolet'], ['erico', 'Eriçó'], ['flor', 'Flor'], ['cargol', 'Cargol'], ['casa', 'Casa del bolet'], ['papallona', 'Papallona'], ['conill', 'Conill'],
    ['arbre', 'Roure màgic'], ['tassa', 'Tassa de te'], ['guineu', 'Guineu'], ['cuca', 'Cuca de llum'], ['corona', 'Corona de flors'], ['fanal', 'Fanal'], ['fada', 'Fada']].map(([id, nom]) => ({ id: 'f-' + id, nom }));

  // Capítol: [títol, escena [[qui, text]...], parades, final]
  const cap = ([titol, escena, parades, final]) => ({ titol, escena, parades, final });

  /* ---------- Camí dels més petits (I4): fins al 10, més i menys, formes i colors ---------- */
  const n10 = [
    ['L\'1, el 2 i el 3', [['a', 'Bon dia! Al bosc, els números s\'han amagat.'], ['b', 'Comencem pels més petits: l\'1, el 2 i el 3.'], ['u', 'Mira els quadrats i compta\'ls amb el dit!']],
      [['compta', 8, { min: 1, max: 3, forma: 'dau' }], ['troba', 6, { min: 1, max: 3 }], ['forma', 6], ['fes', 5, { min: 1, max: 3 }], ['compta', 8, { min: 1, max: 3, forma: 'escampats' }]], 'Ja tenim l\'1, el 2 i el 3!'],
    ['El 4 i el 5', [['b', 'He trobat dos números més sota una fulla!'], ['a', 'Són el 4, que és verd, i el 5, blau com el cel.'], ['u', 'Els comptem?']],
      [['compta', 8, { min: 1, max: 5, forma: 'dau' }], ['troba', 6, { min: 1, max: 5 }], ['fes', 5, { min: 1, max: 5 }], ['color', 6], ['compta', 8, { min: 1, max: 5, forma: 'escampats' }]], 'Ja comptes fins al 5!'],
    ['Fins al 5', [['u', 'Les flors del bosc s\'han barrejat.'], ['a', 'On n\'hi ha més? On n\'hi ha menys?'], ['b', 'Ho mirem molt bé abans de tocar.']],
      [['compta', 8, { min: 1, max: 5, forma: 'escampats' }], ['mes', 6, { max: 5 }], ['troba', 6, { min: 1, max: 5 }], ['fes', 5, { min: 1, max: 5 }], ['mes', 6, { max: 5, menys: true }]], 'Quina vista que tens!'],
    ['Les formes', [['a', 'Al bosc hi ha pedres de moltes formes.'], ['b', 'Rodones com un cercle, amb tres puntes com un triangle...'], ['u', 'Troba la que és igual!']],
      [['forma', 8], ['compta', 6, { min: 1, max: 5 }], ['color', 8], ['gran', 6], ['troba', 6, { min: 1, max: 5 }]], 'Ja coneixes les formes!'],
    ['Gran i petit', [['b', 'Mira quin bolet més gran!'], ['a', 'I aquest, que petit!'], ['u', 'Avui busquem el gran, el petit, el més i el menys.']],
      [['gran', 8], ['mes', 6, { max: 5 }], ['mes', 6, { max: 5, menys: true }], ['compta', 8, { min: 1, max: 5, forma: 'escampats' }], ['fes', 5, { min: 1, max: 5 }]], 'Gran i petit, més i menys: ho saps tot!'],
    ['El 6', [['u', 'Ha arribat el 6. És de color lila!'], ['a', 'Té els quadrats com un dau.'], ['b', 'Comptem-los!']],
      [['compta', 8, { min: 1, max: 6, forma: 'dau' }], ['troba', 6, { min: 1, max: 6 }], ['fes', 5, { min: 4, max: 6 }], ['forma', 6], ['compta', 8, { min: 1, max: 6, forma: 'escampats' }]], 'Ja tenim el 6!'],
    ['El 7, l\'arc de Sant Martí', [['a', 'Ha plogut i ha sortit l\'arc de Sant Martí.'], ['b', 'El 7 té un quadrat de cada color!'], ['u', 'Quants colors compto? Set!']],
      [['compta', 8, { min: 5, max: 7 }], ['troba', 6, { min: 3, max: 7 }], ['fes', 5, { min: 4, max: 7 }], ['color', 6], ['compta', 8, { min: 1, max: 7, forma: 'escampats' }]], 'Quin 7 més bonic!'],
    ['El 8', [['b', 'El 8 és de color rosa.'], ['u', 'És com dues files de quatre.'], ['a', 'Som-hi!']],
      [['compta', 8, { min: 5, max: 8 }], ['troba', 6, { min: 4, max: 8 }], ['fes', 5, { min: 5, max: 8 }], ['mes', 6, { max: 8 }], ['compta', 8, { min: 1, max: 8, forma: 'escampats' }]], 'Ja tenim el 8!'],
    ['El 9', [['a', 'El 9 és de colors grisos, com les pedres del riu.'], ['b', 'Només li falta un quadrat per fer 10!'], ['u', 'Comptem a poc a poc.']],
      [['compta', 8, { min: 6, max: 9 }], ['troba', 6, { min: 5, max: 9 }], ['fes', 5, { min: 6, max: 9 }], ['gran', 6], ['compta', 8, { min: 1, max: 9, forma: 'escampats' }]], 'Ja tenim el 9!'],
    ['El 10', [['u', 'Arriba el 10, tot blanc com la neu!'], ['a', 'Omple el marc sencer: deu quadrats.'], ['b', 'Ja tenim tots els números del bosc!']],
      [['compta', 8, { min: 7, max: 10 }], ['troba', 6, { min: 6, max: 10 }], ['fes', 5, { min: 7, max: 10 }], ['mes', 6, { max: 10 }], ['compta', 8, { min: 1, max: 10, forma: 'escampats' }]], 'Ja comptes fins al 10!'],
    ['Fins al 10', [['b', 'Ara barregem tots els números.'], ['a', 'De l\'1 al 10.'], ['u', 'Tu pots!']],
      [['compta', 8, { min: 1, max: 10, forma: 'escampats' }], ['troba', 8, { min: 1, max: 10 }], ['fes', 5, { min: 1, max: 10 }], ['mes', 6, { max: 10, menys: true }], ['troba', 6, { min: 1, max: 10 }]], 'De l\'1 al 10, tots!'],
    ['Formes i colors', [['a', 'El riu ha portat pedres de colors.'], ['b', 'Les separem per formes i per colors?'], ['u', 'I busquem la més gran!']],
      [['forma', 8], ['color', 8], ['gran', 6], ['compta', 6, { min: 1, max: 10 }], ['fes', 5, { min: 1, max: 10 }]], 'Quines pedres més ben endreçades!'],
    ['Més i menys fins al 10', [['u', 'Les fades han fet pastissos.'], ['a', 'On n\'hi ha més?'], ['b', 'I on n\'hi ha menys?']],
      [['mes', 8, { max: 10 }], ['mes', 8, { max: 10, menys: true }], ['compta', 8, { min: 1, max: 10, forma: 'escampats' }], ['troba', 6, { min: 1, max: 10 }], ['fes', 4, { min: 1, max: 10 }]], 'Ara saps on n\'hi ha més!'],
    ['Fes el número', [['b', 'Ara ets tu qui fa els números!'], ['a', 'Toca els quadrats fins que n\'hi hagi prou.'], ['u', 'I després, prem «Ja està!».']],
      [['fes', 8, { min: 1, max: 10 }], ['troba', 6, { min: 1, max: 10 }], ['compta', 8, { min: 1, max: 10 }], ['forma', 6], ['fes', 5, { min: 1, max: 10 }]], 'Ja saps fer tots els números!'],
    ['La gran festa del bosc', [['a', 'Avui fem festa al bosc!'], ['b', 'Hi ha jocs de tota mena.'], ['u', 'Hi ha números, formes i colors!']],
      [['compta', 8, { min: 1, max: 10, forma: 'escampats' }], ['troba', 6, { min: 1, max: 10 }], ['mes', 6, { max: 10 }], ['forma', 6], ['fes', 5, { min: 1, max: 10 }], ['color', 6]], 'Visca! Has acabat tot el camí, {n}!']
  ].map(cap);

  /* ---------- Camí mitjà (I5): fins al 20, abans i després, sumes i restes amb dibuixos ---------- */
  const n20 = [
    ['Fins al 5', [['a', 'Els bolets del bosc s\'han barrejat tots!'], ['b', 'Els comptem, a veure quants n\'hi ha.'], ['u', 'Primer, fins al 5.']],
      [['compta', 8, { min: 1, max: 5, forma: 'escampats' }], ['troba', 6, { min: 1, max: 5 }], ['fes', 5, { min: 1, max: 5 }], ['seq', 6, { min: 1, max: 6 }], ['compta', 8, { min: 1, max: 5, forma: 'dau' }]], 'Fins al 5, perfecte!'],
    ['Fins al 10', [['b', 'Ara n\'hi ha més: fins al 10.'], ['u', 'El 7 és l\'arc de Sant Martí i el 10, tot blanc.'], ['a', 'Comencem!']],
      [['compta', 8, { min: 1, max: 10, forma: 'escampats' }], ['troba', 6, { min: 1, max: 10 }], ['fes', 5, { min: 5, max: 10 }], ['seq', 6, { min: 1, max: 10 }], ['compta', 8, { min: 1, max: 10 }]], 'Ja comptes fins al 10!'],
    ['El marc de 10', [['u', 'Aquesta capsa té lloc per a 10 bolets.'], ['a', 'Quants en falten per omplir-la?'], ['b', 'Mira els forats buits!']],
      [['falten', 8], ['fes', 6, { min: 1, max: 10 }], ['compta', 8, { min: 1, max: 10 }], ['falten', 8], ['troba', 6, { min: 1, max: 10 }]], 'Ja saps quants en falten per fer 10!'],
    ['Abans i després', [['a', 'Els números van en fila, un darrere l\'altre.'], ['b', 'Quin va abans? Quin va després?'], ['u', 'Com quan comptem!']],
      [['seq', 8, { min: 1, max: 10 }], ['compta', 6, { min: 1, max: 10, forma: 'escampats' }], ['seq', 8, { min: 1, max: 10 }], ['mes', 6, { max: 10 }], ['troba', 6, { min: 1, max: 10 }]], 'Ja saps on va cada número!'],
    ['Sumem fins a 5', [['b', 'Tinc 2 maduixes i en trobo 1 més...'], ['u', 'Quantes en tens ara?'], ['a', 'Sumar és ajuntar!']],
      [['suma', 8, { max: 5 }], ['compta', 6, { min: 1, max: 5, forma: 'escampats' }], ['suma', 8, { max: 5 }], ['desc', 5, { max: 5 }], ['suma', 6, { max: 5 }]], 'Ja saps sumar!'],
    ['Sumem fins a 10', [['a', 'Ara ajuntem grups més grans.'], ['u', 'Compta-ho tot junt.'], ['b', 'Fins al 10!']],
      [['suma', 8, { max: 10 }], ['falten', 6], ['suma', 8, { max: 10 }], ['desc', 6, { max: 8 }], ['suma', 6, { max: 10 }]], 'Sumes fins al 10!'],
    ['Treu-ne!', [['u', 'Tenia 5 galetes i me n\'he menjat 2...'], ['b', 'Quantes te\'n queden?'], ['a', 'Restar és treure.']],
      [['resta', 8, { max: 5 }], ['compta', 6, { min: 1, max: 5, forma: 'escampats' }], ['resta', 8, { max: 5 }], ['suma', 6, { max: 5 }], ['resta', 6, { max: 5 }]], 'Ja saps restar!'],
    ['Restes fins a 10', [['a', 'Ara traiem coses de grups més grans.'], ['b', 'Les que es fan transparents ja no hi són.'], ['u', 'Compta les que queden!']],
      [['resta', 8, { max: 10 }], ['suma', 6, { max: 10 }], ['resta', 8, { max: 10 }], ['falten', 6], ['resta', 6, { max: 10 }]], 'Restes fins al 10!'],
    ['L\'11, el 12 i el 13', [['b', 'Hi ha més bolets que dits!'], ['a', 'Quan el marc de 10 és ple, en comencem un altre.'], ['u', 'Deu i un, onze. Deu i dos, dotze!']],
      [['compta', 8, { min: 11, max: 13 }], ['troba', 6, { min: 10, max: 13 }], ['compta', 6, { min: 8, max: 13 }], ['seq', 6, { min: 8, max: 13 }], ['compta', 8, { min: 11, max: 13 }]], 'Ja tenim l\'11, el 12 i el 13!'],
    ['Fins al 15', [['u', 'Ara arribem al 15.'], ['a', 'Deu i cinc, quinze!'], ['b', 'Som-hi!']],
      [['compta', 8, { min: 11, max: 15 }], ['troba', 6, { min: 10, max: 15 }], ['seq', 6, { min: 8, max: 15 }], ['mes', 6, { max: 15 }], ['compta', 8, { min: 11, max: 15 }]], 'Fins al 15!'],
    ['Fins al 20', [['a', 'Dos marcs plens fan 20!'], ['b', 'És el número més gran del bosc.'], ['u', 'Comptem fins al 20.']],
      [['compta', 8, { min: 11, max: 20 }], ['troba', 6, { min: 11, max: 20 }], ['seq', 6, { min: 10, max: 20 }], ['comp', 6, { min: 1, max: 20 }], ['compta', 8, { min: 11, max: 20 }]], 'Ja comptes fins al 20!'],
    ['Descomposem fins al 10', [['b', 'El 7 pot ser 3 bolets i 4 bolets.'], ['u', 'O 5 i 2! O 6 i 1!'], ['a', 'Endevina quants en falten per fer el número.']],
      [['desc', 8, { max: 10 }], ['falten', 6], ['desc', 8, { max: 10 }], ['seq', 6, { min: 1, max: 20 }], ['desc', 6, { max: 10 }]], 'Ja saps descompondre els números!'],
    ['Més i menys fins al 20', [['a', 'Quin número és més gran?'], ['b', 'I quin és més petit?'], ['u', 'Pensa en com van en fila.']],
      [['comp', 8, { min: 1, max: 20 }], ['mes', 6, { max: 20 }], ['comp', 8, { min: 1, max: 20, menor: true }], ['compta', 6, { min: 11, max: 20 }], ['mes', 6, { max: 20, menys: true }]], 'Gran i petit fins al 20!'],
    ['Sumes i restes', [['u', 'Avui sumem i restem barrejat.'], ['a', 'Mira bé: ajuntem o traiem?'], ['b', 'Som-hi!']],
      [['suma', 8, { max: 10 }], ['resta', 8, { max: 10 }], ['desc', 6, { max: 10 }], ['suma', 6, { max: 10 }], ['resta', 6, { max: 10 }]], 'Sumes i restes, perfecte!'],
    ['La gran festa del bosc', [['a', 'Avui fem festa al bosc!'], ['b', 'Hi ha jocs de tota mena.'], ['u', 'Números, sumes i restes!']],
      [['compta', 6, { min: 11, max: 20 }], ['suma', 6, { max: 10 }], ['resta', 6, { max: 10 }], ['seq', 6, { min: 1, max: 20 }], ['comp', 6, { min: 1, max: 20 }], ['desc', 6, { max: 10 }]], 'Visca! Has acabat tot el camí, {n}!']
  ].map(cap);

  /* ---------- Camí dels grans (2n): fins al 100, sumes i restes (sense portar i portant-ne), problemes ---------- */
  const n100 = [
    ['Desenes i unitats', [['a', 'La boira ha amagat els números del regne.'], ['b', 'Cada barra blanca és una desena: deu quadrats.'], ['u', 'I els quadrats sols són les unitats!']],
      [['des', 8, { min: 10, max: 50 }], ['escriu', 6, { min: 10, max: 50 }], ['seq', 6, { min: 1, max: 50 }], ['des', 8, { min: 10, max: 50 }], ['comp', 6, { min: 1, max: 50 }]], 'Ja saps què són les desenes!'],
    ['Fins al 100', [['b', 'Deu barres de deu fan cent!'], ['u', 'És el número més gran del castell.'], ['a', 'Som-hi!']],
      [['des', 8, { min: 10, max: 99 }], ['escriu', 6, { min: 20, max: 99 }], ['seq', 6, { min: 1, max: 99 }], ['des', 8, { min: 10, max: 99 }], ['recta', 6, { min: 10, max: 90 }]], 'Ja arribes al 100!'],
    ['Abans i després', [['u', 'Els números del regne van en fila, com un camí.'], ['a', 'Quin va abans? Quin va després?'], ['b', 'Mira les desenes!']],
      [['seq', 8, { min: 1, max: 99 }], ['recta', 8, { min: 10, max: 90 }], ['escriu', 6, { min: 10, max: 99 }], ['seq', 6, { min: 1, max: 99 }], ['comp', 6, { min: 1, max: 99 }]], 'Ja coneixes el camí dels números!'],
    ['Més gran, més petit', [['a', 'Per saber quin és més gran, mira primer les desenes.'], ['b', 'Si són iguals, mira les unitats.'], ['u', 'Fàcil!']],
      [['comp', 8, { min: 10, max: 99 }], ['comp', 8, { min: 10, max: 99, menor: true }], ['recta', 6, { min: 10, max: 90 }], ['des', 6, { min: 10, max: 99 }], ['comp', 6, { min: 10, max: 99 }]], 'Ja saps comparar números!'],
    ['Sumem desenes', [['b', 'Tres barres i dues barres... quantes barres?'], ['u', 'Cinc barres, cinquanta!'], ['a', 'Sumem desenes.']],
      [['op', 8, { tipus: 'suma', forma: 'd0' }], ['des', 6, { min: 10, max: 99 }], ['op', 8, { tipus: 'suma', forma: 'd0' }], ['seq', 6, { min: 1, max: 99 }], ['op', 6, { tipus: 'suma', forma: 'du' }]], 'Ja sumes desenes!'],
    ['Sumes amb unitats', [['a', 'Ara sumem unitats a un número gran.'], ['u', 'Les desenes es queden igual.'], ['b', 'Només sumem les unitats!']],
      [['op', 8, { tipus: 'suma', forma: 'du' }], ['op', 6, { tipus: 'suma', forma: 'd0' }], ['op', 8, { tipus: 'suma', forma: 'du' }], ['comp', 6, { min: 10, max: 99 }], ['prob', 3, { tipus: 'suma' }]], 'Molt bé sumant!'],
    ['Sumes de dues xifres', [['u', 'Ara sumem dos números grans.'], ['a', 'Primer les unitats amb les unitats...'], ['b', '...i després les desenes amb les desenes.']],
      [['op', 8, { tipus: 'suma', forma: 'dd' }], ['op', 6, { tipus: 'suma', forma: 'du' }], ['op', 8, { tipus: 'suma', forma: 'dd' }], ['recta', 6, { min: 10, max: 90 }], ['op', 6, { tipus: 'suma', forma: 'dd' }]], 'Sumes de dues xifres, fetes!'],
    ['Restem desenes', [['b', 'Tenim cinc barres i en traiem dues.'], ['u', 'En queden tres: trenta!'], ['a', 'Restem desenes.']],
      [['op', 8, { tipus: 'resta', forma: 'd0' }], ['op', 6, { tipus: 'suma', forma: 'dd' }], ['op', 8, { tipus: 'resta', forma: 'd0' }], ['des', 6, { min: 10, max: 99 }], ['op', 6, { tipus: 'resta', forma: 'du' }]], 'Ja restes desenes!'],
    ['Restes amb unitats', [['a', 'Ara traiem unitats d\'un número gran.'], ['b', 'Les desenes es queden igual.'], ['u', 'Només restem les unitats!']],
      [['op', 8, { tipus: 'resta', forma: 'du' }], ['op', 6, { tipus: 'resta', forma: 'd0' }], ['op', 8, { tipus: 'resta', forma: 'du' }], ['comp', 6, { min: 10, max: 99 }], ['op', 6, { tipus: 'resta', forma: 'du' }]], 'Molt bé restant!'],
    ['Restes de dues xifres', [['u', 'Ara restem dos números grans.'], ['a', 'Unitats menys unitats...'], ['b', '...i desenes menys desenes.']],
      [['op', 8, { tipus: 'resta', forma: 'dd' }], ['op', 6, { tipus: 'resta', forma: 'du' }], ['op', 8, { tipus: 'resta', forma: 'dd' }], ['seq', 6, { min: 1, max: 99 }], ['op', 6, { tipus: 'resta', forma: 'dd' }]], 'Restes de dues xifres, fetes!'],
    ['Problemes de sumar', [['a', 'Al regne passen coses, i hi ha números amagats.'], ['b', 'Llegeix el problema a poc a poc.'], ['u', 'Si ajuntem coses, sumem!']],
      [['prob', 5, { tipus: 'suma' }], ['op', 6, { tipus: 'suma', forma: 'dd' }], ['prob', 5, { tipus: 'suma' }], ['recta', 6, { min: 10, max: 90 }], ['prob', 4, { tipus: 'suma' }]], 'Ja resols problemes de sumar!'],
    ['Problemes de restar', [['b', 'Ara les coses s\'escapen, es mengen o es regalen...'], ['u', 'Si en traiem, restem!'], ['a', 'Llegeix-ho bé.']],
      [['prob', 5, { tipus: 'resta' }], ['op', 6, { tipus: 'resta', forma: 'dd' }], ['prob', 5, { tipus: 'resta' }], ['comp', 6, { min: 10, max: 99 }], ['prob', 4, { tipus: 'resta' }]], 'Ja resols problemes de restar!'],
    ['Suma o resta?', [['u', 'Ara barregem problemes.'], ['a', 'Primer pensa: ajuntem o traiem?'], ['b', 'Després fes el compte.']],
      [['prob', 5, { tipus: 'tria' }], ['op', 6, { tipus: 'suma', forma: 'dd' }], ['prob', 5, { tipus: 'tria' }], ['op', 6, { tipus: 'resta', forma: 'dd' }], ['prob', 4, { tipus: 'tria' }]], 'Ja saps quan sumar i quan restar!'],
    ['Repàs: sumes i restes sense portar', [['u', 'Abans d\'aprendre el truc nou, repassem el que ja saps.'], ['a', 'Unitats amb unitats, desenes amb desenes.'], ['b', 'Que quedi ben fort!']],
      [['op', 8, { tipus: 'suma', forma: ['du', 'dd'] }], ['op', 8, { tipus: 'resta', forma: ['du', 'dd'] }], ['prob', 4, { tipus: 'tria' }], ['op', 6, { tipus: 'mix', forma: 'dd' }], ['comp', 6, { min: 10, max: 99 }]], 'La base, ben forta!'],
    ['Sumes portant-ne', [['a', 'Mira: 27 i 5. Set i cinc fan dotze!'], ['u', 'Dotze unitats? Amb deu en fem una desena nova.'], ['b', 'Ens n\'emportem una!']],
      [['op', 8, { tipus: 'suma', forma: 'up' }], ['op', 6, { tipus: 'suma', forma: ['du', 'dd'] }], ['op', 6, { tipus: 'suma', forma: 'up' }], ['des', 6, { min: 10, max: 99 }], ['op', 6, { tipus: 'mix', forma: ['du', 'dd'] }]], 'Ja sumes portant-ne!'],
    ['Sumes de dues xifres portant-ne', [['b', 'Ara, dos números grans que es passen de deu.'], ['a', 'Primer les unitats: si passen de nou, una desena més.'], ['u', 'Després, les desenes. No te l\'oblidis!']],
      [['op', 8, { tipus: 'suma', forma: 'dp' }], ['op', 6, { tipus: 'suma', forma: ['du', 'dd'] }], ['op', 6, { tipus: 'suma', forma: ['up', 'dp'] }], ['recta', 6, { min: 10, max: 90 }], ['op', 6, { tipus: 'mix', forma: ['du', 'dd'] }]], 'Sumes grans portant-ne, fetes!'],
    ['Restes portant-ne', [['u', 'Tinc 32 i n\'he de treure 5...'], ['a', 'Només hi ha 2 unitats! Desfem una desena.'], ['b', 'Ara en tenim 12 i en podem treure 5.']],
      [['op', 8, { tipus: 'resta', forma: 'up' }], ['op', 6, { tipus: 'resta', forma: ['du', 'dd'] }], ['op', 6, { tipus: 'resta', forma: 'up' }], ['comp', 6, { min: 10, max: 99 }], ['op', 6, { tipus: 'mix', forma: ['du', 'dd'] }]], 'Ja restes portant-ne!'],
    ['Restes de dues xifres portant-ne', [['a', 'L\'últim truc: restes grans portant-ne.'], ['b', 'Si a dalt hi ha menys unitats, desfem una desena.'], ['u', 'I a les desenes en traiem una més!']],
      [['op', 8, { tipus: 'resta', forma: 'dp' }], ['op', 6, { tipus: 'resta', forma: ['du', 'dd'] }], ['op', 6, { tipus: 'resta', forma: ['up', 'dp'] }], ['seq', 6, { min: 1, max: 99 }], ['op', 6, { tipus: 'mix', forma: ['du', 'dd'] }]], 'Restes grans portant-ne, fetes!'],
    ['Sumes i restes', [['a', 'Avui, sumes i restes barrejades.'], ['b', 'Mira bé el signe: més o menys? I si cal portar-ne!'], ['u', 'Som-hi!']],
      [['op', 8, { tipus: 'mix', forma: ['dd', 'du', 'dd', 'dp'] }], ['op', 8, { tipus: 'mix', forma: ['du', 'du', 'dd', 'up'] }], ['prob', 4, { tipus: 'tria', porta: true }], ['recta', 6, { min: 10, max: 90 }], ['op', 8, { tipus: 'mix', forma: ['dd', 'du', 'dd', 'dp'] }]], 'Sumes i restes, perfecte!'],
    ['El gran repte del castell', [['b', 'L\'últim repte per fer fora la boira!'], ['u', 'Hi ha una mica de tot.'], ['a', 'Tu pots!']],
      [['des', 6, { min: 10, max: 99 }], ['op', 6, { tipus: 'suma', forma: ['dd', 'du', 'dd', 'dp'] }], ['op', 6, { tipus: 'resta', forma: ['dd', 'du', 'dd', 'dp'] }], ['prob', 4, { tipus: 'tria', porta: true }], ['comp', 6, { min: 10, max: 99 }], ['recta', 6, { min: 10, max: 90 }]], 'Visca! Has fet fora la boira, {n}!']
  ].map(cap);

  // Personatges: els mateixos de cada nena al joc de lectura (si allà els ha posat nom, es fan servir)
  const CAMINS = {
    n100: { id: 'n100', nom: 'El Regne de les Aurores', que: 'Fins al 100, sumes i restes', mon: 'regne', caps: n100, premis: PREMIS_REGNE, lectura: 'regne',
      intro: 'La boira ha amagat els números del regne. Dues germanes i un unicorn necessiten algú que sàpiga comptar. Com es diuen?',
      pers: { a: { tipus: 'gel', nom: 'Nívia', que: 'Princesa del gel' }, b: { tipus: 'aventurera', nom: 'Gebra', que: 'Princesa aventurera' }, u: { tipus: 'unicorn', nom: 'Espurna', que: 'Unicorn' } } },
    n20: { id: 'n20', nom: 'El Bosc de les fades', que: 'Fins al 20, sumes i restes', mon: 'bosc', caps: n20, premis: PREMIS_BOSC, lectura: 'sil',
      intro: 'Els bolets del bosc s\'han barrejat. Una fada, una guineu i una cuca de llum els han de comptar. Com es diuen?',
      pers: { a: { tipus: 'fada', nom: 'Rosella', que: 'Fada' }, b: { tipus: 'guineu', nom: 'Canyella', que: 'Guineu' }, u: { tipus: 'cuca', nom: 'Llumeta', que: 'Cuca de llum' } } },
    n10: { id: 'n10', nom: 'El Bosc de les fades', que: 'Fins al 10, formes i colors', mon: 'bosc', caps: n10, premis: PREMIS_BOSC, lectura: 'voc',
      intro: 'Els números del bosc s\'han amagat. Una fada petita, un conill i una papallona els busquen. Com es diuen?',
      pers: { a: { tipus: 'fadeta', nom: 'Fadeta', que: 'Fada petita' }, b: { tipus: 'conill', nom: 'Pompó', que: 'Conill' }, u: { tipus: 'papallona', nom: 'Ales', que: 'Papallona' } } }
  };
  // Noms de les habilitats per al resum de la persona adulta
  const HAB = { compta: 'Comptar quadrats', troba: 'Reconèixer el número', fes: 'Fer el número', mes: 'Més i menys', forma: 'Formes', color: 'Colors', gran: 'Gran i petit',
    seq: 'Abans i després', falten: 'Quants en falten per fer 10', desc: 'Descomposició', suma: 'Sumes amb dibuixos', resta: 'Restes amb dibuixos', des: 'Desenes i unitats', escriu: 'Escriure el número',
    comp: 'Comparar números', recta: 'Recta numèrica', op: 'Sumes i restes', prob: 'Problemes',
    'op-suma': 'Sumes sense portar', 'op-resta': 'Restes sense portar', 'op-suma-porta': 'Sumes portant-ne', 'op-resta-porta': 'Restes portant-ne',
    'prob-suma': 'Problemes de sumar sense portar', 'prob-resta': 'Problemes de restar sense portar', 'prob-suma-porta': 'Problemes de sumar portant-ne', 'prob-resta-porta': 'Problemes de restar portant-ne' };
  return { ANIMS, PROBLEMES, PREMIS_REGNE, PREMIS_BOSC, CAMINS, HAB };
})();

/* PROGRÉS: regles pures (sense pantalla), perquè es puguin provar. Cada perfil té el seu estat.
   Un exercici és una clau de text: «activitat:dades» (compta:7, suma:3+4, op:23+14...). La part d'abans dels dos punts és l'habilitat. */
globalThis.PROGRES = (() => {
  const C = globalThis.CONTINGUT, NIVELL = { be: 0, cost: 1, no: 2 };
  const ESPERA = [0, 1, 3, 7]; // dies fins a repassar, segons com de dominat està
  const dies = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  const barreja = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const hab = t => String(t).split(':')[0];
  // Per al resum: les operacions i els problemes, separats en suma/resta i amb/sense portar (op-suma, op-resta-porta...)
  const cat = t => { const h = hab(t); if (h !== 'op' && h !== 'prob') return h;
    const q = llegeixOp(String(t).split(':').pop()), porta = q.suma ? q.a % 10 + q.b % 10 >= 10 : q.a % 10 < q.b % 10;
    return h + '-' + (q.suma ? 'suma' : 'resta') + (porta ? '-porta' : ''); };

  const nou = cami => ({ v: 1, era: Date.now(), mod: 0, cami: cami || 'n10', noms: null, vestits: { a: '#c2255c', b: '#e8a317' }, cap: 0, obert: 0, acabats: [], cur: null,
    lletra: 'lligada', veu: 'cap', estrelles: 0, items: {}, hab: {}, dies: [], premis: [] });

  // Apunta un exercici: r = be (a la primera), cost (després d'equivocar-se) o no (ha calgut ensenyar-li la resposta)
  function registra(e, t, r, dia) {
    const h = cat(t), c = e.hab[h] || (e.hab[h] = [0, 0, 0]); c[NIVELL[r]]++;
    const a = e.items[t] || { c: 0, n: 0 };
    e.items[t] = { c: r === 'be' ? Math.min(3, a.c + 1) : r === 'cost' ? Math.max(0, a.c - 1) : 0, n: a.n + 1, d: dia, r };
    e.estrelles++;
  }

  /* Tria n exercicis per a una parada. pool = els possibles ara; vells = els d'abans de la mateixa activitat.
     Primer el que costa (d'ara i d'abans), després el que no ha fet mai, i una mica de repàs espaiat. Mai dos d'iguals seguits. */
  function tria(e, pool, vells, n, dia) {
    pool = [...new Set(pool)]; vells = [...new Set(vells)].filter(t => pool.indexOf(t) < 0);
    if (!pool.length) return [];
    const costa = t => e.items[t] && e.items[t].r !== 'be';
    const abans = barreja(vells.filter(costa)).slice(0, Math.round(n * 0.3));
    const repas = barreja(vells.filter(t => { const i = e.items[t]; return i && i.r === 'be' && dies(i.d, dia) >= ESPERA[i.c]; })).slice(0, Math.round(n * 0.15));
    const l = barreja([...new Set([...abans, ...repas, ...barreja(pool.filter(costa)), ...barreja(pool.filter(t => !e.items[t])), ...barreja(pool)])].slice(0, n));
    while (l.length < n) { const x = barreja(pool).filter(t => t !== l[l.length - 1])[0]; l.push(x === undefined ? pool[0] : x); }
    for (let i = 1; i < l.length; i++) if (l[i] === l[i - 1]) { const j = l.findIndex((x, k) => k > i && x !== l[i - 1]); if (j > 0) { const t = l[i]; l[i] = l[j]; l[j] = t; } }
    return l;
  }

  // Capítol acabat: s'obre el següent i es guanya el primer premi que encara no té. Torna el premi (o null).
  function acaba(e, k) {
    const cami = C.CAMINS[e.cami], N = cami.caps.length;
    if (e.acabats.indexOf(k) < 0) e.acabats.push(k);
    e.obert = Math.max(e.obert, Math.min(k + 1, N - 1)); e.cap = e.obert; e.cur = null;
    const p = cami.premis.filter(x => e.premis.indexOf(x.id) < 0)[0];
    if (p) e.premis.push(p.id);
    return p || null;
  }

  // Ajunta dos dispositius sense perdre res. «Començar de zero» (era més nova) guanya.
  function fusiona(a, b) {
    if (!a || !b) return a || b;
    if (a.era !== b.era) return a.era > b.era ? a : b;
    const [vell, nova] = a.mod > b.mod ? [b, a] : [a, b], m = JSON.parse(JSON.stringify(nova));
    for (const t of Object.keys(vell.items)) { const i = vell.items[t]; if (!m.items[t] || m.items[t].n < i.n) m.items[t] = Object.assign({}, i); }
    for (const h of Object.keys(vell.hab)) m.hab[h] = vell.hab[h].map((x, i) => Math.max(x, (m.hab[h] || [])[i] || 0));
    m.premis = [...new Set([...m.premis, ...vell.premis])]; m.dies = [...new Set([...m.dies, ...vell.dies])].sort();
    m.acabats = [...new Set([...m.acabats, ...vell.acabats])].sort((x, y) => x - y);
    for (const k of ['estrelles', 'obert']) m[k] = Math.max(m[k], vell[k]);
    m.noms = m.noms || vell.noms;
    return m;
  }

  // Operacions (2n de primària). Sense portar: d0 (desenes), du (dues xifres i una), dd (dues i dues). Portant-ne: up (dues xifres i una), dp (dues i dues).
  // Torna «23+14» o «48-15». El resultat no passa mai de 99.
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  function operacio(tipus, forma) {
    if (tipus === 'mix') tipus = Math.random() < .5 ? 'suma' : 'resta';
    let a, b;
    if (tipus === 'suma') {
      if (forma === 'up') { a = 10 * rnd(1, 8) + rnd(1, 9); b = rnd(10 - a % 10, 9); return `${a}+${b}`; }
      if (forma === 'dp') { const ta = rnd(1, 7), tb = rnd(1, 8 - ta), ua = rnd(1, 9), ub = rnd(10 - ua, 9); return `${ta * 10 + ua}+${tb * 10 + ub}`; }
      if (forma === 'd0') { a = 10 * rnd(1, 8); b = 10 * rnd(1, 9 - a / 10); }
      else if (forma === 'du') { a = 10 * rnd(1, 8) + rnd(0, 8); b = rnd(1, 9 - a % 10); }
      else { const ta = rnd(1, 8), tb = rnd(1, 9 - ta), ua = rnd(0, 8), ub = rnd(1, 9 - ua); a = ta * 10 + ua; b = tb * 10 + ub; }
      return `${a}+${b}`;
    }
    if (forma === 'up') { a = 10 * rnd(1, 9) + rnd(0, 8); b = rnd(a % 10 + 1, 9); return `${a}-${b}`; }
    if (forma === 'dp') { const ta = rnd(2, 9), tb = rnd(1, ta - 1), ua = rnd(0, 8), ub = rnd(ua + 1, 9); return `${ta * 10 + ua}-${tb * 10 + ub}`; }
    if (forma === 'd0') { a = 10 * rnd(2, 9); b = 10 * rnd(1, a / 10 - 1); }
    else if (forma === 'du') { a = 10 * rnd(1, 9) + rnd(1, 9); b = rnd(1, a % 10); }
    else { const ta = rnd(2, 9), tb = rnd(1, ta - 1), ua = rnd(1, 9), ub = rnd(0, ua); a = ta * 10 + ua; b = tb * 10 + ub; }
    return `${a}-${b}`;
  }
  const llegeixOp = s => { const m = String(s).match(/^(\d+)([+-])(\d+)$/), a = +m[1], b = +m[3]; return { a, b, s: m[2] === '+' ? '+' : '−', r: m[2] === '+' ? a + b : a - b, suma: m[2] === '+' }; };
  return { nou, registra, tria, acaba, fusiona, barreja, hab, cat, operacio, llegeixOp };
})();

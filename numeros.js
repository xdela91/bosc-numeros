/* NÚMEROS: com es dibuixen les quantitats. Quadrats plans de color (mai torres ni cares), en patrons de dau, marc de 10, fila o desenes.
   Colors triats per la família: 1 vermell, 2 taronja, 3 groc, 4 verd, 5 blau cel, 6 lila, 7 arc de Sant Martí, 8 rosa, 9 grisos, 10 blanc. */
globalThis.NUMEROS = (() => {
  const ARC = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#29b6f6', '#3949ab', '#8e24aa'];
  const GRISOS = ['#9e9e9e', '#bdbdbd', '#757575'];
  const UN = { 1: '#e53935', 2: '#fb8c00', 3: '#fdd835', 4: '#43a047', 5: '#4fc3f7', 6: '#a66ad8', 8: '#f06292', 10: '#ffffff' };
  const VORA = '#5d7a85';
  // Color de cada quadrat d'un número de l'1 al 10
  const colors = n => Array.from({ length: n }, (_, i) => n === 7 ? ARC[i] : n === 9 ? GRISOS[i % 3] : UN[n]);
  // Color del text de la xifra (sobre fons fosc)
  const tinta = n => n === 7 ? null : n === 9 ? '#cfd8dc' : n >= 1 && n <= 10 ? UN[n] : '#ffffff';
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  // La xifra, pintada del color del número (el 7, amb l'arc de Sant Martí lletra a lletra no cal: és d'un sol dígit)
  function xifra(n) {
    if (n === 7) return `<span class="xifra arc">7</span>`;
    return `<span class="xifra" style="color:${tinta(n)}">${esc(n)}</span>`;
  }

  const q = (x, y, c, m = 40) => `<rect x="${x + 2}" y="${y + 2}" width="${m - 4}" height="${m - 4}" rx="7" fill="${c}" stroke="${VORA}" stroke-width="2.500"/>`;
  const buit = (x, y, m = 40) => `<rect x="${x + 2}" y="${y + 2}" width="${m - 4}" height="${m - 4}" rx="7" fill="#eef6f7" stroke="#5d7a85" stroke-width="2.500" stroke-dasharray="6 4"/>`;
  const svg = (w, h, cos, classe) => `<svg class="${classe || 'quadres'}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${cos}</svg>`;

  // Punts del dau (en una graella de 3×3), de l'1 al 6
  const DAU = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  function dau(n) { const c = colors(n); return svg(130, 130, DAU[n].map((p, i) => q(5 + (p % 3) * 40, 5 + Math.floor(p / 3) * 40, c[i])).join('')); }
  // Marc de 10: dues files de 5; s'omple la de dalt i després la de baix
  function marc(n, col) { const c = col || colors(n); let s = ''; for (let i = 0; i < 10; i++) { const x = 5 + (i % 5) * 40, y = 5 + Math.floor(i / 5) * 40; s += i < n ? q(x, y, c[i]) : buit(x, y); } return svg(210, 90, s); }
  // Fila: n quadrats seguits (fins a 10), per ajuntar grups
  function fila(n) { const c = n <= 10 ? colors(n) : []; return svg(10 + n * 40, 50, Array.from({ length: n }, (_, i) => q(5 + i * 40, 5, c[i] || '#fff')).join('')); }
  // Escampats: per comptar d'un en un (posicions diferents cada cop)
  function escampats(n) {
    const caselles = Array.from({ length: 20 }, (_, i) => i).sort(() => Math.random() - .5).slice(0, n), c = colors(n);
    return svg(250, 200, caselles.map((p, i) => q(5 + (p % 5) * 48 + Math.random() * 6, 5 + Math.floor(p / 5) * 48 + Math.random() * 6, c[i])).join(''));
  }
  // De l'11 al 20: un marc ple de 10 (blanc) i un altre amb les unitats, del color de les unitats
  function dosMarcs(n) { const u = n - 10; return `<span class="dos-marcs">${marc(10)}${marc(u, u ? colors(u) : [])}</span>`; }
  // Fins al 100: barres de 10 quadrats blancs (desenes) i quadrats sols del color de les unitats
  function desenes(n) {
    const d = Math.floor(n / 10), u = n % 10, c = colors(u), m = 22, alt = Math.max(d, 1) * (m + 4) + 6;
    let s = ''; for (let k = 0; k < d; k++) for (let i = 0; i < 10; i++) s += q(4 + i * m, 4 + k * (m + 4), '#ffffff', m);
    let t = ''; for (let i = 0; i < u; i++) t += q(4 + (i % 5) * 30, 4 + Math.floor(i / 5) * 30, c[i], 30);
    return `<span class="desenes">${d ? svg(10 * m + 8, alt, s, 'barres') : ''}${u ? svg(5 * 30 + 8, u > 5 ? 68 : 38, t, 'unitats') : ''}</span>`;
  }
  // Descomposició: n caselles; les a primeres, pintades del color de a; la resta, buides
  function parts(n, a) { const c = colors(a); let s = ''; for (let i = 0; i < n; i++) { const x = 5 + (i % 5) * 40, y = 5 + Math.floor(i / 5) * 40; s += i < a ? q(x, y, c[i]) : buit(x, y); } return svg(210, n > 5 ? 90 : 50, s); }
  // Tria el dibuix que toca segons el número
  function quantitat(n, forma) {
    if (forma === 'escampats' && n <= 20) return n <= 10 ? escampats(n) : dosMarcs(n);
    if (forma === 'fila' && n <= 10) return fila(n);
    if (forma === 'dau' && n <= 6) return dau(n);
    if (n <= 10) return marc(n);
    if (n <= 20 && forma !== 'desenes') return dosMarcs(n);
    return desenes(n);
  }

  // Objectes per a les sumes i restes amb dibuixos (emojis que té l'iPad del 2013)
  const OBJ = ['🍎', '🍓', '⭐', '🐟', '🌸', '🍪', '🎈', '🐞', '🍭', '🐥'];
  const objectes = (n, o, treu) => `<span class="objectes">${Array.from({ length: n }, (_, i) => treu && i >= n - treu ? `<span class="treta"><i>${o}</i></span>` : `<span>${o}</span>`).join('')}</span>`;

  // Formes per a l'I4
  const FORMES = { cercle: 'Cercle', quadrat: 'Quadrat', triangle: 'Triangle', rectangle: 'Rectangle' };
  const COLORS_FORMA = { vermell: '#e53935', groc: '#fdd835', blau: '#1e88e5', verd: '#43a047' };
  function forma(f, color, mida) {
    const c = COLORS_FORMA[color] || color, k = mida || 1, t = 'stroke="#17303a" stroke-width="4" stroke-linejoin="round"';
    const cos = f === 'cercle' ? `<circle cx="60" cy="60" r="${44 * k}" fill="${c}" ${t}/>` : f === 'quadrat' ? `<rect x="${60 - 40 * k}" y="${60 - 40 * k}" width="${80 * k}" height="${80 * k}" fill="${c}" ${t}/>`
      : f === 'triangle' ? `<path d="M60 ${60 - 46 * k}L${60 + 50 * k} ${60 + 38 * k}H${60 - 50 * k}Z" fill="${c}" ${t}/>` : `<rect x="${60 - 52 * k}" y="${60 - 28 * k}" width="${104 * k}" height="${56 * k}" fill="${c}" ${t}/>`;
    return svg(120, 120, cos, 'forma');
  }
  return { colors, tinta, xifra, quantitat, parts, dau, marc, fila, escampats, dosMarcs, desenes, OBJ, objectes, FORMES, COLORS_FORMA, forma, ARC };
})();

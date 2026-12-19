/* MOTOR del joc de mates: perfils, mapa de capítols, activitats que es corregeixen soles, premis, desat i mode per a la persona adulta. El contingut és a contingut.js. */
// Dins d'una funció i no d'un bloc { }: el Safari de iOS 12 no deixa que les funcions d'un bloc vegin les variables del mateix bloc
(function () {
const C = CONTINGUT, P = PROGRES, D = DIBUIXOS, NU = NUMEROS;
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const joc = $('#joc'), full = $('#full');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const dia = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const avui = () => dia(new Date());
let E = null, PF = null, CAMI = C.CAMINS.n10; // estat del perfil actiu, perfil i camí
const nom = k => (E && E.noms && E.noms[k]) || CAMI.pers[k].nom;
const ple = t => t.replace(/\{([abun])\}/g, (_, k) => k === 'n' ? (PF && PF.nom) || '' : nom(k)).replace(/, !/g, '!');
const ESTEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500l3.200 6.900 7.500.9-5.600 5.100 1.500 7.400L12 18.100l-6.600 3.700 1.500-7.400L1.300 9.300l7.500-.9z"/></svg>';

/* ---------- Desat: tot es queda en aquest iPad (localStorage), separat per perfil ---------- */
const Mag = {
  ple: false,
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  treu(k) { try { localStorage.removeItem(k); } catch (e) { /* res */ } },
  local(k, v) { const q = 'numeros-' + PF.id + '-' + k; return v === undefined ? this.get(q) : this.set(q, v); },
  desa() { if (!E || !PF) return; E.mod = Date.now(); this.ple = !this.local('estat', E); },
  // Registre de les últimes sessions, per al resum
  doc(id, dades) { const s = this.local('sessions') || {}; s[id] = dades; const o = {}; Object.keys(s).sort().slice(-60).forEach(k => { o[k] = s[k]; }); this.local('sessions', o); },
  dibuixos() { const d = this.local('dibuixos') || {}; return Promise.resolve(new Map(Object.keys(d).filter(id => d[id].era === E.era).sort((a, b) => d[b].mod - d[a].mod).map(id => [id, d[id]]))); },
  // Els dibuixos ocupen: se'n guarden els 25 últims i, si no hi caben, es treuen els més vells
  desaDibuix(id, d) {
    const tots = this.local('dibuixos') || {}; tots[id] = Object.assign({}, d, { era: E.era, mod: Date.now(), dia: avui() });
    const ids = Object.keys(tots).sort((a, b) => tots[b].mod - tots[a].mod).slice(0, 25);
    while (ids.length) { const o = {}; ids.forEach(k => { o[k] = tots[k]; }); if (this.local('dibuixos', o)) return; ids.pop(); }
  }
};
// Llista de perfils: només id, nom (l'escriu la persona adulta a l'iPad) i camí
const Perfils = { llista: () => (Mag.get('numeros-perfils') || { llista: [] }).llista, desa: l => Mag.set('numeros-perfils', { llista: l }) };
let Pantalla = '';
document.addEventListener('visibilitychange', () => { if (document.hidden) Mag.desa(); });
// Codi de còpia del progrés d'un perfil (sense dibuixos), per passar-lo a un altre iPad
const codi = () => btoa(unescape(encodeURIComponent(JSON.stringify(E))));
const llegeixCodi = t => { const e = JSON.parse(decodeURIComponent(escape(atob(t.replace(/\s/g, ''))))); if (!e || e.v !== 1 || !e.items || !e.hab) throw new Error('codi'); return e; };
// Copiar: amb l'API moderna si hi és; si no, a l'antiga (iOS 12)
function copia(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(() => true, () => copiaVella(text));
  return Promise.resolve(copiaVella(text));
}
function copiaVella(text) { const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(t); t.focus(); t.setSelectionRange(0, text.length); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } t.remove(); return ok; }
// Mida canviant: ResizeObserver on n'hi ha; si no (iOS 12), girar o redimensionar la finestra
function observa(el, fn) {
  if (window.ResizeObserver) { const ro = new ResizeObserver(fn); ro.observe(el); return () => ro.disconnect(); }
  const f = () => setTimeout(fn, 60); addEventListener('resize', f); addEventListener('orientationchange', f); return () => { removeEventListener('resize', f); removeEventListener('orientationchange', f); };
}
// Toc, llapis o ratolí amb una sola interfície: Pointer Events on n'hi ha; si no (iOS 12), Touch Events i ratolí
function toca(el, { baixa, mou, puja }) {
  const n = (e, id, tipus, pressio) => ({ id, tipus, pressio, x: e.clientX, y: e.clientY, ev: e });
  if (window.PointerEvent) {
    el.addEventListener('pointerdown', e => { if (baixa) baixa(n(e, e.pointerId, e.pointerType, e.pressure)); });
    el.addEventListener('pointermove', e => { if (!mou) return; const l = typeof e.getCoalescedEvents === 'function' && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]; l.forEach(q => mou(n(q, e.pointerId, e.pointerType, q.pressure))); });
    const fi = e => { if (puja) puja(n(e, e.pointerId, e.pointerType, 0)); };
    el.addEventListener('pointerup', fi); el.addEventListener('pointercancel', fi); el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') fi(e); });
    return;
  }
  const tt = t => t.touchType === 'stylus' ? 'pen' : 'touch';
  el.addEventListener('touchstart', e => { e.preventDefault(); [].forEach.call(e.changedTouches, t => { if (baixa) baixa(n(t, t.identifier, tt(t), t.force || .5)); }); }, { passive: false });
  el.addEventListener('touchmove', e => { e.preventDefault(); [].forEach.call(e.changedTouches, t => { if (mou) mou(n(t, t.identifier, tt(t), t.force || .5)); }); }, { passive: false });
  const fi = e => [].forEach.call(e.changedTouches, t => { if (puja) puja(n(t, t.identifier, tt(t), 0)); });
  el.addEventListener('touchend', fi); el.addEventListener('touchcancel', fi);
  let avall = false;
  el.addEventListener('mousedown', e => { avall = true; if (baixa) baixa(n(e, 'm', 'mouse', .5)); });
  addEventListener('mousemove', e => { if (avall && mou) mou(n(e, 'm', 'mouse', .5)); });
  addEventListener('mouseup', e => { if (avall) { avall = false; if (puja) puja(n(e, 'm', 'mouse', 0)); } });
}

/* ---------- Veu opcional de l'iPad (apagada per defecte) ---------- */
const veuIpad = () => { try { return speechSynthesis.getVoices().filter(v => /^ca/i.test(v.lang))[0]; } catch (e) { return null; } };
function digues(text, quina) {
  if ((quina || E.veu) !== 'ipad') return '';
  const v = veuIpad(); if (!v) return 'Aquest iPad no té cap veu catalana instal·lada (Configuració › Accessibilitat › Contingut parlat › Veus).';
  const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = .8; speechSynthesis.cancel(); speechSynthesis.speak(u); return '';
}

/* ---------- Peces comunes ---------- */
function posa(html, pantalla) { Pantalla = pantalla; joc.innerHTML = D.fons(CAMI.mon) + html; document.body.className = E && E.lletra !== 'lligada' ? E.lletra : ''; }
function neva() { const n = document.createElement('div'); n.className = 'neva'; n.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${['#fff', '#ffcf4a', '#ff9db0', '#8fe3e0'][i % 4]};animation-delay:${Math.random()}s"></i>`).join(''); document.body.append(n); setTimeout(() => n.remove(), 4000); }
const cap = (titol, i, n) => `<header><button class="torna" data-f="mapa" aria-label="Torna al mapa">‹</button><h2>${titol}</h2><div class="flocs" aria-label="${i} de ${n}">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'fet' : ''}"></i>`).join('')}</div></header>`;
const mida = t => t.length > 11 ? 'frase' : '';
const espera = ms => new Promise(r => setTimeout(r, ms));
let torn = 0; // cada pantalla nova invalida les esperes de l'anterior
joc.addEventListener('click', e => { if (e.target.closest('[data-f=mapa]')) mapa(); });
// Espera un clic al botó #ok; null si mentrestant s'ha canviat de pantalla
const esperaOk = meu => new Promise(res => { const m = setInterval(() => { if (torn !== meu) { clearInterval(m); res(null); } }, 200); $('#ok').onclick = () => { clearInterval(m); res(true); }; });

/* ---------- Personatges de cada camí ---------- */
const PINTA = { gel: v => D.gel(v), aventurera: v => D.aventurera(v), unicorn: () => D.unicorn(), fada: v => D.fada(v), fadeta: v => D.fada(v || '#7d4fb3', true),
  guineu: () => D.guineu(), conill: () => D.conill(), papallona: () => D.papallona(), cuca: () => D.cuca() };
const VESTIT = { gel: 1, aventurera: 1, fada: 1, fadeta: 1 };
const pers = (k, v) => PINTA[CAMI.pers[k].tipus]((v || (E && E.vestits) || {})[k]);
const retrat = id => { const p = C.CAMINS[id].pers.a; return PINTA[p.tipus](); };


/* ---------- Perfils ---------- */
// La primera vegada, si en aquest iPad hi ha el joc de lectura, es fan servir els mateixos perfils i noms dels personatges
const DE_LECTURA = { regne: 'n100', sil: 'n20', voc: 'n10' };
function importa() {
  const l = (Mag.get('aurores-perfils') || { llista: [] }).llista.filter(p => DE_LECTURA[p.cami]);
  if (!l.length) return;
  Perfils.desa(l.map(p => { const cami = DE_LECTURA[p.cami], e = P.nou(cami), v = Mag.get('aurores-' + p.id + '-estat');
    if (v) ['noms', 'vestits', 'lletra', 'veu'].forEach(k => { if (v[k]) e[k] = v[k]; });
    Mag.set('numeros-' + p.id + '-estat', e); return { id: p.id, nom: p.nom, cami }; }));
}
function perfils() {
  torn++; E = null; PF = null; CAMI = C.CAMINS.n10; full.hidden = true;
  const l = Perfils.llista(); if (!l.length) return perfil(null);
  posa(`<div class="perfils"><h1>Qui juga?</h1><div class="llista-perfils">${l.map(p => { const c = C.CAMINS[p.cami];
    return `<div class="perfil"><button class="tria-perfil" data-perfil="${p.id}"><span class="cara">${retrat(p.cami)}</span><span class="nom llegir">${esc(p.nom || 'Sense nom')}</span><span class="mon">${c.nom}<br>${c.que}</span></button><button class="edita" data-edita="${p.id}">Canvia</button></div>`; }).join('')}</div>
    <button class="boto clar petit" id="nou">Nou perfil</button></div>`, 'perfils');
  $$('[data-perfil]').forEach(b => b.onclick = () => entra(b.dataset.perfil));
  $$('[data-edita]').forEach(b => b.onclick = () => perfil(b.dataset.edita));
  $('#nou').onclick = () => perfil(null);
}
function perfil(id) {
  torn++; const l = Perfils.llista(), vell = l.filter(p => p.id === id)[0], p = vell ? Object.assign({}, vell) : { id: 'p' + Date.now(), nom: '', cami: 'n10' };
  posa(`<div class="inici"><h1>${vell ? 'Canvia el perfil' : 'Perfil nou'}</h1><div class="fitxa-perfil"><label>Nom<input id="pnom" maxlength="14" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(p.nom)}"></label>
    ${vell ? `<p class="sec">${C.CAMINS[p.cami].nom}: ${C.CAMINS[p.cami].que}</p>` : `<b>Quin camí?</b><div class="camins">${Object.keys(C.CAMINS).map(k => { const c = C.CAMINS[k];
      return `<button data-cami="${k}" aria-pressed="${k === p.cami}"><span class="cara">${retrat(k)}</span><b>${c.nom}</b><span>${c.que}</span></button>`; }).join('')}</div>`}
    <p class="dos"><button class="boto" id="desa">Desa</button>${l.length ? '<button class="boto clar" id="enrere">Enrere</button>' : ''}${vell ? '<button class="boto clar petit" id="esborra">Esborra el perfil</button>' : ''}</p><p class="sec" id="avis" role="status"></p></div></div>`, 'perfil');
  $$('[data-cami]').forEach(b => b.onclick = () => { p.cami = b.dataset.cami; $$('[data-cami]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  $('#desa').onclick = () => { p.nom = $('#pnom').value.trim(); if (!p.nom) { $('#avis').textContent = 'Escriu-hi un nom.'; return; }
    Perfils.desa(vell ? l.map(x => x.id === p.id ? p : x) : l.concat([p])); perfils(); };
  if ($('#enrere')) $('#enrere').onclick = perfils;
  if ($('#esborra')) $('#esborra').onclick = e => { const b = e.currentTarget; if (!b.dataset.segur) { b.dataset.segur = 1; b.textContent = 'Segur? S\'esborra tot el que ha fet. Toca un altre cop'; return; }
    ['estat', 'sessions', 'dibuixos'].forEach(k => Mag.treu('numeros-' + p.id + '-' + k)); Perfils.desa(l.filter(x => x.id !== p.id)); perfils(); };
}
function entra(id) {
  PF = Perfils.llista().filter(p => p.id === id)[0]; if (!PF) return perfils();
  CAMI = C.CAMINS[PF.cami]; const d = Mag.local('estat');
  E = d && d.v === 1 && d.cami === PF.cami ? d : P.nou(PF.cami);
  const N = CAMI.caps.length; E.obert = Math.min(E.obert, N - 1); E.cap = Math.min(E.cap, E.obert); if (E.cur && !CAMI.caps[E.cur.cap]) E.cur = null;
  mapa();
}

/* ---------- Noms dels personatges ---------- */
const COLORS = ['#c2255c', '#e8a317', '#1b7f86', '#6b4fa3', '#3c8d40'];
function inici(tornar) {
  torn++; const v = Object.assign({}, E.vestits), ks = ['a', 'b', 'u'];
  posa(`<div class="inici"><h1>${CAMI.nom}</h1><p>${esc(CAMI.intro)}</p>
    <div class="tria">${ks.map(k => { const q = CAMI.pers[k]; return `<div><div data-pers="${k}">${pers(k, v)}</div><input id="nom-${k}" maxlength="14" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Nom: ${q.que}" placeholder="${q.nom}" value="${esc((E.noms || {})[k] || '')}">
      ${VESTIT[q.tipus] ? `<div class="mostres">${COLORS.map(c => `<button data-c="${c}" data-k="${k}" aria-pressed="${v[k] === c}" aria-label="Color del vestit" style="background:${c}"></button>`).join('')}</div>` : ''}</div>`; }).join('')}</div>
    <button class="boto" id="comenca">${tornar ? 'Desa' : 'Comencem!'}</button></div>`, 'inici');
  $$('[data-c]').forEach(b => b.onclick = () => { v[b.dataset.k] = b.dataset.c; $$(`[data-k=${b.dataset.k}]`).forEach(x => x.setAttribute('aria-pressed', x === b)); $(`[data-pers=${b.dataset.k}]`).innerHTML = pers(b.dataset.k, v); });
  $('#comenca').onclick = () => { E.noms = {}; ks.forEach(k => { E.noms[k] = $('#nom-' + k).value.trim() || CAMI.pers[k].nom; }); E.vestits = v; Mag.desa(); mapa(); };
}

// Apunta el resultat d'un exercici
function apunta(t, v) {
  P.registra(E, t, v.r, avui());
  if (E.cur) E.cur.lect.push({ t, r: v.r });
  if (E.dies.indexOf(avui()) < 0) E.dies.push(avui());
  Mag.desa();
}

/* ---------- Mapa de capítols ---------- */
function mapa() {
  torn++; full.hidden = true; if (!E) return perfils(); if (!E.noms) return inici();
  const caps = CAMI.caps, N = caps.length, cols = innerWidth > innerHeight * 1.05 ? 5 : 4, files = Math.ceil(N / cols);
  const pos = caps.map((_, i) => { const f = Math.floor(i / cols), c = f % 2 ? cols - 1 - i % cols : i % cols; return [((c + .5) / cols * 100).toFixed(1), ((f + .5) / files * 100).toFixed(1)]; });
  const k = E.cap, cp = caps[k], seguir = !!(E.cur && E.cur.cap === k);
  const dies = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return dia(d); });
  posa(`<div class="mapa"><header><button class="boto clar petit" id="qui">‹ ${esc(PF.nom || 'Perfils')}</button><h1>${CAMI.nom}</h1><span class="marca">${ESTEL}${E.estrelles}</span><button class="boto clar petit" id="album">La meva col·lecció</button></header>
    <div class="cami"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pos.map(p => p.join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="2 14" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
    ${caps.map((c, i) => { const tancat = i > E.obert, fet = E.acabats.indexOf(i) >= 0;
      return `<button class="lloc${i === k ? ' ara' : ''}${tancat ? ' boira' : ''}${fet ? ' fet' : ''}" data-cap="${i}" style="left:${pos[i][0]}%;top:${pos[i][1]}%" aria-label="Capítol ${i + 1}${tancat ? ', encara tancat' : ''}"><i>${fet ? ESTEL : i + 1}${tancat ? D.nuvol : ''}</i></button>`; }).join('')}</div>
    <div class="peu"><div class="pers">${pers('a')}<span class="llegir">${esc(nom('a'))}</span></div>
      <div class="accio"><div class="rotul"><b>Capítol ${k + 1}</b><span class="llegir">${esc(cp.titol)}</span></div><div class="calen" aria-label="Dies que has jugat aquesta setmana">${dies.map(d => `<span style="fill:${E.dies.indexOf(d) >= 0 ? '#e8a317' : '#b9dadd'}">${ESTEL}</span>`).join('')}</div>
        <button class="boto" id="juga">${seguir ? 'Continua el capítol' : E.acabats.indexOf(k) >= 0 ? 'Torna-hi a jugar' : 'Comença el capítol'}</button></div>
      <div class="uni">${pers('u')}<span class="llegir">${esc(nom('u'))}</span></div><div class="pers">${pers('b')}<span class="llegir">${esc(nom('b'))}</span></div></div></div>`, 'mapa');
  $$('[data-cap]').forEach(b => b.onclick = () => { const i = +b.dataset.cap;
    if (i > E.obert) { b.classList.remove('sacseja'); void b.offsetWidth; b.classList.add('sacseja'); return; }
    E.cap = i; Mag.desa(); mapa(); });
  $('#juga').onclick = () => seguir ? continua() : comenca();
  $('#album').onclick = album; $('#qui').onclick = perfils;
}
addEventListener('resize', () => { if (Pantalla === 'mapa') mapa(); });

/* ---------- Capítol: escena, parades amb pauses, repàs i premi ---------- */
function desaSessio() { const c = E.cur; if (c && c.lect.length) Mag.doc(c.id, { dia: c.dia, era: E.era, cap: c.cap + 1, fets: JSON.stringify(c.lect) }); }
function comenca() {
  if (E.cur) desaSessio();
  E.cur = { cap: E.cap, id: 'c' + Date.now(), dia: avui(), fase: 'escena', p: 0, l: null, i: 0, lect: [], torna: [] }; Mag.desa();
  continua();
}
async function continua() {
  const c = E.cur, cp = CAMI.caps[c.cap];
  if (c.fase === 'escena') { if (!await escena(cp)) return; c.fase = 'parades'; Mag.desa(); }
  while (c.fase === 'parades') {
    if (c.p >= cp.parades.length) { c.fase = 'repas'; c.l = null; break; }
    if (!c.l && c.p > 0 && !await pausa(cp, c.p)) return;
    if (!await parada(cp)) return;
  }
  if (c.fase === 'repas') {
    if (!c.l) { c.l = c.torna.filter(t => ACT[P.hab(t)]).slice(0, 5); c.i = 0; Mag.desa(); }
    while (c.i < c.l.length) { const t = c.l[c.i], v = await ACT[P.hab(t)].fes(t, c.i, c.l.length, {}); if (!v) return; apunta(t, v); c.i++; Mag.desa(); }
    c.fase = 'fi';
  }
  if (c.fase === 'fi') final(cp);
}
function escena(cp) {
  const meu = ++torn; let k = 0;
  posa(`<div class="act escena">${cap(`Capítol ${E.cur.cap + 1}: ${esc(cp.titol)}`, 0, 0)}<div class="escenari">${['a', 'u', 'b'].map(q => `<div class="qui" data-q="${q}">${pers(q)}</div>`).join('')}</div>
    <div class="baf"><div class="bafarada" id="baf"></div><button class="boto" id="ok">Continua</button></div></div>`, 'escena');
  const mostra = () => { const [q, t] = cp.escena[k]; $('#baf').innerHTML = `<b>${esc(nom(q))}</b><span class="llegir">${esc(ple(t))}</span>`; $$('.qui').forEach(x => x.classList.toggle('parla', x.dataset.q === q)); digues(ple(t)); };
  mostra();
  return new Promise(res => { const m = setInterval(() => { if (torn !== meu) { clearInterval(m); res(null); } }, 200);
    $('#ok').onclick = () => { k++; if (k < cp.escena.length) return mostra(); clearInterval(m); res(true); }; });
}
function pausa(cp, p) {
  const meu = ++torn, [q, t] = C.ANIMS[(E.cur.cap + p) % C.ANIMS.length], seg = ACT[cp.parades[p][0]];
  posa(`<div class="festa pausa"><div class="ruta">${cp.parades.map((x, i) => `<span class="${i < p ? 'fet' : i === p ? 'ara' : ''}">${ACT[x[0]].icona}</span>`).join('')}</div>
    <div class="parla"><div class="qui">${pers(q)}</div><div class="bafarada"><b>${esc(nom(q))}</b><span class="llegir">${esc(ple(t).replace('{k}', p))}</span></div></div>
    <p style="font-size:22px">Ara: ${seg.nom}</p><div class="dos" style="justify-content:center"><button class="boto" id="ok">Continuem!</button><button class="boto clar" data-f="mapa">Prou per avui</button></div></div>`, 'pausa');
  return esperaOk(meu);
}
// Els exercicis d'abans que tornen a una parada: en una de sense portar, només els de sense portar (i al revés), perquè la base es reforci
function encaixa(k, tipus, o) {
  if (tipus !== 'op' && tipus !== 'prob') return true;
  const fs = tipus === 'op' ? [].concat(o.forma || 'dd') : o.porta ? ['dd', 'dp'] : ['dd'], porta = f => f === 'up' || f === 'dp';
  return /-porta$/.test(P.cat(k)) ? fs.some(porta) : !fs.every(porta);
}
// Una parada: tria els exercicis (es desen, per poder reprendre-la) i els fa un per un
async function parada(cp) {
  const c = E.cur, [tipus, q, o] = cp.parades[c.p], A = ACT[tipus];
  if (!c.l) { c.l = P.tria(E, A.gen(o || {}), Object.keys(E.items).filter(k => P.hab(k) === tipus && encaixa(k, tipus, o || {})), q, avui()); c.i = 0; Mag.desa(); }
  while (c.i < c.l.length) {
    const t = c.l[c.i], v = await A.fes(t, c.i, c.l.length, o || {});
    if (!v) return false;
    apunta(t, v); if (v.r !== 'be' && c.torna.indexOf(t) < 0) c.torna.push(t);
    c.i++; Mag.desa();
  }
  c.p++; c.l = null; c.i = 0; desaSessio(); Mag.desa(); return true;
}
async function final(cp) {
  const k = E.cur.cap, abans = E.obert; desaSessio(); const premi = P.acaba(E, k); Mag.desa();
  const tot = E.acabats.length === CAMI.caps.length;
  await new Promise(r => festa(ple(cp.final), tot ? 'Has acabat tot el camí!' : E.obert > abans ? `S'ha obert el capítol ${E.obert + 1}.` : 'Capítol acabat!', premi ? 'El premi!' : 'Cap al mapa', r));
  if (premi) cofre(premi); else mapa();
}
function festa(t, p, boto, fet) {
  const meu = ++torn; posa(`<div class="festa"><div class="duet"><div>${pers('a')}</div><div>${pers('u')}</div><div>${pers('b')}</div></div><h1>${esc(t)}</h1><p style="font-size:22px">${esc(p)}</p><button class="boto" id="ok">${boto}</button></div>`, 'festa'); neva();
  $('#ok').onclick = () => { if (torn === meu) fet(); };
}

/* ---------- Peces de les activitats ---------- */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const rang = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const mostra = (l, n) => P.barreja(l).slice(0, n);
// Respostes falses properes a la bona (dins dels límits), per triar
function properes(x, min, max, k, extra) {
  const ok = y => y !== x && y >= min && y <= max, ex = unic((extra || []).filter(ok));
  const prop = P.barreja(rang(x - 3, x + 3).filter(y => ok(y) && ex.indexOf(y) < 0)).sort((a, b) => Math.abs(a - x) - Math.abs(b - x));
  return P.barreja(ex).concat(P.barreja(prop.slice(0, k + 1))).slice(0, k);
}
const unic = l => l.filter((x, k) => l.indexOf(x) === k);
const num = n => `<span class="tile">${NU.xifra(n)}</span>`;
const parts = t => t.split(':').slice(1);

// Pregunta amb opcions que es corregeix sola: si l'encerta a la primera, «be»; si no, l'opció dolenta s'apaga i ho torna a provar («cost»)
function pregunta({ titol, i, n, dalt, ops, classe }) {
  const meu = ++torn; let primer = true;
  posa(`<div class="act">${cap(titol, i, n)}<div class="centre"><div class="enunciat entra" id="enun">${dalt}</div><div class="opcions">${P.barreja(ops).map(o => `<button class="${classe}" data-ok="${o.ok ? 1 : ''}">${o.h}</button>`).join('')}</div></div><div></div></div>`, 'pregunta');
  digues(titol);
  return new Promise(res => {
    const mira = setInterval(() => { if (torn !== meu) { clearInterval(mira); res(null); } }, 200); let fet = false;
    $$('[data-ok]').forEach(b => b.onclick = async () => { if (fet) return;
      if (!b.dataset.ok) { primer = false; b.classList.add('fora'); b.disabled = true; const c = $('#enun'); c.classList.remove('entra', 'sacseja'); void c.offsetWidth; c.classList.add('sacseja'); return; }
      fet = true; b.classList.add('be'); await espera(900); clearInterval(mira); res(torn === meu ? { r: primer ? 'be' : 'cost' } : null); });
  });
}
// Teclat de números: s'escriu la resposta. Primer error: surt l'ajuda (si n'hi ha). Tercer error: se li ensenya la resposta («no»).
function teclat({ titol, i, n, dalt, resposta, ajuda }) {
  const meu = ++torn, R = String(resposta); let entrat = '', errors = 0, fet = false;
  posa(`<div class="act">${cap(titol, i, n)}<div class="centre amb-teclat"><div class="esq"><div class="enunciat entra" id="enun">${dalt}</div><div id="ajut"></div></div>
    <div class="dreta"><div class="caselles" id="cas" data-resposta="${R}"></div><div class="tecles">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button class="tecla" data-d="${d}">${d}</button>`).join('')}<button class="tecla esb" id="esb" aria-label="Esborra">⌫</button><button class="tecla" data-d="0">0</button>${ajuda ? '<button class="tecla ajuda" id="ajuda" aria-label="Ajuda">?</button>' : '<span></span>'}</div></div></div><div></div></div>`, 'teclat');
  digues(titol);
  const pinta = (classe, t) => { $('#cas').innerHTML = R.split('').map((_, k) => `<span class="${classe || ''}">${(t || entrat)[k] || ''}</span>`).join(''); };
  const ajudal = () => { if (ajuda && !$('#ajut').innerHTML) $('#ajut').innerHTML = `<div class="ajuda-cos entra">${ajuda}</div>`; };
  pinta();
  return new Promise(res => {
    const mira = setInterval(() => { if (torn !== meu) { clearInterval(mira); res(null); } }, 200);
    const acaba = async (r, ms) => { fet = true; await espera(ms); clearInterval(mira); res(torn === meu ? { r } : null); };
    if ($('#ajuda')) $('#ajuda').onclick = ajudal;
    $('#esb').onclick = () => { if (!fet) { entrat = entrat.slice(0, -1); pinta(); } };
    $$('[data-d]').forEach(b => b.onclick = async () => {
      if (fet || entrat.length >= R.length) return; entrat += b.dataset.d; pinta();
      if (entrat.length < R.length) return;
      if (entrat === R) { pinta('be'); return acaba(errors ? 'cost' : 'be', 1000); }
      errors++; fet = true; const c = $('#cas'); c.classList.remove('sacseja'); void c.offsetWidth; c.classList.add('sacseja'); await espera(800); if (torn !== meu) return;
      if (errors >= 3) { pinta('mostra', R); return acaba('no', 2600); }
      ajudal(); entrat = ''; fet = false; pinta();
    });
  });
}
// Fes el número: tocar caselles del marc de 10 fins que n'hi hagi prou
function fesNumero(t, i, n) {
  const meu = ++torn, k = +parts(t)[0], fets = []; let errors = 0, fet = false;
  posa(`<div class="act">${cap('Fes el número', i, n)}<div class="centre"><div class="enunciat entra">${num(k)}</div><div class="marc-fes" id="mf">${rang(0, 9).map(x => `<button class="casella" data-c="${x}" aria-label="Casella"></button>`).join('')}</div><p class="dos" style="justify-content:center"><button class="boto" id="fet" data-quants="${k}">Ja està!</button></p></div><div></div></div>`, 'fes');
  digues('Fes el número ' + k);
  const pinta = () => { const col = fets.length ? NU.colors(fets.length) : []; fets.sort((a, b) => a - b); $$('[data-c]').forEach(b => { const j = fets.indexOf(+b.dataset.c); b.style.background = j >= 0 ? col[j] : ''; b.classList.toggle('ple', j >= 0); }); };
  return new Promise(res => {
    const mira = setInterval(() => { if (torn !== meu) { clearInterval(mira); res(null); } }, 200);
    $$('[data-c]').forEach(b => b.onclick = () => { if (fet) return; const c = +b.dataset.c, j = fets.indexOf(c); if (j >= 0) fets.splice(j, 1); else fets.push(c); pinta(); });
    $('#fet').onclick = async () => { if (fet) return;
      if (fets.length === k) { fet = true; $('#mf').classList.add('be'); await espera(1000); clearInterval(mira); return res(torn === meu ? { r: errors ? 'cost' : 'be' } : null); }
      errors++; const m = $('#mf'); m.classList.remove('sacseja'); void m.offsetWidth; m.classList.add('sacseja');
      if (errors >= 2) { fet = true; fets.length = 0; rang(0, k - 1).forEach(x => fets.push(x)); await espera(600); pinta(); await espera(2200); clearInterval(mira); res(torn === meu ? { r: 'no' } : null); } };
  });
}
// Ajuda de les operacions: els dos números en desenes i unitats
const ajudaOp = (a, s, b) => `<span class="op-ajuda">${NU.desenes(a)}<b>${s}</b>${NU.desenes(b)}</span>`;
const operacio = P.operacio, llegeixOp = P.llegeixOp;
// La forma de les operacions d'una parada: una sola ("dd") o una llista per barrejar (["dd", "dp"])
const forma = o => Array.isArray(o.forma) ? mostra(o.forma, 1)[0] : o.forma || 'dd';

/* Cada activitat: nom i icona (per a la ruta), gen (exercicis possibles amb les opcions del capítol) i fes (un exercici: torna {r} o null si s'ha sortit). */
const ACT = {
  compta: { nom: 'Quants n\'hi ha?', icona: '🔢',
    gen: o => rang(o.min || 1, o.max || 5).map(x => 'compta:' + x + (o.forma ? ':' + o.forma : '')),
    fes: (t, i, n) => { const [x, f] = parts(t), k = +x, max = Math.max(k + 2, 5);
      return pregunta({ titol: 'Quants n\'hi ha?', i, n, dalt: NU.quantitat(k, f || (k <= 6 && Math.random() < .5 ? 'dau' : 'escampats')), classe: 'opcio-num', ops: [{ h: num(k), ok: true }].concat(properes(k, 1, max, 2).map(y => ({ h: num(y) }))) }); } },
  troba: { nom: 'Troba el número', icona: '👀',
    gen: o => rang(o.min || 1, o.max || 5).map(x => 'troba:' + x),
    fes: (t, i, n) => { const k = +parts(t)[0], f = k <= 6 ? 'dau' : 'marc';
      return pregunta({ titol: 'On n\'hi ha tants com diu el número?', i, n, dalt: num(k), classe: 'opcio-q', ops: [{ h: NU.quantitat(k, f), ok: true }].concat(properes(k, 1, Math.max(k + 2, 5), 2).map(y => ({ h: NU.quantitat(y, y <= 6 ? 'dau' : 'marc') }))) }); } },
  fes: { nom: 'Fes el número', icona: '✋',
    gen: o => rang(o.min || 1, Math.min(10, o.max || 5)).map(x => 'fes:' + x),
    fes: (t, i, n) => fesNumero(t, i, n) },
  mes: { nom: 'Més i menys', icona: '⚖️',
    gen: o => { const l = [], m = o.max || 5; for (let a = 1; a <= m; a++) for (let b = 1; b <= m; b++) if (a !== b && Math.abs(a - b) <= Math.max(2, Math.round(m / 3))) l.push(`mes:${a}-${b}:${o.menys ? 'n' : 'm'}`); return l; },
    fes: (t, i, n) => { const [ab, q] = parts(t), [a, b] = ab.split('-').map(Number), menys = q === 'n', bo = menys ? Math.min(a, b) : Math.max(a, b);
      return pregunta({ titol: menys ? 'On n\'hi ha menys?' : 'On n\'hi ha més?', i, n, dalt: `<span class="pista">${menys ? '🐭' : '🐘'}</span>`, classe: 'opcio-q gran', ops: [a, b].map(x => ({ h: NU.quantitat(x, 'escampats'), ok: x === bo })) }); } },
  forma: { nom: 'Les formes', icona: '🔷',
    gen: () => Object.keys(NU.FORMES).map(f => 'forma:' + f),
    fes: (t, i, n) => { const f = parts(t)[0], cols = P.barreja(Object.keys(NU.COLORS_FORMA)), altres = mostra(Object.keys(NU.FORMES).filter(x => x !== f), 2);
      return pregunta({ titol: 'Troba la mateixa forma', i, n, dalt: NU.forma(f, '#cfd8dc', .8), classe: 'opcio-q', ops: [{ h: NU.forma(f, cols[0], 1), ok: true }].concat(altres.map((x, k) => ({ h: NU.forma(x, cols[k + 1], 1) }))) }); } },
  color: { nom: 'Els colors', icona: '🎨',
    gen: () => Object.keys(NU.COLORS_FORMA).map(c => 'color:' + c),
    fes: (t, i, n) => { const c = parts(t)[0], fs = P.barreja(Object.keys(NU.FORMES)), altres = mostra(Object.keys(NU.COLORS_FORMA).filter(x => x !== c), 2);
      return pregunta({ titol: 'Troba el mateix color', i, n, dalt: `<span class="taca" style="background:${NU.COLORS_FORMA[c]}"></span>`, classe: 'opcio-q', ops: [{ h: NU.forma(fs[0], c, .9), ok: true }].concat(altres.map((x, k) => ({ h: NU.forma(fs[k + 1], x, .9) }))) }); } },
  gran: { nom: 'Gran i petit', icona: '🐘',
    gen: () => ['gran:g', 'gran:p'],
    fes: (t, i, n) => { const g = parts(t)[0] === 'g', f = mostra(Object.keys(NU.FORMES), 1)[0], c = mostra(Object.keys(NU.COLORS_FORMA), 1)[0];
      return pregunta({ titol: g ? 'Toca el més gran' : 'Toca el més petit', i, n, dalt: `<span class="pista">${g ? '🐘' : '🐭'}</span>`, classe: 'opcio-q', ops: [.45, .7, 1].map(k => ({ h: NU.forma(f, c, k), ok: g ? k === 1 : k === .45 })) }); } },
  seq: { nom: 'Abans i després', icona: '➡️',
    gen: o => { const l = []; for (const x of rang((o.min || 1) + 1, (o.max || 10) - 1)) for (const p of ['a', 'm', 'd']) l.push(`seq:${x}:${p}`); return mostra(l, 40); },
    fes: (t, i, n, o) => { const [x, p] = parts(t), k = +x, fila = [k - 1, k, k + 1], buit = { a: 0, m: 1, d: 2 }[p], bo = fila[buit], max = Math.max(bo + 3, k + 3);
      return pregunta({ titol: 'Quin número falta?', i, n, dalt: `<span class="fila-num">${fila.map((y, j) => j === buit ? '<span class="tile buit">?</span>' : num(y)).join('')}</span>`, classe: 'opcio-num',
        ops: [{ h: num(bo), ok: true }].concat(properes(bo, 1, max, 2, bo > 10 ? [bo + 10, bo - 10] : []).map(y => ({ h: num(y) }))) }); } },
  falten: { nom: 'Quants en falten per fer 10?', icona: '🔟',
    gen: () => rang(1, 9).map(x => 'falten:' + x),
    fes: (t, i, n) => { const k = +parts(t)[0];
      return pregunta({ titol: 'Quants en falten per fer 10?', i, n, dalt: NU.marc(k), classe: 'opcio-num', ops: [{ h: num(10 - k), ok: true }].concat(properes(10 - k, 1, 10, 2, [k]).map(y => ({ h: num(y) }))) }); } },
  desc: { nom: 'Descomposem', icona: '✂️',
    gen: o => { const l = [], m = o.max || 10; for (let k = 2; k <= m; k++) for (let a = 1; a < k; a++) l.push(`desc:${k}:${a}`); return l; },
    fes: (t, i, n) => { const [k, a] = parts(t).map(Number);
      return pregunta({ titol: `${k} és ${a} i quants més?`, i, n, dalt: `<span class="caseta">${num(k)}<span class="fila-num">${num(a)}<span class="tile buit">?</span></span></span>${NU.parts(k, a)}`, classe: 'opcio-num', ops: [{ h: num(k - a), ok: true }].concat(properes(k - a, 1, 10, 2, [a]).map(y => ({ h: num(y) }))) }); } },
  suma: { nom: 'Sumem!', icona: '➕',
    gen: o => { const l = [], m = o.max || 5; for (let a = 1; a < m; a++) for (let b = 1; a + b <= m; b++) l.push(`suma:${a}+${b}`); return l; },
    fes: (t, i, n) => { const [a, b] = parts(t)[0].split('+').map(Number), ob = mostra(NU.OBJ, 1)[0];
      return pregunta({ titol: 'Quants n\'hi ha en total?', i, n, dalt: `<span class="opera">${NU.objectes(a, ob)}<b>+</b>${NU.objectes(b, ob)}</span>`, classe: 'opcio-num', ops: [{ h: num(a + b), ok: true }].concat(properes(a + b, 1, 10, 2).map(y => ({ h: num(y) }))) }); } },
  resta: { nom: 'Treu-ne!', icona: '➖',
    gen: o => { const l = [], m = o.max || 5; for (let a = 2; a <= m; a++) for (let b = 1; b < a; b++) l.push(`resta:${a}-${b}`); return l; },
    fes: (t, i, n) => { const [a, b] = parts(t)[0].split('-').map(Number), ob = mostra(NU.OBJ, 1)[0];
      return pregunta({ titol: 'Quants en queden?', i, n, dalt: NU.objectes(a, ob, b), classe: 'opcio-num', ops: [{ h: num(a - b), ok: true }].concat(properes(a - b, 0, 10, 2, [a]).map(y => ({ h: num(y) }))) }); } },
  des: { nom: 'Desenes i unitats', icona: '🧱',
    gen: o => mostra(rang(o.min || 10, o.max || 99), 40).map(x => 'des:' + x),
    fes: (t, i, n) => { const k = +parts(t)[0], gir = (k % 10) * 10 + Math.floor(k / 10), ex = gir !== k && gir >= 10 && gir <= 99 ? [gir] : [];
      return pregunta({ titol: 'Quin número és?', i, n, dalt: NU.desenes(k), classe: 'opcio-num', ops: [{ h: num(k), ok: true }].concat(properes(k, 10, 99, 2, ex.concat(P.barreja([k + 10, k - 10, k + 1]))).map(y => ({ h: num(y) }))) }); } },
  escriu: { nom: 'Escriu el número', icona: '✍️',
    gen: o => mostra(rang(o.min || 10, o.max || 99), 40).map(x => 'escriu:' + x),
    fes: (t, i, n) => { const k = +parts(t)[0];
      return teclat({ titol: 'Escriu el número', i, n, dalt: NU.desenes(k), resposta: k, ajuda: `<p class="llegir">${Math.floor(k / 10)} desenes i ${k % 10} unitats</p>` }); } },
  comp: { nom: 'Quin és més gran?', icona: '⚖️',
    gen: o => { const l = [], a0 = o.min || 1, a1 = o.max || 20; for (let k = 0; k < 40; k++) { const a = rnd(a0, a1); let b = Math.random() < .4 && a >= 10 ? Math.floor(a / 10) * 10 + rnd(0, 9) : rnd(a0, a1); if (Math.random() < .2 && a % 10 && Math.floor(a / 10)) b = (a % 10) * 10 + Math.floor(a / 10); if (b !== a && b >= a0 && b <= a1) l.push(`comp:${a}-${b}:${o.menor ? 'p' : 'g'}`); } return unic(l); },
    fes: (t, i, n) => { const [ab, q] = parts(t), [a, b] = ab.split('-').map(Number), petit = q === 'p', bo = petit ? Math.min(a, b) : Math.max(a, b);
      return pregunta({ titol: petit ? 'Quin és més petit?' : 'Quin és més gran?', i, n, dalt: `<span class="pista">${petit ? '🐭' : '🐘'}</span>`, classe: 'opcio-num gran', ops: [a, b].map(x => ({ h: num(x), ok: x === bo })) }); } },
  recta: { nom: 'El camí dels números', icona: '📏',
    gen: o => mostra(rang(o.min || 10, o.max || 90), 40).map(x => `recta:${x}:${rnd(0, 4)}`),
    fes: (t, i, n) => { const [x, p] = parts(t).map(Number), ini = x - p, l = rang(ini, ini + 4);
      return teclat({ titol: 'Quin número falta al camí?', i, n, dalt: `<span class="recta">${l.map(y => y === x ? '<span class="pas buit">?</span>' : `<span class="pas">${y}</span>`).join('')}</span>`, resposta: x,
        ajuda: `<p class="llegir">Compta d'un en un: ${l.map(y => y === x ? '…' : y).join(', ')}</p>` }); } },
  op: { nom: 'Sumes i restes', icona: '🧮',
    gen: o => rang(1, 30).map(() => 'op:' + operacio(o.tipus || 'suma', forma(o))),
    fes: (t, i, n) => { const q = llegeixOp(parts(t)[0]);
      return teclat({ titol: q.suma ? 'Suma!' : 'Resta!', i, n, dalt: `<span class="opera gran">${q.a} ${q.s} ${q.b} =</span>`, resposta: q.r, ajuda: ajudaOp(q.a, q.s, q.b) }); } },
  prob: { nom: 'Problemes', icona: '📖',
    gen: o => rang(1, 12).map(() => { const tipus = o.tipus === 'tria' || !o.tipus ? (Math.random() < .5 ? 'suma' : 'resta') : o.tipus; return `prob:${o.tipus === 'tria' ? 't' : 'd'}:${Math.floor(Math.random() * C.PROBLEMES[tipus].length)}:${operacio(tipus, forma({ forma: o.porta ? ['du', 'dd', 'up', 'dp'] : ['du', 'dd'] }))}`; }),
    fes: async (t, i, n) => { const [tria, k, op] = parts(t), q = llegeixOp(op), [text, ob] = C.PROBLEMES[q.suma ? 'suma' : 'resta'][+k], enunciat = ple(text.replace('{x}', q.a).replace('{y}', q.b));
      const dalt = `<div class="problema"><span class="emoji-gran">${ob}</span><p class="llegir">${esc(enunciat)}</p>${E.veu !== 'cap' ? '<button class="boto clar petit" id="escolta">Escolta</button>' : ''}</div>`;
      let r1 = 'be';
      const escolta = () => { if ($('#escolta')) $('#escolta').onclick = () => digues(enunciat, 'ipad'); };
      if (tria === 't') { const pr = pregunta({ titol: 'Sumem o restem?', i, n, dalt, classe: 'opcio signe', ops: [{ h: '+ Sumem', ok: q.suma }, { h: '− Restem', ok: !q.suma }] }); escolta(); const v = await pr; if (!v) return null; r1 = v.r; }
      const p = teclat({ titol: 'Quin és el resultat?', i, n, dalt, resposta: q.r, ajuda: ajudaOp(q.a, q.s, q.b) });
      escolta(); const v = await p; if (!v) return null;
      return { r: v.r === 'no' ? 'no' : r1 === 'cost' || v.r === 'cost' ? 'cost' : 'be' }; } }
};

/* ---------- Pintar: Apple Pencil (amb pressió) o dit ---------- */
const TINTES = ['#17303a', '#d7263d', '#f08a24', '#ffcf1f', '#3c9d4e', '#2b7fd0', '#7d4fb3', '#ef7fa9', '#8a5a34', '#8fd3e0'];
function traca(x, s, k) { // k = escala del llenç
  x.globalCompositeOperation = s.c === 'goma' ? 'destination-out' : 'source-over'; x.strokeStyle = x.fillStyle = s.c === 'goma' ? '#000' : s.c; x.lineCap = x.lineJoin = 'round';
  const p = s.p; if (p.length === 3) { x.beginPath(); x.arc(p[0] * k, p[1] * k, s.w * p[2] / 200 * k, 0, 7); x.fill(); return; }
  for (let i = 3; i < p.length; i += 3) { x.lineWidth = s.w * (p[i - 1] + p[i + 2]) / 200 * k; x.beginPath(); x.moveTo(p[i - 3] * k, p[i - 2] * k); x.lineTo(p[i] * k, p[i + 1] * k); x.stroke(); }
}
function pintor(on, { w, h, fons = '', tracos = [] }) {
  on.className = 'pintor'; let color = TINTES[1], gruix = 14, ara = null, quin = null, llapis = 0;
  on.innerHTML = `<div class="eines">${TINTES.map(c => `<button data-t="${c}" aria-label="Color" aria-pressed="${c === color}" style="background:${c}"></button>`).join('')}${[8, 14, 34].map(g => `<button class="gruix" data-g="${g}" aria-label="Gruix" aria-pressed="${g === gruix}"><i style="width:${6 + g * .55}px;height:${6 + g * .55}px"></i></button>`).join('')}<button data-t="goma" aria-pressed="false" aria-label="Goma"><svg width="24" viewBox="0 0 24 24"><path fill="#ef7fa9" d="M13 3l8 8-6 6-8-8z"/><path fill="#8fd3e0" d="M7 9l8 8-4 4H8l-5-5v-3z"/></svg></button><button class="eina" data-e="desfes">Desfés</button></div><div class="tela"><div class="paper">${fons}<canvas></canvas></div></div>`;
  const tela = $('.tela', on), paper = $('.paper', on), cv = $('canvas', on), x = cv.getContext('2d'); let k = 1;
  const tot = () => { x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, cv.width, cv.height); for (const s of tracos) traca(x, s, k); };
  const ajusta = () => { const f = Math.min(tela.clientWidth / w, tela.clientHeight / h); if (!f) return; paper.style.width = w * f + 'px'; paper.style.height = h * f + 'px'; const dpr = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(w * f * dpr); cv.height = Math.round(h * f * dpr); k = cv.width / w; tot(); };
  const para = observa(tela, ajusta); ajusta();
  const punt = e => { const b = cv.getBoundingClientRect(); return [Math.round((e.x - b.left) / b.width * w), Math.round((e.y - b.top) / b.height * h), e.tipus === 'pen' ? Math.round(45 + Math.min(1, e.pressio || .3) * 110) : 100]; };
  toca(cv, {
    baixa(e) { if (e.ev.preventDefault) e.ev.preventDefault();
      if (e.tipus === 'pen') { llapis = Date.now(); if (ara && quin !== e.id) { tracos.pop(); tot(); ara = null; } } // el palmell havia començat un traç: fora
      else if (Date.now() - llapis < 60000) return; // amb el Pencil en ús, la mà no pinta
      if (ara) return; if (e.ev.pointerId !== undefined) { try { cv.setPointerCapture(e.ev.pointerId); } catch (x) { /* sense captura també pinta */ } }
      quin = e.id; ara = { c: color, w: color === 'goma' ? gruix * 2 : gruix, p: punt(e) }; tracos.push(ara); traca(x, ara, k); },
    mou(e) { if (!ara || e.id !== quin) return; if (e.tipus === 'pen') llapis = Date.now();
      const n = punt(e), l = ara.p.length; if (Math.hypot(n[0] - ara.p[l - 3], n[1] - ara.p[l - 2]) < 3) return; ara.p.push(n[0], n[1], n[2]); traca(x, { c: ara.c, w: ara.w, p: ara.p.slice(-6) }, k); },
    puja(e) { if (e.id === quin) ara = null; }
  });
  on.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.e) { tracos.pop(); ara = null; tot(); return; }
    const a = b.dataset.t ? 't' : 'g'; if (a === 't') color = b.dataset.t; else gruix = +b.dataset.g; $$(`[data-${a}]`, on).forEach(o => o.setAttribute('aria-pressed', o === b)); };
  return { tracos, tanca: para };
}

/* ---------- Cofre, pintar premis i col·lecció ---------- */
function cofre(p) {
  torn++;
  posa(`<div class="festa"><h1>Has guanyat un premi!</h1><p style="font-size:22px">Toca el cofre</p><button class="cof" id="cof" aria-label="Obre el cofre">${D.cofre(false)}</button></div>`, 'cofre');
  $('#cof').onclick = async () => { const meu = torn; $('#cof').onclick = null; $('#cof').innerHTML = D.cofre(true); neva(); await espera(900); if (torn !== meu) return;
    posa(`<div class="festa"><h1>${p.tipus === 'unicorn' ? 'Has rescatat un unicorn!' : p.tipus === 'peça' ? 'Una peça nova per al castell!' : 'Un dibuix nou per pintar!'}</h1><div class="premi">${D.premi(p.id)}</div><div class="carta breu llegir">${esc(p.nom)}</div><div class="dos" style="justify-content:center"><button class="boto" id="pin">A pintar!</button><button class="boto clar" data-f="mapa">Més tard</button></div></div>`, 'cofre');
    $('#pin').onclick = () => pintaPremi(p.id); };
}
async function pintaPremi(id) {
  const meu = ++torn, p = CAMI.premis.filter(x => x.id === id)[0], d = (await Mag.dibuixos()).get(id); if (torn !== meu) return;
  posa(`<div class="act">${cap(esc(p.nom), 0, 0)}<div class="estudi" style="grid-template-rows:1fr"><div id="pintor"></div></div><div class="adult"><button class="boto petit" id="fet">Ja està!</button></div></div>`, 'pinta');
  const q = pintor($('#pintor'), { w: 1000, h: 1000, fons: D.premi(id), tracos: d ? JSON.parse(d.json) : [] });
  const desa = () => { q.tanca(); if (q.tracos.length) Mag.desaDibuix(id, { tipus: 'premi', text: p.nom, json: JSON.stringify(q.tracos) }); };
  const m = setInterval(() => { if (torn !== meu) { clearInterval(m); desa(); } }, 200);
  $('#fet').onclick = () => { clearInterval(m); desa(); album(); };
}
async function album() {
  const meu = ++torn, ds = await Mag.dibuixos(); if (torn !== meu) return;
  const lliures = [...ds].filter(x => x[1].tipus === 'dibuix');
  posa(`<div class="act">${cap('La meva col·lecció', 0, 0)}<div class="llista"><div class="album">${CAMI.premis.map(p => E.premis.indexOf(p.id) >= 0 ? `<button data-pr="${p.id}"><span class="mini">${D.premi(p.id)}<canvas data-d="${p.id}" width="300" height="300"></canvas></span><span class="llegir">${esc(p.nom)}</span></button>` : '<div class="buit">?</div>').join('')}</div>
    ${lliures.length ? `<h2 style="color:#fff;background:var(--nit);border-radius:18px;padding:8px 18px;margin:20px 0 12px">Els meus dibuixos</h2><div class="album">${lliures.map(([id, d]) => `<button data-v="${esc(id)}"><span class="mini ample"><canvas data-d="${esc(id)}" width="400" height="280"></canvas></span><span class="llegir" style="font-size:17px">${esc(d.text)}</span></button>`).join('')}</div>` : ''}</div><div></div></div>`, 'album');
  $$('canvas[data-d]').forEach(c => { const d = ds.get(c.dataset.d); if (d) for (const s of JSON.parse(d.json)) traca(c.getContext('2d'), s, c.width / 1000); });
  $$('[data-pr]').forEach(b => b.onclick = () => pintaPremi(b.dataset.pr));
}

/* ---------- Mode per a la persona adulta: mantenir premut 1 segon ---------- */
const gran = $('#gran'); let prem;
toca(gran, { baixa() { clearTimeout(prem); gran.classList.add('prem'); prem = setTimeout(() => { gran.classList.remove('prem'); adult(); }, 1000); }, puja() { clearTimeout(prem); gran.classList.remove('prem'); } });
gran.oncontextmenu = e => e.preventDefault(); gran.onkeydown = e => { if (e.key === 'Enter') adult(); };
// Un exercici en text per a la persona adulta: «op:23+14» → «Sumes i restes 23+14»
const llegible = t => { const p = String(t).split(':'), h = p[0]; if (h === 'prob') return 'Problema ' + p[p.length - 1]; if (h === 'recta' || h === 'desc') return (C.HAB[h] || h) + ' ' + p[1] + (h === 'desc' ? ' = ' + p[2] + ' + ?' : ''); return (C.HAB[h] || h) + ' ' + p.slice(1).filter(x => !/^(m|n|g|p|t|d|a|escampats|dau|marc|fila|desenes)$/.test(x)).join(' '); };
function resum() {
  const s = Object.keys(E.hab).map(id => { const c = E.hab[id]; return { id, c, n: c[0] + c[1] + c[2] }; }).filter(x => x.n).sort((a, b) => a.c[0] / a.n - b.c[0] / b.n);
  const costen = Object.keys(E.items).filter(t => E.items[t].r !== 'be'), N = CAMI.caps.length;
  const ses = Object.keys(Mag.local('sessions') || {}).sort().slice(-5).map(k => (Mag.local('sessions') || {})[k]);
  return { s, costen, text: [`Joc de mates. Camí: ${CAMI.nom} (${CAMI.que}). Capítol ${E.cap + 1} de ${N}, obert fins al ${E.obert + 1}, ${E.acabats.length} acabats. Dies jugats: ${E.dies.length}.`,
    'Habilitats (a la primera / li ha costat / ha calgut ensenyar-li):', ...s.map(x => `- ${C.HAB[x.id] || x.id}: ${x.c[0]} / ${x.c[1]} / ${x.c[2]}`),
    `Exercicis que ara costen: ${costen.map(llegible).join(', ') || 'cap'}`,
    `Últimes sessions: ${ses.map(x => `${x.dia} (cap. ${x.cap}): ` + JSON.parse(x.fets).map(l => l.r === 'be' ? llegible(l.t) : `${llegible(l.t)} [${l.r}]`).join(', ')).join(' | ') || 'cap'}`].join('\n') };
}
function adult() {
  if (!E) return; // a la pantalla de perfils no hi ha res a ajustar
  const { s, costen, text } = resum(), op = (l, v) => l.map(([k, t]) => `<option value="${k}" ${String(k) === String(v) ? 'selected' : ''}>${t}</option>`).join(''), N = CAMI.caps.length;
  full.hidden = false;
  full.innerHTML = `<div><header><h2>Per a la persona adulta · ${esc(PF.nom || '')}</h2><button class="boto petit" id="tanca">Torna al joc</button></header>
    <section><h3>Ajustos</h3><div class="camps"><label>Capítols oberts<select id="obert">${op(CAMI.caps.map((c, i) => [i, `Fins al ${i + 1}: ${c.titol}`]), E.obert)}</select></label><label>Lletra dels textos<select id="lletra">${op([['lligada', 'Lligada'], ['impremta', 'Impremta'], ['pal', 'Majúscula']], E.lletra)}</select></label>
      <label>Veu (llegeix les instruccions)<select id="qveu">${op([['cap', 'Sense veu'], ['ipad', "Veu de l'iPad"]], E.veu)}</select></label></div>
      <p class="dos" style="margin-top:12px"><button class="boto clar petit" id="provaveu">Prova la veu</button><button class="boto clar petit" id="noms">Canvia noms i vestits</button><button class="boto clar petit" id="canvia">Canvia de perfil</button></p><p class="sec" id="avis" role="status"></p></section>
    <section><h3>Habilitats, de la que més costa a la que menys</h3>${s.length ? `<p class="clau"><span style="--c:#38a169">A la primera</span><span style="--c:#e8a317">Li ha costat</span><span style="--c:#7a8f96">Ha calgut ensenyar-li</span></p>${s.map(x => `<div class="fila"><span>${C.HAB[x.id] || x.id}</span><div class="barra">${[0, 1, 2].map(i => `<i style="width:${x.c[i] / x.n * 100}%"></i>`).join('')}</div><span>${x.c[0]} de ${x.n}</span></div>`).join('')}<p class="sec">Amb menys de 5 exercicis d'una habilitat, el resultat encara no diu gaire.</p>` : '<p>Encara no hi ha exercicis. Apareixeran aquí quan comenceu a jugar.</p>'}</section>
    <section><h3>Exercicis que ara costen</h3>${costen.length ? `<div class="mots">${costen.map(t => `<span>${esc(llegible(t))}</span>`).join('')}</div>` : '<p>Cap, de moment.</p>'}</section>
    <section><h3>Progrés</h3><p>${E.acabats.length} capítols acabats de ${N}, ${E.dies.length} dies jugats i ${E.estrelles} estrelles. Cada capítol acabat obre el següent i dona un premi per pintar. El que costa torna al final del capítol i als capítols següents.</p><p class="sec">${Mag.ple ? 'Atenció: aquest iPad no té espai per desar més progrés.' : 'El progrés es desa en aquest iPad.'}</p>
      <p class="dos" style="margin-top:12px"><button class="boto petit" id="copia">Copia el resum per a Claude</button><button class="boto clar petit" id="zero">Comença de zero</button></p></section>
    <section><h3>Passar el progrés a un altre iPad</h3><p class="sec">Copia el codi en aquest iPad i enganxa'l al mateix perfil de l'altre. Els exercicis s'ajunten. Els dibuixos no hi van.</p>
      <p class="dos" style="margin:10px 0"><button class="boto clar petit" id="copiacodi">Copia el codi</button></p>
      <textarea id="nou-codi" aria-label="Codi d'un altre iPad" placeholder="Enganxa aquí el codi de l'altre iPad"></textarea>
      <p class="dos" style="margin-top:10px"><button class="boto clar petit" id="recupera">Afegeix aquest progrés</button></p><p class="sec" id="avis2" role="status"></p></section></div>`;
  full.scrollTop = 0;
  let canvi = false; const avis = t => { $('#avis').textContent = t; };
  $('#tanca').onclick = () => { full.hidden = true; if (canvi || Pantalla === 'mapa') mapa(); };
  $('#obert').onchange = e => { E.obert = +e.target.value; E.cap = E.obert; if (E.cur && E.cur.cap > E.obert) { desaSessio(); E.cur = null; } canvi = true; Mag.desa(); };
  $('#lletra').onchange = e => { E.lletra = e.target.value; document.body.className = E.lletra === 'lligada' ? '' : E.lletra; Mag.desa(); };
  $('#qveu').onchange = e => { E.veu = e.target.value; Mag.desa(); avis(digues('Quants n\'hi ha? Compta els quadrats.') || ''); };
  $('#provaveu').onclick = () => avis(digues('Quants n\'hi ha? Compta els quadrats.', 'ipad') || 'Si ha sonat bé, tria «Veu de l\'iPad».');
  $('#noms').onclick = () => { full.hidden = true; inici(true); };
  $('#canvia').onclick = () => { Mag.desa(); perfils(); };
  $('#copia').onclick = e => { const b = e.currentTarget; copia(text).then(ok => { b.textContent = ok ? 'Copiat: enganxa-ho al xat amb Claude' : 'No s\'ha pogut copiar'; }); };
  $('#copiacodi').onclick = e => { const b = e.currentTarget; copia(codi()).then(ok => { b.textContent = ok ? 'Codi copiat' : 'No s\'ha pogut copiar'; }); };
  $('#recupera').onclick = e => { const b = e.currentTarget, a = t => { $('#avis2').textContent = t; };
    let nou; try { nou = llegeixCodi($('#nou-codi').value); } catch (x) { a('Aquest codi no és vàlid. Torna a copiar-lo sencer.'); return; }
    if (nou.cami !== E.cami) { a('Aquest codi és d\'un altre camí. Enganxa\'l al perfil que toca.'); return; }
    if (nou.era !== E.era && !b.dataset.segur) { b.dataset.segur = 1; b.textContent = 'Aquest codi substitueix el progrés d\'aquest perfil. Toca per confirmar'; return; }
    const m = nou.era === E.era ? P.fusiona(E, nou) : nou, net = JSON.parse(JSON.stringify(m)); Object.keys(E).forEach(k => { delete E[k]; }); Object.assign(E, net); Mag.desa(); canvi = true; a('Fet. Torna al joc per veure-ho.'); b.textContent = 'Afegeix aquest progrés'; delete b.dataset.segur; };
  $('#zero').onclick = e => { const b = e.currentTarget; if (!b.dataset.segur) { b.dataset.segur = 1; b.textContent = 'Segur? Toca un altre cop i s\'esborra el progrés d\'aquest perfil'; return; }
    const n = P.nou(E.cami); n.era = Math.max(n.era, E.era + 1); n.noms = E.noms; n.vestits = E.vestits; for (const k of Object.keys(E)) delete E[k]; Object.assign(E, n); Mag.desa(); full.hidden = true; mapa(); };
}

/* ---------- Arrencada ---------- */
if (!Perfils.llista().length) importa();
window.MOTOR = 'arrencant';
perfils();
window.MOTOR = 'fet';
})();

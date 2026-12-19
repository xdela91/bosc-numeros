/* DIBUIXOS: personatges i escenaris originals, en SVG. linia = versió per pintar (blanc amb contorn). */
globalThis.DIBUIXOS = (() => {
  const svg = (w, h, dins, linia) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"${linia ? ' stroke="#17414f" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"' : ''}>${dins}</svg>`;
  const estel = (x, y, r) => `<path d="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); }).join('')}Z"/>`;

  const MARCA = { floc: '<path d="M112 112v32M98 120l28 16M126 120l-28 16" fill="none" stroke="#17414f" stroke-width="3.5"/>', brisa: '<path d="M92 122c12-12 20 8 32-2M92 138c12-12 20 8 32-2" fill="none"/>', perla: '<circle cx="104" cy="130" r="7"/><circle cx="124" cy="126" r="9"/>',
    trevol: '<circle cx="104" cy="126" r="8"/><circle cx="120" cy="126" r="8"/><circle cx="112" cy="114" r="8"/><path d="M112 130v16"/>', aurora: '<path d="M90 144c4-30 36-30 42 0zM100 144c3-16 20-16 24 0z"/>', cristall: '<path d="M112 106l14 14-14 28-14-28z"/><path d="M98 120h28"/>',
    tresor: '<path d="M112 148c-24-16-16-34 0-24 16-10 24 8 0 24z"/>', lluna: '<path d="M118 108c-18 2-28 16-26 30s18 22 32 16c-14-2-22-12-20-26 1-10 6-16 14-20z"/>', grisa: '<path d="M94 142c-12-14 6-24 12-14 4-14 24-8 20 4 12 2 8 12 2 10z"/>' };
  function unicorn({ crin = '#2a9d9a', crin2 = '#ffcf4a', cos = '#fff6ea', linia, marca } = {}) {
    const c = x => linia ? '#fff' : x;
    return svg(240, 220, `
      <path fill="${c('#b9d3da')}" d="M98 148l2 52h16l3-50zM124 148l0 52h15l3-50z"/>
      <path fill="${c(crin)}" d="M66 116C40 102 24 128 30 152c3 14-6 22-14 26 22 8 38-6 38-24 0-12 4-20 12-22z"/>
      <path fill="${c(cos)}" d="M60 122c0-26 32-30 62-27 14-14 18-38 34-49 15-10 35-4 41 10 9 7 19 17 13 27-6 8-21 4-30 1-8 12-12 27-13 42-1 14-6 24-10 29v47h-19l-2-40c-16 4-34 4-47-1l-4 41H66l-3-47c-7-8-4-23-3-33z"/>
      ${linia ? '' : '<path fill="#e6d3c4" d="M64 146c24 18 70 18 98 0-2 8-4 11-7 14-18 8-46 10-67 2l-21-3c-2-4-3-8-3-13z" opacity=".75"/><path fill="#1b7f86" d="M64 194h19l-1 10H65zM136 197h19v10h-19zM100 192h15l-1 9h-13zM124 192h15l-1 9h-14z"/>'}
      <path fill="${c('#ffcf4a')}" d="M170 43l14-4 9-34z"/><path fill="none" ${linia ? '' : 'stroke="#d99a1c" stroke-width="2.5"'} d="M175 32l11-3M180 20l8-2"/>
      <path fill="${c(cos)}" d="M153 48l-4-24 18 17z"/>
      <path fill="${c(crin)}" d="M166 38c-28-4-40 16-45 32-5 14-18 16-22 30 18 8 36-2 43-16 7-13 10-26 26-33 8-4 6-11-2-13z"/>
      ${linia ? '' : `<path fill="none" stroke="${crin2}" stroke-width="5" stroke-linecap="round" d="M156 45c-16 6-20 20-25 32-4 8-10 13-16 18M48 122c-14 8-10 24-10 34"/>`}
      <ellipse cx="184" cy="61" rx="4.5" ry="6" fill="#17414f" stroke="none"/><circle cx="185.500" cy="58.500" r="1.800" fill="#fff" stroke="none"/>
      ${linia ? '' : '<circle cx="180" cy="74" r="6" fill="#ff9db0" opacity=".7"/>'}
      <path fill="none" stroke="#17414f" stroke-width="2.5" stroke-linecap="round" d="M196 82c4 1 7 0 9-2"/><circle cx="204" cy="72" r="1.800" fill="#17414f" stroke="none"/>
      ${marca ? `<g fill="${c('#ffcf4a')}">${MARCA[marca]}</g>` : ''}`, linia);
  }
  const cara = (y, pell) => `<ellipse cx="82" cy="${y}" rx="5" ry="7" fill="#17303a"/><ellipse cx="118" cy="${y}" rx="5" ry="7" fill="#17303a"/><circle cx="84" cy="${y - 3}" r="2" fill="#fff"/><circle cx="120" cy="${y - 3}" r="2" fill="#fff"/>
    <circle cx="72" cy="${y + 14}" r="7" fill="${pell}"/><circle cx="128" cy="${y + 14}" r="7" fill="${pell}"/><path d="M90 ${y + 16}q10 10 20 0" fill="none" stroke="#17303a" stroke-width="3.5" stroke-linecap="round"/>`;
  // Germana del gel: cabell fosc i ondulat, capa curta i corona de mitja lluna
  const gel = (v = '#c2255c') => svg(200, 300, `
    <path fill="#38203f" d="M100 34c-46 0-60 36-58 70 2 30-18 40-12 70 8 32 46 22 70 22s62 10 70-22c6-30-14-40-12-70 2-34-12-70-58-70z"/>
    <path fill="${v}" d="M76 144c-8 44-30 90-42 140 40 14 92 14 132 0-12-50-34-96-42-140z"/><path fill="#fff" opacity=".25" d="M100 150c-4 40-16 90-20 142 14 2 28 2 40 0-4-52-16-102-20-142z"/>
    <path fill="none" stroke="#b9764f" stroke-width="13" stroke-linecap="round" d="M72 160c-14 14-22 30-18 48M128 160c16 8 26 4 34-14"/>
    <path fill="#e8f7f8" d="M64 140c10 14 62 14 72 0 8 14 10 28 6 38-24 12-60 12-84 0-4-10-2-24 6-38z"/><circle cx="100" cy="160" r="6" fill="#ffcf4a"/>
    <circle cx="100" cy="94" r="44" fill="#c98860"/><path fill="#38203f" d="M56 92c0-36 22-50 46-50 28 0 44 22 42 50-16-4-34-14-44-30-8 16-24 28-44 30z"/>${cara(102, '#e58b74')}
    <path fill="#ffcf4a" d="M78 46c4 10 40 10 44 0 4 20-12 26-22 26s-26-6-22-26z" transform="translate(0 -14)"/><circle cx="100" cy="28" r="6" fill="#8fe3e0"/>
    <g fill="#8fe3e0">${estel(168, 132, 13)}</g>`);
  // Germana aventurera: rínxols curts, anorac, botes i fanal
  const aventurera = (v = '#e8a317') => svg(200, 300, `
    <path fill="#24515e" d="M74 222h22v50H74zM104 222h22v50h-22z"/><path fill="#7a3b2e" d="M68 262h30v24H62c0-12 2-18 6-24zM102 262h30c4 6 6 12 6 24h-36z"/>
    <path fill="${v}" d="M70 144c-10 26-14 56-14 88 26 10 62 10 88 0 0-32-4-62-14-88z"/><path fill="none" stroke="#fff" stroke-width="5" d="M100 148v88"/><path fill="none" stroke="#17303a" stroke-opacity=".35" stroke-width="6" d="M57 206q43 12 86 0"/>
    <path fill="none" stroke="${v}" stroke-width="17" stroke-linecap="round" d="M70 162c-16 8-26 4-34-10M130 162c12 12 18 24 18 38"/><circle cx="34" cy="148" r="8" fill="#f3c9a5"/><circle cx="148" cy="206" r="8" fill="#f3c9a5"/>
    <path fill="none" stroke="#17303a" stroke-width="3" d="M148 206v12"/><path fill="#17303a" d="M138 218h20v5h-20zM138 248h20v5h-20z"/><path fill="#ffe28a" d="M140 223h16v25h-16z"/>
    <g fill="#6b3f22"><circle cx="58" cy="84" r="20"/><circle cx="142" cy="84" r="20"/><circle cx="56" cy="112" r="17"/><circle cx="144" cy="112" r="17"/><circle cx="76" cy="58" r="22"/><circle cx="124" cy="58" r="22"/><circle cx="100" cy="48" r="23"/></g>
    <circle cx="100" cy="98" r="43" fill="#f6d3b3"/><g fill="#6b3f22"><circle cx="78" cy="66" r="15"/><circle cx="100" cy="62" r="15"/><circle cx="122" cy="66" r="15"/></g>${cara(104, '#f5a58e')}
    <g fill="#c58a5e"><circle cx="92" cy="114" r="1.800"/><circle cx="100" cy="116" r="1.800"/><circle cx="108" cy="114" r="1.800"/></g>
    <path fill="#fff" d="M66 142c18 14 50 14 68 0 6 8 4 16 0 20-20 10-48 10-68 0-4-4-6-12 0-20z"/><path fill="#2a9d9a" d="M72 34l8 16 20-14 20 14 8-16 2 26c-20-8-40-8-60 0z" transform="translate(0 -8)"/>`);

  const PECES = {
    torre: '<path d="M70 80h100v140H70z"/><path d="M58 80V52h20v12h22V52h40v12h22V52h20v28z"/><path d="M120 10v42M120 12l34 10-34 12"/><path d="M100 220v-40c0-26 40-26 40 0v40z"/><path d="M106 130v-14c0-18 28-18 28 0v14z"/>',
    trineu: '<path d="M40 110c0 50 20 60 50 60h90c20 0 24-20 24-40v-20h-44c0 24-20 24-60 24-30 0-30-40-60-24z"/><path d="M24 206h170c24 0 30-26 12-30M76 170v36M170 170v36"/><path d="M96 152l12-14 12 14-12 12zM140 152l12-14 12 14-12 12z"/>',
    porta: '<path d="M40 220V110c0-110 160-110 160 0v110z"/><path d="M62 220V114c0-80 116-80 116 0v106z"/><path d="M120 54v166"/><circle cx="106" cy="146" r="7"/><circle cx="134" cy="146" r="7"/><path d="M76 190l16-20 16 20zM132 190l16-20 16 20z"/>',
    fanal: '<path d="M112 120h16v86h-16zM90 206h60v14H90z"/><path d="M88 60h64l-12 60h-40z"/><path d="M80 60l40-36 40 36z"/><path d="M120 76c16 16 8 32 0 32s-16-16 0-32z"/>',
    vestit: '<path d="M92 30l28 14 28-14 8 60H84z"/><path d="M84 90h72l44 124c-50 16-110 16-160 0z"/><path d="M84 90h72v14H84z"/><path d="M92 30c-30 4-42 24-40 44l34-4zM148 30c30 4 42 24 40 44l-34-4z"/><path d="M56 170q16 18 32 0 16 18 32 0 16 18 32 0 16 18 32 0" fill="none"/>',
    avet: '<path d="M108 186h24v34h-24z"/><path d="M120 110l74 78H46z"/><path d="M120 66l58 70H62z"/><path d="M120 22l42 62H78z"/><circle cx="104" cy="122" r="7"/><circle cx="136" cy="164" r="7"/><circle cx="92" cy="172" r="7"/>' + estel(120, 20, 15),
    corona: '<path d="M36 180L22 76l52 46 46-82 46 82 52-46-14 104z"/><path d="M34 180h172v26H34z"/><circle cx="22" cy="72" r="10"/><circle cx="120" cy="36" r="11"/><circle cx="218" cy="72" r="10"/><path d="M120 120l16 20-16 24-16-24z"/>',
    ninot: '<circle cx="120" cy="168" r="50"/><circle cx="120" cy="96" r="36"/><path d="M92 66h56v-8H92z"/><path d="M100 58V22h40v36z"/><path d="M84 122c20 12 52 12 72 0l4 12c-4 4-8 6-12 6l6 26h-16l-6-24c-14 2-26 2-40-2z"/><circle cx="108" cy="90" r="4"/><circle cx="132" cy="90" r="4"/><path d="M120 98l24 6-24 6z"/><circle cx="120" cy="160" r="5"/><circle cx="120" cy="184" r="5"/><path d="M72 150l-40-30M168 150l40-30"/>',
    patins: '<path d="M60 30h70l6 80c30 6 60 16 64 40v20H52z"/><path d="M60 30h70v20H60z"/><path d="M84 60l24 10M84 80l26 10M84 100l28 10"/><path d="M40 196h180c10 0 14-8 10-16"/><path d="M70 170v26M180 170v26"/>',
    castell: '<path d="M30 110h40v110H30zM170 110h40v110h-40zM62 130h116v90H62z"/><path d="M92 60h56v80H92z"/><path d="M22 112l28-50 28 50zM162 112l28-50 28 50zM84 62l36-56 36 56z"/><path d="M104 220v-34c0-22 32-22 32 0v34z"/><path d="M110 100c0-14 20-14 20 0v14h-20zM40 140h20v20H40zM180 140h20v20h-20z"/>',
    pont: '<path d="M14 120h212v26H14z"/><path d="M14 146h212v60h-30c0-56-64-56-64 0h-24c0-56-64-56-64 0H14z"/><path d="M34 120V84h14v36zM84 120V84h14v36zM142 120V84h14v36zM192 120V84h14v36z"/><path d="M28 84h184v-10H28z"/>'
  };
  /* Personatges del Bosc de les fades. linia = versió per pintar. */
  const fada = (v = '#e0569a', petita, linia) => { const c = x => linia ? '#fff' : x, cab = petita ? '#6b3f22' : '#f2b33d', pell = petita ? '#f6d3b3' : '#c98860';
    return svg(200, 300, `
    <g fill="${c('#bfe9f5')}" ${linia ? '' : 'opacity=".9"'}><path d="M92 150C40 92 2 118 18 160c10 26 50 22 74 2z"/><path d="M108 150c52-58 90-32 74 10-10 26-50 22-74 2z"/><path d="M92 166c-38 10-58 50-34 64 18 10 32-30 34-58z"/><path d="M108 166c38 10 58 50 34 64-18 10-32-30-34-58z"/></g>
    <path fill="${c(cab)}" d="M100 42c-44 0-56 34-54 64 2 26-10 42-2 58 20 6 42-18 56-18s36 24 56 18c8-16-4-32-2-58 2-30-10-64-54-64z"/>
    <path fill="${c(v)}" d="M80 140c-10 50-30 94-40 140 40 12 80 12 120 0-10-46-30-90-40-140z"/>${linia ? '' : '<path fill="#fff" opacity=".3" d="M56 248q44 16 88 0l6 22q-50 14-100 0z"/>'}
    <path fill="none" stroke="${linia ? '#17414f' : pell}" stroke-width="${linia ? 3.5 : 12}" stroke-linecap="round" d="M78 158c-16 14-24 30-22 44M122 158c16 6 26 0 34-18"/>
    <path fill="none" stroke="${linia ? '#17414f' : '#8a5a34'}" stroke-width="5" stroke-linecap="round" d="M156 140l14-42"/><g fill="${c('#ffcf4a')}">${estel(171, 90, 15)}</g>
    <circle cx="100" cy="96" r="42" fill="${c(pell)}"/><path fill="${c(cab)}" d="M58 92c0-34 20-48 44-48 26 0 42 20 40 46-20-2-36-12-44-26-8 16-22 26-40 28z"/>${cara(104, linia ? '#fff' : '#e58b74')}
    <g fill="${c('#ff9db0')}"><circle cx="70" cy="56" r="9"/><circle cx="88" cy="46" r="9"/><circle cx="112" cy="46" r="9"/><circle cx="130" cy="56" r="9"/></g><g fill="${c('#ffcf4a')}"><circle cx="70" cy="56" r="3.500"/><circle cx="88" cy="46" r="3.500"/><circle cx="112" cy="46" r="3.500"/><circle cx="130" cy="56" r="3.500"/></g>`, linia); };
  const ulls = (x1, x2, y) => `<ellipse cx="${x1}" cy="${y}" rx="5" ry="7" fill="#17303a"/><ellipse cx="${x2}" cy="${y}" rx="5" ry="7" fill="#17303a"/><circle cx="${x1 + 2}" cy="${y - 3}" r="2" fill="#fff"/><circle cx="${x2 + 2}" cy="${y - 3}" r="2" fill="#fff"/>`;
  const guineu = linia => { const c = x => linia ? '#fff' : x; return svg(240, 220, `
    <path fill="${c('#e8772e')}" d="M72 156C30 168 6 136 20 100c10 30 42 32 58 30z"/><path fill="${c('#fff')}" d="M20 100c-8 14-6 28 2 36 8-10 8-24-2-36z"/>
    <path fill="${c('#6b3a1f')}" d="M84 176h18v32H84zM124 176h18v32h-18z"/><ellipse cx="112" cy="150" rx="50" ry="40" fill="${c('#e8772e')}"/><ellipse cx="132" cy="160" rx="20" ry="26" fill="${c('#fff')}"/>
    <path fill="${c('#e8772e')}" d="M128 58l2-44 30 30zM212 58l-2-44-30 30z"/><path fill="${c('#6b3a1f')}" d="M134 50l2-24 14 16zM206 50l-2-24-14 16z"/>
    <path fill="${c('#e8772e')}" d="M120 98c0-36 22-56 50-56s50 20 50 56c-10 24-30 36-50 36s-40-12-50-36z"/><path fill="${c('#fff')}" d="M138 104c10 18 22 28 32 28s22-10 32-28c-10 6-20 8-32 8s-22-2-32-8z"/>
    ${ulls(150, 188, 88)}<ellipse cx="170" cy="116" rx="7" ry="5" fill="#17303a"/>${linia ? '' : '<circle cx="142" cy="104" r="6" fill="#ff9db0" opacity=".7"/><circle cx="198" cy="104" r="6" fill="#ff9db0" opacity=".7"/>'}`, linia); };
  const conill = linia => { const c = x => linia ? '#fff' : x; return svg(240, 220, `
    <path fill="${c('#ece7f0')}" d="M140 72c-16-40-12-66 4-68 14 0 16 30 10 68zM178 72c4-42 20-64 32-58 12 6 0 36-18 64z"/><path fill="${c('#ffc2cf')}" d="M144 62c-8-26-6-44 1-46 6 0 8 22 5 46zM184 62c4-28 14-42 20-38 6 4-2 22-14 40z"/>
    <circle cx="54" cy="150" r="16" fill="${c('#fff')}"/><ellipse cx="110" cy="160" rx="58" ry="44" fill="${c('#ece7f0')}"/><ellipse cx="86" cy="200" rx="24" ry="10" fill="${c('#ddd5e3')}"/><ellipse cx="146" cy="200" rx="20" ry="10" fill="${c('#ddd5e3')}"/>
    <circle cx="164" cy="108" r="42" fill="${c('#ece7f0')}"/>${ulls(148, 180, 100)}<path fill="${c('#ff8fa8')}" d="M158 116h12l-6 7z"/><path fill="none" stroke="#17303a" stroke-width="2.500" stroke-linecap="round" d="M164 123q-6 7-12 2M164 123q6 7 12 2M132 116l-22-4M134 124l-22 4M196 116l22-4M194 124l22 4"/>
    ${linia ? '' : '<circle cx="138" cy="118" r="6" fill="#ff9db0" opacity=".6"/><circle cx="190" cy="118" r="6" fill="#ff9db0" opacity=".6"/>'}`, linia); };
  const papallona = linia => { const c = x => linia ? '#fff' : x; return svg(240, 220, `
    <path fill="${c('#7d4fb3')}" d="M116 100C80 30 10 30 20 84c6 30 50 36 96 26z"/><path fill="${c('#ef7fa9')}" d="M124 100c36-70 106-70 96-16-6 30-50 36-96 26z"/>
    <path fill="${c('#2b7fd0')}" d="M116 114c-40 0-74 30-56 60 14 22 44 4 56-50z"/><path fill="${c('#ffcf4a')}" d="M124 114c40 0 74 30 56 60-14 22-44 4-56-50z"/>
    <g fill="${c('#fff')}" ${linia ? '' : 'opacity=".8"'}><circle cx="58" cy="70" r="10"/><circle cx="182" cy="70" r="10"/><circle cx="78" cy="150" r="8"/><circle cx="162" cy="150" r="8"/></g>
    <ellipse cx="120" cy="124" rx="10" ry="44" fill="${c('#4a3366')}"/><circle cx="120" cy="74" r="20" fill="${c('#4a3366')}"/><path fill="none" stroke="${linia ? '#17414f' : '#4a3366'}" stroke-width="4" stroke-linecap="round" d="M112 58c-6-20-16-30-26-32M128 58c6-20 16-30 26-32"/>
    <circle cx="86" cy="26" r="5" fill="${c('#4a3366')}"/><circle cx="154" cy="26" r="5" fill="${c('#4a3366')}"/><circle cx="113" cy="72" r="4" fill="#fff"/><circle cx="127" cy="72" r="4" fill="#fff"/><circle cx="114" cy="73" r="2" fill="#17303a"/><circle cx="128" cy="73" r="2" fill="#17303a"/><path fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" d="M114 82q6 5 12 0"/>`, linia); };
  const cuca = linia => { const c = x => linia ? '#fff' : x; return svg(240, 220, `
    ${linia ? '' : '<circle cx="70" cy="150" r="58" fill="#fff6a8" opacity=".55"/>'}<ellipse cx="74" cy="148" rx="40" ry="32" fill="${c('#ffe14a')}"/>
    <g fill="${c('#d6eef7')}" ${linia ? '' : 'opacity=".85"'}><ellipse cx="104" cy="88" rx="22" ry="46" transform="rotate(-30 104 88)"/><ellipse cx="140" cy="86" rx="20" ry="42" transform="rotate(24 140 86)"/></g>
    <ellipse cx="120" cy="134" rx="42" ry="34" fill="${c('#6b4a2b')}"/><path fill="none" stroke="${linia ? '#17414f' : '#4a3018'}" stroke-width="4" stroke-linecap="round" d="M100 164l-10 22M124 168v24M146 162l12 20"/>
    <circle cx="170" cy="110" r="34" fill="${c('#6b4a2b')}"/><path fill="none" stroke="${linia ? '#17414f' : '#4a3018'}" stroke-width="4" stroke-linecap="round" d="M160 80c-6-24-2-40 8-46M184 82c10-22 20-32 30-32"/><circle cx="168" cy="32" r="6" fill="${c('#ffe14a')}"/><circle cx="216" cy="50" r="6" fill="${c('#ffe14a')}"/>
    <circle cx="158" cy="106" r="10" fill="#fff"/><circle cx="184" cy="106" r="10" fill="#fff"/><circle cx="160" cy="108" r="5" fill="#17303a"/><circle cx="186" cy="108" r="5" fill="#17303a"/><path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" d="M162 126q10 8 20 0"/>`, linia); };

  const PECES_BOSC = {
    bolet: '<path d="M24 124c0-64 52-100 96-100s96 36 96 100z"/><path d="M84 124h72l12 90H72z"/><circle cx="76" cy="80" r="14"/><circle cx="130" cy="58" r="12"/><circle cx="170" cy="94" r="14"/><circle cx="116" cy="104" r="9"/><path d="M40 214h160"/>',
    flor: '<path d="M120 120v100"/><path d="M120 190c-30-30-60-20-64 0 20 10 44 14 64 0zM120 176c26-26 56-20 60 0-20 10-40 12-60 0z"/><g>' + [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="120" cy="64" rx="22" ry="34" transform="rotate(${a} 120 100)"/>`).join('') + '</g><circle cx="120" cy="100" r="24"/>',
    cargol: '<path d="M20 196c20-20 40-24 70-24h110c16 0 20 24 0 24z"/><path d="M180 172c8-20 10-40 4-56M196 172c10-24 18-40 22-60"/><circle cx="184" cy="112" r="7"/><circle cx="218" cy="108" r="7"/><circle cx="110" cy="120" r="62"/><path d="M110 120c0-12 18-12 18 2 0 20-34 22-36-2-2-32 46-36 52 0 6 40-60 46-66 2"/>',
    erico: '<path d="M30 180c0-70 50-110 110-110 50 0 80 40 80 80l-4 30z"/><path d="M40 150l-20-20 30 4-10-30 30 16 0-34 26 26 10-34 18 30 18-30 6 34 26-22-4 34 30-12-14 30"/><path d="M180 150c10-10 30-10 40 4-10 14-30 14-40 4z"/><circle cx="222" cy="154" r="6"/><circle cx="186" cy="136" r="5"/><path d="M60 180v24M120 180v24M170 180v24"/>',
    mussol: '<path d="M20 214h200"/><path d="M60 200c-10-60-10-120 20-150l-6-30 28 22c12-4 24-4 36 0l28-22-6 30c30 30 30 90 20 150z"/><circle cx="96" cy="86" r="22"/><circle cx="144" cy="86" r="22"/><circle cx="96" cy="86" r="8"/><circle cx="144" cy="86" r="8"/><path d="M112 104l8 14 8-14z"/><path d="M74 140c10 30 30 50 46 56M166 140c-10 30-30 50-46 56"/><path d="M90 150q10 8 20 0M120 166q10 8 20 0M100 180q10 8 20 0"/>',
    casa: '<path d="M14 110c0-60 50-94 106-94s106 34 106 94z"/><circle cx="62" cy="70" r="12"/><circle cx="120" cy="44" r="10"/><circle cx="176" cy="74" r="12"/><path d="M50 110h140v104H50z"/><path d="M98 214v-50c0-26 44-26 44 0v50z"/><circle cx="132" cy="190" r="4"/><path d="M62 130h28v28H62zM150 130h28v28h-28zM76 130v28M62 144h28M164 130v28M150 144h28"/><path d="M30 214h180"/>',
    arbre: '<path d="M100 214l6-80h28l6 80z"/><path d="M106 160l-26-20M134 150l24-18"/><path d="M120 20c-30 0-48 22-46 40-30 4-46 30-36 54 8 22 34 30 54 24 10 14 46 14 56 0 20 6 46-2 54-24 10-24-6-50-36-54 2-18-16-40-46-40z"/><path d="M104 196c-10 0-14 18 0 18zM80 214h80"/>',
    tassa: '<path d="M30 200c40 20 140 20 180 0l-10 16c-40 12-120 12-160 0z"/><path d="M50 110h130c0 50-20 84-65 84S50 160 50 110z"/><path d="M180 124c30-4 34 40 0 44"/><path d="M90 90c-10-14 10-24 0-40M120 90c-10-14 10-24 0-40M150 90c-10-14 10-24 0-40"/><path d="M80 140c10 10 20 10 30 0 10 10 20 10 30 0"/>',
    corona: '<ellipse cx="120" cy="130" rx="100" ry="40"/><ellipse cx="120" cy="130" rx="76" ry="24"/>' + [[30, 124], [62, 100], [100, 92], [140, 92], [178, 100], [210, 124], [176, 160], [120, 170], [64, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16"/><circle cx="${x}" cy="${y}" r="6"/>`).join(''),
  };
  const premi = id => {
    if (id.indexOf('u-') === 0) return unicorn({ linia: true, marca: id.slice(2) });
    if (id.indexOf('f-') === 0) { const k = id.slice(2);
      if (k === 'fada') return fada('', false, true); if (k === 'guineu') return guineu(true); if (k === 'conill') return conill(true); if (k === 'papallona') return papallona(true); if (k === 'cuca') return cuca(true);
      return svg(240, 230, `<g fill="#fff">${PECES_BOSC[k] || PECES[k] || PECES.fanal}</g>`, true); }
    return svg(240, 230, `<g fill="#fff">${PECES[id] || PECES.torre}</g>`, true);
  };
  const fonsBosc = () => `<svg class="fons" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="celb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c5d4a"/><stop offset=".5" stop-color="#7cbf8e"/><stop offset=".85" stop-color="#f6e3b4"/></linearGradient></defs>
    <path fill="url(#celb)" d="M0 0h1200v800H0z"/><g fill="#fff6a8">${[[120, 120, 4], [260, 220, 3], [420, 90, 3], [600, 170, 4], [780, 80, 3], [930, 200, 4], [1080, 110, 3], [340, 300, 3], [860, 320, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r * 3}" opacity=".25"/>`).join('')}</g>
    <path fill="#4e9a6b" d="M0 470c120-80 240-60 360-20s260-90 420-60 260 70 420 0v410H0z"/>
    <g>${[[80, 430, 1.2], [230, 470, .9], [980, 440, 1.1], [1130, 470, .9], [620, 450, .8], [420, 480, .7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#6b4a2b" d="M-10 0h20v90h-20z"/><circle cy="-30" r="70" fill="#2f7a4f"/><circle cx="-40" cy="0" r="46" fill="#38895a"/><circle cx="44" cy="-4" r="50" fill="#38895a"/></g>`).join('')}</g>
    <path fill="#8ccf7e" d="M0 640c180-60 320-20 520-20s380-60 680 0v180H0z"/>
    <g>${[[160, 660], [520, 650], [900, 670], [1060, 640]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path fill="#fff4e0" d="M-6 0h12v22h-12z"/><path fill="#d7263d" d="M-24 2c0-20 12-28 24-28s24 8 24 28z"/><circle cx="-8" cy="-12" r="4" fill="#fff"/><circle cx="8" cy="-6" r="3" fill="#fff"/></g>`).join('')}</g>
    <g>${[[300, 700, '#ef7fa9'], [700, 710, '#ffcf4a'], [820, 690, '#7d4fb3'], [420, 720, '#fff']].map(([x, y, f]) => `<g transform="translate(${x} ${y})" fill="${f}"><circle cx="-7" r="6"/><circle cx="7" r="6"/><circle cy="-7" r="6"/><circle cy="7" r="6"/><circle r="4" fill="#e8a317"/></g>`).join('')}</g></svg>`;


  const castell = () => svg(160, 150, `<g fill="#f4fbfb"><path d="M20 70h30v76H20zM110 70h30v76h-30zM44 84h72v62H44z"/><path d="M62 40h36v60H62z"/></g><g fill="#b7dfe2"><path d="M40 70h10v76H40zM130 70h10v76h-10zM88 40h10v44H88z"/></g><g fill="#c2255c"><path d="M14 72l21-36 21 36zM104 72l21-36 21 36zM55 42l25-38 25 38z"/></g><path fill="#24616f" d="M68 146v-22c0-18 24-18 24 0v22zM74 64c0-10 12-10 12 0v10H74zM30 94h9v14h-9zM121 94h9v14h-9z"/>`);
  const cofre = obert => svg(240, 200, `${obert ? '<path fill="#ffe9a8" opacity=".8" d="M60 90L20 4h200l-40 86z"/>' : ''}<path fill="#a8442f" d="M36 96h168v84a10 10 0 01-10 10H46a10 10 0 01-10-10z"/><path fill="#7d2d20" d="M36 150h168v30a10 10 0 01-10 10H46a10 10 0 01-10-10z"/>
    <path fill="${obert ? '#7d2d20' : '#c65a3f'}" d="${obert ? 'M36 96l-10-40c40-22 148-22 188 0l-10 40z' : 'M36 100V76c0-56 168-56 168 0v24z'}"/><path fill="#ffcf4a" d="M56 ${obert ? 96 : 46}h16v144H56zM168 ${obert ? 96 : 46}h16v144h-16zM36 94h168v12H36z"/><path fill="#ffcf4a" d="M104 88h32v36h-32z"/><circle cx="120" cy="104" r="6" fill="#7d2d20"/>`);
  const nuvol = '<svg viewBox="0 0 160 90" aria-hidden="true"><path fill="#eef7f8" d="M36 80C4 80 4 44 34 46 36 14 80 8 90 34c22-16 48 2 42 22 26 2 22 24 2 24z"/><path fill="#cfe6ea" d="M36 80c-16 0-24-9-24-18 20 12 100 14 136 4-2 8-8 14-16 14z"/></svg>';

  const fons = mon => mon === 'bosc' ? fonsBosc() : `<svg class="fons" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d4a5e"/><stop offset=".45" stop-color="#3fa5ad"/><stop offset=".75" stop-color="#ffd9b8"/></linearGradient>
    <linearGradient id="au" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6f5c9" stop-opacity="0"/><stop offset="1" stop-color="#b6f5c9" stop-opacity=".75"/></linearGradient>
    <linearGradient id="neu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfe9ec"/></linearGradient></defs>
    <path fill="url(#cel)" d="M0 0h1200v800H0z"/><g fill="#fff">${[[90, 70, 2.5], [210, 130, 2], [330, 50, 3], [470, 110, 2], [610, 40, 2.5], [760, 120, 2], [890, 60, 3], [1010, 140, 2], [1130, 80, 2.5], [150, 210, 2], [560, 180, 2], [960, 220, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
    <path fill="url(#au)" d="M-20 60C200 0 340 150 560 90S940 10 1220 120v130C980 130 800 220 580 220S220 130-20 220z"/><path fill="url(#au)" opacity=".5" d="M-20 170c260-60 420 90 640 40s380-60 600 30v90c-240-70-380 0-600 20S240 260-20 310z"/>
    <path fill="#7cc3c8" d="M0 470l130-150 90 90 150-190 160 200 110-110 150 170 130-190 140 170 140-120v460H0z"/><path fill="#fff" opacity=".85" d="M370 220l-58 74 32-8 24 22 26-24 34 12zM920 290l-50 72 30-8 22 18 22-18 34 10zM130 320l-42 48 26-4 18 16 20-18 22-4z"/>
    <path fill="#a9dadd" d="M0 560c140-90 260-60 400-10s280-70 440-40 240 50 360-10v300H0z"/>
    <g fill="#24717a">${[[60, 560, 1], [110, 580, .8], [1120, 540, 1.1], [1060, 560, .8], [690, 540, .7], [320, 560, .7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-90l26 40H14l22 34H-36l22-34h-12z"/><path d="M-5-16H5V4H-5z"/><path fill="#fff" d="M0-90l13 20-9-3-6 5-8-4z"/></g>`).join('')}</g>
    <path fill="url(#neu)" d="M0 640c180-70 320-20 520-20s380-70 680 0v180H0z"/></svg>`;
  // Dibuixos de paraules per als emojis que l'iPad del 2013 (iOS 12) no té
  const IMATGES = {
    foca: '<path fill="#7b8f9a" d="M20 78c0-26 18-44 40-48 14-2 22 6 20 14-2 10-14 12-18 22-4 10 4 18 18 16v8H26c-4 0-6-4-6-12z"/><circle cx="70" cy="36" r="3" fill="#17303a"/><path fill="#5c707a" d="M30 86l-14 8 22-2zM62 78l18 12-22-4z"/><path d="M78 42l12-2M78 46l12 2" stroke="#17303a" stroke-width="1.500"/>',
    cabana: '<path fill="#c58a3e" d="M50 12L8 50h10v38h64V50h10z"/><path fill="#a0682a" d="M50 12L8 50h84z"/><path fill="#5a3a1a" d="M42 88V64h16v24z"/><path fill="none" stroke="#7a4f1f" stroke-width="2" d="M14 44l36-28 36 28M22 38l28-20 28 20"/>',
    mosca: '<ellipse cx="36" cy="44" rx="20" ry="12" fill="#cfe6f2" opacity=".9" transform="rotate(-30 36 44)"/><ellipse cx="64" cy="44" rx="20" ry="12" fill="#cfe6f2" opacity=".9" transform="rotate(30 64 44)"/><ellipse cx="50" cy="62" rx="13" ry="20" fill="#2f3b3f"/><circle cx="50" cy="38" r="11" fill="#2f3b3f"/><circle cx="44" cy="36" r="5" fill="#b3261e"/><circle cx="56" cy="36" r="5" fill="#b3261e"/>',
    roda: '<circle cx="50" cy="50" r="40" fill="#2f3b3f"/><circle cx="50" cy="50" r="24" fill="#c9d3d6"/><circle cx="50" cy="50" r="7" fill="#7a8f96"/><path stroke="#7a8f96" stroke-width="4" d="M50 28v44M28 50h44M34 34l32 32M66 34L34 66"/>',
    roca: '<path fill="#8c8a86" d="M12 80l10-34 24-20 26 8 18 26-4 20z"/><path fill="#a9a7a2" d="M22 46l24-20 26 8-14 18z"/><path fill="#6f6d69" d="M58 52l14-18 18 26-4 20H60z"/>',
    serra: '<path fill="#c9d3d6" d="M10 58l60-26 8 18-62 24z"/><path fill="#9aa7ab" d="M16 74l4-6 4 4 3-7 5 4 3-7 5 4 3-7 5 4 3-7 5 4 3-7 5 4 2-6 8 0-62 24z"/><path fill="#b5651d" d="M66 20h22c4 0 6 4 4 8l-8 20H70z"/><path fill="#fff" d="M74 28h10l-4 10h-8z"/>',
    ploma: '<path fill="#8fd3e0" d="M80 12C46 14 24 40 20 78l10-6c4-18 14-30 28-38-12 10-20 22-24 36 26-6 44-26 46-58z"/><path fill="none" stroke="#2b6f7e" stroke-width="3" stroke-linecap="round" d="M78 14C58 32 40 52 14 90"/>',
    planeta: '<ellipse cx="50" cy="54" rx="44" ry="12" fill="none" stroke="#d9a441" stroke-width="6" transform="rotate(-18 50 54)"/><circle cx="50" cy="50" r="26" fill="#e8a317"/><path fill="#c97f12" d="M28 42c12 4 32 4 44 0v6c-12 4-32 4-44 0zM26 56c14 4 34 4 48 0v5c-14 4-34 4-48 0z"/><path fill="none" stroke="#d9a441" stroke-width="6" d="M10 64c10 8 40 4 80-20" transform="rotate(-4 50 54)"/>',
    flauta: '<path fill="#c58a3e" d="M14 80L76 18l8 8-62 62z"/><g fill="#5a3a1a"><circle cx="34" cy="64" r="3.500"/><circle cx="44" cy="54" r="3.500"/><circle cx="54" cy="44" r="3.500"/><circle cx="64" cy="34" r="3.500"/></g><path fill="#8a5a24" d="M70 24l6-6 8 8-6 6z"/>',
    gel: '<path fill="#bfe6f0" d="M20 34l30-14 32 12v36L50 84 20 70z"/><path fill="#e6f7fb" d="M20 34l30-14 32 12-32 14z"/><path fill="#9fd3e3" d="M50 46l32-14v36L50 84z"/><path fill="#fff" d="M28 40l6 3v14l-6-3zM58 54l6-3v10l-6 3z"/>'
  };
  const imatge = x => x.indexOf('svg:') === 0 ? `<svg viewBox="0 0 100 100" class="dib" aria-hidden="true">${IMATGES[x.slice(4)] || ''}</svg>` : x.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  return { IMATGES, imatge, unicorn, gel, aventurera, fada, guineu, conill, papallona, cuca, premi, castell, cofre, nuvol, fons };
})();

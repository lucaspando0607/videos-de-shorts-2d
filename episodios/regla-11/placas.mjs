// Dibujos de «No apagues las luces», hechos con el kit. Cada placa se dibuja una vez y se mueve en planos.js.
import { T, mezcla, p, linea, g, r, letra, halo } from '../../estilo/kit/nucleo.mjs';
import { persona } from '../../estilo/kit/personajes.mjs';
import { mano } from '../../estilo/kit/manos.mjs';
import * as O from '../../estilo/kit/objetos.mjs';
const A = T.ambientes.neon, K = T.marca.tinta, H = T.marca.hueso, UNI = '#26343A', PAPEL = '#D9D3C0';
const o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`, tin = c => `<g filter="url(#tinta)">${c}</g>`, plu = c => `<g filter="url(#pluma)">${c}</g>`;
const TU = { amb: 'neon', piel: 'trigena', manga: UNI }, OTRO = { amb: 'neon', piel: 'oscura', manga: UNI };
// Grises de cámara: planos.js los tiñe de fósforo verde o de visión nocturna
const V = ['#070C0A', '#18241F', '#26362F', '#37493F', '#4E6457', '#71897A', '#A8BDAE', '#E4F0E6'];
const txt = (s, x, y, tam, color = '#DDF5E6', ancla = 'start', m = 'terminal') => letra(s, { x, y, tam, mano: m, color, ancla });
const cinta = (s, w = 132, tam = 34) => r(-w / 2, -23, w, 46, PAPEL, o(4)) + letra(s, { x: 0, y: 12, tam, mano: 'titulo', color: K, ancla: 'middle' });
export const SW = [[400, 'PASILLO'], [540, 'HAB. 1'], [680, 'HAB. 2'], [820, 'HAB. 3'], [960, 'HAB. 4'], [1100, 'ESCALERA']];

// ---------- Lo que ven las cámaras (860 × 660) ----------
function pasillo() {
  const yt = X => 190 * X / 370, yb = X => 660 - 330 * X / 370, top = X => yb(X) - .7 * (yb(X) - yt(X));
  let s = r(0, 0, 860, 660, V[1]) + p('M0 0H860L490 190H370Z', V[1]) + p('M0 0L370 190V330L0 660Z', V[4]) + p('M860 0L490 190V330L860 660Z', V[3]) + p('M0 660L370 330H490L860 660Z', V[3]);
  s += r(370, 190, 120, 140, V[2]) + r(402, 230, 56, 100, V[1], o(3)) + r(414, 242, 32, 28, V[5], 'opacity=".6"') + r(412, 206, 36, 13, V[6]);
  for (const [a, b] of [[30, 110], [190, 240], [292, 318]]) { const a2 = 860 - a, b2 = 860 - b;
    s += p(`M${a} ${top(a)}L${b} ${top(b)}L${b} ${yb(b)}L${a} ${yb(a)}Z`, V[2], o(3)) + p(`M${a2} ${top(a)}L${b2} ${top(b)}L${b2} ${yb(b)}L${a2} ${yb(a)}Z`, V[1], o(3)); }
  let f = ''; for (let i = 0; i <= 6; i++) f += `M${370 + 20 * i} 330L${-200 + 210 * i} 660`; for (const y of [345, 370, 405, 455, 530, 640]) { const q = 370 * (660 - y) / 330; f += `M${q} ${y}H${860 - q}`; }
  s += linea(f, V[2], 3) + linea('M0 430L370 285M860 430L490 285', V[5], 5) + linea('M0 0L370 190V330L0 660M860 0L490 190V330L860 660M370 190H490M370 330H490', K, 4);
  for (const [y, w, h, ry] of [[24, 300, 22, 620], [92, 150, 12, 520], [136, 80, 7, 430], [164, 44, 5, 380], [180, 22, 3, 350]]) s += halo(430, y + h / 2, w * .75, h * 3 + 12, V[6], .55) + r(430 - w / 2, y, w, h, V[7], o(2)) + `<ellipse cx="430" cy="${ry}" rx="${w * .42}" ry="${h * 1.6}" fill="${V[6]}" opacity=".22" filter="url(#desenfoque)"/>`;
  return tin(s);
}
function cuarto({ cama = 0, grab = 0 } = {}) {
  let s = r(0, 0, 860, 660, V[2]) + p('M0 0H860L770 50H90Z', V[1]) + p('M0 0L90 50V340L0 430Z', V[3]) + p('M860 0L770 50V340L860 430Z', V[2]) + r(90, 50, 680, 290, V[4]) + p('M0 430L90 340H770L860 430V660H0Z', V[3]);
  let f = ''; for (let i = 0; i <= 8; i++) f += `M${90 + 85 * i} 340L${-100 + 132.5 * i} 660`; s += linea(f, V[2], 3) + linea('M0 0L90 50V340L0 430M860 0L770 50V340L860 430M90 340H770', K, 4);
  s += r(500, 100, 190, 150, V[1], o(4)) + linea(Array.from({ length: 9 }, (_, i) => `M506 ${112 + i * 15}H684`).join(''), V[3], 5) + p('M18 150L70 128V350L18 392Z', V[1], o(3)) + `<circle cx="58" cy="250" r="5" fill="${V[6]}"/>`;
  s += linea('M330 50V104', K, 3) + `<circle cx="330" cy="116" r="13" fill="${V[6]}" ${o(3)}/>` + `<ellipse cx="210" cy="190" rx="60" ry="40" fill="${V[3]}" opacity=".6"/>` + r(722, 292, 16, 22, V[6], o(2));
  if (cama) s += p('M150 300H420V380H150Z', V[5], o(4)) + p('M150 380H420L440 430H130Z', V[4], o(4)) + r(150, 260, 60, 50, V[6], o(3));
  if (grab) s += `<ellipse cx="430" cy="500" rx="58" ry="14" fill="${V[0]}" opacity=".6"/>` + r(388, 452, 84, 48, V[5], `rx="7" ${o(3)}`) + r(400, 462, 60, 22, V[1], 'rx="4"') + `<circle cx="414" cy="473" r="7" fill="${V[6]}"/><circle cx="446" cy="473" r="7" fill="${V[6]}"/>`;
  return tin(s);
}
function entrada() {
  let s = r(0, 0, 860, 660, V[2]) + p('M0 0H860V80H0Z', V[1]) + r(0, 80, 860, 300, V[3]) + p('M0 380H860V660H0Z', V[4]) + r(250, 120, 360, 260, V[1], o(4)) + r(262, 132, 164, 240, V[5], o(3)) + r(434, 132, 164, 240, V[5], o(3));
  s += halo(430, 250, 220, 160, V[6], .5) + linea('M410 250V290M450 250V290', K, 6) + linea('M0 380H860M0 470H860M0 590H860M200 380L60 660M430 380V660M660 380L800 660', V[3], 4) + r(80, 300, 110, 80, V[2], o(3));
  return tin(s);
}
const osd = (cam, audio) => txt(cam, 28, 60, 48) + txt('03:12', 832, 60, 48, '#DDF5E6', 'end') + (audio ? r(540, 520, 296, 118, 'none', 'stroke="#DDF5E6" stroke-width="3" opacity=".75"') + txt('AUDIO', 546, 510, 32) : '');
const cristal = `<defs><radialGradient id="cv" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient></defs>` + r(0, 0, 860, 660, 'url(#cv)') + linea(Array.from({ length: 110 }, (_, i) => `M0 ${i * 6 + 3}H860`).join(''), '#000', 2.2, 'opacity=".3"') + p('M0 0H420L120 660H0Z', '#fff', 'opacity=".05"') + p('M520 0H600L300 660H220Z', '#fff', 'opacity=".03"');

// ---------- La criatura: solo silueta y extremidades ----------
const NEG = '#020605', N = (d, w) => linea(d, NEG, w);
const bicho1 = () => plu(N('M112 380L104 688M156 380L170 688', 26) + p('M96 150Q132 128 170 150L176 390H92Z', NEG) + N('M100 160C80 260 66 380 58 520C54 580 50 610 48 650M168 160C190 260 204 380 210 500C214 560 220 600 224 640', 20) + N('M48 640L36 704M50 645L52 712M54 640L68 702M222 632L212 696M226 636L230 704M230 630L246 694', 7) + `<ellipse cx="142" cy="92" rx="34" ry="46" fill="${NEG}" transform="rotate(14 142 92)"/>` + N('M134 128L136 156', 24));
const bicho2 = () => plu(N('M150 400C140 520 120 600 112 690M196 410C232 500 236 600 240 690', 26) + p('M140 210Q200 186 250 226L214 420L130 404Z', NEG) + N('M146 226C110 320 80 420 64 520C56 600 50 640 44 684', 20) + N('M246 228C290 170 314 120 330 46', 20) + N('M44 684L16 702M46 686L42 712M50 682L76 700M330 46L318 10M332 48L346 12M326 50L300 22', 7) + `<ellipse cx="222" cy="176" rx="32" ry="44" fill="${NEG}" transform="rotate(48 222 176)"/>`);
function garra() { // muñeca en (170, 800); dedos hacia arriba, demasiado largos
  const C = '#162220', S = '#0A100F', ded = (d, w) => linea(d, K, w + 10) + linea(d, C, w) + linea(d, S, w * .35, `transform="translate(${w * .25} 0)"`);
  const F = [['M128 660C112 560 100 470 82 330', 24, [82, 330]], ['M158 646C158 520 156 420 150 250', 25, [150, 250]], ['M192 648C202 520 212 420 226 270', 24, [226, 270]], ['M222 668C244 580 262 500 286 390', 20, [286, 390]], ['M120 760C80 720 58 670 46 590', 22, [46, 590]]];
  let s = p('M136 780L118 1400H226L206 780Z', C, o(7)) + p('M184 780L200 1400H226L206 780Z', S);
  s += F.map(([d, w]) => ded(d, w)).join('') + p('M110 790C96 740 98 690 116 660C146 640 200 640 232 668C244 706 236 750 218 790Z', C, o(7)) + p('M206 664C232 676 244 710 232 750L216 790H196C214 740 216 700 206 664Z', S);
  s += F.map(([d, , [x, y]]) => { const [x0, y0] = d.match(/M(-?\d+) (-?\d+)/).slice(1).map(Number), j = q => [x0 + (x - x0) * q, y0 + (y - y0) * q]; return [.36, .68].map(q => { const [a, b] = j(q); return linea(`M${a - 11} ${b + 3}Q${a} ${b - 4} ${a + 11} ${b + 3}`, S, 4); }).join('') + `<path d="M${x - 9} ${y + 14}L${x + 1} ${y - 18}L${x + 9} ${y + 14}Z" fill="#030505" ${o(3)}/>`; }).join('');
  return plu(s);
}

// ---------- La cabina ----------
function monitor() {
  return tin(r(40, 240, 1000, 960, '#1C2828', `rx="40" ${o(9)}`) + p('M960 244Q1036 244 1036 320V1120Q1036 1196 960 1196H900Q990 1150 990 1000V340Q990 262 940 244Z', '#121B1B')) + r(94, 304, 892, 692, '#0A1110', `rx="26" ${o(7)}`) + r(110, 320, 860, 660, '#040706')
    + plu(`<circle cx="170" cy="1100" r="11" fill="${A.luz}" ${o(4)}/>` + txt('CCTV', 200, 1116, 46, '#6E9A8C', 'start', 'titulo') + linea('M330 1080H600M330 1100H600M330 1120H600', '#0E1514', 6) + `<circle cx="660" cy="1100" r="16" fill="#2C3A3A" ${o(5)}/>` + r(740, 1066, 170, 62, '#2C3A3A', `rx="12" ${o(6)}`) + r(752, 1076, 146, 42, '#3B4C4B', 'rx="8"') + txt('VISIÓN NOCT.', 825, 1048, 32, '#A9CDBE', 'middle', 'subtitulo'));
}
function panel() {
  let s = tin(r(0, 0, 1300, 720, '#25302F', o(10)) + r(6, 6, 1288, 22, '#33403F') + r(80, 150, 160, 470, '#0E1514', `rx="16" ${o(7)}`) + r(150, 196, 20, 400, '#050807', 'rx="10"') + SW.map(([X]) => r(X - 64, 226, 128, 208, '#1A2322', 'rx="14"')).join(''));
  s += [[30, 30], [1270, 30], [30, 690], [1270, 690]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#4A5856" ${o(3)}/>`).join('');
  s += plu(g(206, 80, 1, `<g transform="rotate(-1.5)">${cinta('ALUMBRADO', 300, 62)}</g>`) + txt('I', 196, 232, 40, H, 'start', 'titulo') + txt('O', 196, 610, 40, H, 'start', 'titulo') + g(160, 668, 1, cinta('GENERAL', 170, 34)) + SW.map(([X, n]) => g(X, 501, 1, cinta(n))).join(''));
  return s;
}
function cabina() {
  let s = r(-60, -60, 1200, 2040, '#0F1A19') + tin(r(-60, -60, 1200, 200, '#0A1312') + linea('M-60 140H1140', '#081010', 10) + r(300, 60, 480, 46, '#2B3A40', o(7)) + r(320, 106, 440, 22, '#C9DCCF', o(5)));
  s += linea('M60 140V920M1020 140V920', '#0A1312', 8) + linea('M88 915V-60', '#2A3838', 16) + linea('M83 915V-60', '#3E5150', 4);
  s += tin(r(100, 300, 880, 600, '#0A1111', `rx="18" ${o(9)}`));
  const L = SW.map(q => q[1]); L[5] = 'ENTRADA';
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const x0 = 120 + 285 * i, y0 = 320 + 290 * j;
    s += tin(r(x0, y0, 270, 275, '#1C2828', `rx="14" ${o(6)}`)) + r(x0 + 12, y0 + 12, 246, 191, '#0A1110', 'rx="9"') + r(x0 + 16, y0 + 16, 238, 183, '#040706', 'rx="8"') + r(x0 + 65, y0 + 214, 140, 42, '#0E1514', 'rx="6"') + letra(L[j * 3 + i], { x: x0 + 135, y: y0 + 246, tam: 32, mano: 'terminal', color: '#9FC2B4', ancla: 'middle' }) + `<circle cx="${x0 + 34}" cy="${y0 + 236}" r="6" fill="${A.luz}"/>`; }
  s += tin(p('M60 915H1020L1056 1085H24Z', '#25302F', o(8)) + p('M24 1085H1056V1112H24Z', '#141C1B', o(6))) + r(98, 935, 52, 130, '#0E1514', `rx="8" ${o(4)}`) + plu(g(215, 945, .5, cinta('ALUMBRADO', 250, 50)));
  for (let q = 0; q < 6; q++) { const X = 330 + q * 110; s += plu(r(X - 22, 975, 44, 64, '#C9C3B0', `rx="6" ${o(4)}`) + r(X - 11, 984, 22, q === 0 || q === 4 ? 24 : 22, '#A29C8A', 'rx="3"') + r(X - 34, 1048, 68, 22, PAPEL, 'rx="3"')); }
  s += tin(r(-60, 1112, 1200, 930, '#1A2624', o(8)) + linea('M-60 1300C300 1290 700 1310 1140 1296M-60 1560C400 1550 800 1570 1140 1556M-60 1820C300 1830 700 1810 1140 1826', '#152020', 5));
  // Regleta: los monitores y, también, la lámpara (pista: la lámpara no depende del panel)
  s += plu(r(500, 1140, 240, 54, '#C9C3B0', `rx="10" ${o(5)}`) + [530, 580, 630, 690].map(X => r(X - 12, 1150, 30, 34, '#2B3434', `rx="6" ${o(3)}`)).join('') + linea('M533 1150C530 1124 540 1112 545 1100M583 1150C585 1124 590 1112 600 1100M633 1150C630 1124 640 1112 650 1100', K, 10) + linea('M705 1172C790 1200 720 1330 840 1404', K, 15) + linea('M705 1172C790 1200 720 1330 840 1404', '#3A4646', 7) + `<circle cx="722" cy="1160" r="6" fill="${A.luz}"/>`);
  s += plu(r(110, 1380, 190, 160, '#1E2A28', `rx="20" ${o(6)}`) + `<circle cx="205" cy="1455" r="56" fill="#0B1211" ${o(5)}/>` + `<circle cx="140" cy="1515" r="7" fill="${A.luz}"/>`);
  s += plu(g(250, 1770, 1, `<g transform="rotate(-7)">${r(-170, -120, 340, 240, '#B9B194', o(6))}${linea('M-130 -70H120M-130 -30H130M-130 10H90M-130 50H120', '#6F6A5A', 4)}</g>`));
  return s;
}
function lampara() { // base en (500, 850); bombilla en (146, 369)
  const M = '#2E3A38';
  let s = `<ellipse cx="500" cy="850" rx="130" ry="34" fill="#1D2523" ${o(7)}/>` + p('M380 846Q500 870 620 846V830Q500 848 380 830Z', '#0E1514') + `<circle cx="590" cy="826" r="15" fill="#B8C2BC" ${o(4)}/>`;
  s += linea('M500 830L380 430', K, 30) + linea('M500 830L380 430', M, 18) + linea('M380 430L230 300', K, 28) + linea('M380 430L230 300', M, 16) + linea('M470 760L410 520M350 400L270 330', '#5C6B6B', 4);
  s += `<circle cx="380" cy="430" r="20" fill="#3B4846" ${o(5)}/><circle cx="500" cy="828" r="18" fill="#3B4846" ${o(5)}/>`;
  s += g(180, 320, 1, `<g transform="rotate(35)">${p('M-46 -70H46L112 58H-112Z', '#1D2523', o(8))}${p('M24 -70H46L112 58H60Z', '#0A0F0E')}<ellipse cx="0" cy="58" rx="112" ry="22" fill="#7F978A" ${o(6)}/><ellipse cx="0" cy="62" rx="58" ry="12" fill="#B9CFC2"/></g>`);
  return plu(s);
}
function altavoz() {
  return tin(r(40, 40, 680, 680, '#1E2A28', `rx="64" ${o(10)}`) + p('M660 44Q716 44 716 104V660Q716 716 660 716H600Q680 690 680 600V120Q680 60 640 44Z', '#131C1B')) + `<circle cx="380" cy="350" r="262" fill="#0B1211" ${o(8)}/>`
    + plu(`<circle cx="150" cy="640" r="12" fill="${A.luz}" ${o(4)}/>` + `<circle cx="600" cy="630" r="34" fill="#2C3A3A" ${o(6)}/>` + linea('M600 630L600 604', H, 6) + txt('HAB.', 210, 656, 44, '#6E9A8C', 'start', 'titulo'));
}
function rejilla() {
  let s = `<circle cx="270" cy="270" r="250" fill="#2A3735" ${o(6)}/>`;
  for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) { const X = 270 + a * 26, Y = 270 + b * 26; if (Math.hypot(X - 270, Y - 270) < 232 && Math.hypot(X - 270, Y - 270) > 64) s += `<circle cx="${X}" cy="${Y}" r="8" fill="#060909"/>`; }
  return plu(s + `<circle cx="270" cy="270" r="52" fill="#1E2A28" ${o(5)}/>` + linea('M120 110A220 220 0 0 1 300 46', '#6E8A80', 6, 'opacity=".5"'));
}
function grabadora() { // centro (350, 230); carretes en (250, 205) y (450, 205); luz en (95, 100)
  let s = tin(r(40, 50, 620, 370, '#5A635E', `rx="40" ${o(8)}`) + p('M600 54Q656 54 656 110V380Q656 416 610 416H560Q620 400 620 340V120Q620 66 590 54Z', '#3C4440') + [[120, 30], [200, 36], [280, 30], [360, 30]].map(([X, h], i) => r(X, 50 - h + (i === 1 ? 8 : 0), 64, h + 6, '#7B847E', `rx="6" ${o(5)}`)).join(''));
  s += r(150, 120, 400, 170, '#151B19', `rx="22" ${o(6)}`) + p('M250 255H450', 'none', `stroke="#3A2E24" stroke-width="10"`) + `<circle cx="95" cy="100" r="16" fill="#E4F0E6" ${o(4)}/>` + r(180, 300, 340, 40, '#8E968F', `rx="6" ${o(4)}`);
  for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) s += `<circle cx="${500 + a * 26}" cy="${355 + b * 22}" r="6" fill="#1B211E"/>`;
  return plu(s + p('M160 128H300L190 282H160Z', '#fff', 'opacity=".07"'));
}
const carrete = () => plu(`<circle cx="80" cy="80" r="70" fill="#3A3128" ${o(5)}/><circle cx="80" cy="80" r="36" fill="#CFC8B4" ${o(4)}/>` + [0, 60, 120, 180, 240, 300].map(a => `<rect x="76" y="40" width="8" height="14" fill="#151B19" transform="rotate(${a} 80 80)"/>`).join('') + `<circle cx="80" cy="80" r="11" fill="#151B19"/>` + linea('M30 60A54 54 0 0 1 60 28', '#7A6A58', 5));
function silla() { // origen al pie; esquinas del respaldo en (100, 70) y (470, 70)
  return plu(r(250, 560, 60, 180, '#141B1B', o(6)) + linea('M280 740L90 790M280 740L470 790M280 740L280 805', K, 22) + linea('M280 740L90 790M280 740L470 790M280 740L280 805', '#2A3533', 12) + [[90, 790], [470, 790], [280, 805]].map(([X, Y]) => `<circle cx="${X}" cy="${Y}" r="18" fill="#0B1014"/>`).join('')
    + p('M60 500Q280 470 500 500L486 590Q280 610 74 590Z', '#222C2C', o(8)) + p('M80 70Q280 20 480 70L460 470Q280 500 100 470Z', '#2C3938', o(9)) + p('M420 60Q470 64 480 70L460 470Q440 474 410 478Q440 300 420 60Z', '#1A2323') + linea('M130 110Q280 74 430 110M120 430Q280 456 440 430', '#3A4948', 5));
}
function torso() { // de frente, sin cabeza: el cuello sale por arriba del cuadro
  const U = mezcla(UNI, K, .3), S = mezcla(UNI, K, .65);
  return plu(p('M420 -40H580L590 90H410Z', '#3A2A22', o(6)) + p('M200 110Q500 40 800 110Q900 150 920 330L960 1150H40L80 330Q100 150 200 110Z', U, o(8)) + p('M560 60Q700 90 800 110Q900 150 920 330L960 1150H600Q640 700 560 60Z', S)
    + p('M410 72L500 230L590 72L560 60L500 170L440 60Z', mezcla(UNI, '#FFFFFF', .12), o(5)) + p('M240 380H360V470H240Z', mezcla(UNI, '#FFFFFF', .08), o(4)) + linea('M500 230V1150', K, 5)
    + p('M90 300Q40 600 120 900L260 1150H420L280 860Q220 600 230 320Z', U, o(7)) + p('M910 300Q960 600 880 900L740 1150H580L720 860Q780 600 770 320Z', S, o(7)));
}
const linterna = () => plu(r(60, 40, 260, 60, '#2A3533', `rx="14" ${o(6)}`) + p('M60 30L10 14V126L60 110Z', '#3B4846', o(6)) + `<ellipse cx="12" cy="70" rx="12" ry="56" fill="#E4F0E6" ${o(4)}/>` + linea('M120 50V90M160 50V90M200 50V90', K, 4));
const opcion = (L, s) => r(20, 20, 860, 120, '#0B1014', 'rx="18" opacity=".88"') + r(20, 20, 860, 120, 'none', `rx="18" stroke="${A.luz}" stroke-width="5"`) + letra(L, { x: 66, y: 110, tam: 84, mano: 'titulo', color: A.luz }) + letra(s, { x: 150, y: 106, tam: 76, mano: 'subtitulo', color: H });

export function placas() {
  const S = [], add = (n, w, h, c, e = {}) => S.push({ n, w, h, c, ...e });
  // Cámaras
  add('vista-pasillo', 860, 660, pasillo(), { d: 1.6 }); add('vista-hab', 860, 660, cuarto({ cama: 1 }), { d: 1 }); add('vista-hab4', 860, 660, cuarto({ grab: 1 }), { d: 1.6 }); add('vista-entrada', 860, 660, entrada(), { d: 1 });
  add('osd-pasillo', 860, 660, osd('CAM 01  PASILLO'), { d: 1.4 }); add('osd-hab4', 860, 660, osd('CAM 05  HAB. 4', 1), { d: 1.4 }); add('osd-nv', 860, 660, txt('VISIÓN NOCT.', 28, 108, 44, '#E9FFF0'), { d: 1.4 });
  add('cristal', 860, 660, cristal, { d: 1 });
  // La criatura
  add('bicho1', 260, 720, bicho1(), { x: 134, y: 700, d: 1.4 }); add('bicho2', 360, 720, bicho2(), { x: 180, y: 700, d: 1.4 });
  add('garra', 340, 1400, garra(), { x: 170, y: 800, d: 1.4, b: 2 });
  // Cabina y utilería
  add('cabina', 1200, 2040, cabina(), { x: 60, y: 60, vx: -60, vy: -60, d: 1.3 });
  add('monitor', 1080, 1260, monitor(), { d: 1.5 });
  add('panel', 1300, 720, panel(), { d: 2.6 });
  for (const [n, e] of [['inter-si', true], ['inter-no', false]]) add(n, 300, 380, O.interruptor({ x: 150, y: 190, s: 1.7, encendido: e }), { x: 150, y: 190, d: 3 });
  add('palanca', 200, 140, plu(r(10, 40, 180, 60, '#B8C2BC', `rx="26" ${o(7)}`) + r(14, 74, 172, 24, '#7F918C', 'rx="12"') + linea('M40 54H160', '#E6EEEA', 5)), { x: 100, y: 70, d: 2.5 });
  add('lampara', 700, 900, lampara(), { x: 500, y: 850, d: 2.4 });
  add('lampara-cab', 300, 260, lampara(), { x: 106, y: 169, vx: 40, vy: 200, d: 5 });
  add('altavoz', 760, 760, altavoz(), { x: 380, y: 380, d: 1.4 }); add('rejilla', 540, 540, rejilla(), { x: 270, y: 270, d: 1.4 });
  add('grabadora', 700, 460, grabadora(), { x: 350, y: 230, d: 2.4 }); add('carrete', 160, 160, carrete(), { x: 80, y: 80, d: 2.6 });
  add('silla', 560, 820, silla(), { x: 280, y: 800, d: 1.4 }); add('tu-torso', 1000, 1190, torso(), { x: 500, y: 40, vy: -40, d: 1 });
  add('linterna', 340, 140, linterna(), { x: 300, y: 70, d: 1.6 });
  for (const [n, t, w] of [['cinta-pasillo', 'PASILLO', 150], ['cinta-hab4', 'HAB. 4', 150]]) add(n, w + 20, 60, g(w / 2 + 10, 30, 1, cinta(t, w, 38)), { x: w / 2 + 10, y: 30, d: 2 });
  // Tus manos y las del guardia nuevo
  for (const q of ['toca', 'relajada', 'puno', 'palma']) add('tu-' + q, 460, 1000, mano(q, { ...TU, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 2.3, b: 2 });
  add('tu-apoyada', 460, 700, mano('relajada', { ...TU, x: 230, y: 330, largo: 340 }), { x: 230, y: 330, d: 1.6, b: 2 });
  add('otro-toca', 460, 1000, mano('toca', { ...OTRO, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 2, b: 2 });
  add('otro-sostiene', 460, 1000, mano('sostiene', { ...OTRO, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 1.8, b: 2 });
  const g2 = (n, e) => add(n, 720, 960, persona({ amb: 'neon', x: 360, y: 290, ropa: 'uniforme', colorRopa: UNI, pelo: 'corto', piel: 'oscura', cejas: 'miedo', boca: 'neutra', mirada: [-10, 2], ...e }), { x: 360, y: 290, d: 1.9, b: 2 });
  g2('guardia', { ojos: 'abiertos' }); g2('guardia-cierra', { ojos: 'cerrados' });
  // La pregunta
  add('q-titulo', 1000, 200, letra('¿QUÉ HARÍAS TÚ?', { x: 500, y: 160, tam: 150, mano: 'titulo', color: H, ancla: 'middle', extra: `stroke="${K}" stroke-width="16" paint-order="stroke" stroke-linejoin="round"` }), { x: 500, y: 100, d: 1.5 });
  add('q-a', 900, 160, opcion('A.', 'Encender la luz.'), { x: 450, y: 80, d: 1.5 }); add('q-b', 900, 160, opcion('B.', 'Mantenerla apagada.'), { x: 450, y: 80, d: 1.5 });
  return S;
}

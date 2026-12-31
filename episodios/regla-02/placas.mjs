// Dibujos del episodio, hechos con el kit. Cada placa se dibuja una vez y se mueve en planos.js.
// Las placas «de cuadro» usan coordenadas de pantalla (1080×1920): se dibujan con D(n) en (0,0).
import { T, mezcla, p, linea, g, r, letra, halo, tintaFresca, azar } from '../../estilo/kit/nucleo.mjs';
import { mano, manoCopista } from '../../estilo/kit/manos.mjs';
import * as O from '../../estilo/kit/objetos.mjs';
const A = T.ambientes.neon, K = T.marca.tinta, H = T.marca.hueso, LUZ = A.luz, PAPEL = T.marca.papel;
const UNI = '#2B3B45', FRANJA = '#D9D2B8', TINTA_H = '#1B2A44';
const MANGA = { amb: 'neon', piel: 'trigena', manga: UNI, franja: FRANJA };
const o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`;
const tin = c => `<g filter="url(#tinta)">${c}</g>`, plu = c => `<g filter="url(#pluma)">${c}</g>`;
const pl = P => 'M' + P.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L') + 'Z';
const cuadro = { x: 60, y: 60, vx: -60, vy: -60 };                         // 1200×2040 con 60 px de margen
const recorte = (vx, vy) => ({ vx, vy, x: -vx, y: -vy });                  // misma posición que la placa de cuadro

// ---------- El pasillo, en perspectiva ----------
const VP = [540, 700], FOC = 560, TE = -1.05, SU = 1.25, PT = -.35, RIEL = .5, ZN = .42, ANCHO = .75;
const pr = (X, Y, Z) => [VP[0] + X * FOC / Z, VP[1] + Y * FOC / Z];
const niebla = (c, Z) => mezcla(c, '#050A0B', Math.min(.68, Math.max(0, (Z - 1.6) / 12)));
const VIEJAS = [[-1, 1.9, '101'], [1, 2.7, '102'], [-1, 3.5, '103'], [1, 4.3, '104'], [-1, 5.1, '105'], [1, 5.9, '106']];
const NUEVAS = [[[-1, 6.7], [1, 7.5]], [[-1, 8.3]]], FIN6 = 7.0, FIN10 = 9.6;

function puertaLado(X, z0, num) {
  const z1 = z0 + ANCHO, zc = z0 + ANCHO / 2, s = FOC / zc, q = (Y0, Y1, a, b) => pl([pr(X, Y0, a), pr(X, Y0, b), pr(X, Y1, b), pr(X, Y1, a)]), w = v => Math.max(1.2, v / zc);
  const col = niebla('#3A6668', zc), mar = niebla('#1A3333', zc), pan = mezcla(col, K, .3);
  let c = p(q(PT - .09, SU, z0 - .07, z1 + .07), mar, o(w(9))) + p(q(PT, SU - .005, z0, z1), col, o(w(7)));
  c += p(q(PT + .12, .28, z0 + .12, z1 - .12), pan, o(w(4))) + p(q(.44, SU - .12, z0 + .12, z1 - .12), pan, o(w(4)));
  c += p(q(PT, SU, z0, z0 + .05), mezcla(col, '#9FE8C0', .18), 'opacity=".6"');                // canto que recibe la luz
  c += p(q(-.17, -.04, z0 + .25, z0 + .5), niebla('#A8986A', zc), o(w(3)));
  if (num) { const [cx, cy] = pr(X, -.105, z0 + .375); c += letra(num, { x: cx, y: cy + s * .04, tam: s * .1, mano: 'titulo', color: K, ancla: 'middle' }); }
  const [hx, hy] = pr(X, .42, z1 - .1); c += `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="${(s * .03).toFixed(1)}" fill="${niebla('#C9B57A', zc)}" ${o(w(3))}/>`;
  return c;
}
function puertaFondo(E) {
  const [a, b] = pr(-.4, PT, E), [c2, d] = pr(.4, SU, E), [e, f] = pr(-.46, PT - .07, E), [h] = pr(.46, 0, E), s = FOC / E, col = niebla('#3A6668', E);
  return r(e, f, h - e, d - f, niebla('#152A2C', E), o(4)) + r(a, b, c2 - a, d - b, col, o(3.5)) + r(a + s * .1, b + s * .12, c2 - a - s * .2, s * .58, mezcla(col, K, .3), o(2)) + r(a + s * .1, b + s * .8, c2 - a - s * .2, s * .68, mezcla(col, K, .3), o(2))
    + r((a + c2) / 2 - s * .12, b + s * .22, s * .24, s * .12, niebla('#A8986A', E), o(2)) + `<circle cx="${(c2 - s * .09).toFixed(1)}" cy="${(VP[1] + .42 * s).toFixed(1)}" r="${(s * .03).toFixed(1)}" fill="${niebla('#C9B57A', E)}"/>`
    + r(a, d - 2, c2 - a, 3, LUZ, 'opacity=".9"') + halo((a + c2) / 2, d, s * .6, s * .08, LUZ, .55);    // luz por debajo de la puerta
}
/** El pasillo hasta la profundidad E. puertas: [[X, z0, número]] (sin número: puerta nueva). */
function pasillo(E, puertas, { fondo = 0, cuadroFondo = 0 } = {}) {
  const [lx] = pr(-1, 0, E), [rx] = pr(1, 0, E), [, ty] = pr(0, TE, E), [, by] = pr(0, SU, E);
  let c = `<defs><linearGradient id="gl" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="${lx}" y2="0"><stop offset="0" stop-color="#335B57"/><stop offset="1" stop-color="#0D1617"/></linearGradient>
<linearGradient id="gr" gradientUnits="userSpaceOnUse" x1="1140" y1="0" x2="${rx}" y2="0"><stop offset="0" stop-color="#2B4F4D"/><stop offset="1" stop-color="#0B1415"/></linearGradient>
<linearGradient id="gt" gradientUnits="userSpaceOnUse" x1="0" y1="-60" x2="0" y2="${ty}"><stop offset="0" stop-color="#16262A"/><stop offset="1" stop-color="#080D0E"/></linearGradient>
<linearGradient id="gs" gradientUnits="userSpaceOnUse" x1="0" y1="1980" x2="0" y2="${by}"><stop offset="0" stop-color="#28261F"/><stop offset="1" stop-color="#0A0D0D"/></linearGradient>
<linearGradient id="ga" gradientUnits="userSpaceOnUse" x1="0" y1="1980" x2="0" y2="${by}"><stop offset="0" stop-color="#553434"/><stop offset="1" stop-color="#141211"/></linearGradient></defs>`;
  c += r(-60, -60, 1200, 2040, '#070C0D');
  const muro = X => pl([pr(X, TE, ZN), pr(X, TE, E), pr(X, SU, E), pr(X, SU, ZN)]), franja = (X, a, b) => pl([pr(X, a, ZN), pr(X, a, E), pr(X, b, E), pr(X, b, ZN)]);
  c += tin(p(pl([pr(-1, TE, ZN), pr(1, TE, ZN), pr(1, TE, E), pr(-1, TE, E)]), 'url(#gt)') + p(pl([pr(-1, SU, ZN), pr(1, SU, ZN), pr(1, SU, E), pr(-1, SU, E)]), 'url(#gs)') + p(muro(-1), 'url(#gl)') + p(muro(1), 'url(#gr)'));
  // Papel pintado, zócalo y alfombra
  let ray = ''; for (let z = .55; z < E; z += .21) for (const X of [-1, 1]) { const [a, b] = pr(X, TE, z), [, d] = pr(X, RIEL, z); ray += `M${a.toFixed(1)} ${b.toFixed(1)}V${d.toFixed(1)}`; }
  c += linea(ray, '#43716A', 5, 'opacity=".4"');
  for (const X of [-1, 1]) c += p(franja(X, RIEL, SU - .1), '#0F1B1A', 'opacity=".75"') + p(franja(X, RIEL - .035, RIEL + .035), '#36605A', o(3)) + p(franja(X, SU - .1, SU), '#080D0E');
  let pan = ''; for (let z = .7; z < E; z += .45) for (const X of [-1, 1]) { const [a, b] = pr(X, RIEL + .1, z), [, d] = pr(X, SU - .18, z); pan += `M${a.toFixed(1)} ${b.toFixed(1)}V${d.toFixed(1)}`; }
  c += linea(pan, '#060B0B', 4, 'opacity=".55"');
  c += tin(p(pl([pr(-.62, SU, ZN), pr(.62, SU, ZN), pr(.62, SU, E), pr(-.62, SU, E)]), 'url(#ga)', o(4)));
  let rom = '', bor = ''; for (let z = .8; z < E; z += .55) { const [a, b] = pr(0, SU, z), q = FOC / z * .1; rom += `M${a} ${b - q * .5}L${a + q} ${b}L${a} ${b + q * .5}L${a - q} ${b}Z`; }
  for (const X of [-.54, .54]) { const [a, b] = pr(X, SU, ZN), [c2, d] = pr(X, SU, E); bor += `M${a} ${b}L${c2} ${d}`; }
  c += linea(rom, '#9B7F4E', 3, 'opacity=".45"') + linea(bor, '#9B7F4E', 4, 'opacity=".4"');
  // Pared del fondo
  const [e0, e1] = pr(-1, TE, E), [e2, e3] = pr(1, SU, E);
  c += r(e0, e1, e2 - e0, e3 - e1, niebla('#18302F', E), o(3));
  if (cuadroFondo) { const [a, b] = pr(-.32, -.6, E), [c2, d] = pr(.32, -.1, E); c += r(a, b, c2 - a, d - b, '#2C2618', o(3)) + r(a + 4, b + 4, c2 - a - 8, d - b - 8, '#0E1B19') + linea(`M${a + 6} ${d - 10}L${(a + c2) / 2} ${b + 14}L${c2 - 6} ${d - 12}`, '#284440', 3); }
  if (fondo) c += plu(puertaFondo(E));
  // Puertas, de la más lejana a la más cercana
  c += plu([...puertas].sort((a, b) => b[1] - a[1]).map(([X, z, n]) => puertaLado(X, z, n)).join(''));
  // Tubos del techo y la luz que dejan
  for (const z of [1.35, 3.05, 4.75, 6.45, 8.15].filter(z => z < E - .55)) {
    const s = FOC / z, [a, b] = pr(0, TE, z + .25), [, fy] = pr(0, SU, z + .3);
    c += halo(a, fy, s * .95, s * .3, LUZ, .17) + halo(a, b, s * .5, s * .2, LUZ, .4) + p(pl([pr(-.09, TE, z), pr(.09, TE, z), pr(.09, TE, z + .5), pr(-.09, TE, z + .5)]), '#E2F6EC', o(Math.max(1.2, 3 / z)));
  }
  c += linea([[-1, TE], [1, TE], [-1, SU], [1, SU]].map(([X, Y]) => { const [a, b] = pr(X, Y, ZN), [c2, d] = pr(X, Y, E); return `M${a} ${b}L${c2} ${d}`; }).join(''), K, 7);
  return c;
}
const pasillo6 = () => pasillo(FIN6, VIEJAS, { cuadroFondo: 1 });
const pasillo10 = () => pasillo(FIN10, VIEJAS, { fondo: 0 });
const pasillo10Lleno = () => pasillo(FIN10, [...VIEJAS, ...NUEVAS.flat()], { fondo: 1 });
/** Caja que contiene una puerta lateral, para recortar su placa. */
const cajaLado = ([X, z0]) => { const P = [pr(X, PT - .1, z0 - .08), pr(X, SU, z0 - .08), pr(X, PT - .1, z0 + ANCHO + .08), pr(X, SU, z0 + ANCHO + .08)]; return [Math.min(...P.map(q => q[0])) - 12, Math.min(...P.map(q => q[1])) - 12, Math.max(...P.map(q => q[0])) + 12, Math.max(...P.map(q => q[1])) + 12]; };

// ---------- Papel y tinta ----------
const LX = 110, LY = 70, TAM = 60;
const REGLAS = [['Cuenta las puertas', 'al llegar.'], ['De madrugada,', 'no abras ninguna.'], ['Si reconoces una voz,', 'respóndele sin abrir.']];
const FILAS = [['Lun', 6], ['Mar', 7], ['Mié', 8], ['Jue', 9], ['Vie', 0]];
export const RAYA = { x: 310, y: 880, paso: 75 };                            // la fila «Vie» se dibuja en planos.js
const rayas = (x0, y, n, sem) => { const a = azar(sem); let d = ''; for (let k = 0; k < n; k++) { const gx = x0 + Math.floor(k / 5) * 150, j = k % 5; if (j < 4) { const X = gx + j * 24 + (a() - .5) * 5; d += `M${X.toFixed(1)} ${(y - 44 + (a() - .5) * 7).toFixed(1)}L${(X + (a() - .5) * 7).toFixed(1)} ${(y + 4 + (a() - .5) * 5).toFixed(1)}`; } else d += `M${gx - 12} ${y - 2}L${gx + 86} ${y - 40 + (a() - .5) * 8}`; } return linea(d, TINTA_H, 5); };
function libreta() {
  let s = p('M74 58H948V1276H74Z', '#000', 'opacity=".42" transform="translate(14 18)"') + p('M60 40H940V1262H60Z', '#D4CDB6', o(6)) + p('M700 40H940V1262H760Z', '#B9B19A', 'opacity=".35"');
  s += linea(Array.from({ length: 16 }, (_, i) => `M66 ${142 + i * 75}H934`).join(''), '#7F9DB0', 2.5, 'opacity=".5"') + linea('M142 44V1258', '#B5685C', 3, 'opacity=".55"');
  s += Array.from({ length: 20 }, (_, i) => `<circle cx="84" cy="${80 + i * 60}" r="7" fill="#1A2022"/><ellipse cx="62" cy="${80 + i * 60}" rx="22" ry="9" fill="none" stroke="#6C7478" stroke-width="6"/>`).join('');
  s += letra('Puertas', { x: 160, y: 805, tam: 54, color: TINTA_H, semilla: 5 }) + linea('M160 818Q260 824 370 814', TINTA_H, 3.5, 'opacity=".7"');
  FILAS.forEach(([n, q], i) => { const y = RAYA.y + i * RAYA.paso; s += letra(n, { x: 160, y, tam: 52, color: TINTA_H, semilla: 40 + i * 7 }) + (q ? rayas(RAYA.x, y, q, 70 + i) : ''); });
  return s + O.lista({ x: LX, y: LY, w: 760, tam: TAM, titulo: 'Turno de noche', intrusa: 3, reglas: REGLAS });
}
// Brillo húmedo de la regla 3: las mismas letras, en claro, para recorrerlas con un reflejo
const pad = TAM * .95, it = TAM * 1.12, Y3 = LY + pad + TAM * .75 + it * 1.5 + 2 * (2 * it + TAM * .5);
const brilloLib = () => letra('3.', { x: LX + pad, y: Y3, tam: TAM, mano: 'jefe', pulso: 0, color: '#E8F6FF' }) + REGLAS[2].map((l, j) => letra(l, { x: LX + 2 * pad, y: Y3 + j * it, tam: TAM, mano: 'jefe', pulso: 0, color: '#E8F6FF' })).join('');
const mesa = () => { const a = azar(17); let s = r(-60, -60, 1200, 2040, '#18211E'); for (let i = 0; i < 7; i++) s += r(-60 + i * 180, -60, 176, 2040, mezcla('#1E2824', '#252F2A', a()), o(4)); let v = ''; for (let i = 0; i < 46; i++) { const X = -40 + a() * 1180, Y = -60 + a() * 1900; v += `M${X} ${Y}C${X + 6} ${Y + 120} ${X - 6} ${Y + 240} ${X + 3} ${Y + 380}`; } return tin(s) + linea(v, '#0E1513', 3, 'opacity=".6"'); };

// ---------- La décima puerta, de frente ----------
const PUERTA = '#2E5052';
function puerta10() {
  let s = r(-60, -60, 1200, 2040, '#15282B') + linea(Array.from({ length: 21 }, (_, i) => `M${-40 + i * 60} -60V1240`).join(''), '#1B3235', 22, 'opacity=".75"');
  s += Array.from({ length: 20 }, (_, i) => Array.from({ length: 20 }, (_, j) => `<circle cx="${-10 + i * 60}" cy="${-30 + j * 64 + (i % 2) * 32}" r="4" fill="#24403F" opacity=".7"/>`).join('')).join('').replace(/<circle cx="[^"]*" cy="(1[3-9]\d\d|[2-9]\d\d\d)"[^>]*>/g, '');
  s += tin(r(-60, 1240, 1200, 34, '#2E4C4C', o(6)) + r(-60, 1274, 1200, 490, '#11201F') + linea('M60 1310V1730M180 1310V1730M900 1310V1730M1020 1310V1730', '#0A1413', 5) + r(-60, 1760, 1200, 50, '#0A1213', o(6)) + r(-60, 1810, 1200, 170, '#2C2223'));
  s += linea('M-60 1880H1140M-60 1940H1140', '#7E6845', 4, 'opacity=".35"');
  // Marco y hoja
  s += tin(r(196, 196, 688, 1620, '#1C3234', o(10)) + r(250, 250, 580, 1562, PUERTA, o(9)));
  for (const [y0, h] of [[330, 560], [1000, 700]]) s += tin(r(320, y0, 440, h, mezcla(PUERTA, K, .28), o(6))) + linea(`M326 ${y0 + h - 6}V${y0 + 6}H754`, '#4F7A76', 5, 'opacity=".7"') + linea(`M754 ${y0 + 6}V${y0 + h - 6}H326`, '#0E1A1B', 5, 'opacity=".8"');
  s += p('M252 252H272V1810H252Z', '#7FC9A3', 'opacity=".35"') + p('M790 252H828V1810H790Z', K, 'opacity=".3"') + p('M828 198H884V1816H828Z', K, 'opacity=".35"');
  s += [400, 1020, 1620].map(y => r(240, y, 16, 70, '#8E8158', o(4))).join('');
  // Placa vacía
  s += plu(r(430, 640, 220, 110, '#8E8158', `rx="8" ${o(6)}`) + r(444, 652, 192, 86, '#A3966A', 'rx="5"') + linea('M446 654H634', '#C9BC8C', 3, 'opacity=".7"') + `<circle cx="452" cy="695" r="6" fill="#4A4430"/><circle cx="628" cy="695" r="6" fill="#4A4430"/>`);
  // Rendija de luz bajo la puerta (del otro lado)
  s += r(254, 1806, 572, 9, LUZ, 'opacity=".9"') + halo(540, 1828, 330, 34, LUZ, .55);
  return s + escudo();
}
const escudo = () => plu(r(736, 990, 68, 200, '#7D7350', `rx="14" ${o(6)}`) + `<circle cx="770" cy="1148" r="9" fill="${K}"/>` + p('M766 1144H774L776 1172H764Z', K));
const manilla10 = () => plu(`<circle cx="0" cy="0" r="30" fill="#A3966A" ${o(6)}/>`
  + p('M8 -19L-150 -21Q-182 -20 -182 0Q-182 21 -150 22L8 19Z', '#B3A577', o(7)) + p('M-150 6L8 8L8 19L-150 22Q-178 21 -181 6Z', '#6F6646') + linea('M-150 -12L0 -10', '#E0D6A8', 4, 'opacity=".7"'));
const mirilla = () => plu(`<circle cx="0" cy="0" r="34" fill="#8E8158" ${o(6)}/><circle cx="0" cy="0" r="20" fill="#05090A" ${o(3)}/><ellipse cx="-7" cy="-8" rx="7" ry="4" fill="#9FC9B5" opacity=".8"/>`);
// La tinta del Copista que escribe «4B» en la placa vacía
const tinta4b = color => color ? letra('4B', { x: 540, y: 719, tam: 80, mano: 'jefe', pulso: 0, color, ancla: 'middle' }) : tintaFresca(['4B'], { x: 540, y: 719, tam: 80, mano: 'jefe', ancla: 'middle' });

// ---------- El ojo en la mirilla ----------
function ojo() {
  const piel = mezcla('#C99068', LUZ, .14), som = mezcla('#C99068', A.sombra, .66);
  let s = `<defs><radialGradient id="pe" cx="540" cy="760" r="400" gradientUnits="userSpaceOnUse"><stop offset=".25" stop-color="${piel}"/><stop offset=".8" stop-color="${som}"/><stop offset="1" stop-color="#0A1210"/></radialGradient><clipPath id="le"><circle cx="540" cy="760" r="400"/></clipPath></defs>`;
  s += r(-60, -60, 1200, 2040, '#1D3538') + r(140, 1330, 800, 700, '#16292B', o(8)) + linea('M170 1360H910', '#3A6260', 5, 'opacity=".6"') + linea(Array.from({ length: 30 }, (_, i) => `M-60 ${-40 + i * 70}C300 ${-20 + i * 70} 700 ${-60 + i * 70} 1140 ${-30 + i * 70}`).join(''), '#0C1A1B', 6, 'opacity=".8"');
  s += tin(`<circle cx="540" cy="760" r="470" fill="#6E6546" ${o(14)}/><circle cx="540" cy="760" r="430" fill="#2A2618" ${o(8)}/>`) + linea('M150 640A400 400 0 0 1 420 360', '#C9BC8C', 10, 'opacity=".5"');
  s += `<g clip-path="url(#le)"><rect x="100" y="300" width="900" height="900" fill="url(#pe)"/>`;
  s += linea('M220 540C330 470 470 450 600 470C720 488 820 520 900 590', '#1A1210', 34) + linea('M240 520l30 -40M300 500l26 -46M360 486l20 -50M430 478l16 -52M500 476l10 -52M570 480l4 -50M640 488l-4 -48M710 500l-10 -44M780 520l-14 -42M840 548l-18 -38', '#1A1210', 9);
  s += linea('M300 820C330 900 390 960 470 990M690 990C760 960 820 900 850 830M330 690C300 720 290 760 296 800', som, 7, 'opacity=".8"') + linea('M760 640l60 -24M776 690l66 -8M770 742l64 12', som, 5, 'opacity=".7"');
  s += plu(`<circle cx="540" cy="770" r="205" fill="#DCD6C4" stroke="${K}" stroke-width="15"/>` + p('M380 860C440 940 640 950 710 850C660 920 440 925 380 860Z', mezcla('#DCD6C4', A.sombra, .35)) + `<circle cx="540" cy="770" r="62" fill="${K}"/>`);
  s += `<rect x="100" y="300" width="900" height="900" fill="#020504" opacity=".0"/></g>`;
  s += `<circle cx="540" cy="760" r="400" fill="none" stroke="#0A1210" stroke-width="60" opacity=".55" filter="url(#borroso)"/>` + linea('M220 600A360 360 0 0 1 380 430', '#E6F4EE', 6, 'opacity=".28"') + linea('M840 1000A360 360 0 0 1 700 1100', '#E6F4EE', 4, 'opacity=".18"');
  return s;
}

// ---------- Recepción ----------
function recepcion() {
  let s = r(-60, -60, 1200, 2040, '#0A1213') + r(-60, -60, 1200, 760, '#15282A') + linea(Array.from({ length: 22 }, (_, i) => `M${-40 + i * 54} 110V640`).join(''), '#1A3133', 18, 'opacity=".65"');
  s += tin(r(-60, -60, 1200, 170, '#0D1718') + r(250, 30, 580, 36, '#2B3A40', o(6)) + r(268, 66, 544, 22, '#DDF3EA', o(4))) + halo(540, 120, 420, 90, LUZ, .35);
  // El arco del pasillo, con sus diez puertas al fondo
  const AR = 'M600 645V430A120 120 0 0 1 840 430V645Z';
  s += `<clipPath id="arco"><path d="${AR}"/></clipPath><g clip-path="url(#arco)">${g(720, 500, .34, g(-540, -700, 1, pasillo10Lleno()))}</g>` + tin(p('M570 645V430A150 150 0 0 1 870 430V645H840V430A120 120 0 0 0 600 430V645Z', '#21393B', o(8)));
  // Tablero de llaves: seis ganchos, seis habitaciones
  s += tin(r(50, 330, 330, 290, mezcla('#4A3B2A', A.sombra, .4), o(8))) + letra('LLAVES', { x: 215, y: 378, tam: 34, mano: 'titulo', color: '#C9BC8C', ancla: 'middle' });
  ['101', '102', '103', '104', '105', '106'].forEach((n, i) => { const cx = 110 + (i % 3) * 105, cy = 410 + Math.floor(i / 3) * 105; s += plu(`<circle cx="${cx}" cy="${cy}" r="6" fill="#B9A15F" ${o(3)}/>` + linea(`M${cx} ${cy}V${cy + 18}`, '#8A8F8A', 4) + r(cx - 18, cy + 18, 36, 62, '#7A2E22', `rx="8" ${o(4)}`)) + letra(n, { x: cx, y: cy + 56, tam: 17, mano: 'titulo', color: H, ancla: 'middle' }); });
  s += O.reloj({ x: 652, y: 190, s: .46, hora: '3:12' });
  // Mostrador
  s += tin(r(-60, 640, 1200, 64, '#1F2E2A', o(8)) + r(-60, 704, 1200, 1340, '#141F1D')) + linea('M-60 648H1140', '#4D7A70', 5, 'opacity=".7"');
  let v = ''; const a = azar(23); for (let i = 0; i < 30; i++) { const Y = 740 + a() * 1200, X = -60 + a() * 1100; v += `M${X} ${Y}C${X + 200} ${Y + 6} ${X + 380} ${Y - 8} ${X + 600} ${Y + 4}`; } s += linea(v, '#0D1614', 3, 'opacity=".7"');
  // La libreta de turno, con la lista pegada
  s += `<g transform="translate(445 930) rotate(-4) scale(.36) translate(-500 -650)">${libreta()}</g>`;
  // Timbre y tu teléfono
  s += plu(p('M690 858Q690 800 742 800Q794 800 794 858Z', '#A3966A', o(6)) + r(676, 856, 132, 18, '#3A3A30', `rx="6" ${o(5)}`) + `<circle cx="742" cy="796" r="8" fill="#C9BC8C" ${o(3)}/>` + linea('M708 830Q716 812 734 808', '#E0D6A8', 4, 'opacity=".7"'));
  s += `<g transform="translate(865 960) rotate(10) scale(.85)">${r(-62, -112, 124, 224, '#0A0D14', `rx="16" stroke="#2A3448" stroke-width="5"`)}${r(-52, -98, 104, 196, '#0E1626', 'rx="6"')}</g>`;
  s += O.lampara({ x: 470, y: 420, luz: '#D6EBDD', cono: 1 });
  return s;
}

// ---------- El teléfono y la cámara de tu entrada ----------
const FD = { n: '#050D09', o: '#0F2119', m: '#24402F', c: '#4F7A60', l: '#8FC2A0', b: '#C8F0D2' };
const cuerpoTel = (w = 560, h = 1000) => `M-26 -22Q-26 -52 4 -52H${w - 4}Q${w + 26} -52 ${w + 26} -22V${h + 22}Q${w + 26} ${h + 52} ${w - 4} ${h + 52}H4Q-26 ${h + 52} -26 ${h + 22}Z`;
const telMarco = () => g(60, 90, 1, `<path fill-rule="evenodd" d="${cuerpoTel()}M0 0V1000H560V0Z" fill="#0A0D14" stroke="#2A3448" stroke-width="6"/>` + r(230, -36, 100, 14, '#1B2230', 'rx="7"') + p('M0 0H280L60 1000H0Z', '#FFFFFF', 'opacity=".035"'));
const telAviso = () => g(60, 90, 1, r(0, 0, 560, 1000, '#0B1513') + halo(280, 640, 300, 360, '#2C5A4A', .5) + letra('3:14', { x: 280, y: 250, tam: 150, mano: 'subtitulo', color: H, ancla: 'middle' }) + letra('viernes', { x: 280, y: 312, tam: 40, mano: 'chat', color: '#8FB8A6', ancla: 'middle' })
  + r(24, 380, 512, 156, '#1C2E29', 'rx="26" stroke="#3E6A5C" stroke-width="2.5"') + r(46, 410, 66, 66, '#2E4A42', 'rx="16"') + `<circle cx="79" cy="443" r="17" fill="#0B1513" stroke="${FD.b}" stroke-width="5"/><circle cx="79" cy="443" r="6" fill="${FD.b}"/>`
  + letra('Cámara de entrada', { x: 130, y: 440, tam: 40, mano: 'subtitulo', color: H }) + letra('ahora', { x: 514, y: 436, tam: 28, mano: 'chat', color: '#8FB8A6', ancla: 'end' }) + letra('Hay alguien en tu puerta', { x: 130, y: 494, tam: 36, mano: 'chat', color: '#B9D3C8' })
  + `<circle cx="96" cy="930" r="34" fill="#16241F"/><circle cx="464" cy="930" r="34" fill="#16241F"/>` + r(200, 966, 160, 8, '#5E7F72', 'rx="4"'));
const telApp = () => g(60, 90, 1, r(0, 0, 560, 104, '#0B1513', 'opacity=".9"') + `<circle cx="38" cy="54" r="10" fill="${LUZ}"/>` + letra('Entrada · en vivo', { x: 62, y: 66, tam: 38, mano: 'subtitulo', color: H }) + r(0, 880, 560, 120, '#0B1513', 'opacity=".88"')
  + `<circle cx="140" cy="936" r="30" fill="#1C2E29" stroke="#3E6A5C" stroke-width="3"/><circle cx="280" cy="936" r="36" fill="#7A2E22"/><circle cx="420" cy="936" r="30" fill="#1C2E29" stroke="#3E6A5C" stroke-width="3"/>` + p('M128 924H138L150 914V958L138 948H128Z', H) + r(271, 922, 18, 28, H, 'rx="8"') + linea('M412 924V948M422 918V954M432 928V944', H, 4));
// La entrada de tu casa, vista por la cámara (verde de visión nocturna)
function feed() {
  let s = r(-60, -60, 1200, 2040, FD.o) + r(-60, -60, 1200, 1250, '#132A1F') + linea(Array.from({ length: 20 }, (_, i) => `M${-30 + i * 64} -60V1180`).join(''), '#163024', 20, 'opacity=".7"');
  s += p('M-60 -60L150 80V1180L-60 1420Z', '#0B1C14', o(6)) + p('M1140 -60L960 70V1180L1140 1380Z', '#0D1F16', o(6));
  s += tin(r(-60, 1180, 1200, 800, '#0E2018')) + linea([1180, 1262, 1366, 1500, 1680, 1910].map(y => `M-60 ${y}H1140`).join('') + [-700, -300, 100, 340, 540, 740, 980, 1380, 1780].map(X => `M${540 + (X - 540) * .3} 1180L${X} 1980`).join(''), '#05100A', 5, 'opacity=".8"');
  s += halo(540, 1300, 520, 200, FD.l, .3) + halo(820, 90, 300, 110, FD.b, .6) + plu(r(760, 40, 120, 40, FD.c, `rx="10" ${o(5)}`));
  s += tin(r(310, 268, 460, 918, FD.m, o(8))) + r(345, 300, 390, 882, '#020604');
  s += plu(p('M362 1196H718L766 1330H314Z', '#1A3326', o(5)) + linea('M350 1230H730M340 1262H740M330 1296H752', '#0F2119', 4));
  s += plu(r(232, 660, 40, 70, FD.c, `rx="6" ${o(4)}`) + r(244, 676, 16, 24, FD.l, 'rx="3"') + r(830, 1030, 230, 160, FD.m, o(5)) + linea('M840 1090H1050M840 1140H1050', FD.o, 6) + `<ellipse cx="890" cy="1080" rx="40" ry="14" fill="${FD.n}"/><ellipse cx="970" cy="1080" rx="40" ry="14" fill="${FD.n}"/>`);
  return s;
}
const feedHoja = () => tin(r(345, 300, 390, 882, '#2C4A38', o(6))) + plu(r(392, 360, 296, 380, '#24402F', o(4)) + r(392, 800, 296, 330, '#24402F', o(4)) + r(480, 420, 120, 64, '#A8D4B4', `rx="6" ${o(4)}`) + tintaFresca(['4B'], { x: 540, y: 470, tam: 50, mano: 'jefe', ancla: 'middle' }) + `<circle cx="540" cy="560" r="11" fill="${FD.n}" stroke="${FD.c}" stroke-width="4"/>` + linea('M350 302V1180', FD.l, 5, 'opacity=".5"'));
const feedManilla = () => plu(`<circle cx="0" cy="0" r="15" fill="${FD.c}" ${o(4)}/>` + p('M4 -9L-64 -10Q-76 -9 -76 0Q-76 10 -64 10L4 9Z', FD.l, o(4)) + `<circle cx="0" cy="34" r="5" fill="${FD.n}"/>`);
const FIG = { tr: '#0E2018', ch: '#1A3326', luz: '#3E6A50', piel: '#6C8E77', pelo: '#06110B' };
function figCuerpo() {
  const brazo = sx => { const m = v => sx ? 960 - v : v; const d = (q) => q.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, a, b) => `${m(+a)} ${b}`); return p(d('M335 890C305 940 300 1060 305 1150L360 1150C362 1060 360 960 352 900Z'), FIG.ch, o(5)) + p(d('M303 1108L362 1108L362 1134L303 1134Z'), FD.b, o(3)) + p(d('M306 1150C300 1190 312 1232 334 1238C354 1234 362 1198 360 1150Z'), FIG.piel, o(4)) + linea(d('M318 960C314 1020 314 1080 318 1100'), FIG.luz, 4, 'opacity=".6"'); };
  return plu(p('M405 1180L398 1470H462L470 1200Z', FIG.tr, o(5)) + p('M490 1200L498 1470H562L555 1180Z', FIG.tr, o(5)) + `<ellipse cx="428" cy="1478" rx="42" ry="16" fill="${FD.n}" ${o(4)}/><ellipse cx="532" cy="1478" rx="42" ry="16" fill="${FD.n}" ${o(4)}/>`
    + p('M452 820H508L512 878H448Z', FIG.piel, o(4)) + p('M335 880C380 860 580 860 625 880C640 960 640 1080 610 1200H350C320 1080 320 960 335 880Z', FIG.ch, o(6)) + p('M340 884C385 866 575 866 620 884L614 912C570 896 390 896 346 912Z', FIG.luz)
    + linea('M480 880V1195', K, 3, 'opacity=".5"') + linea('M350 1170H610', K, 4, 'opacity=".5"') + brazo(0) + brazo(1) + p('M438 866C460 884 500 884 522 866L530 888C500 904 460 904 430 888Z', mezcla(FIG.ch, FD.l, .3), o(4)));
}
const figCabeza = () => plu(`<ellipse cx="398" cy="772" rx="14" ry="26" fill="${FIG.piel}" ${o(4)}/><ellipse cx="562" cy="772" rx="14" ry="26" fill="${FIG.piel}" ${o(4)}/>` + p('M396 760C390 690 430 660 480 660C530 660 570 690 564 760C562 810 540 846 480 850C420 846 398 810 396 760Z', FIG.pelo, o(6)) + linea('M420 700C450 680 510 680 540 700M410 740C440 720 520 720 552 740', '#1E3A2A', 5, 'opacity=".8"') + linea('M432 834C450 842 510 842 528 834', FIG.piel, 4, 'opacity=".5"'));
const feedUI = () => letra('CÁM 1 · ENTRADA', { x: 96, y: 372, tam: 54, mano: 'terminal', color: FD.b }) + letra('03:14', { x: 900, y: 372, tam: 54, mano: 'terminal', color: FD.b, ancla: 'end' }) + `<circle cx="112" cy="418" r="11" fill="${FD.b}"/>` + letra('EN VIVO', { x: 134, y: 432, tam: 42, mano: 'terminal', color: FD.b })
  + linea('M70 330V290H130M910 290H850M70 1380V1420H130M910 1420H850', FD.b, 6, 'opacity=".8"') + linea('M850 290H910V330M910 1380V1420', FD.b, 6, 'opacity=".8"');

// ---------- Tu llave, y la placa de tu casa (mismo «4B», mismo sitio: así enlaza el final con el principio) ----------
const llave = () => plu(r(-212, -105, 380, 210, '#8C9590', `rx="34" ${o(7)}`) + `<circle cx="-182" cy="0" r="16" fill="${K}"/>` + r(-152, -82, 305, 164, PAPEL, `rx="16" ${o(4)}`) + p('M60 -82H153V82H90Z', '#A98F5C', 'opacity=".25"')
  + `<circle cx="-222" cy="-6" r="42" fill="none" stroke="${K}" stroke-width="15"/><circle cx="-222" cy="-6" r="42" fill="none" stroke="#8A8F8A" stroke-width="8"/>`
  + `<g transform="translate(-262 34) rotate(28) scale(1.25)"><circle cx="0" cy="26" r="27" fill="#B9A15F" ${o(5)}/><circle cx="0" cy="18" r="8" fill="${K}"/>${p('M-8 50H8V150L0 160L-8 150ZM8 104H24V116H8ZM8 126H20V138H8Z', '#B9A15F', o(4))}</g>`)
  + letra('4B', { x: 0, y: 48, tam: 160, mano: 'jefe', color: TINTA_H, semilla: 9, ancla: 'middle' });
function casaPlaca() {
  const a = azar(41), mad = mezcla('#5A4632', A.sombra, .45); let v = ''; for (let i = 0; i < 26; i++) { const X = -200 + a() * 400; v += `M${X} -300C${X + 8} -100 ${X - 8} 100 ${X + 4} 360`; }
  return tin(r(-200, -300, 400, 660, mad)) + linea(v, mezcla(mad, K, .45), 4, 'opacity=".7"') + plu(`<circle cx="0" cy="-250" r="24" fill="#8E8158" ${o(5)}/><circle cx="0" cy="-250" r="12" fill="#05090A"/>`)
    + plu(r(-178, -102, 356, 204, '#2E3532', `rx="20" ${o(7)}`) + r(-160, -84, 320, 168, '#CFC6AA', `rx="12" ${o(4)}`) + p('M60 -84H160V84H100Z', '#9E9478', 'opacity=".3"') + [[-142, -68], [142, -68], [-142, 68], [142, 68]].map(([X, Y]) => `<circle cx="${X}" cy="${Y}" r="7" fill="#4A4430"/>`).join(''))
    + tintaFresca(['4B'], { x: 0, y: 48, tam: 160, mano: 'jefe', ancla: 'middle' }) + p('M50 46L52 80A5 5 0 0 0 60 80L60 46Z', '#05070A');
}
const casaBrillo = () => letra('4B', { x: 0, y: 48, tam: 160, mano: 'jefe', pulso: 0, color: '#E8F6FF', ancla: 'middle' });

// ---------- Tus manos ----------
const lapiz = () => `<g transform="translate(30 -70) rotate(-17)">${p('M-11 0H11V-170H-11Z', '#9C8A55', o(5))}${p('M-3 0H11V-170H-3Z', '#7A6A3E')}${p('M-11 -170L0 -215L11 -170Z', '#D8C4A0', o(5))}${p('M-4 -200L0 -215L4 -200Z', '#20262B')}${r(-12, -6, 24, 26, '#8E8F86', o(4))}</g>`;

export function placas() {
  const S = [], add = (n, w, h, c, e = {}) => S.push({ n, w, h, c, ...e });
  // Pasillo
  add('pasillo6', 1200, 2040, pasillo6(), { ...cuadro, d: 1.4 });
  add('pasillo10', 1200, 2040, pasillo10(), { ...cuadro, d: 1.4 });
  NUEVAS.forEach((grupo, i) => { const B = grupo.map(cajaLado), x0 = Math.min(...B.map(b => b[0])), y0 = Math.min(...B.map(b => b[1])), x1 = Math.max(...B.map(b => b[2])), y1 = Math.max(...B.map(b => b[3])); add('pn' + (i + 1), Math.ceil(x1 - x0), Math.ceil(y1 - y0), plu(grupo.map(([X, z]) => puertaLado(X, z, '')).join('')), { ...recorte(Math.floor(x0), Math.floor(y0)), d: 1.4 }); });
  add('pn3', 160, 200, plu(puertaFondo(FIN10)), { ...recorte(460, 600), d: 1.4 });
  add('pasillo10-fondo', 320, 560, pasillo10Lleno(), { ...recorte(380, 420), d: 5 });
  // Recepción, libreta y lista
  add('recepcion', 1200, 2040, recepcion(), { ...cuadro, d: 1.3 });
  add('libreta', 1000, 1300, libreta(), { d: 2.2 });
  add('libreta-macro', 440, 300, libreta(), { ...recorte(400, 500), d: 5.5 });
  add('lib-brillo', 1000, 1300, brilloLib(), { d: 2.2 });
  add('mesa', 1200, 2040, mesa(), cuadro);
  // La décima puerta
  add('p10', 1200, 2040, puerta10(), { ...cuadro, d: 1.4 });
  add('p10-placa', 340, 530, puerta10(), { ...recorte(370, 430), d: 4 });
  add('p10-manilla', 400, 640, puerta10(), { ...recorte(540, 740), d: 3.4 });
  add('manilla10', 240, 230, manilla10(), { vx: -190, vy: -90, x: 190, y: 90, d: 3.4 });
  add('mirilla', 90, 90, mirilla(), { vx: -45, vy: -45, x: 45, y: 45, d: 3 });
  add('tinta4b', 180, 110, tinta4b(), { ...recorte(450, 630), d: 5 });
  add('tinta4b-brillo', 180, 110, tinta4b('#E8F6FF'), { ...recorte(450, 630), d: 5 });
  add('ojo', 1200, 2040, ojo(), { ...cuadro, d: 1.5 });
  // Teléfono y cámara
  add('tel-aviso', 680, 1180, telAviso() + telMarco(), { x: 340, y: 590, d: 1.8 });
  add('tel-marco', 680, 1180, telMarco(), { x: 340, y: 590, d: 1.8 });
  add('tel-app', 680, 1180, telApp(), { x: 340, y: 590, d: 1.8 });
  add('feed', 1200, 2040, feed(), { ...cuadro, d: 1.2 });
  add('feed-hoja', 420, 900, feedHoja(), { ...recorte(330, 290), d: 1.6 });
  add('feed-manilla', 110, 70, feedManilla(), { vx: -88, vy: -24, x: 88, y: 24, d: 2 });
  add('fig-cuerpo', 400, 720, figCuerpo(), { ...recorte(280, 800), d: 2.2 });
  add('fig-cabeza', 200, 230, figCabeza(), { vx: 380, vy: 640, x: 100, y: 210, d: 3.2 });
  add('feed-ui', 1080, 1920, feedUI());
  // Llave y placa de casa
  add('llave', 600, 430, llave(), { vx: -400, vy: -130, x: 400, y: 130, d: 3.4 });
  add('casa-placa', 400, 660, casaPlaca(), { vx: -200, vy: -300, x: 200, y: 300, d: 3.4 });
  add('casa-brillo', 400, 660, casaBrillo(), { vx: -200, vy: -300, x: 200, y: 300, d: 3.4 });
  // Tus manos (la manga del uniforme, con su franja clara)
  add('mano-llave', 860, 1260, mano('sostiene', { ...MANGA, x: 150, y: 270, s: 1.3, giro: -25, largo: 700 }), { vx: -160, vy: -110, x: 160, y: 110, d: 1.8, b: 2 });
  add('tu-lapiz', 460, 1000, g(230, 330, 1, mano('sostiene', { ...MANGA, largo: 640 }) + plu(lapiz())), { x: 197, y: 54, d: 1.8, b: 2 });
  add('tu-toca', 460, 1000, mano('toca', { ...MANGA, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 1.8, b: 2 });
  add('tu-palma', 460, 1000, mano('palma', { ...MANGA, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 1.8, b: 2 });
  add('tu-sostiene', 460, 1000, mano('sostiene', { ...MANGA, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 2, b: 2 });
  // El Copista (solo su sombra)
  add('copista', 460, 760, manoCopista({ x: 220, y: 450 }), { x: 220, y: 450, d: 1.4 });
  return S;
}

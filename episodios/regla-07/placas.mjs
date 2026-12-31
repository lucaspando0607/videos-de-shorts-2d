// Dibujos del episodio 7, hechos con el kit. Cada placa se dibuja una vez y se mueve en planos.js.
// La sala está dibujada en coordenadas del mundo (1080×1920 desde tu silla): las placas de la sala se ponen con D(n, 0, 0).
import { T, mezcla, p, linea, g, r, letra, halo, azar } from '../../estilo/kit/nucleo.mjs';
import { mano, manoCopista, boligrafo } from '../../estilo/kit/manos.mjs';
import * as O from '../../estilo/kit/objetos.mjs';
const A = T.ambientes.pantalla, K = T.marca.tinta, LUZ = A.luz;
const o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`, tin = c => `<g filter="url(#tinta)">${c}</g>`, plu = c => `<g filter="url(#pluma)">${c}</g>`;
const MANGA = { amb: 'pantalla', piel: 'trigena', manga: '#24324F', franja: '#5F7FB8' };
const MON = m => [350 + ((m - 1) % 3) * 220, [260, 470, 760][Math.floor((m - 1) / 3)]];   // marco de cada monitor (200×200)

// La lista: letra del encargado; la regla 3 la escribe El Copista
const REGLAS = [['No mires la', 'cámara siete.'], ['No abandones tu puesto', 'hasta el relevo.'], ['Si las cámaras pierden', 'señal, desbloquea la', 'puerta de servicio.']];
const nota = () => O.lista({ amb: 'neon', mano: 'jefe', x: 50, y: 40, w: 760, tam: 66, intrusa: 3, reglas: REGLAS });
// Máscara del brillo: la regla 3 en las mismas posiciones (tam 66: margen 62,7; renglón 73,92; la regla 3 empieza en y = 513,88)
const brillo3 = [['3.'], REGLAS[2]].map((L, i) => L.map((l, j) => letra(l, { x: i ? 175.4 : 112.7, y: 513.88 + j * 73.92, tam: 66, mano: 'jefe', pulso: 0, color: '#D9E9FF' })).join('')).join('');

// ---------- La sala de vigilancia ----------
function sala() {
  let s = r(-200, -200, 1400, 2200, '#0D1424');
  // Pared del fondo: paneles acústicos
  s += tin(Array.from({ length: 6 }, (_, i) => r(300 + i * 150, 190, 150, 790, i % 2 ? '#0F172A' : '#111A2F', 'stroke="#070B14" stroke-width="5"')).join(''));
  // Techo, bandeja de cables y tubo apagado
  s += tin(p('M-200 -200H1200V190H300Z', '#080C17') + linea('M300 190H1200', '#1E2B47', 6) + r(330, 118, 870, 28, '#18223A', o(5)) + r(560, 30, 330, 34, '#1A2540', o(5)) + r(578, 64, 294, 14, '#2A3858'));
  s += linea('M372 146C392 196 440 200 466 238M642 146C664 196 700 204 716 238M930 146C950 190 992 210 1008 238', K, 7);
  // Pared izquierda con la puerta de servicio (la hoja va aparte)
  s += tin(p('M-200 -200L300 190V1195L-200 1800Z', '#131D35', o(8)));
  s += linea('M300 190V1195', '#22304F', 9) + linea('M-200 1010L300 900', '#0C1324', 5, 'opacity=".7"');
  s += tin(p('M44 252L264 352V1300L44 1474Z', '#3A4C74', o(7)) + linea('M50 262L258 358V1296', '#6F8FC8', 4, 'opacity=".55"') + p('M70 290L240 380V1256L70 1427Z', '#010205', o(5)));
  s += tin(p('M108 196L206 236V268L108 230Z', '#1C2846', o(5)) + p('M120 212L194 242V254L120 225Z', '#5F7FB8', 'opacity=".5"'));   // luz de emergencia, apagada
  s += tin(p('M-160 520L-40 492V640L-160 676Z', '#1A2542', o(5)) + linea('M-140 560L-62 542M-140 590L-62 572M-140 620L-70 604', '#3A4E7A', 4));   // cartel de turnos
  // Bastidor con nueve monitores
  s += tin(r(326, 236, 708, 730, '#060A13', o(9)) + r(326, 236, 708, 22, '#1A2540', o(6)) + r(326, 742, 708, 18, '#1E2A46', o(5)));
  for (let m = 1; m <= 9; m++) {
    const [bx, by] = MON(m);
    s += tin(r(bx, by, 200, 200, '#1B2640', `rx="14" ${o(7)}`)) + r(bx + 12, by + 16, 176, 132, '#020409', `rx="6" ${o(5)}`) + r(bx + 16, by + 156, 168, 36, '#141D33', 'rx="6"');
    s += letra(`CAM ${m}`, { x: bx + 22, y: by + 184, tam: 28, mano: 'terminal', color: '#5F7FB8' }) + `<circle cx="${bx + 176}" cy="${by + 174}" r="6" fill="#0A0F1C" ${o(3)}/>`;
  }
  // Repisa bajo los monitores (ahí va la lista) y rejilla
  s += tin(r(300, 966, 780, 229, '#111A2D', o(7)) + linea('M850 1012H1040M850 1036H1040M850 1060H1040M850 1084H1040M850 1108H1040', '#080D18', 7));
  // Escritorio
  s += tin(p('M-200 1195H1200V2010H-200Z', '#0B1220', o(9)) + linea('M-200 1290H1200M-200 1450H1200M-200 1680H1200', '#0F1729', 4, 'opacity=".8"'));
  s += linea('M-200 1200H1200', '#2B3D63', 6);
  let teclas = ''; for (let j = 0; j < 4; j++) { const y = 1330 + j * 22, a = 432 - j * 9, b = 768 + j * 9; for (let q = a; q < b - 20; q += 30) teclas += `M${q} ${y}h20`; }
  s += tin(p('M420 1310H780L812 1428H388Z', '#18223A', o(6))) + linea(teclas, '#3A4E7A', 9);
  s += tin(p('M-150 1240L60 1226L84 1340L-140 1356Z', '#2C3B5E', o(6))) + linea('M-110 1262L30 1254M-108 1282L44 1274M-104 1302L20 1296', '#5F7FB8', 4, 'opacity=".7"');
  s += O.taza({ x: 1010, y: 1310, s: .5, color: '#3B4B70' });
  s += tin(linea('M-200 1560C40 1530 120 1600 300 1580', '#070B15', 8));
  return s;
}
// La hoja de la puerta, vista de lado. a: 0 cerrada … 1 abierta hacia fuera (se aleja de ti)
function hoja(a) {
  const fx = 240 - 168 * a, ft = 380 + 30 * a, fb = 1256 - 70 * a, top = u => 290 + (ft - 290) * u, bot = u => 1427 + (fb - 1427) * u, P = (u, v) => [70 + (fx - 70) * u, top(u) + (bot(u) - top(u)) * v];
  const q = (u0, u1, v0, v1) => { const [a1, b1] = P(u0, v0), [a2, b2] = P(u1, v0), [a3, b3] = P(u1, v1), [a4, b4] = P(u0, v1); return `M${a1} ${b1}L${a2} ${b2}L${a3} ${b3}L${a4} ${b4}Z`; };
  const color = mezcla('#35486F', '#111827', a * .6), [ox, oy] = P(.5, .16), [cx, cy] = P(.86, .44);
  let s = tin(p(`M70 290L${fx} ${ft}L${fx} ${fb}L70 1427Z`, color, o(6)) + p(q(.16, .84, .26, .47), mezcla(color, K, .3), o(4)) + p(q(.16, .84, .55, .9), mezcla(color, K, .3), o(4)));
  s += `<g transform="matrix(${(fx - 70) / 170} ${(ft - 290) / 170} 0 1 ${ox} ${oy})">${r(-58, -20, 116, 40, '#C9D3E2', o(4))}${letra('SERVICIO', { x: 0, y: 11, tam: 30, mano: 'titulo', color: K, ancla: 'middle' })}</g>`;
  s += plu(r(cx - 12, cy - 22, 22, 44, '#7F90AE', `rx="4" ${o(4)}`) + r(cx - 22, cy - 6, 18, 12, '#AFC0D8', o(3)));
  return s;
}

// ---------- Lo que ven las cámaras (azul, sin color) ----------
const C1 = '#0C1430', C2 = '#18264A', C3 = '#2A3F6E', C4 = '#5577B3', C5 = '#B4CCF2';
const CAMS = {
  pasillo: () => p('M0 0H400L250 105H150Z', '#0A1026') + p('M0 0L150 105V200L0 300Z', C2, o(4)) + p('M400 0L250 105V200L400 300Z', '#141F3D', o(4)) + p('M0 300L150 200H250L400 300Z', C3, o(4)) + r(150, 105, 100, 95, '#050916', o(4))
    + p('M30 64L96 112V232L30 266Z', '#0F1830', o(3)) + p('M370 64L304 112V232L370 266Z', '#0F1830', o(3)) + r(168, 36, 64, 12, C5, o(3)) + halo(200, 50, 110, 40, C5, .45) + p('M156 300L186 200H214L244 300Z', C4, 'opacity=".25"'),
  almacen: () => p('M0 0H400V300H0Z', '#0A1128') + p('M0 205H400V300H0Z', C3) + p('M0 40L150 110V212L0 282Z', C2, o(4)) + p('M400 40L250 110V212L400 282Z', '#14203E', o(4)) + r(150, 110, 100, 102, '#070C1C', o(3))
    + linea('M0 104L150 140M0 166L150 176M0 228L150 210M400 104L250 140M400 166L250 176M400 228L250 210', C4, 4) + [[20, 76], [60, 128], [24, 188], [96, 150], [330, 84], [290, 140], [350, 196]].map(([a, b]) => r(a, b, 34, 24, '#33497C', o(3))).join('')
    + linea('M150 300L196 212M250 300L204 212', C5, 3, 'opacity=".5"') + halo(200, 120, 100, 50, C5, .3),
  entrada: () => r(0, 0, 400, 300, '#101A36') + r(86, 36, 228, 232, '#050A18', o(5)) + r(98, 48, 98, 208, '#0A1430', o(3)) + r(204, 48, 98, 208, '#0A1430', o(3)) + linea('M110 70L150 200M216 70L250 180', C4, 3, 'opacity=".5"')
    + r(178, 140, 8, 40, C4) + r(214, 140, 8, 40, C4) + p('M60 300L120 262H280L340 300Z', C3, o(3)) + halo(200, 120, 120, 70, C4, .25),
  escalera: () => r(0, 0, 400, 300, C1) + Array.from({ length: 8 }, (_, i) => p(`M${40 + i * 40} ${280 - i * 30}H${400}V${300 - i * 30}H${40 + i * 40}Z`, i % 2 ? C2 : C3, o(3))).join('') + linea('M30 230L330 20', C5, 5) + linea('M60 250V210M150 186V146M240 122V82', C4, 4),
  parking: () => r(0, 0, 400, 300, C1) + p('M0 190H400V300H0Z', C2) + r(60, 40, 42, 220, C3, o(4)) + r(296, 40, 42, 220, C3, o(4)) + r(-10, 30, 420, 18, '#1E2D55', o(3)) + linea('M120 300L170 196M230 300L210 196M340 300L262 196', C5, 4, 'opacity=".55"') + halo(200, 40, 120, 30, C5, .35),
  muelle: () => r(0, 0, 400, 300, C1) + r(70, 50, 260, 190, C2, o(5)) + linea(Array.from({ length: 9 }, (_, i) => `M74 ${70 + i * 20}H326`).join(''), C3, 5) + p('M0 240H400V300H0Z', C3, o(3)) + r(40, 200, 20, 50, C4, o(3)) + r(340, 200, 20, 50, C4, o(3)) + halo(200, 30, 140, 30, C5, .3),
};
// Lo que muestra la siete: la sala desde arriba, junto a la puerta de servicio
function cenital(abierta) {
  let s = r(0, 0, 1440, 1080, '#27324D'), L = '';
  for (let i = -10; i <= 22; i++) L += `M${720 + (i - 6) * 112} 150L${720 + (i - 6) * 150} 1080`;
  for (const y of [228, 316, 418, 534, 664, 812, 980]) L += `M0 ${y}H1440`;
  s += tin(linea(L, '#1B2540', 5)) + halo(260, 380, 460, 260, LUZ, .18) + halo(760, 560, 420, 300, '#9DB8E6', .08);
  s += tin(r(-20, -20, 1480, 170, '#18213B', o(7)) + linea('M-20 150H1460', '#3A4E7A', 6) + r(1000, -20, 250, 176, '#22304F', o(7)) + r(1022, -20, 206, 170, abierta ? '#010205' : '#2B3B5E', o(5)));
  s += abierta ? tin(p('M1022 150L1074 66V-20H1022Z', '#1C2846', o(4))) : tin(r(1046, 10, 158, 52, '#22304F', o(3)) + r(1046, 80, 158, 52, '#22304F', o(3))) + `<circle cx="1206" cy="96" r="9" fill="#8FA2C8" ${o(3)}/>`;
  s += tin(p('M-20 150H380L430 470H-20Z', '#131C32', o(8)) + r(-20, 150, 400, 64, '#070B15', o(6)) + p('M60 300H300L318 380H50Z', '#1C2846', o(5)) + r(250, 220, 60, 46, '#C9B88A', o(3)));
  s += tin(linea('M430 320C520 350 480 450 590 470S700 520 690 600', '#0E1528', 9) + `<ellipse cx="150" cy="720" rx="72" ry="56" fill="#141D33" ${o(6)}/><ellipse cx="150" cy="712" rx="54" ry="40" fill="#070B15"/>`);
  s += linea('M520 820C580 830 640 812 700 826M1100 640C1160 660 1220 650 1280 664M300 940C360 930 420 950 470 944', '#1B2540', 6, 'opacity=".8"');
  return s;
}
// La figura: El Copista nunca se ve entero. Silueta larga, brazos demasiado largos. Origen en los pies.
const sombra = () => `<g fill="#05070A" stroke="#05070A" stroke-linecap="round" filter="url(#pluma)"><ellipse cx="0" cy="-600" rx="46" ry="62" stroke="none"/><path d="M-16 -550H16V-500H-16Z" stroke="none"/><path d="M-80 -520Q0 -560 80 -520L102 -260L86 120H-86L-102 -260Z" stroke="none"/>`
  + `<path d="M76 -505C120 -380 136 -230 150 -60" fill="none" stroke-width="34"/><path d="M150 -60L142 50M150 -60L164 48M150 -60L184 30M150 -60L198 0" fill="none" stroke-width="11"/><path d="M-76 -505C-112 -380 -120 -250 -126 -110" fill="none" stroke-width="32"/><path d="M-42 110L-50 300M42 110L48 300" fill="none" stroke-width="38"/></g>`;

export function placas() {
  const S = [], add = (n, w, h, c, e = {}) => S.push({ n, w, h, c, ...e });
  // Papel y tinta
  add('lista', 860, 780, nota(), { d: 2 });
  add('brillo3', 860, 780, brillo3, { d: 2 });
  // Sala: entera, y recortes con más densidad para los acercamientos (bastidor y puerta)
  const sl = sala();
  add('sala', 1400, 2200, sl, { x: 200, y: 200, vx: -200, vy: -200, d: 1.2 });
  add('sala-m', 720, 1000, sl, { x: -320, y: -240, vx: 320, vy: 240, d: 3 });
  add('sala-p', 600, 1200, sl, { x: 150, y: -200, vx: -150, vy: 200, d: 2.6 });
  [0, .06, .12, .2, .29, .38].forEach((a, i) => add('hoja-' + i, 320, 1220, hoja(a), { x: 0, y: -260, vy: 260, d: 2.4 }));
  add('hoja-ab', 320, 1220, hoja(.8), { x: 0, y: -260, vy: 260, d: 2.4 });
  for (const [n, h] of [['0259', '02:59:00'], ['0259b', '02:59:31'], ['0259c', '02:59:52'], ['0300', '03:00:00']]) add('reloj-' + n, 640, 180, O.reloj({ x: 34, y: 34, hora: h, color: LUZ }), { d: 2.6 });
  // Cámaras
  for (const [n, f] of Object.entries(CAMS)) add('cam-' + n, 400, 300, tin(f()), { x: 200, y: 150, d: 2.6 });
  add('cenital', 1440, 1080, cenital(1), { d: 1.4 });
  add('cenital-c', 1440, 1080, cenital(0), { d: 1.4 });
  add('sombra', 460, 1020, g(230, 690, 1, sombra()), { x: 230, y: 690, d: 1.6 });
  // Puerta de servicio de frente, con su cerrojo (plano 11)
  let pf = r(-60, -60, 1200, 2040, '#0F1729') + tin(r(-80, -80, 840, 2140, '#26365C', o(10)) + r(60, 220, 560, 600, '#1F2D50', o(8)) + r(60, 1000, 560, 760, '#1F2D50', o(8)) + r(760, -80, 120, 2140, '#1B2747', o(9)) + r(880, -80, 300, 2140, '#111A2F'));
  pf += r(744, -80, 16, 2140, '#010205') + linea('M120 300L300 280M90 1500L220 1560M400 1300L520 1290', '#33467A', 4, 'opacity=".6"');
  pf += g(340, 470, 1, `<g transform="rotate(-1.5)">${r(-176, -60, 352, 120, '#D3DCEA', o(7))}${letra('SERVICIO', { x: 0, y: 32, tam: 86, mano: 'titulo', color: K, ancla: 'middle' })}</g>`);
  pf += plu(r(440, 790, 300, 120, '#6C7C99', `rx="14" ${o(7)}`) + r(780, 790, 92, 120, '#6C7C99', `rx="10" ${o(7)}`) + r(796, 826, 60, 48, '#05070A', 'rx="6"') + [[462, 810], [462, 890], [718, 810], [718, 890], [826, 806], [826, 894]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="8" fill="#39465E" ${o(3)}/>`).join(''));
  pf += plu(p('M650 1150C650 1124 624 1122 598 1126L420 1138C396 1142 392 1172 416 1178L606 1188C636 1190 650 1178 650 1150Z', '#AFBBD0', o(7)) + r(620, 1080, 70, 160, '#6C7C99', `rx="14" ${o(7)}`));
  add('puerta-frente', 1200, 2040, pf, { x: 60, y: 60, vx: -60, vy: -60, d: 1.5 });
  add('pestillo', 360, 140, plu(r(10, 50, 330, 50, '#C3CFDF', `rx="20" ${o(7)}`) + r(10, 80, 330, 18, '#7F90AE', 'rx="9"') + r(62, 4, 40, 76, '#C3CFDF', `rx="14" ${o(7)}`)), { x: 10, y: 75, d: 2 });
  add('cerrojo-guias', 1200, 2040, plu(r(476, 820, 54, 70, '#55647F', `rx="8" ${o(6)}`) + r(670, 820, 54, 70, '#55647F', `rx="8" ${o(6)}`)), { x: 60, y: 60, vx: -60, vy: -60, d: 1.5 });
  // Utilería
  add('linterna', 330, 124, plu(r(8, 46, 18, 32, '#141B2A', `rx="5" ${o(5)}`) + r(22, 40, 210, 44, '#1D2538', `rx="10" ${o(6)}`) + linea('M60 46V78M80 46V78M100 46V78M120 46V78', '#0B1020', 5) + r(150, 32, 32, 14, '#5F7FB8', `rx="4" ${o(3)}`) + p('M228 36L300 16V108L228 88Z', '#2A3550', o(6)) + `<ellipse cx="300" cy="62" rx="12" ry="46" fill="#E4EEFF" ${o(5)}/>`), { x: 160, y: 62, d: 2.4 });
  add('radio', 170, 310, plu(r(98, 10, 18, 100, '#141B2A', `rx="8" ${o(5)}`) + r(30, 90, 110, 210, '#1C2436', `rx="18" ${o(7)}`) + r(48, 112, 74, 40, LUZ, `rx="5" ${o(4)}`) + linea('M50 180H120M50 200H120M50 220H120M50 240H120', '#0A0F1A', 6) + `<circle cx="56" cy="78" r="13" fill="#2A3550" ${o(4)}/>` + r(136, 140, 12, 50, '#2A3550', o(3))), { x: 85, y: 200, d: 2.2 });
  // Tus manos: vivas (línea viva) y tendidas en el suelo (quietas, sin línea viva)
  for (const q of ['relajada', 'toca', 'sostiene']) add('tu-' + q, 460, 1000, mano(q, { ...MANGA, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 1.8, b: 2 });
  add('tu-tendida', 460, 1300, mano('relajada', { ...MANGA, x: 230, y: 330, largo: 900 }), { x: 230, y: 330, d: 1.6 });
  // El Copista
  add('copista', 460, 760, manoCopista({ x: 220, y: 450 }), { x: 220, y: 450, d: 1.8, b: 2 });
  add('boli', 120, 340, boligrafo({ x: 60, y: 215 }), { x: 60, y: 215, d: 2 });
  add('capu', 60, 150, g(30, 8, 1, plu(p('M-16 0H16V118Q16 132 0 132Q-16 132 -16 118Z', '#101A20', o(6)) + r(14, 10, 10, 80, '#101A20', o(4)) + linea('M-6 12V108', '#8FA9B5', 3))), { x: 30, y: 8, d: 2.4 });
  return S;
}

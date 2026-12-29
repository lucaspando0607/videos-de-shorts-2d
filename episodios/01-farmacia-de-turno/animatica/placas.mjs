// Dibujos del episodio, hechos con el kit. Cada placa se dibuja una vez y se mueve en planos.js.
import { T, mezcla, p, linea, g, r, letra, halo, tintaFresca, punto, azar } from '../../../estilo/kit/nucleo.mjs';
import { persona, REPARTO } from '../../../estilo/kit/personajes.mjs';
import { mano, manoCopista, boligrafo } from '../../../estilo/kit/manos.mjs';
import * as O from '../../../estilo/kit/objetos.mjs';
const A = T.ambientes.neon, K = T.marca.tinta, H = T.marca.hueso, UNI = '#1F4A3A';
const o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`, tin = c => `<g filter="url(#tinta)">${c}</g>`;
const MANGA = { amb: 'neon', piel: 'trigena', manga: UNI, franja: H };

export const PUNTO = { x: 521, y: 731 }, PUNTO4 = { x: 698, y: 376 };   // puntos finales de las reglas 3 y 4
const nota = () => O.lista({ x: 50, y: 40, w: 760, tam: 66, intrusa: 3, reglas: [['Después de las 12,', 'no abras la puerta.'], ['Si golpean el vidrio,', 'no respondas.', 'Aunque supliquen.'], ['A las 3:00, apaga la luz', 'y enciérrate', 'en el depósito']] }) + punto(PUNTO.x, PUNTO.y, 8.5);
const regla4 = () => tintaFresca(['4.'], { x: 60, y: 200, tam: 150, mano: 'jefe', inter: 1.2 }) + tintaFresca(['No te des', 'la vuelta'], { x: 190, y: 200, tam: 150, mano: 'jefe', inter: 1.28 }) + punto(PUNTO4.x, PUNTO4.y, 17, 0);

const azulejos = (x0, y0, w, h, n, m, c1, c2) => { const a = azar(12); let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) s += r(x0 + i * w / n, y0 + j * h / m, w / n, h / m, mezcla(c1, c2, a() * .6), `stroke="${K}" stroke-width="3" stroke-opacity=".5"`); return s; };

function pies() {
  const piel = mezcla('#C99068', A.luz, .16), som = mezcla('#C99068', A.sombra, .62), uso = `stroke="${K}" stroke-width="7" stroke-linejoin="round"`;
  const pie = f => { // de frente: tobillo arriba, dedos abajo
    const D = [[-52, 262, 25], [-20, 276, 18], [8, 276, 17], [33, 268, 16], [55, 254, 14]];
    return g(0, 0, [f, 1], p('M-40 -60C-46 40 -50 90 -72 176C-92 246 -84 282 -40 284C20 292 66 286 74 252C78 214 52 160 44 100C38 50 40 0 42 -60Z', piel, uso) + p('M42 -60C40 0 38 50 44 100C52 160 78 214 74 252C70 276 50 284 26 286C40 220 14 130 14 -60Z', som)
      + D.map(([x, y, q]) => `<ellipse cx="${x}" cy="${y}" rx="${q}" ry="${q * 1.25}" fill="${x > 20 ? som : piel}" stroke="${K}" stroke-width="5.5"/><ellipse cx="${x}" cy="${y + q * .5}" rx="${q * .5}" ry="${q * .42}" fill="${mezcla(piel, '#FFFFFF', .3)}" stroke="${K}" stroke-width="2.5"/>`).join('') + linea('M-34 120C-26 150 -34 190 -46 220M-6 130C-4 170 -10 200 -16 228M18 130C24 170 22 196 20 226', som, 5, 'opacity=".8"') + linea('M-30 60Q-20 74 -26 92', K, 4, 'opacity=".5"')
      + p('M-66 180C-40 200 -30 176 -8 196C-30 214 -52 214 -72 204Z', '#1A2320', 'opacity=".45"')); };
  const bajo = f => g(0, 0, [f, 1], p('M-104 -1100H96L74 -18C40 -2 -40 -4 -78 -18Z', UNI, uso) + p('M96 -1100L74 -18C54 -8 36 -6 20 -5L40 -1100Z', mezcla(UNI, K, .5)) + linea('M-60 -300C-40 -200 -56 -120 -48 -40M10 -340C0 -240 14 -160 4 -60', K, 4, 'opacity=".5"') + linea('M-92 -900L-72 -60', mezcla(UNI, A.luz, .6), 5, 'opacity=".6"') + p('M-78 -18C-70 0 -58 -6 -50 6C-36 -8 -20 8 -4 -4C14 8 40 -8 74 -18L72 -34C30 -20 -40 -20 -78 -34Z', mezcla(UNI, K, .3)));
  return `<g filter="url(#pluma)">${g(-128, 0, 1, pie(1) + bajo(1))}${g(128, 10, 1, pie(-1) + bajo(-1))}</g>`;
}
const cristal = 'M170 400H910V1180H170Z';

export function placas() {
  const S = [], add = (n, w, h, c, e = {}) => S.push({ n, w, h, c, ...e });
  // Papel y tinta
  add('nota', 860, 880, nota(), { d: 1.9 });
  add('nota-macro', 180, 180, nota(), { d: 9, vx: PUNTO.x - 90, vy: PUNTO.y - 90 });
  add('nota-ultra', 60, 60, nota(), { d: 30, vx: PUNTO.x - 30, vy: PUNTO.y - 30 });
  add('brillo3', 860, 880, [['3.'], ['A las 3:00, apaga la luz', 'y enciérrate', 'en el depósito']].map((L, i) => L.map((l, j) => letra(l, { x: i ? 175.4 : 112.7, y: 587.8 + j * 73.92, tam: 66, mano: 'jefe', pulso: 0, color: '#E8F6FF' })).join('')).join(''), { d: 1.9 });
  add('regla4', 900, 520, regla4(), { d: 1.6 });
  add('regla4-macro', 300, 300, regla4(), { d: 6, vx: PUNTO4.x - 150, vy: PUNTO4.y - 150 });
  add('regla4-ultra', 120, 120, regla4(), { d: 15, vx: PUNTO4.x - 60, vy: PUNTO4.y - 60 });
  // Farmacia
  let calle = r(0, 0, 1080, 1400, '#0B1F1C') + halo(300, 470, 420, 360, A.luz, .6) + tin(Array.from({ length: 24 }, (_, i) => r(-20, 200 + i * 34, 1120, 26, i % 2 ? '#1A4038' : '#16362F')).join('') + r(-20, 1010, 1120, 420, '#0A1A18') + linea('M-20 1012H1100', '#2F6B58', 6));
  calle += halo(250, 560, 300, 420, A.luz, .32) + p('M60 1040H560L820 1400H-160Z', A.luz, 'opacity=".2"') + tin(linea('M180 1090H420M80 1160H520M240 1230H470M20 1310H600', A.luz, 6, 'opacity=".35"'));
  add('calle', 1080, 1400, calle);
  let pared = `<path fill-rule="evenodd" d="M-60 -60H1140V1300H-60ZM170 400V1180H910V400Z" fill="${mezcla(A.sombra, A.medio, .12)}"/>` + tin(`<path fill-rule="evenodd" d="M110 340H970V1250H110ZM170 400V1180H910V400Z" fill="#22383B" ${o(9)}/>` + linea('M118 350H962', '#3F6A66', 5, 'opacity=".7"'));
  pared += linea('M0 120H1080M0 238H1080', K, 4, 'opacity=".35"') + O.cajas(-10, 420, 110, 150, A, 3) + O.cajas(-10, 640, 110, 150, A, 7) + O.cajas(-10, 860, 110, 150, A, 5) + O.cajas(980, 420, 120, 150, A, 9) + O.cajas(980, 640, 120, 150, A, 2) + O.cajas(980, 860, 120, 150, A, 13);
  pared += p(cristal, 'none', o(12)) + tin(r(164, 1098, 752, 88, '#0B1416', o(8)) + linea(Array.from({ length: 13 }, (_, i) => `M${204 + i * 56} 1106v72`).join(''), '#4C6A68', 9));
  pared += tin(r(250, 40, 580, 46, '#2B3A40', o(7)) + r(270, 86, 540, 26, '#DDF3EA', o(5)));   // tubo fluorescente
  add('pared', 1200, 1360, pared, { x: 60, y: 60, vx: -60, vy: -60, d: 1.25 });
  add('mostrador', 1200, 760, tin(p('M-60 1250H1140V2000H-60Z', '#12201F', o(10)) + p('M-60 1250H1140V1292H-60Z', '#2F5650') + p('M170 1292H900L1010 2000H60Z', A.luz, 'opacity=".08"')), { x: 60, y: -1240, vx: -60, vy: 1240 });
  for (const h of ['2:58', '2:59', '3:00']) add('reloj-' + h.replace(':', ''), 420, 240, O.reloj({ x: 50, y: 50, hora: h }), { x: 210, y: 104, d: 2.6 });
  // La mujer
  const mj = (n, e) => add(n, 720, 960, persona({ ...REPARTO['mujer-farmacia'], amb: 'neon', x: 360, y: 290, ...e }), { x: 360, y: 290, d: 1.9, b: 2 });
  mj('m-triste', { mirada: [9, -4], ojos: 'abiertos' }); mj('m-habla', { mirada: [9, -4], boca: 'habla', ojos: 'abiertos' }); mj('m-grito', { mirada: [10, -5], boca: 'grito', ojos: 'alerta' }); mj('m-alerta', { mirada: [11, -6], boca: 'grito', ojos: 'alerta' }); mj('m-cierra', { boca: 'habla', ojos: 'cerrados' }); mj('m-cierra-t', { boca: 'triste', ojos: 'cerrados' });
  add('palma', 460, 800, mano('palma', { ...MANGA, x: 230, y: 300, largo: 470 }), { x: 230, y: 300, d: 1.8, b: 2 });
  add('senala', 460, 860, mano('senala', { ...MANGA, x: 230, y: 340, largo: 500 }), { x: 230, y: 340, d: 2, b: 2 });
  add('pies', 640, 1460, g(320, 1120, 1, pies()), { x: 320, y: 1120, d: 1.4, b: 2 });
  let acera = r(0, 0, 1200, 1300, '#0C1D1B') + tin(p('M0 0H1200V330H0Z', '#122B27') + p('M0 330H1200V372H0Z', '#2A5A4C') + linea('M0 520H1200M0 760H1200M0 1060H1200M300 372L190 1300M640 372L650 1300M980 372L1120 1300', '#071210', 7)) + halo(420, 760, 420, 240, A.luz, .3);
  acera += `<ellipse cx="600" cy="800" rx="470" ry="120" fill="#173F35" stroke="#3FA377" stroke-width="5" stroke-opacity=".6"/>` + tin(linea('M300 780H560M420 830H820M640 760H900M520 870H700', A.luz, 7, 'opacity=".5"'));
  add('acera', 1200, 1300, acera);
  // Tus manos
  for (const [n, q] of [['relajada', 'relajada'], ['toca', 'toca']]) add('tu-' + n, 460, 1000, mano(q, { ...MANGA, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 1.7, b: 2 });
  add('tu-sostiene', 460, 1000, mano('sostiene', { ...MANGA, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 2.2, b: 2 });
  // Puerta de la calle, cerrojo
  let pc = r(0, 0, 1200, 2000, '#16302E') + tin(r(-20, -20, 760, 2040, '#2C4A4C', o(10)) + r(90, 130, 480, 860, '#0F2A26', o(12)) + r(740, -20, 90, 2040, '#1B2F31', o(10)) + r(830, -20, 400, 2040, '#14242A') + r(90, 1230, 480, 560, mezcla('#2C4A4C', K, .25), o(8))) + `<clipPath id="pv"><rect x="96" y="136" width="468" height="848"/></clipPath><g clip-path="url(#pv)">${halo(240, 420, 260, 340, A.luz, .75)}${tin(linea('M96 760H564M96 830H564M96 900H564', '#1C4A3E', 14))}</g>` + p('M96 136H300L120 984H96Z', '#fff', 'opacity=".06"') + linea('M10 0V2000', '#5E8F86', 6, 'opacity=".6"');
  pc += g(330, 350, 1, `<g transform="rotate(-3)">${linea('M-120 -70L0 -150L120 -70', K, 5)}${r(-170, -70, 340, 130, H, o(7))}${letra('CERRADO', { x: 0, y: 26, tam: 92, mano: 'titulo', color: '#7A2E22', ancla: 'middle' })}</g>`);
  add('puerta-calle', 1200, 2000, pc);
  add('cerrojo', 520, 300, `<g filter="url(#pluma)">${r(20, 70, 250, 160, '#6F7F7E', `rx="16" ${o(8)}`)}${r(360, 60, 120, 180, '#5C6B6B', `rx="12" ${o(8)}`)}${r(110, 118, 330, 64, '#C3CFC9', `rx="22" ${o(7)}`)}${r(110, 154, 330, 26, '#7F918C', 'rx="12"')}${r(160, 60, 40, 84, '#C3CFC9', `rx="14" ${o(7)}`)}${[[44, 94], [44, 206], [246, 94], [246, 206], [456, 84], [456, 216]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#39474A" ${o(4)}/>`).join('')}</g>`, { x: 260, y: 150, d: 1.8 });
  add('manija', 420, 300, `<g filter="url(#pluma)">${r(270, 30, 90, 240, '#6F7F7E', `rx="18" ${o(8)}`)}${p('M330 120C330 90 300 88 270 92L70 104C44 108 40 142 66 148L280 160C312 162 330 150 330 120Z', '#C3CFC9', o(8))}${p('M72 134L286 144C310 144 326 138 330 122C330 150 312 162 280 160L66 148C56 146 60 134 72 134Z', '#7F918C')}<circle cx="315" cy="215" r="17" fill="#1B2529" ${o(5)}/></g>`, { x: 315, y: 125, d: 1.8 });
  // Pasillo y depósito
  const fuga = (x, y) => `${x} ${y}`; let ps = r(0, 0, 1080, 1920, '#0E1B1D') + tin(p('M0 0L330 560V1230L0 1920Z', '#1D3436') + p('M1080 0L750 560V1230L1080 1920Z', '#152A2C') + p('M0 0H1080L750 560H330Z', '#0D1719') + p('M0 1920L330 1230H750L1080 1920Z', '#122220') + r(330, 560, 420, 670, '#223B3D', o(6)));
  let lin = ''; for (let i = 1; i < 6; i++) { const u = i / 6; lin += `M${330 + 420 * u} 1230L${1080 * u * 1.4 - 216} 1920`; } for (const v of [1262, 1312, 1390, 1510, 1690]) { const q = (v - 1230) / 690; lin += `M${330 - 330 * q} ${v}H${750 + 330 * q}`; } ps += linea(lin, '#274A45', 5) + linea('M330 560L0 0M750 560L1080 0M330 1230L0 1920M750 1230L1080 1920', K, 8);
  for (const [a, b] of [[.18, .3], [.42, .58]]) { const X = q => 330 * (1 - q), Yt = q => 560 - 560 * q, Yb = q => 1230 + 690 * q; ps += tin(p(`M${X(a)} ${Yt(a) + 170 * (1 + a)}L${X(b)} ${Yt(b) + 170 * (1 + b)}V${Yb(b) - 260 * (1 + b)}L${X(a)} ${Yb(a) - 260 * (1 + a)}Z`, '#152A2B', o(6))); }
  add('pasillo', 1080, 1920, ps, { d: 1.4 });
  add('puerta-dep', 420, 760, O.puerta({ x: 60, y: 50, w: 300, h: 640, abierta: .2, color: '#33585A' }) + g(230, 170, 1, r(-66, -26, 140, 56, H, o(5)) + letra('DEPÓSITO', { x: 4, y: 16, tam: 40, mano: 'titulo', color: K, ancla: 'middle' })), { x: 210, y: 690, d: 2 });
  add('puerta-dep2', 420, 760, O.puerta({ x: 60, y: 50, w: 300, h: 640, abierta: .42, color: '#33585A' }), { x: 210, y: 690, d: 2 });
  add('zapatos', 260, 240, O.zapatos({ x: 40, y: 110, color: '#27343A' }), { x: 130, y: 190, d: 2.4 });
  add('hoja', 1100, 2100, tin(r(20, 0, 1060, 2100, '#0B1517', o(12)) + r(150, 180, 800, 700, '#0E1D1F', o(8)) + r(150, 1080, 800, 800, '#0E1D1F', o(8)) + r(20, 0, 26, 2100, '#1B3A36')), { d: 1 });
  add('inter-si', 300, 380, O.interruptor({ x: 150, y: 190, s: 1.7, encendido: true }), { x: 150, y: 190, d: 1.8 }); add('inter-no', 300, 380, O.interruptor({ x: 150, y: 190, s: 1.7, encendido: false }), { x: 150, y: 190, d: 1.8 });
  add('azulejo', 1200, 2040, azulejos(0, 0, 1200, 2040, 5, 8, '#1C3335', '#26474A') + p('M0 0H1200V2040H0Z', A.luz, 'opacity=".03"'), { x: 60, y: 60 });
  let ds = r(0, 0, 1200, 2040, '#20292C') + tin(linea('M0 1500H1200', '#0C1214', 12) + r(0, 1506, 1200, 540, '#12191B') + [330, 610, 890, 1170].map((y, i) => r(-10, y, 250, 22, '#3B4A4F', o(5)) + O.cajas(4, y - 130, 215, 130, A, 20 + i) + r(980, y, 240, 22, '#3B4A4F', o(5)) + O.cajas(996, y - 130, 200, 130, A, 40 + i)).join('') + r(214, 160, 26, 1400, '#2B383C', o(5)) + r(976, 160, 26, 1400, '#2B383C', o(5)));
  ds += linea('M420 260C430 420 412 600 424 760M760 180C752 380 770 520 758 700', '#161E20', 4, 'opacity=".5"');
  add('deposito', 1200, 2040, ds, { x: 60, y: 60 });
  // Teléfono
  const tel = msgs => O.telefono({ x: 60, y: 90, w: 560, h: 1000, titulo: 'Jefe', sub: 'en línea', hora: '3:01', msgs }) + `<circle cx="122" cy="156" r="37" fill="#31507F"/><g fill="#A9C7F5"><circle cx="122" cy="146" r="13"/><path d="M98 180Q98 162 122 162Q146 162 146 180Z"/></g>`;
  add('tel-0', 680, 1180, tel([]), { x: 340, y: 590, d: 1.8 });
  add('tel-1', 680, 1180, tel([{ texto: ['¿Todo bien?'] }]), { x: 340, y: 590, d: 1.8 });
  add('tel-2', 680, 1180, tel([{ texto: ['¿Todo bien?'] }, { texto: ['Acuérdate de mis', 'dos reglas.'] }]), { x: 340, y: 590, d: 2.6 });
  // El Copista
  add('copista', 460, 760, manoCopista({ x: 220, y: 450 }), { x: 220, y: 450, d: 1.8 });
  add('boli', 120, 340, boligrafo({ x: 60, y: 215 }), { x: 60, y: 215, d: 1.6 });
  // Acabado de papel impreso, igual que en el kit
  add('manchas', 1080, 1920, `<rect width="1080" height="1920" filter="url(#manchas)"/>`); add('grano', 1080, 1920, `<rect width="1080" height="1920" filter="url(#ruido)"/>`, { b: 4 });
  return S;
}

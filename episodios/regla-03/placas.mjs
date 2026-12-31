// Dibujos de «Película de tu muerte», hechos con el kit. Ambiente Pantalla: la única luz de color es el azul de la proyección.
// Cada placa se dibuja una vez y se mueve en planos.js. Las coordenadas de la cabina, la sala y la película se comparten con planos.js.
import { T, mezcla, p, linea, g, r, letra, halo, punto, azar } from '../../estilo/kit/nucleo.mjs';
import { figura } from '../../estilo/kit/personajes.mjs';
import { mano, manoCopista } from '../../estilo/kit/manos.mjs';
import * as O from '../../estilo/kit/objetos.mjs';
const A = T.ambientes.pantalla, K = T.marca.tinta, H = T.marca.hueso, CHAQ = '#5B4A3A', PIEL = '#9A6243';
const o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`, tin = c => `<g filter="url(#tinta)">${c}</g>`, plu = c => `<g filter="url(#pluma)">${c}</g>`;
const MANGA = { amb: 'pantalla', piel: 'morena', manga: CHAQ };
const RIM = mezcla(A.luz, '#FFFFFF', .3);

// La lista: papel con cinta junto al proyector, letra «jefe». La 2 la escribió El Copista.
const REGLAS = [['No entres a la sala', 'durante la función.'], ['Si apareces en pantalla,', 'pausa la película'], ['Al terminar,', 'enciende las luces.']];
export const PUNTO = { x: 586, y: 402 };                                   // punto final de la regla 2 (planos.js lo repite)
const lista = (e = {}) => O.lista({ amb: 'neon', w: 760, tam: 66, intrusa: 2, reglas: REGLAS, ...e });
const nota = () => lista({ x: 50, y: 40 }) + punto(PUNTO.x, PUNTO.y, 8.5);

const tablas = (x0, y0, w, h, n, c1, c2, sem = 3) => { const a = azar(sem); let s = ''; for (let i = 0; i < n; i++) s += r((x0 + i * w / n).toFixed(1), y0, (w / n + 1).toFixed(1), h, mezcla(c1, c2, a()), `stroke="${K}" stroke-width="3" stroke-opacity=".55"`); return s; };

// Cabina: ventana a la sala, reloj y lista. Mismas medidas en planos.js
const WX = 360, WY = 470, WW = 480, WH = 380;
// Sala: pantalla. Mismas medidas en planos.js
const SX = 90, SY = 330, SW = 900, SH = SW * 608 / 1080;

function espalda() { // «tú», de espaldas, en la película: sin rostro
  const ch = mezcla(CHAQ, K, .42), chs = mezcla(CHAQ, A.sombra, .62), pelo = '#15110F', pso = mezcla(PIEL, A.sombra, .66), piel = mezcla(PIEL, A.luz, .16);
  return plu(p('M-150 -340C-182 -320 -198 -260 -202 -180L-212 0H212L202 -180C198 -260 182 -320 150 -340C100 -372 -100 -372 -150 -340Z', ch, o(7))
    + p('M58 -360C120 -352 168 -332 180 -300C196 -252 202 -180 212 0H92C112 -100 102 -250 58 -360Z', chs)
    + linea('M-172 -296C-196 -200 -200 -120 -194 -20M172 -296C196 -200 200 -120 194 -20M0 -330V-10', K, 5, 'opacity=".5"')
    + p('M-44 -424L-48 -356C-22 -344 22 -344 48 -356L44 -424Z', pso, o(6))
    + p('M-78 -372C-44 -350 44 -350 78 -372L66 -338C34 -324 -34 -324 -66 -338Z', mezcla(CHAQ, K, .35), o(5))
    + `<ellipse cx="-70" cy="-470" rx="13" ry="23" fill="${piel}" ${o(5)}/><ellipse cx="70" cy="-470" rx="13" ry="23" fill="${pso}" ${o(5)}/>`
    + `<ellipse cx="0" cy="-482" rx="72" ry="84" fill="${pelo}" ${o(7)}/>` + linea('M-44 -540C-20 -558 20 -558 44 -540M-60 -500C-30 -522 30 -522 60 -500M-54 -440C-24 -426 24 -426 54 -440', mezcla(pelo, A.luz, .45), 4, 'opacity=".7"')
    + linea('M-200 -190C-196 -270 -180 -318 -150 -340M-66 -548C-50 -560 -30 -566 -12 -566', RIM, 6, 'opacity=".75"'));
}
function caido() { // tu cuerpo en el suelo de la cabina, boca abajo: sin rostro
  const ch = mezcla(CHAQ, K, .42), chs = mezcla(CHAQ, A.sombra, .6), pan = '#1E2433', pelo = '#15110F', piel = mezcla(PIEL, A.luz, .16);
  return plu(p('M40 -46C150 -60 270 -52 330 -36L338 14C270 30 150 34 40 26Z', pan, o(6)) + p('M60 -6C160 0 250 22 320 52L310 86C240 62 150 42 50 34Z', mezcla(pan, K, .3), o(6))
    + p('M318 -42L374 -48C386 -30 386 0 374 16L330 16Z', '#10141E', o(5)) + p('M304 48L356 66C362 84 352 100 336 100L298 84Z', '#10141E', o(5))
    + p('M-210 -64C-130 -96 10 -92 70 -60C88 -30 88 22 70 42C10 62 -130 58 -210 30C-232 0 -232 -36 -210 -64Z', ch, o(7)) + p('M-200 18C-130 44 10 50 70 36L76 12C10 28 -120 24 -206 0Z', chs)
    + linea('M-170 -58C-240 -78 -300 -88 -350 -80', K, 50) + linea('M-170 -58C-240 -78 -300 -88 -350 -80', ch, 37)
    + `<ellipse cx="-380" cy="-78" rx="34" ry="21" fill="${piel}" ${o(5)}/>` + linea('M-398 -92l-24 -6M-404 -78l-28 0M-398 -64l-24 6', K, 4)
    + `<ellipse cx="-262" cy="-2" rx="62" ry="54" fill="${pelo}" ${o(7)}/>` + linea('M-300 -28C-280 -46 -240 -48 -220 -34M-306 6C-290 -12 -250 -16 -224 -4', mezcla(pelo, A.luz, .45), 4, 'opacity=".7"')
    + linea('M-208 -64C-130 -94 10 -90 70 -58', RIM, 5, 'opacity=".6"'));
}

export function placas() {
  const S = [], add = (n, w, h, c, e = {}) => S.push({ n, w, h, c, ...e });

  // ---------- La lista ----------
  add('nota', 860, 720, nota(), { d: 1.9 });
  add('nota-macro', 480, 160, nota(), { d: 6, vx: 160, vy: 280 });
  add('brillo2', 860, 720, [['2.'], ['Si apareces en pantalla,', 'pausa la película']].map((L, i) => L.map((l, j) => letra(l, { x: i ? 175.4 : 112.7, y: 333.04 + j * 73.92, tam: 66, mano: 'jefe', pulso: 0, color: '#E8F6FF' })).join('')).join('') + `<circle cx="${PUNTO.x}" cy="${PUNTO.y}" r="8.5" fill="#E8F6FF"/>`, { d: 1.9 });

  // ---------- Cabina de proyección ----------
  const hueco = `M-60 -60H1140V1300H-60ZM${WX} ${WY}V${WY + WH}H${WX + WW}V${WY}Z`;
  let cab = `<clipPath id="cp"><path clip-rule="evenodd" d="${hueco}"/></clipPath><g clip-path="url(#cp)">` + r(-60, -60, 1200, 1360, '#141D33')
    + tin(tablas(-60, 60, 1200, 1240, 11, '#16203A', '#1C2844') + r(-60, -60, 1200, 120, '#0B1020') + r(-60, 290, 1200, 24, '#26375A', o(5)) + r(-60, 1000, 1200, 28, '#26375A', o(5)))
    + halo(600, 660, 440, 360, A.luz, .2) + '</g>';
  cab += tin(`<path fill-rule="evenodd" d="M${WX - 34} ${WY - 34}H${WX + WW + 34}V${WY + WH + 34}H${WX - 34}ZM${WX} ${WY}V${WY + WH}H${WX + WW}V${WY}Z" fill="#202C47" ${o(8)}/>` + r(WX - 54, WY + WH + 18, WW + 108, 34, '#2A3858', o(6)))
    + linea(`M${WX - 30} ${WY + WH + 20}H${WX + WW + 30}`, RIM, 4, 'opacity=".55"');
  cab += p(`M${WX} ${WY}H${WX + 170}L${WX + 50} ${WY + WH}H${WX}Z`, '#FFFFFF', 'opacity=".05"') + p(`M${WX + 240} ${WY}H${WX + 300}L${WX + 180} ${WY + WH}H${WX + 120}Z`, '#FFFFFF', 'opacity=".04"');
  cab += lista({ x: 40, y: 300, s: .26, giro: -4 });
  add('cabina', 1200, 1360, cab, { x: 60, y: 60, vx: -60, vy: -60, d: 1.3 });

  // Proyector de perfil: el objetivo asoma a la ventana
  let pr = tin(p('M150 900H230L250 1300H130Z', '#141C30', o(7)) + r(100, 1260, 180, 40, '#141C30', o(6)));
  pr += linea('M175 700L118 590M220 700L262 640', '#2E3B5C', 16) + linea('M175 700L118 590M220 700L262 640', K, 4, 'opacity=".6"');
  pr += tin(r(40, 640, 110, 280, '#26324D', `rx="14" ${o(8)}`) + r(62, 560, 54, 90, '#1F2A42', o(6)) + linea('M58 690H132M58 720H132M58 750H132M58 780H132', K, 5, 'opacity=".7"'));
  pr += tin(r(140, 700, 170, 200, '#2E3B5C', `rx="12" ${o(8)}`) + p('M262 702H308V898H262Z', mezcla('#2E3B5C', K, .45)) + r(160, 760, 60, 60, '#1A2238', `rx="30" ${o(5)}`));
  pr += tin(r(306, 744, 64, 48, '#3A4868', o(6)) + r(366, 734, 20, 68, '#4E6088', `rx="6" ${o(6)}`)) + `<ellipse cx="388" cy="768" rx="6" ry="26" fill="#D5E4FA" opacity=".9"/>`;
  pr += linea('M308 706V896M384 738V800M146 650V910', RIM, 4, 'opacity=".55"') + linea('M60 560C70 620 150 660 170 700M200 640C230 660 250 680 240 700', '#0B0F18', 5);
  add('proyector', 480, 960, pr, { x: 0, y: -380, vx: 0, vy: 380, d: 1.5 });
  add('bobina', 240, 240, tin(`<circle cx="120" cy="120" r="100" fill="#3A4868" ${o(7)}/>`) + [0, 2.094, 4.189].map(a => `<circle cx="${(120 + Math.cos(a) * 62).toFixed(1)}" cy="${(120 + Math.sin(a) * 62).toFixed(1)}" r="23" fill="#0A0E18" ${o(4)}/>`).join('') + `<circle cx="120" cy="120" r="38" fill="#151B2A" ${o(4)}/><circle cx="120" cy="120" r="13" fill="#5F7FB8" ${o(3)}/>`, { x: 120, y: 120, d: 1.8 });

  // Reloj de pared: las agujas las mueve planos.js
  let rl = tin(`<circle cx="110" cy="110" r="90" fill="#1A2238" ${o(8)}/>`) + `<circle cx="110" cy="110" r="76" fill="#B7C5DB" stroke="${K}" stroke-width="5"/>`, ma = '', mi = '';
  for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, l = i % 5 ? 7 : 15, d = `M${(110 + Math.sin(a) * 70).toFixed(1)} ${(110 - Math.cos(a) * 70).toFixed(1)}L${(110 + Math.sin(a) * (70 - l)).toFixed(1)} ${(110 - Math.cos(a) * (70 - l)).toFixed(1)}`; if (i % 5) mi += d; else ma += d; }
  rl += linea(mi, K, 2.4) + linea(ma, K, 6) + [['12', 0], ['3', 90], ['6', 180], ['9', 270]].map(([n, a]) => letra(n, { x: +(110 + Math.sin(a * Math.PI / 180) * 44).toFixed(1), y: +(110 - Math.cos(a * Math.PI / 180) * 44 + 9).toFixed(1), tam: 24, mano: 'titulo', color: K, ancla: 'middle' })).join('');
  rl += p('M52 76A68 68 0 0 1 132 44L128 58A54 54 0 0 0 64 84Z', '#FFFFFF', 'opacity=".28"');
  add('reloj', 220, 220, rl, { x: 110, y: 110, d: 4 });

  // Mesa de la cabina, consola con el botón de pausa y la taza
  // la mesa vista desde arriba: superficie honda y lisa (ahí caen los subtítulos), frente con puertas; latas de película a la izquierda
  let me = tin(p('M-60 1150H1140V1440H-60Z', '#22304D', o(8)) + p('M-60 1440H1140V1990H-60Z', '#111829', o(8)) + [[-20, 1490], [380, 1490], [780, 1490]].map(([X, Y]) => r(X, Y, 340, 460, '#141D31', o(6)) + r(X + 140, Y + 40, 60, 16, '#3A4868', `rx="8" ${o(4)}`)).join(''));
  me += linea('M-60 1153H1140', RIM, 4, 'opacity=".5"') + linea('M-60 1442H1140', RIM, 4, 'opacity=".35"') + p('M360 1160H760L900 1440H220Z', A.luz, 'opacity=".06"');
  me += tin([[150, 1225, 1], [168, 1186, .92]].map(([X, Y, s]) => `<ellipse cx="${X}" cy="${Y + 26 * s}" rx="${118 * s}" ry="${34 * s}" fill="#1A2238" ${o(6)}/>` + r(X - 118 * s, Y, 236 * s, 26 * s, '#1A2238') + `<ellipse cx="${X}" cy="${Y}" rx="${118 * s}" ry="${34 * s}" fill="#3A4868" ${o(6)}/><ellipse cx="${X}" cy="${Y}" rx="${30 * s}" ry="${9 * s}" fill="#141B2E"/>`).join(''));
  add('mesa', 1200, 900, me, { x: 60, y: -1110, vx: -60, vy: 1110 });
  add('consola', 420, 170, tin(p('M400 1060H700L730 1160H370Z', '#2E3B5C', o(7)) + p('M400 1060H700L710 1090H390Z', '#3A4A6E') + `<circle cx="450" cy="1120" r="15" fill="#1A2238" ${o(4)}/><circle cx="502" cy="1120" r="15" fill="#1A2238" ${o(4)}/>` + r(540, 1106, 46, 10, '#0E1424', 'rx="5"') + `<circle cx="640" cy="1118" r="27" fill="#141B2E" ${o(5)}/><circle cx="640" cy="1118" r="19" fill="#2A3552"/>` + r(630, 1108, 6, 20, '#8FA0C4') + r(642, 1108, 6, 20, '#8FA0C4')), { x: -350, y: -1030, vx: 350, vy: 1030, d: 2 });
  add('taza', 260, 320, O.taza({ x: 110, y: 170, color: '#9AA6C0' }), { x: 110, y: 290, d: 2.4 });

  // La consola de cerca: el botón de pausa (apagado) y su luz
  let cc = r(-60, -60, 1200, 2100, '#141B2C') + tin(r(40, 240, 1000, 1500, '#26314C', `rx="36" ${o(10)}`) + r(40, 240, 1000, 60, '#303D5E', 'rx="30"') + [[90, 290], [990, 290], [90, 1690], [990, 1690]].map(([X, Y]) => `<circle cx="${X}" cy="${Y}" r="14" fill="#141B2C" ${o(4)}/>`).join(''));
  cc += tin(`<circle cx="250" cy="980" r="96" fill="#141B2E" ${o(8)}/><circle cx="250" cy="980" r="76" fill="#2A3552" ${o(6)}/>` + p('M224 936L292 980L224 1024Z', '#46557A', o(4)));
  cc += tin([[250, 560], [450, 560], [650, 560]].map(([X, Y], i) => `<circle cx="${X}" cy="${Y}" r="56" fill="#1A2238" ${o(7)}/>` + linea(`M${X} ${Y}L${X + [30, -34, 10][i]} ${Y - [30, 26, 42][i]}`, '#8FA0C4', 8)).join('') + r(840, 440, 40, 320, '#0E1424', `rx="20" ${o(5)}`) + r(820, 560, 80, 46, '#5F7FB8', `rx="10" ${o(5)}`));
  cc += tin(`<circle cx="560" cy="980" r="172" fill="#141B2E" ${o(9)}/><circle cx="560" cy="980" r="142" fill="#2A3552" ${o(7)}/>` + r(508, 916, 36, 128, '#46557A', `rx="6" ${o(4)}`) + r(576, 916, 36, 128, '#46557A', `rx="6" ${o(4)}`));
  cc += letra('PAUSA', { x: 560, y: 1240, tam: 58, mano: 'titulo', color: '#8FA0C4', ancla: 'middle' }) + linea('M60 1500H1020M60 1540H1020', K, 4, 'opacity=".5"') + linea('M44 300V1700', RIM, 4, 'opacity=".35"');
  add('consola-cerca', 1200, 2040, cc, { x: 60, y: 60, vx: -60, vy: -60, d: 1.15 });
  add('boton-luz', 440, 440, halo(220, 220, 175, 175, A.luz, .55) + '<circle cx="220" cy="220" r="142" fill="#86AEEE"/><circle cx="220" cy="220" r="116" fill="#A9C8F8"/>' + r(168, 156, 36, 128, '#F4F8FF', 'rx="6"') + r(236, 156, 36, 128, '#F4F8FF', 'rx="6"'), { x: 220, y: 220, d: 1.3 });

  // Puerta de la sala, cerrada
  let pd = r(-60, -60, 1200, 2100, '#121A2C') + tin(tablas(-60, -60, 1200, 1560, 11, '#141E36', '#1A2541', 9) + r(-60, 1440, 1200, 600, '#0A0F1B'));
  pd += O.puerta({ x: 300, y: 430, w: 480, h: 1010, color: '#2A3B5E' });
  pd += tin(`<circle cx="540" cy="690" r="78" fill="#0A1020" ${o(10)}/>`) + '<circle cx="540" cy="690" r="62" fill="#3A5584"/>' + p('M500 650L560 632L520 720Z', '#FFFFFF', 'opacity=".12"');
  pd += g(540, 330, 1, r(-130, -46, 260, 92, H, o(6)) + letra('SALA 1', { x: 0, y: 24, tam: 64, mano: 'titulo', color: K, ancla: 'middle' }));
  pd += r(306, 1436, 468, 8, A.luz, 'opacity=".8"') + halo(540, 1452, 320, 40, A.luz, .45) + linea('M-60 1442H1140', RIM, 3, 'opacity=".3"');
  add('puerta-sala', 1200, 2040, pd, { x: 60, y: 60, vx: -60, vy: -60, d: 1.1 });

  // Pared junto a la entrada de la cabina, con el interruptor
  let pz = r(-60, -60, 1200, 2100, '#141D33') + tin(tablas(-60, -60, 1200, 1600, 11, '#16203A', '#1C2844', 7) + r(-60, 1500, 1200, 40, '#26375A', o(5)) + r(-60, 1540, 1200, 500, '#0D1322'));
  pz += tin(r(-60, -60, 250, 2100, '#05070C') + r(170, -60, 70, 2100, '#2A3B5E', o(7))) + linea('M180 -60V1980', RIM, 4, 'opacity=".45"');
  pz += O.interruptor({ x: 600, y: 880, s: 2.1, encendido: false }) + linea('M600 1062C604 1200 596 1350 602 1500', K, 6, 'opacity=".55"');
  add('pared-luz', 1200, 2040, pz, { x: 60, y: 60, vx: -60, vy: -60 });

  // ---------- La sala, vista desde la cabina ----------
  let sa = r(-60, -60, 1200, 2100, '#070A12') + tin(p('M-60 -60L120 230V950L-60 1300Z', '#0D1322') + p('M1140 -60L960 230V950L1140 1300Z', '#0B111E') + r(120, 230, 840, 20, '#0B1020'));
  sa += r(SX - 28, SY - 28, SW + 56, SH + 56, '#020306') + r(SX, SY, SW, SH, '#34486E');
  const cortina = (x0, x1, sem) => { const a = azar(sem); let f = '', l = ''; for (let X = x0 + 18; X < x1 - 8; X += 26 + a() * 14) { f += `M${X.toFixed(0)} 236C${(X + 8).toFixed(0)} 500 ${(X - 6).toFixed(0)} 700 ${(X + 4).toFixed(0)} 960`; l += `M${(X + 9).toFixed(0)} 240C${(X + 16).toFixed(0)} 500 ${(X + 3).toFixed(0)} 700 ${(X + 12).toFixed(0)} 950`; } return tin(r(x0, 230, x1 - x0, 730, '#18223D', o(6)) + linea(f, '#0B1120', 9) + linea(l, '#3A5380', 4, 'opacity=".6"')); };
  sa += cortina(-60, 112, 4) + cortina(968, 1140, 9);
  sa += tin(p('M30 870H1050L1090 950H-10Z', '#141D33', o(6))) + linea('M-10 950H1090', '#3A5380', 4, 'opacity=".55"') + p('M-60 950H1140V1990H-60Z', '#090D18');
  const pasillo = y => 40 + 160 * (y - 950) / 1030;
  sa += p(`M500 950H580L${540 + pasillo(1990)} 1990H${540 - pasillo(1990)}Z`, '#0E1528');
  for (let n = 0; n < 10; n++) {
    const u = n / 9, y = 990 + 920 * u ** 1.3, h = 30 + 130 * u, w = 54 + 96 * u, ga = pasillo(y) + 10; let fila = '';
    for (const lado of [-1, 1]) for (let X = 540 + lado * ga; lado < 0 ? X > -60 : X < 1140; X += lado * w) { const x0 = lado < 0 ? X - w + 4 : X; fila += r(x0.toFixed(0), (y - h).toFixed(0), (w - 8).toFixed(0), (h + 26).toFixed(0), '#22305A', `rx="${(w * .28).toFixed(0)}" ${o(3 + 3 * u)}`) + linea(`M${(x0 + w * .18).toFixed(0)} ${(y - h + 5 + 2 * u).toFixed(0)}H${(x0 + w * .64).toFixed(0)}`, '#7090CE', 3 + 3 * u, 'opacity=".75"'); }
    sa += tin(r(-60, (y - h * .35).toFixed(0), (540 - ga + 60).toFixed(0), (h * .6).toFixed(0), '#0A0F1C') + r((540 + ga).toFixed(0), (y - h * .35).toFixed(0), 600, (h * .6).toFixed(0), '#0A0F1C') + fila);
    sa += [-1, 1].map(l => `<circle cx="${(540 + l * (ga - 6)).toFixed(0)}" cy="${(y + 8).toFixed(0)}" r="${(3 + 4 * u).toFixed(1)}" fill="${A.luz}" opacity=".55"/>`).join('');
  }
  add('sala', 1200, 2040, sa, { x: 60, y: 60, vx: -60, vy: -60, d: 1.2 });

  // ---------- La película: la misma cabina, vista desde atrás (1080 × 608) ----------
  let pf = r(0, 0, 1080, 608, '#1A2742') + tin(tablas(0, 0, 1080, 380, 11, '#1A2643', '#1F2C4C', 5) + r(0, 0, 1080, 36, '#111A2E') + r(0, 196, 1080, 12, '#26375A', o(3)));
  pf += halo(560, 165, 300, 190, A.luz, .3) + tin(r(392, 58, 336, 214, '#273A60', o(6))) + r(408, 74, 304, 182, '#A3B9DE') + p('M408 196Q470 184 520 196T620 194T712 196V256H408Z', '#7F98C2') + p('M408 236Q470 224 520 236T620 234T712 236V256H408Z', '#5A719C');
  pf += tin(r(56, 210, 70, 160, '#26324D', o(5)) + r(122, 228, 150, 112, '#2E3B5C', o(5)) + r(270, 258, 52, 30, '#3A4868', o(4)) + r(165, 340, 40, 150, '#141C30', o(4)));
  pf += [[118, 150, 62], [228, 182, 44]].map(([X, Y, R]) => tin(`<circle cx="${X}" cy="${Y}" r="${R}" fill="#3A4868" ${o(5)}/>`) + [0, 2.1, 4.2].map(a => `<circle cx="${(X + Math.cos(a) * R * .6).toFixed(1)}" cy="${(Y + Math.sin(a) * R * .6).toFixed(1)}" r="${(R * .2).toFixed(1)}" fill="#0A0E18"/>`).join('') + `<circle cx="${X}" cy="${Y}" r="${(R * .14).toFixed(1)}" fill="#5F7FB8"/>`).join('');
  pf += lista({ x: 300, y: 92, s: .115, giro: -4 });
  pf += tin(p('M330 372H990V404H330Z', '#2A3858', o(5)) + r(330, 404, 660, 86, '#141C30', o(5)) + p('M990 372L1008 382V490H990Z', '#0C1220', o(4)) + p('M540 330H740L752 372H528Z', '#2E3B5C', o(5))) + linea('M332 374H988', '#5F7FB8', 3, 'opacity=".6"');
  pf += r(0, 490, 1080, 118, '#0E1526') + linea('M0 524H1080M0 572H1080', '#18223A', 4) + linea('M200 490L140 608M480 490L470 608M760 490L800 608', '#18223A', 4);
  add('peli-fondo', 1080, 608, pf, { d: 2.4 });

  // Personas: «tú» sin rostro; la sombra, silueta con ojos que no parpadean (los pone planos.js)
  add('tu-espalda', 460, 600, g(230, 600, 1, espalda()), { x: 230, y: 600, d: 2.2, b: 2 });
  add('tu-caido', 820, 260, g(430, 150, 1, caido()), { x: 430, y: 150, d: 2, b: 2 });
  for (const [n, pose] of [['sombra', 'quieta'], ['sombra-camina', 'camina'], ['sombra-alcanza', 'senala']]) add(n, 440, 600, figura({ x: 160, y: 400, s: 1, color: '#020307', borde: '#3A5380', pose }), { x: 160, y: 572, d: 3.4, b: 2 });

  // Manos
  for (const q of ['palma', 'relajada', 'toca']) add('tu-' + q, 460, 1000, mano(q, { ...MANGA, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 1.8, b: 2 });
  add('mano-negra', 460, 760, manoCopista({ x: 220, y: 450 }).replaceAll('#A9A79B', '#262D3B').replaceAll('#5C6162', '#10141C'), { x: 220, y: 450, d: 2.2, b: 2 });
  const hb = mezcla(CHAQ, A.luz, .1);
  add('hombro', 480, 1080, plu(p('M-60 980C90 960 250 1030 320 1180C370 1300 380 1560 360 1990H-60Z', hb, o(9)) + p('M200 1040C280 1110 330 1220 340 1340C352 1520 350 1760 340 1990H250C270 1700 280 1420 230 1240C210 1160 200 1100 200 1040Z', mezcla(CHAQ, A.sombra, .6)) + linea('M20 1060C120 1080 200 1160 230 1280M60 1300C110 1400 120 1560 110 1700', K, 5, 'opacity=".55"') + linea('M-40 1000C80 984 200 1020 270 1090', RIM, 6, 'opacity=".55"')), { x: 60, y: -940, vx: -60, vy: 940, d: 1.2, b: 2 });
  return S;
}

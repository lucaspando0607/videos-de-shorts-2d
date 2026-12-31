// Dibujos de «No mires el asiento trasero», hechos con el kit. Ambiente Ruta: el interior de un auto de noche.
// La única luz de color es el ámbar del tablero. Las medidas que planos.js necesita (pantalla, radio, volante, espejo) se repiten allí.
import { T, mezcla, p, linea, g, r, letra, halo } from '../../estilo/kit/nucleo.mjs';
import { piezas, PIELES } from '../../estilo/kit/personajes.mjs';
import { mano } from '../../estilo/kit/manos.mjs';
const A = T.ambientes.ruta, K = T.marca.tinta, H = T.marca.hueso, AM = A.luz, DIM = '#85719E';
const o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`, tin = c => `<g filter="url(#tinta)">${c}</g>`, plu = c => `<g filter="url(#pluma)">${c}</g>`;
const FONDO = { x: 60, y: 60, vx: -60, vy: -60 };                         // placa a sangre: 1200 × 2040, coordenadas de pantalla
// «Tú» y la copia son la misma figura neutra (ley 4): pelo corto, chaqueta con capucha, sin rasgos de edad ni de género
const ROPA = '#4A4060', PELO = '#1E1820', PIEL0 = PIELES.morena;
const QUIEN = { amb: 'ruta', piel: 'morena', pelo: 'corto', colorPelo: PELO, ropa: 'capucha', colorRopa: ROPA, cejas: 'neutras' };
const MANGA = { amb: 'ruta', piel: 'morena', manga: ROPA };
const PIEL = mezcla(PIEL0, AM, .16), PIEL_S = mezcla(mezcla(PIEL0, A.sombra, .74), AM, .05);

// ---------- La pantalla del tablero (900 × 560) ----------
// Asiento trasero izquierdo (detrás de ti): centro en (114, 388). Botón IGNORAR: 560-860 × 430-516.
function carro(modo) {
  const s = `stroke="${DIM}" stroke-width="5" stroke-linejoin="round"`;
  let c = p('M175 84C246 84 286 112 290 170V440C290 496 248 520 175 520C102 520 60 496 60 440V170C64 112 104 84 175 84Z', '#120E1C', s) + linea('M84 168Q175 136 266 168', DIM, 4) + linea('M88 476Q175 498 262 476', DIM, 4);
  const asiento = (x, y, w, h, on) => r(x, y, w, h, on ? AM : '#1C1729', `rx="14" stroke="${on ? AM : DIM}" stroke-width="4"`);
  c += asiento(98, 196, 66, 92) + asiento(186, 196, 66, 92) + asiento(84, 340, 60, 96, 1) + asiento(148, 340, 54, 96) + asiento(206, 340, 60, 96);
  c += `<circle cx="114" cy="364" r="12" fill="${K}"/>` + p('M95 424C95 392 133 392 133 424Z', K);
  return c + (modo === 'alerta' ? linea('M88 384l14 12M126 410l14 12', K, 6) : linea('M90 380L138 428', K, 7));
}
function pantalla(modo) {
  let c = r(0, 0, 900, 560, '#0B0912') + r(0, 0, 900, 60, '#14101E') + linea('M0 60H900', '#2A2338', 3) + linea('M30 44V36M44 44V30M58 44V24', DIM, 5);
  c += letra('22:47', { x: 870, y: 43, tam: 34, mano: 'subtitulo', color: DIM, ancla: 'end' });
  if (modo === 'vacia') {
    const via = 'M-20 470C160 430 260 330 420 300S700 160 920 120';
    c += linea('M120 580C190 430 230 300 270 60M560 600C600 420 700 330 940 300', '#1A1526', 22) + linea(via, '#241E35', 40) + linea(via, '#34294B', 26) + linea(via, DIM, 3, 'stroke-dasharray="18 16" opacity=".55"');
    return c + p('M420 286L398 328L420 318L442 328Z', AM, o(3)) + p('M0 0H380L120 560H0Z', '#FFFFFF', 'opacity=".035"');
  }
  c += carro(modo);
  if (modo === 'alerta') {
    c += p('M340 168L382 96L424 168Z', 'none', `stroke="${AM}" stroke-width="7" stroke-linejoin="round"`) + linea('M382 120V144', AM, 7) + `<circle cx="382" cy="157" r="4.5" fill="${AM}"/>` + letra('AVISO', { x: 442, y: 162, tam: 54, mano: 'subtitulo', color: AM });
    c += letra('PASAJERO TRASERO', { x: 340, y: 272, tam: 68, mano: 'subtitulo', color: H }) + letra('SIN CINTURÓN', { x: 338, y: 376, tam: 96, mano: 'subtitulo', color: AM });
    c += r(560, 430, 300, 86, 'none', `rx="18" stroke="${AM}" stroke-width="5"`) + letra('IGNORAR', { x: 710, y: 490, tam: 48, mano: 'subtitulo', color: AM, ancla: 'middle' });
  } else {
    c += `<circle cx="382" cy="132" r="34" fill="none" stroke="${AM}" stroke-width="6"/>` + linea('M366 132l12 13l22 -26', AM, 7);
    c += letra('PASAJERO TRASERO:', { x: 340, y: 250, tam: 62, mano: 'subtitulo', color: H }) + letra('CINTURÓN', { x: 338, y: 356, tam: 96, mano: 'subtitulo', color: AM }) + letra('ABROCHADO', { x: 338, y: 456, tam: 96, mano: 'subtitulo', color: AM });
  }
  return c + p('M0 0H380L120 560H0Z', '#FFFFFF', 'opacity=".035"');
}

// ---------- La consola central, de cerca ----------
// Pantalla: 90-990 × 300-860 (centro 540, 580). Radio: origen en (540, 1240); pantalla de la radio 330-750 × 1080-1240; perillas en (235, 1270) y (845, 1270).
function consola() {
  let c = r(-60, -60, 1200, 2040, '#17122A') + halo(540, 600, 720, 560, AM, .12);
  c += tin(p('M-60 -60H1140V196C800 228 300 228 -60 196Z', '#211A35', o(7))) + linea('M-60 214C300 246 800 246 1140 214', '#3A3150', 4, 'stroke-dasharray="14 12" opacity=".7"');
  c += linea('M24 300C18 800 24 1300 18 1720M1056 300C1062 800 1056 1300 1062 1720', '#2A2340', 6, 'stroke-dasharray="16 12"');
  c += tin(r(58, 266, 964, 628, '#06050B', `rx="44" ${o(9)}`)) + r(84, 294, 912, 572, '#0B0912', 'rx="8"');
  const ic = ['M-22 14L0 -20L22 14ZM-10 6L0 -8L10 6Z', 'M-20 -12H20M-20 0H20M-20 12H20', 'M-14 -4V-14Q-14 -24 0 -24Q14 -24 14 -14V-4M-20 -4H20V20H-20Z', 'M-18 18V-4L0 -20L18 -4V18Z', 'M-20 10Q0 -26 20 10M-12 18Q0 0 12 18'];
  ic.forEach((d, i) => { const X = 210 + i * 165; c += tin(r(X - 66, 918, 132, 70, '#221C33', `rx="14" ${o(5)}`)) + g(X, 953, .9, p(d, 'none', `stroke="${i ? DIM : AM}" stroke-width="5" stroke-linejoin="round"`)); });
  c += tin(r(124, 1024, 832, 432, '#0A0811', `rx="40" ${o(7)}`));
  c += tin(r(170, 1510, 740, 170, '#0D0A16', `rx="26" ${o(7)}`)) + linea(Array.from({ length: 5 }, (_, i) => `M196 ${1540 + i * 28}H884`).join(''), '#2A2340', 10) + linea('M540 1520V1670', K, 6);
  c += tin(p('M-60 1760C300 1730 780 1730 1140 1760V1980H-60Z', '#100C1B', o(7)));
  return c;
}
function radio() {
  let c = r(0, 0, 800, 400, '#14101F', `rx="34" ${o(8)}`) + r(14, 12, 772, 16, '#2A2338', 'rx="8" opacity=".6"');
  c += r(190, 40, 420, 160, '#07060C', `rx="14" stroke="${K}" stroke-width="6"`) + letra('FM', { x: 210, y: 74, tam: 26, mano: 'subtitulo', color: '#5A4E70' });
  c += `<circle cx="95" cy="230" r="82" fill="#0A0811" ${o(6)}/><circle cx="705" cy="230" r="82" fill="#0A0811" ${o(6)}/>`;
  c += letra('VOL', { x: 95, y: 362, tam: 30, mano: 'subtitulo', color: DIM, ancla: 'middle' }) + letra('SEL', { x: 705, y: 362, tam: 30, mano: 'subtitulo', color: DIM, ancla: 'middle' });
  for (let i = 0; i < 6; i++) c += r(198 + i * 68, 250, 60, 72, '#221C33', `rx="10" ${o(4)}`) + letra(String(i + 1), { x: 228 + i * 68, y: 298, tam: 34, mano: 'subtitulo', color: DIM, ancla: 'middle' });
  return plu(c);
}
function perilla(encendido) {
  let c = `<circle cx="90" cy="90" r="68" fill="#2B2439" ${o(6)}/>`;
  c += linea(Array.from({ length: 28 }, (_, i) => { const a = i / 28 * 6.283; return `M${(90 + 56 * Math.cos(a)).toFixed(1)} ${(90 + 56 * Math.sin(a)).toFixed(1)}L${(90 + 66 * Math.cos(a)).toFixed(1)} ${(90 + 66 * Math.sin(a)).toFixed(1)}`; }).join(''), '#1A1526', 4);
  c += p('M28 70A66 66 0 0 1 120 30', 'none', `stroke="#5A4E70" stroke-width="5" stroke-linecap="round"`) + linea('M90 46V30', AM, 8);
  c += `<circle cx="90" cy="90" r="30" fill="#1C1729" stroke="#3A3150" stroke-width="4"/>`;
  if (encendido) c += p('M80 80A15 15 0 1 0 100 80', 'none', `stroke="${H}" stroke-width="4.5" stroke-linecap="round"`) + linea('M90 72V90', H, 4.5);
  return plu(c);
}

// ---------- El auto desde tu asiento ----------
// Parabrisas: 150-930 arriba (y 300), 18-1062 abajo (y 932). Retrovisor: cristal 366-714 × 316-416 (centro 540, 366).
// Pantalla del tablero: centro (750, 1050), escala 0,2889. Volante: centro (390, 1390).
function noche() {
  let c = `<linearGradient id="cielo8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A0812"/><stop offset=".6" stop-color="#241C38"/><stop offset="1" stop-color="#3A2E4E"/></linearGradient>` + r(-60, -60, 1200, 680, 'url(#cielo8)');
  c += halo(840, 596, 320, 54, AM, .32) + halo(240, 604, 220, 40, DIM, .3);
  c += tin(p('M-60 612C100 566 250 596 400 574C560 550 700 596 860 570C960 556 1060 584 1140 574V700H-60Z', '#15101F'));
  c += r(-60, 604, 1200, 480, '#110D19') + tin(p('M522 604H558L1300 1100H-220Z', '#1C1628'));
  c += linea('M524 606L-200 1100', '#B9A98A', 5, 'opacity=".3"') + linea('M556 606L1280 1100', '#B9A98A', 5, 'opacity=".3"');
  c += p('M500 640H580L1060 1100H20Z', '#F6E3A6', 'opacity=".06"') + halo(540, 960, 420, 120, '#F6E3A6', .18);
  return c;
}
function cabina() {
  const hueco = 'M150 300L930 300L1062 932L18 932Z';
  let c = `<path fill-rule="evenodd" d="M-60 -60H1140V1980H-60Z${hueco}" fill="#0D0A15"/>`;
  c += tin(p('M-60 -60H1140V302H-60Z', '#161224', o(6)) + r(176, 232, 300, 80, '#1E1830', `rx="18" ${o(6)}`) + r(604, 232, 300, 80, '#1E1830', `rx="18" ${o(6)}`));
  c += linea('M216 270H436M644 270H864', '#2A2340', 4) + linea('M150 304H930', '#2A2340', 6);
  c += tin(p('M150 300L18 932L-60 960V250Z', '#15111F', o(7)) + p('M930 300L1062 932L1140 960V250Z', '#15111F', o(7))) + linea('M136 336L34 892', mezcla(AM, '#15111F', .6), 4, 'opacity=".45"');
  c += tin(r(528, 196, 24, 112, '#1B1628', o(5))) + r(350, 302, 380, 128, '#1B1628', `rx="34" ${o(7)}`) + r(366, 316, 348, 100, '#0E0B16', 'rx="24"');
  c += tin(p('M-60 905C200 880 400 872 540 872C700 874 900 884 1140 905V1980H-60Z', '#1F1930', o(8))) + linea('M20 915C300 892 780 892 1060 915', mezcla(AM, '#1F1930', .55), 5, 'opacity=".55"');
  c += p('M-60 1000C300 984 800 984 1140 1000V1980H-60Z', '#151121');
  c += tin(r(60, 1004, 120, 70, '#0B0912', `rx="14" ${o(5)}`) + r(924, 1004, 130, 70, '#0B0912', `rx="14" ${o(5)}`)) + linea('M72 1026H168M72 1050H168M936 1026H1042M936 1050H1042', '#2A2340', 6);
  c += tin(p('M190 1044C200 950 580 950 590 1044Z', '#191427', o(7))) + r(222, 980, 336, 112, '#0B0911', 'rx="30"');
  for (const X of [302, 478]) c += `<circle cx="${X}" cy="1038" r="46" fill="#0E0B16" stroke="#3A3150" stroke-width="4"/>` + linea(Array.from({ length: 9 }, (_, i) => { const a = (150 + i * 30) * Math.PI / 180; return `M${(X + 34 * Math.cos(a)).toFixed(1)} ${(1038 + 34 * Math.sin(a)).toFixed(1)}L${(X + 42 * Math.cos(a)).toFixed(1)} ${(1038 + 42 * Math.sin(a)).toFixed(1)}`; }).join(''), mezcla(AM, '#0E0B16', .35), 3) + linea(`M${X} 1038L${X - 28} 1020`, AM, 4);
  c += halo(390, 1030, 200, 60, AM, .16);
  c += tin(r(600, 948, 300, 480, '#18132A', `rx="24" ${o(7)}`) + r(612, 960, 276, 180, '#05040A', `rx="12" ${o(5)}`));
  c += tin(r(630, 1168, 240, 124, '#0E0B16', `rx="14" ${o(5)}`)) + r(680, 1184, 140, 48, '#07060C', 'rx="6"') + `<circle cx="655" cy="1254" r="17" fill="#2B2439" ${o(4)}/><circle cx="845" cy="1254" r="17" fill="#2B2439" ${o(4)}/>`;
  c += tin(r(640, 1316, 220, 70, '#0B0912', `rx="12" ${o(5)}`)) + linea('M652 1336H848M652 1360H848', '#2A2340', 6) + halo(750, 1050, 220, 160, AM, .22);
  return c;
}
function volante() {
  let c = `<path fill-rule="evenodd" d="M40 400a360 360 0 1 0 720 0a360 360 0 1 0 -720 0ZM98 400a302 302 0 1 0 604 0a302 302 0 1 0 -604 0Z" fill="#1A1526" ${o(8)}/>`;
  c += p('M69 400a331 331 0 1 1 662 0', 'none', 'stroke="#2E2646" stroke-width="4" stroke-dasharray="10 12"') + linea('M147 188A330 330 0 0 1 653 188', mezcla(AM, '#1A1526', .45), 7, 'opacity=".7"');
  c += tin(p('M100 372L292 384L300 468L104 452Z', '#221C33', o(7)) + p('M700 372L508 384L500 468L696 452Z', '#221C33', o(7)) + p('M352 540H448L476 702C430 712 370 712 324 702Z', '#221C33', o(7)));
  c += `<ellipse cx="400" cy="430" rx="150" ry="118" fill="#251E38" ${o(7)}/><ellipse cx="400" cy="424" rx="104" ry="78" fill="#1E182E" stroke="#3A3150" stroke-width="4"/><circle cx="400" cy="424" r="16" fill="none" stroke="${DIM}" stroke-width="4"/>`;
  c += r(150, 392, 44, 30, '#2E2642', `rx="7" ${o(3)}`) + r(206, 396, 44, 30, '#2E2642', `rx="7" ${o(3)}`) + r(606, 392, 44, 30, '#2E2642', `rx="7" ${o(3)}`) + r(550, 396, 44, 30, '#2E2642', `rx="7" ${o(3)}`);
  return plu(c);
}
// Tu mano agarrando el aro, vista desde arriba: el dorso, los nudillos sobre el aro y los dedos que se doblan detrás. Muñeca en (0,0).
function agarre(blanco = 0) {
  const piel = mezcla(mezcla(PIEL0, AM, .14), '#EFE4D6', blanco), som = mezcla(PIEL0, A.sombra, .6 - .3 * blanco), luz = mezcla(piel, '#FFFFFF', .3 + .3 * blanco);
  // Cada dedo: falange visible con su pliegue y la punta más oscura, que se dobla por detrás del aro
  const dedo = (x, y, a, l, w) => { const sn = Math.sin(a * Math.PI / 180), cs = Math.cos(a * Math.PI / 180), P = q => `${(x + sn * l * q).toFixed(1)} ${(y - cs * l * q).toFixed(1)}`, n = (q, d) => `${(x + sn * l * q + cs * d).toFixed(1)} ${(y - cs * l * q + sn * d).toFixed(1)}`;
    return linea(`M${P(0)}L${P(1)}`, K, w + 12) + linea(`M${P(0)}L${P(1)}`, piel, w) + linea(`M${P(.74)}L${P(1)}`, som, w * .78, 'opacity=".8"') + linea(`M${n(.52, -w * .36)}Q${P(.42)} ${n(.52, w * .36)}`, som, 3.5) + linea(`M${n(.08, -w * .28)}L${n(.62, -w * .28)}`, luz, 3, 'opacity=".55"'); };
  const N = [[-50, -128, -10, 46, 30], [-18, -136, -3, 54, 31], [15, -134, 4, 50, 30], [46, -122, 11, 40, 26]];
  let s = N.map(q => dedo(...q)).join('');
  s += linea('M52 -44C80 -66 94 -96 100 -122', K, 44) + linea('M52 -44C80 -66 94 -96 100 -122', piel, 32) + linea('M60 -56C76 -70 86 -88 92 -106', som, 6, 'opacity=".5"') + `<ellipse cx="97" cy="-116" rx="9" ry="12" transform="rotate(22 97 -116)" fill="${luz}" stroke="${K}" stroke-width="3"/>`;
  s += p('M-58 30C-64 -20 -76 -80 -70 -126C-40 -148 40 -150 70 -122C78 -80 70 -20 56 30Z', piel, o(7)) + p('M70 -122C78 -80 70 -20 56 30H30C46 -20 54 -80 48 -132Z', som, 'opacity=".8"');
  s += N.map(([x, y]) => linea(`M${x - 11} ${y + 8}Q${x} ${y - 6} ${x + 11} ${y + 8}`, luz, 5, 'opacity=".85"') + (blanco ? `<ellipse cx="${x}" cy="${y + 4}" rx="12" ry="8" fill="${mezcla(piel, '#FFFFFF', .55)}" opacity="${blanco}"/>` : '')).join('');
  s += linea('M-36 -110C-30 -80 -24 -50 -18 -22M-6 -116C-4 -86 -2 -56 0 -28M22 -112C20 -84 16 -56 12 -30', som, 3.5, `opacity="${.3 + .35 * blanco}"`);
  s += p('M-80 28C-40 14 40 14 80 28L118 640H-118Z', ROPA, o(7)) + p('M80 28L118 640H26C50 400 44 180 36 20Z', mezcla(ROPA, K, .5)) + p('M-82 44C-40 30 40 30 82 44L86 82C40 68 -40 68 -86 82Z', mezcla(ROPA, K, .25), `stroke="${K}" stroke-width="4"`);
  return plu(s);
}

// ---------- Lo que se ve desde arriba, entre los asientos (plano 4) ----------
// La hebilla de atrás, en la penumbra: (520, 420)
function entre() {
  let c = r(-60, -60, 1200, 2040, '#0A0810');
  c += p('M290 -60H790L770 660H310Z', '#120E1C') + tin(p('M330 150H750L742 540H338Z', '#1C1730', o(5)) + p('M338 540H742L760 660H320Z', '#151124', o(5))) + linea('M540 160V530', K, 4, 'opacity=".6"');
  c += plu(r(498, 392, 44, 72, '#0B0912', `rx="8" ${o(4)}`) + r(586, 392, 44, 72, '#0B0912', `rx="8" ${o(4)}`) + r(506, 400, 28, 10, '#3A3150', 'rx="3"') + r(594, 400, 28, 10, '#3A3150', 'rx="3"')) + linea('M372 180C420 300 460 360 496 400', '#2A2340', 14);
  const lado = (sx) => { const X = v => sx > 0 ? v : 1080 - v; return tin(p(`M${X(-60)} -60H${X(300)}C${X(350)} 200 ${X(380)} 500 ${X(380)} 760C${X(380)} 1000 ${X(360)} 1100 ${X(340)} 1160H${X(-60)}Z`, '#2A2240', o(8)) + p(`M${X(-60)} 1160H${X(340)}C${X(360)} 1400 ${X(370)} 1700 ${X(380)} 1980H${X(-60)}Z`, '#30284A', o(8)))
    + linea(`M${X(210)} -40C${X(250)} 300 ${X(270)} 700 ${X(250)} 1140M${X(70)} -40C${X(100)} 300 ${X(110)} 700 ${X(90)} 1140M${X(230)} 1200C${X(250)} 1500 ${X(260)} 1700 ${X(270)} 1960`, '#2E2646', 5, 'stroke-dasharray="16 12"') + p(`M${X(300)} -60C${X(350)} 200 ${X(380)} 500 ${X(380)} 760C${X(380)} 1000 ${X(360)} 1100 ${X(340)} 1160H${X(290)}C${X(320)} 900 ${X(320)} 400 ${X(260)} -60Z`, '#3D3460', 'opacity=".8"') + linea(`M${X(300)} -60C${X(350)} 200 ${X(380)} 500 ${X(380)} 760C${X(380)} 1000 ${X(360)} 1100 ${X(340)} 1160`, mezcla(AM, '#3D3460', .45), 5, 'opacity=".6"'); };
  c += lado(1) + lado(-1);
  c += tin(r(398, 640, 284, 520, '#352C50', `rx="60" ${o(8)}`)) + linea('M420 900H660', K, 5, 'opacity=".5"') + linea('M432 680C442 800 438 1000 432 1120', '#4E4470', 5, 'opacity=".8"') + linea('M414 1140H666', mezcla(AM, '#352C50', .5), 5, 'opacity=".7"');
  c += tin(r(380, 1160, 320, 860, '#211A35', o(8))) + `<circle cx="480" cy="1290" r="48" fill="#08060C" ${o(6)}/><circle cx="600" cy="1290" r="48" fill="#08060C" ${o(6)}/>` + linea('M446 1262A48 48 0 0 1 514 1262M566 1262A48 48 0 0 1 634 1262', mezcla(AM, '#211A35', .5), 4);
  c += tin(p('M478 1520C478 1478 602 1478 602 1520L624 1720H456Z', '#171226', o(6))) + `<circle cx="540" cy="1560" r="54" fill="#3A3150" ${o(7)}/>` + linea('M518 1540Q540 1528 562 1540', mezcla(AM, DIM, .4), 4);
  return c;
}

// ---------- Tu hombro y la mano pequeña (plano 12) ----------
function hombro() {
  let c = r(-60, -60, 1200, 2040, '#0D0A15');
  c += tin(p('M420 -60H1140V720H420Z', '#120E1F', o(6))) + halo(820, 300, 260, 120, AM, .12) + linea('M460 120L1100 40M500 300L1100 230', '#2A2340', 3, 'opacity=".6"');
  c += tin(r(900, -60, 110, 2100, '#15111F', o(7)) + p('M420 720H1140V1980H420Z', '#1B1529', o(7))) + linea('M440 900H900', '#2A2340', 8);
  c += tin(p('M-60 -60H360C400 300 410 900 380 1980H-60Z', '#211A33', o(8)) + r(10, -80, 330, 300, '#261F3A', `rx="60" ${o(7)}`)) + linea('M250 240C290 700 300 1300 280 1960M120 240C150 700 160 1300 140 1960', '#2E2646', 5, 'stroke-dasharray="16 12"');
  c += plu(p('M240 2000C230 1600 300 1250 470 1080C560 990 700 950 820 980C960 1010 1080 1120 1140 1240V2000Z', ROPA, o(8)) + p('M820 980C960 1010 1080 1120 1140 1240V2000H760C860 1700 900 1300 820 980Z', mezcla(ROPA, K, .5))
    + p('M240 2000C232 1700 270 1420 360 1260C420 1300 450 1500 440 2000Z', mezcla(ROPA, K, .2), o(6)) + linea('M500 1060C600 1010 700 990 800 1000', mezcla(ROPA, AM, .55), 5, 'opacity=".55"') + linea('M560 1200C600 1400 590 1600 620 1900', K, 4, 'opacity=".4"'));
  c += plu(p('M912 690L988 712L340 2000H230Z', '#2A2236', o(7)) + linea('M930 720L300 1990', '#4A3F60', 5, 'opacity=".7"') + r(900, 660, 96, 70, '#8F8A9C', `rx="10" ${o(5)}`));
  return c;
}
// Mano de niño: pálida, pequeña, con las yemas manchadas de tinta fresca (la pista del Copista)
function manita() {
  const m = mano('relajada', { amb: 'ruta', piel: '#C9B4A4', manga: '#2E2840', largo: 760 });
  const tinta = [['M-45 -172C-42 -186 -38 -196 -34 -204', 30], ['M-6 -184C-3 -196 0 -206 4 -216', 31], ['M30 -176C33 -188 36 -196 38 -202', 30], ['M60 -142C64 -150 67 -156 70 -162', 26], ['M-84 -104C-84 -114 -82 -122 -80 -130', 31]];
  const brillo = [[-38, -194], [1, -206], [35, -192], [67, -155], [-83, -120]];
  return m + plu(tinta.map(([d, w]) => linea(d, '#05070A', w)).join('') + brillo.map(([X, Y]) => `<ellipse cx="${X - 4}" cy="${Y + 3}" rx="4" ry="9" fill="#9FB6BF" opacity=".75"/>`).join(''));
}

// ---------- El retrovisor y lo que refleja ----------
// Cristal, respecto al origen (550, 306): x ±508, y ±144.
function retrovisor() {
  const cuerpo = 'M90 140H1010C1062 140 1084 176 1084 226V386C1084 440 1046 476 990 476H110C54 476 16 440 16 386V226C16 176 38 140 90 140Z';
  const vidrio = 'M108 162H992C1032 162 1058 190 1058 230V382C1058 424 1030 450 986 450H114C70 450 42 424 42 382V230C42 190 68 162 108 162Z';
  return tin(r(522, 0, 56, 150, '#1B1628', o(6))) + `<circle cx="550" cy="140" r="34" fill="#221C33" ${o(6)}/>` + `<path fill-rule="evenodd" d="${cuerpo}${vidrio}" fill="#1B1628" ${o(8)}/>`
    + p(vidrio, 'none', 'stroke="#3A3150" stroke-width="4"') + linea('M110 152H990', mezcla(AM, '#1B1628', .5), 4, 'opacity=".6"') + linea('M40 420C60 456 90 466 120 468', mezcla(AM, '#1B1628', .4), 5, 'opacity=".6"');
}
// El asiento trasero, como se ve en el espejo. Origen (700, 350). La copia se sienta a la izquierda.
function trasero() {
  const luna = 'M300 60H1100C1150 60 1170 90 1164 130L1130 360H270L236 130C230 90 250 60 300 60Z';
  let c = r(0, 0, 1400, 700, '#0E0B16') + `<clipPath id="luna8"><path d="${luna}"/></clipPath><g clip-path="url(#luna8)">${r(200, 40, 1000, 340, '#1B1630')}${halo(980, 300, 300, 80, AM, .3)}${p('M640 250H760L1010 380H390Z', '#130F1D')}${linea('M700 254V380', AM, 4, 'opacity=".4"')}${linea(Array.from({ length: 8 }, (_, i) => `M250 ${120 + i * 30}H1150`).join(''), '#2E2646', 3, 'opacity=".8"')}</g>` + p(luna, 'none', o(8));
  c += tin(p('M0 0H300L236 130L270 360H0Z', '#15111F', o(6)) + p('M1400 0H1100L1164 130L1130 360H1400Z', '#15111F', o(6)) + r(-10, 360, 1420, 40, '#0B0912', o(5)));
  c += tin(p('M80 400H1320L1380 700H20Z', '#1E1830', o(7))) + linea('M480 404L460 700M940 404L960 700', K, 5, 'opacity=".6"') + linea('M120 420H1280', '#2E2646', 4, 'stroke-dasharray="16 12"');
  c += tin(r(400, 252, 220, 130, '#261F3A', `rx="40" ${o(6)}`) + r(820, 252, 220, 130, '#261F3A', `rx="40" ${o(6)}`)) + linea('M470 382V400M550 382V400M890 382V400M970 382V400', '#5A4E70', 8);
  return c;
}
// La copia: tu figura, quieta, con ojos redondos sin brillo y la sonrisa. Lleva el cinturón abrochado.
const sonrisaAbierta = p('M-46 78Q0 102 46 76Q38 128 0 130Q-38 128 -46 78Z', '#2A0F12', `stroke="${K}" stroke-width="5"`) + p('M-40 82Q0 104 40 80L37 93Q0 113 -37 95Z', '#D9CDB8') + linea('M-24 92V104M-8 96V109M8 96V109M24 92V104', K, 2.4);
function copia(abre) {
  const z = piezas({ ...QUIEN, ojos: 'copia', boca: 'copia' });
  const cin = linea('M200 190L-170 600', K, 52) + linea('M200 190L-170 600', '#2A2236', 40) + linea('M190 196L-178 604', '#4A3F60', 5, 'opacity=".7"');
  return plu(z.detras + z.cuello + z.cuerpo + cin + z.cabeza + z.ojos + z.cejas + z.nariz + (abre ? sonrisaAbierta : z.boca) + z.pelo);
}
// La copia de espaldas, al volante (plano 17)
function nuca() {
  return plu(p('M-94 -34C-116 -46 -120 -8 -106 14C-100 24 -94 24 -90 18Z', PIEL, o(6)) + p('M94 -34C116 -46 120 -8 106 14C100 24 94 24 90 18Z', PIEL_S, o(6)) + p('M-50 90L-58 200H58L50 90Z', PIEL_S, o(6))
    + p('M-62 168C-120 196 -210 206 -238 262C-262 330 -268 460 -270 640L270 640C268 460 262 330 238 262C210 206 120 196 62 168Z', ROPA, o(7)) + p('M36 206L62 168C120 196 210 206 238 262C262 330 268 460 270 640L64 640C96 520 60 420 74 330C56 290 40 250 36 206Z', mezcla(ROPA, K, .55))
    + p('M-104 -50C-112 -150 -60 -204 0 -204C60 -204 112 -150 104 -50C104 10 96 70 70 104C40 124 -40 124 -70 104C-96 70 -104 10 -104 -50Z', PELO, o(7)) + linea('M-60 -150C-40 -60 -50 20 -40 96M10 -190C20 -100 6 0 14 110M70 -140C80 -60 70 20 60 90', mezcla(PELO, AM, .4), 4, 'opacity=".7"')
    + p('M-120 150C-170 200 -140 290 -40 304C0 310 40 310 80 300C160 280 170 200 120 150C80 210 -80 214 -120 150Z', mezcla(ROPA, K, .2), o(7)));
}

// ---------- Desde el asiento trasero (plano 17) ----------
// Parabrisas lejano: 200-880 arriba (y 400), 90-990 abajo (y 770). Retrovisor: cristal 430-650 × 402-460 (centro 540, 431).
function povFondo() {
  let c = `<path fill-rule="evenodd" d="M-60 -60H1140V1980H-60ZM200 400L880 400L990 770L90 770Z" fill="#120E1C"/>`;
  c += tin(p('M-60 -60H1140V384C800 344 280 344 -60 384Z', '#161224', o(6))) + halo(540, 180, 320, 110, AM, .07);
  c += tin(p('M200 400L90 770L-60 830V300Z', '#15111F', o(6)) + p('M880 400L990 770L1140 830V300Z', '#15111F', o(6)));
  c += tin(r(-80, 330, 150, 700, '#0E0B18', o(6))) + linea('M-40 420L50 380M-40 560L50 520', '#2A2340', 3);
  c += tin(p('M90 770C300 752 780 752 990 770V940C780 922 300 922 90 940Z', '#1F1930', o(6))) + linea('M100 778C300 762 780 762 980 778', mezcla(AM, '#1F1930', .5), 4, 'opacity=".5"');
  c += r(500, 790, 124, 72, '#0B0912', `rx="6" ${o(4)}`) + halo(562, 826, 130, 60, AM, .4);
  c += `<path fill-rule="evenodd" d="M150 880a150 128 0 1 0 300 0a150 128 0 1 0 -300 0ZM178 880a122 102 0 1 0 244 0a122 102 0 1 0 -244 0Z" fill="#1A1526" ${o(5)}/>`;
  c += tin(r(530, 330, 20, 70, '#1B1628', o(4))) + r(418, 392, 244, 78, '#1B1628', `rx="20" ${o(6)}`) + r(430, 402, 220, 58, '#0E0B16', 'rx="14"');
  return c;
}
function povAsientos() {
  const asiento = x0 => tin(p(`M${x0} 800C${x0} 720 ${x0 + 40} 690 ${x0 + 110} 690H${x0 + 370}C${x0 + 440} 690 ${x0 + 470} 720 ${x0 + 470} 800L${x0 + 500} 1760H${x0 - 30}Z`, '#211A33', o(8)) + r(x0 + 120, 560, 230, 150, '#261F3A', `rx="44" ${o(6)}`))
    + p(`M${x0 + 470} 800L${x0 + 500} 1760H${x0 + 400}C${x0 + 420} 1400 ${x0 + 410} 1000 ${x0 + 380} 700C${x0 + 430} 700 ${x0 + 470} 730 ${x0 + 470} 800Z`, '#17122A', 'opacity=".8"')
    + linea(`M${x0 + 130} 720C${x0 + 120} 1000 ${x0 + 110} 1400 ${x0 + 100} 1740M${x0 + 340} 720C${x0 + 350} 1000 ${x0 + 360} 1400 ${x0 + 370} 1740`, '#2E2646', 5, 'stroke-dasharray="16 12"') + linea(`M${x0 + 180} 712V694M${x0 + 290} 712V694`, '#5A4E70', 8);
  let c = asiento(40) + asiento(590) + tin(r(520, 980, 60, 800, '#0E0B16', o(5)));
  c += tin(p('M-60 1640C200 1600 500 1612 760 1664L820 1980H-60Z', '#2A2440', o(8)) + p('M760 1664C900 1640 1040 1640 1140 1650V1980H820Z', '#1E1830', o(7))) + linea('M60 1700C260 1680 460 1690 700 1720', '#3A3356', 5, 'opacity=".7"');
  return c;
}
// Hebilla del cinturón: la ranura arriba, en (0,0). Lengüeta: entra por (0,0) y la cinta sube.
function hebilla() {
  return plu(p('M-30 300H30L40 180H-40Z', '#2A2236', o(6)) + r(-56, -12, 112, 214, '#3A3152', `rx="20" ${o(7)}`) + p('M20 -10H56V190Q56 202 44 202H24Z', '#262039') + r(-44, 10, 88, 40, '#D9CDB8', `rx="8" ${o(5)}`) + r(-34, -6, 68, 10, '#05040A', 'rx="4"') + linea('M-42 70V180', mezcla(AM, '#3A3152', .5), 5, 'opacity=".7"'));
}
function lengueta() {
  return plu(p('M-46 -110H46V-1100H-46Z', '#2A2236', o(6)) + linea('M-30 -140V-1090M30 -140V-1090', '#3E3456', 4, 'stroke-dasharray="14 10"') + p('M-20 0V60H20V0Z', '#8F8A9C', o(4))
    + p('M-40 4L-40 -104Q-40 -126 -18 -126H18Q40 -126 40 -104L40 4Z', '#B1ACBC', o(5)) + r(-26, -110, 52, 18, '#0B0912', 'rx="7"') + linea('M-28 -14V-80', '#E4E0EA', 4, 'opacity=".7"'));
}

export function placas() {
  const S = [], add = (n, w, h, c, e = {}) => S.push({ n, w, h, c, ...e });
  // Lugares
  add('noche', 1200, 1160, noche(), { ...FONDO });
  add('cabina', 1200, 2040, cabina(), { ...FONDO, d: 1.4 });
  add('consola', 1200, 2040, consola(), { ...FONDO, d: 1.3 });
  add('entre', 1200, 2040, entre(), { ...FONDO, d: 1.2 });
  add('hombro', 1200, 2040, hombro(), { ...FONDO, d: 1.2, b: 2 });
  add('pov-fondo', 1200, 2040, povFondo(), { ...FONDO, d: 1.2 });
  add('pov-asientos', 1200, 2040, povAsientos(), { ...FONDO, d: 1.2 });
  add('trasero', 1400, 700, trasero(), { x: 700, y: 350, d: 1.8 });
  add('retrovisor', 1100, 520, retrovisor(), { x: 550, y: 306, d: 2.8 });
  // Pantalla, radio y volante
  for (const m of ['alerta', 'abrochado', 'vacia']) add('scr-' + m, 900, 560, pantalla(m), { x: 450, y: 280, d: 3 });
  add('radio', 800, 400, radio(), { x: 400, y: 200, d: 3 });
  add('perilla', 180, 180, perilla(1), { x: 90, y: 90, d: 3.5 }); add('perilla-sel', 180, 180, perilla(0), { x: 90, y: 90, d: 3.5 });
  add('volante', 800, 800, volante(), { x: 400, y: 400, d: 2.6 });
  // Tus manos
  add('tu-agarre', 360, 920, g(180, 260, 1, agarre()), { x: 180, y: 260, d: 3.2, b: 2 });
  add('tu-agarre-b', 360, 920, g(180, 260, 1, agarre(.55)), { x: 180, y: 260, d: 3.2, b: 2 });
  for (const q of ['toca', 'sostiene', 'relajada']) add('tu-' + q, 460, 1000, mano(q, { ...MANGA, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 2.4, b: 2 });
  add('manita', 460, 1120, g(230, 330, 1, manita()), { x: 230, y: 330, d: 2.4, b: 2 });
  add('hebilla', 160, 330, g(80, 20, 1, hebilla()), { x: 80, y: 20, d: 3 });
  add('lengueta', 120, 1180, g(60, 1110, 1, lengueta()), { x: 60, y: 1110, d: 2.6 });
  // La copia: totalmente quieta (sin línea viva), la cabeza en el origen
  add('copia', 600, 820, g(300, 260, 1, copia()), { x: 300, y: 260, d: 2.2 });
  add('copia-cerca', 300, 400, g(300, 260, 1, copia()), { vx: 150, vy: 60, x: 150, y: 200, d: 4.5 });
  add('copia-cerca-abre', 300, 400, g(300, 260, 1, copia(1)), { vx: 150, vy: 60, x: 150, y: 200, d: 4.5 });
  add('ojos-copia', 240, 90, g(300, 260, 1, copia()), { vx: 180, vy: 193, x: 120, y: 45, d: 3 });
  add('nuca', 600, 900, g(300, 260, 1, nuca()), { x: 300, y: 260, d: 1.6 });
  return S;
}

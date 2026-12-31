// Dibujos del episodio, hechos con el kit. Cada placa se dibuja una vez y se mueve en planos.js.
import { T, mezcla, p, linea, g, r, halo } from '../../estilo/kit/nucleo.mjs';
import { piezas } from '../../estilo/kit/personajes.mjs';
import { mano } from '../../estilo/kit/manos.mjs';
const A = T.ambientes.hogar, K = T.marca.tinta, PAP = T.marca.papel, AZ = T.marca.azulGris;
const o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`;
const tin = c => `<g filter="url(#tinta)">${c}</g>`, plu = c => `<g filter="url(#pluma)">${c}</g>`;
const MANGA = { amb: 'hogar', piel: 'trigena', manga: '#46555B' };
let nid = 0;
/** Rayas verticales del papel pintado, recortadas a un polígono. */
const rayas = (d, x0, x1, y0, y1, paso, color, w) => { const id = 'rp' + (++nid); let s = ''; for (let X = x0; X < x1; X += paso) s += `M${X} ${y0}V${y1}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${linea(s, color, w)}</g>`; };

// ---------- Tus manos y la pulsera de hilo trenzado (azul gris y papel, con su nudo) ----------
function pulsera() {
  let s = linea('M-54 10Q0 34 54 10', K, 23) + linea('M-54 10Q0 34 54 10', AZ, 15);
  for (let i = -4; i <= 4; i++) { const X = i * 11.5, Y = 10 + 12 * (1 - (X / 54) ** 2); s += linea(`M${X - 4} ${Y + 4.5}L${X + 4} ${Y - 4.5}`, PAP, 4.2); }
  s += linea('M-20 40L-30 68M-12 41L-4 70', K, 10) + linea('M-20 40L-30 68M-12 41L-4 70', AZ, 5.5) + linea('M-30 68l-3 6M-4 70l2 7', PAP, 4);
  s += `<circle cx="-15" cy="30" r="13" fill="${AZ}" stroke="${K}" stroke-width="4.5"/>` + linea('M-24 26Q-15 20 -6 28M-22 35Q-14 31 -7 37', PAP, 3.6);
  return s;
}
function tu(pose, { x = 230, y = 330, s = 1, giro = 0, izq = 0, largo = 640 } = {}) {
  return mano(pose, { ...MANGA, x, y, s, giro, voltear: izq, largo }) + (izq ? g(x, y, [-s, s], `<g transform="rotate(${giro})" filter="url(#pluma)">${pulsera()}</g>`) : '');
}

// ---------- La figura: demasiado alta, brazos largos, ojos de copia ----------
function criatura({ x = 0, y = 0, s = 1, color = '#2E2420', luz = '#6A4A3A', ojos = '#E6DFCC', inclina = 12, sinOjos } = {}) {
  const cuerpo = 'M-44 -452C-62 -410 -56 -330 -42 -262C-38 -200 -36 -120 -28 0H-9L-4 -210H4L9 0H28C36 -120 38 -200 42 -262C56 -330 62 -410 44 -452C22 -470 -22 -470 -44 -452Z';
  const brazos = 'M-40 -446C-70 -400 -72 -300 -74 -210C-75 -160 -76 -120 -78 -86M40 -446C70 -400 72 -300 74 -210C75 -160 76 -120 78 -86';
  const dedos = 'M-78 -86l-10 56M-78 -86l-2 62M-78 -86l8 56M78 -86l10 56M78 -86l2 62M78 -86l-8 56';
  const ojo = X => `<circle cx="${X}" cy="-560" r="9.5" fill="${ojos}" stroke="${K}" stroke-width="3.5"/><circle cx="${X}" cy="-560" r="2.8" fill="${K}"/>`;
  const cabeza = `<g transform="rotate(${inclina} 0 -470)"><path d="M-12 -460L-9 -506H9L12 -460Z" fill="${color}" ${o(5)}/><ellipse cx="0" cy="-556" rx="40" ry="63" fill="${color}" ${o(6)}/>${linea('M-34 -580C-38 -548 -32 -520 -20 -500', luz, 4, 'opacity=".8"')}${sinOjos ? '' : ojo(-15) + ojo(15)}</g>`;
  return g(x, y, s, plu(linea(brazos, K, 26) + linea(brazos, color, 17) + linea(dedos, K, 11) + linea(dedos, color, 6) + p(cuerpo, color, o(6)) + linea('M-50 -440C-60 -400 -54 -330 -40 -262M-70 -400C-72 -320 -74 -250 -76 -180', luz, 4, 'opacity=".75"') + cabeza));
}
const garra = () => plu(p('M-40 0C-46 -60 -44 -110 -30 -140H30C44 -110 46 -60 40 0Z', '#1E1612') + linea('M-26 -134C-40 -230 -46 -320 -40 -400M-6 -138C-10 -250 -6 -360 4 -446M16 -136C24 -240 34 -330 44 -404M32 -126C50 -200 66 -260 80 -312M-34 -100C-70 -150 -90 -200 -98 -252', '#1E1612', 20));

// ---------- La foto familiar: seis posan, la séptima figura junto a la puerta ----------
const SONRISA = p('M-30 80Q0 94 30 80Q24 108 0 110Q-24 108 -30 80Z', '#F0E8D8', `stroke="${K}" stroke-width="5"`) + linea('M-26 87Q0 98 26 87', K, 3);
const cara = ({ x, y, s, q }) => { const z = piezas({ amb: 'hogar', mirada: [0, 0], ...q }); return g(x, y, s, `<g filter="url(#pluma)">${z.detras}${z.cuello}${z.cuerpo}${z.cabeza}${z.ojos}${z.cejas}${z.nariz}${z.barba}${SONRISA}${z.gafas}${z.pelo}</g>`); };
const FAM = [
  { x: 150, y: 330, s: .4, q: { pelo: 'canas', colorPelo: '#A9A59A', edad: 'mayor', gafas: 1, ropa: 'camisa', colorRopa: '#5C6670', piel: 'clara' } },
  { x: 290, y: 322, s: .4, q: { pelo: 'recogido', colorPelo: '#2A1A14', ropa: 'abrigo', colorRopa: '#6E4A5E', piel: 'morena' } },
  { x: 430, y: 326, s: .4, q: { pelo: 'corto', ropa: 'camisa', colorRopa: '#4E6A94', piel: 'trigena', barba: 1 } },
  { x: 130, y: 545, s: .42, q: { pelo: 'rulos', ropa: 'vestido', colorRopa: '#7A5236', piel: 'oscura' } },
  { x: 290, y: 540, s: .42, q: { pelo: 'largo', colorPelo: '#3A2418', ropa: 'chaleco', colorRopa: '#5E6E58', piel: 'clara' } },
  { x: 450, y: 548, s: .42, q: { pelo: 'flequillo', ropa: 'capucha', colorRopa: '#8A5A4A', piel: 'trigena' } },
];
const flash = (id, cx = .45, cy = .5) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".78"><stop offset=".25" stop-color="#FFF6E6" stop-opacity=".1"/><stop offset=".7" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>` + r(0, 0, 800, 1110, `url(#${id})`);
function fotoFamilia(cerca) {
  let c = r(0, 0, 800, 1110, '#7A5238') + rayas('M0 0H800V790H0Z', 14, 800, 0, 790, 46, '#6C472F', 16);
  c += tin(r(-10, 772, 820, 30, '#4A2E20', o(5)) + r(-10, 802, 820, 320, '#3E281E')) + linea('M0 880H800M0 990H800M120 802L60 1110M330 802L320 1110M560 802L600 1110', '#2E1C14', 4, 'opacity=".6"');
  c += tin(r(40, 110, 140, 104, '#3A2418', o(5)) + r(52, 122, 116, 80, '#6E8A86')) + linea('M52 180L90 150L120 170L168 140', '#4E6A66', 5);
  // La puerta del fondo
  c += tin(r(518, 192, 184, 606, '#5A3A2A', o(7)) + r(536, 210, 148, 588, '#070403') + p('M536 210L576 230V778L536 798Z', '#6E4C36', o(5)));
  if (!cerca) c += criatura({ x: 628, y: 796, s: .94, inclina: 16 });
  c += FAM.slice(0, 3).map(cara).join('');
  c += tin(p('M30 600Q30 560 80 560H520Q570 560 570 600V780H30Z', '#5C342A', o(7)) + linea('M210 566V770M390 566V770', K, 4, 'opacity=".4"'));
  c += FAM.slice(3).map(cara).join('');
  c += tin(p('M10 770H590V900H10Z', '#6A3C30', o(7)) + p('M-10 660Q-10 630 30 630H70Q100 630 100 660V910H-10Z', '#54302A', o(7)) + p('M500 660Q500 630 540 630H580Q610 630 610 660V910H500Z', '#54302A', o(7)) + linea('M100 830H500', '#4A2A22', 5));
  if (cerca) c += criatura({ x: 370, y: 1480, s: 1.6, inclina: 6 });
  return c + flash(cerca ? 'fc' : 'ff');
}

// ---------- El dormitorio visto desde la puerta (real y en la foto con flash) ----------
const REAL = { fondo: '#24160F', techo: '#1E140F', lado: '#3A251B', lado2: '#301E15', pared: '#4E3022', raya: '#40271B', suelo: '#3A2418', tabla: '#1E120C', marcoV: '#2B1B16', ventana: '#0B0A0E', cortina: '#5E3626', cortinaS: '#3E2218', cama: '#4A2E22', sabana: '#B39C80', almohada: '#C4AE90', manta: mezcla(AZ, A.luz, .16), mantaL: mezcla(AZ, PAP, .4), mesita: '#4A2E22', mesitaT: '#6B4630', pantalla: '#E8B070', alfombra: '#5A2E24', alfombraL: '#7A4434', comoda: '#5A3A2A', comodaT: '#7A5238', comodaS: '#3A2419', puerta: '#3A2419', puertaP: '#2E1C14', lampara: 1, cajon: 1 };
const FLASH = { fondo: '#5E4E42', techo: '#3E342C', lado: '#7A6A5C', lado2: '#6E5E50', pared: '#A08A74', raya: '#927C66', suelo: '#6E5A4A', tabla: '#4E3E32', marcoV: '#5A4A3E', ventana: '#101014', cortina: '#9A6E5A', cortinaS: '#7A5244', cama: '#7A5A48', sabana: '#ECE6DA', almohada: '#F2EEE6', manta: '#8496A0', mantaL: '#C8D2D6', mesita: '#7A5A48', mesitaT: '#9A7A64', pantalla: '#CFC4B4', alfombra: '#8A5A4C', alfombraL: '#A87262', comoda: '#8E6A50', comodaT: '#B08A6C', comodaS: '#6A4E3A', puerta: '#5A4636', puertaP: '#4A382A', flash: 1 };
function cuartoB(m) {
  const VX = 600, VY = 560, fx = (x0, y) => VX + (x0 - VX) * (y - VY) / (1000 - VY), sd = m.flash ? q => p(q, '#000', 'opacity=".3" transform="translate(14 12)"') : () => '';
  let c = r(-320, -720, 1840, 3540, m.lado);
  c += tin(p('M-320 -720H1520V-300L1000 150H200L-320 -260Z', m.techo) + p('M1520 -300L1000 150V1000L1520 1650Z', m.lado2) + r(200, 150, 800, 850, m.pared) + p('M-320 1650L200 1000H1000L1520 1650V2820H-320Z', m.suelo));
  c += rayas('M200 150H1000V1000H200Z', 222, 1000, 150, 1000, 56, m.raya, 18) + rayas('M-320 -260L200 150V1000L-320 1650Z', -300, 200, -300, 1700, 50, m.raya, 14) + rayas('M1520 -300L1000 150V1000L1520 1650Z', 1020, 1520, -300, 1700, 50, m.raya, 14);
  let tb = ''; for (let i = -9; i <= 19; i++) { const x0 = 200 + i * 55; tb += `M${x0} 1000L${fx(x0, 2820)} 2820`; } for (const Y of [1070, 1170, 1310, 1500, 1760, 2100, 2550]) { const q = (Y - 1000) / 250; tb += `M${200 - 200 * q} ${Y}H${1000 + 200 * q}`; }
  c += `<clipPath id="sb${++nid}"><path d="M-320 1650L200 1000H1000L1520 1650V2820H-320Z"/></clipPath><g clip-path="url(#sb${nid})">${linea(tb, m.tabla, 4, 'opacity=".7"')}</g>`;
  c += linea('M-320 1650L200 1000H1000L1520 1650', K, 6) + linea('M200 150V1000M1000 150V1000M-320 -260L200 150H1000L1520 -300', K, 5, 'opacity=".6"');
  // Ventana y cortinas
  c += tin(r(470, 240, 260, 330, m.marcoV, o(8)) + r(488, 258, 224, 294, m.ventana) + linea('M600 258V552M488 400H712', m.marcoV, 12));
  if (m.flash) c += halo(560, 330, 46, 34, '#FFFFFF', .8) + '<circle cx="560" cy="330" r="11" fill="#FFFFFF"/>';
  c += tin(linea('M410 226H790', '#1A110D', 9) + p('M420 226H508C496 360 512 500 498 650H412C432 500 418 360 420 226Z', m.cortina, o(6)) + p('M780 226H692C704 360 688 500 702 650H788C768 500 782 360 780 226Z', m.cortina, o(6)) + linea('M450 240C444 380 456 520 444 640M470 240C466 380 474 520 466 640M750 240C756 380 744 520 756 640M730 240C734 380 726 520 734 640', m.cortinaS, 4));
  // Cabecero
  const cab = 'M390 900V700Q600 640 810 700V900Z'; c += sd(cab) + tin(p(cab, m.cama, o(8)) + linea('M460 690V900M530 676V900M600 672V900M670 676V900M740 690V900', K, 4, 'opacity=".45"'));
  // Mesita y lámpara
  c += sd('M836 900H1010V1110H836Z') + sd('M884 700H962L996 794H850Z') + tin(p('M850 880H990L1010 900H836Z', m.mesitaT, o(5)) + r(836, 900, 174, 210, m.mesita, o(7)) + linea('M850 990H996', K, 4) + `<circle cx="923" cy="945" r="9" fill="#C9A24A" ${o(3)}/>`);
  c += tin(`<ellipse cx="923" cy="880" rx="34" ry="10" fill="#2A1C16" ${o(4)}/>` + linea('M923 878V792', '#2A1C16', 10) + p('M884 700H962L996 794H850Z', m.pantalla, o(6)));
  // Cama deshecha
  c += sd('M380 890H820L960 1240V1340H240V1240Z') + tin(p('M380 890H820L960 1240H240Z', m.sabana, o(7)) + `<ellipse cx="505" cy="906" rx="96" ry="34" fill="${m.almohada}" ${o(6)}/><ellipse cx="695" cy="912" rx="96" ry="34" fill="${m.almohada}" ${o(6)}/>` + linea('M470 906Q505 920 540 900', K, 4, 'opacity=".4"')
    + p('M240 1240L292 1110C380 1050 450 1080 520 1036C600 990 720 1010 790 980L880 1010L960 1240Z', m.manta, o(7)) + linea('M292 1110C380 1050 450 1080 520 1036C600 990 720 1010 790 980', m.mantaL, 9) + linea('M360 1220C420 1160 470 1150 520 1100M620 1230C640 1160 700 1110 760 1080M820 1220C840 1160 850 1100 880 1060', K, 4, 'opacity=".4"')
    + p('M240 1240H960V1340H240Z', m.cama, o(7)) + p('M240 1240H960L972 1310C800 1330 400 1330 228 1310Z', m.manta, o(5)) + r(252, 1340, 30, 40, K) + r(918, 1340, 30, 40, K));
  c += `<ellipse cx="600" cy="1520" rx="390" ry="104" fill="${m.alfombra}" ${o(5)}/><ellipse cx="600" cy="1520" rx="326" ry="80" fill="none" stroke="${m.alfombraL}" stroke-width="7"/>`;
  // Cómoda, a la izquierda, cerca de la puerta
  c += tin(p('M0 900L200 862L300 882L100 926Z', m.comodaT, o(6)) + p('M100 926L300 882V1300L100 1392Z', m.comoda, o(7)) + p('M0 900L100 926V1392L0 1360Z', m.comodaS, o(7)) + linea('M100 1081L300 1021M100 1237L300 1161', K, 5) + r(108, 1392, 22, 50, K) + r(272, 1300, 22, 46, K)
    + [976, 1125, 1273].map(Y => `<circle cx="200" cy="${Y}" r="10" fill="#C9A24A" ${o(3)}/>`).join(''));
  if (m.cajon) c += tin(p('M100 926L300 882L360 905L160 955Z', '#140C08') + p('M160 955L360 905V1050L160 1105Z', m.comoda, o(7)) + p('M100 926L160 955V1105L100 1081Z', m.comodaS, o(5)) + `<circle cx="260" cy="1004" r="10" fill="#C9A24A" ${o(3)}/>`);
  // La hoja de la puerta, en primer término
  c += tin(p('M1050 -740H1540V2840H1034Z', m.puerta, o(8)) + p('M1084 120H1180V700H1078Z', m.puertaP, o(4)) + p('M1078 820H1180V1500H1070Z', m.puertaP, o(4)));
  if (m.lampara) c += halo(923, 760, 210, 160, A.luz, .6) + halo(880, 900, 460, 380, A.luz, .2) + p('M884 700H962L996 794H850Z', '#FFE2B0', 'opacity=".55"');
  if (m.flash) c += `<radialGradient id="fx" cx=".5" cy=".62" r=".7"><stop offset=".2" stop-color="#FFFFFF" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>` + r(90, 250, 1000, 1390, 'url(#fx)');
  return c;
}

// ---------- La foto nueva: tus manos sosteniendo el marco, tomada desde detrás de ti ----------
function fotoManos(sombra) {
  let c = r(0, 0, 800, 1110, '#8A6448') + r(0, 0, 800, 170, '#A08A74') + rayas('M0 0H800V170H0Z', 10, 800, 0, 170, 46, '#927C66', 14) + tin(r(-10, 160, 820, 26, '#6A4E3A', o(5)));
  c += linea('M0 300C200 290 500 310 800 296M0 470C260 480 520 460 800 474M0 660C200 650 560 672 800 656M0 860C300 870 500 850 800 866M0 1040C240 1030 560 1050 800 1036', '#6E4E38', 5, 'opacity=".7"');
  c += tin(`<ellipse cx="690" cy="250" rx="74" ry="24" fill="#D8CCB6" ${o(5)}/><ellipse cx="690" cy="244" rx="52" ry="14" fill="#A89A84"/>`);
  const id = 'mm' + (++nid);   // dentro del marco, la foto del cuarto que mirabas
  c += `<g transform="rotate(-4 420 510)">${r(230, 260, 380, 500, '#000', 'opacity=".32" transform="translate(10 -22)"')}${plu(r(230, 260, 380, 500, '#5A3A2A', o(6)))}<clipPath id="${id}"><rect x="262" y="292" width="316" height="436"/></clipPath><g clip-path="url(#${id})">${g(262 - 90 * .316, 292 - 250 * .316, .316, cuartoB(FLASH))}</g>${r(262, 292, 316, 436, 'none', o(4))}${p('M300 292H380L300 728H262V420Z', '#FFFFFF', 'opacity=".12"')}</g>`;
  c += tu('sostiene', { izq: 1, x: 182, y: 900, s: .92, giro: -24, largo: 620 }) + tu('sostiene', { x: 658, y: 900, s: .92, giro: -24, largo: 620 });
  c += `<filter id="hd" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="18"/></filter><g filter="url(#hd)">${p('M-90 1150C-70 990 30 910 190 922C290 930 350 1010 340 1150Z', '#232B2F')}${p('M20 1010C80 960 160 954 226 972', '#5A6A70', 'opacity=".7"')}</g>`;
  if (sombra) c += `<g opacity=".74">${g(430, 1330, [1.1, 1.95], criatura({ color: '#0A0605', luz: '#0A0605', sinOjos: 1, inclina: -8 }))}</g>`;
  return c + flash(sombra ? 'fs' : 'fm', .5, .55);
}

// ---------- Dormitorio visto desde la cama: la puerta al fondo ----------
function cuartoA() {
  const m = REAL, VX = 540, VY = 700, fx = (x0, y) => VX + (x0 - VX) * (y - VY) / (1180 - VY);
  let c = r(0, 0, 1080, 1920, m.fondo) + tin(p('M0 0H1080L900 260H180Z', m.techo) + p('M0 0L180 260V1180L0 1500Z', m.lado) + p('M1080 0L900 260V1180L1080 1500Z', m.lado2) + r(180, 260, 720, 920, m.pared) + p('M0 1500L180 1180H900L1080 1500V1920H0Z', m.suelo));
  c += rayas('M180 260H900V1180H180Z', 200, 900, 260, 1180, 52, m.raya, 16) + rayas('M0 0L180 260V1180L0 1500Z', 16, 180, 0, 1500, 48, m.raya, 12) + rayas('M1080 0L900 260V1180L1080 1500Z', 916, 1080, 0, 1500, 48, m.raya, 12);
  let tb = ''; for (let i = -8; i <= 18; i++) { const x0 = 180 + i * 48; tb += `M${x0} 1180L${fx(x0, 1920)} 1920`; } for (const Y of [1240, 1330, 1460, 1640, 1880]) { const q = (Y - 1180) / 320; tb += `M${180 - 180 * q} ${Y}H${900 + 180 * q}`; }
  c += `<clipPath id="sa"><path d="M0 1500L180 1180H900L1080 1500V1920H0Z"/></clipPath><g clip-path="url(#sa)">${linea(tb, m.tabla, 4, 'opacity=".7"')}</g>`;
  c += linea('M0 1500L180 1180H900L1080 1500', K, 6) + linea('M180 260V1180M900 260V1180M0 0L180 260H900L1080 0', K, 5, 'opacity=".6"');
  // Luz de la farola por la ventana que tienes detrás
  c += [[230, 600], [350, 600], [230, 786], [350, 786]].map(([X, Y]) => p(`M${X} ${Y}h110l-30 170h-110Z`, A.luz, 'opacity=".12"')).join('');
  // Puerta abierta hacia dentro y el pasillo a oscuras
  c += tin(r(548, 462, 264, 724, '#2B1B16', o(8)) + r(570, 482, 220, 700, '#050302') + p('M570 1182L640 1060H720L790 1182Z', '#0D0705') + p('M570 482L500 452V1218L570 1182Z', '#4A2E22', o(6)) + p('M512 520L556 536V820L512 808ZM512 880L556 890V1150L512 1162Z', '#3A2419', o(4)) + `<circle cx="532" cy="846" r="9" fill="#C9A24A" ${o(3)}/>`);
  // Cómoda contra la pared derecha
  const f = (q, a, b) => a + (b - a) * q, ys = q => [f(q, 935, 1200), f(q, 1078, 1512)];
  c += tin(p('M870 935L1060 1078L1090 1062L905 925Z', m.comodaT, o(6)) + p('M870 935L1060 1078V1512L870 1200Z', m.comoda, o(7)) + linea([.34, .67].map(q => { const [a, b] = ys(q); return `M870 ${a}L1060 ${b}`; }).join(''), K, 5) + [.17, .5, .83].map(q => { const [a, b] = ys(q); return `<circle cx="965" cy="${(a + b) / 2}" r="10" fill="#C9A24A" ${o(3)}/>`; }).join(''));
  // Mesita y lámpara apagada, cerca, a la izquierda
  c += tin(p('M-20 1236H250L300 1296H-20Z', m.mesitaT, o(6)) + r(-20, 1296, 320, 380, m.mesita, o(7)) + linea('M-20 1440H300', K, 5) + `<circle cx="140" cy="1370" r="11" fill="#C9A24A" ${o(3)}/>` + `<ellipse cx="140" cy="1236" rx="48" ry="14" fill="#2A1C16" ${o(5)}/>` + linea('M140 1232V1110', '#2A1C16', 14) + p('M70 990H210L270 1112H10Z', '#3A2C22', o(7)));
  // Tu manta
  c += tin(p('M-30 1560C180 1510 420 1546 620 1500C800 1460 960 1506 1110 1470V1950H-30Z', mezcla(AZ, '#120C0A', .3), o(8)) + linea('M60 1640C200 1610 300 1660 440 1620M560 1700C700 1650 820 1690 1000 1640M120 1820C300 1780 520 1840 760 1790', mezcla(AZ, PAP, .25), 6, 'opacity=".5"'));
  return c;
}

// ---------- La cómoda, de frente ----------
function comoda() {
  let c = r(0, 0, 1080, 1920, '#3A2419') + rayas('M0 0H1080V1460H0Z', 12, 1080, 0, 1460, 56, '#2F1D15', 18);
  c += tin(r(-20, 1440, 1120, 500, '#2A1A12') + linea('M-20 1440H1100', K, 6)) + linea('M0 1560H1080M0 1720H1080M240 1440L160 1920M620 1440L640 1920M960 1440L1040 1920', '#140C08', 4, 'opacity=".6"');
  c += tin(r(70, 580, 940, 860, '#5A3A2A', o(8)) + p('M40 520H1040L1010 584H70Z', '#7A5238', o(7)) + r(110, 900, 860, 220, '#5A3A2A', o(6)) + r(110, 1160, 860, 220, '#5A3A2A', o(6)) + r(90, 1440, 50, 50, K) + r(940, 1440, 50, 50, K));
  c += [1010, 1270].map(Y => `<circle cx="400" cy="${Y}" r="16" fill="#C9A24A" ${o(4)}/><circle cx="680" cy="${Y}" r="16" fill="#C9A24A" ${o(4)}/>`).join('');
  // El hueco del primer cajón
  c += tin(r(110, 620, 860, 240, '#0E0806', o(6)) + p('M110 620H970L930 650H150Z', '#2A1A12'));
  c += p('M70 584H1010V600H70Z', K, 'opacity=".5"') + p('M800 584H1010V1440H860Z', K, 'opacity=".22"');
  c += tin(`<ellipse cx="830" cy="520" rx="96" ry="22" fill="#B8A68C" ${o(5)}/>` + p('M190 440H360L376 520H174Z', '#4A2E22', o(6)));
  return c;
}
const cajonFrente = () => tin(r(0, 0, 860, 240, '#5A3A2A', o(7)) + r(0, 0, 860, 22, '#7A5238')) + `<circle cx="290" cy="120" r="16" fill="#C9A24A" ${o(4)}/><circle cx="570" cy="120" r="16" fill="#C9A24A" ${o(4)}/>`;
function jersey(X, Y, w, h, col, rot) { let s = ''; for (let i = 1; i < w / 26; i++) s += `M${-w / 2 + i * 26} ${-h / 2 + 10}V${h / 2 - 44}`; return g(X, Y, 1, `<g transform="rotate(${rot})">${r(-w / 2, -h / 2, w, h, col, `rx="20" ${o(6)}`)}${linea(s, mezcla(col, K, .3), 4, 'opacity=".7"')}${r(-w / 2, h / 2 - 44, w, 44, mezcla(col, K, .25), `rx="14" ${o(4)}`)}</g>`); }
const cajonDentro = () => tin(r(0, 0, 860, 300, '#2E1C14') + jersey(220, 160, 380, 230, '#6E3F2E', -2) + jersey(640, 170, 360, 250, '#4E5A5E', 3));
function cajonArriba() {
  let c = r(0, 0, 1080, 1920, '#0E0806');
  c += tin(r(40, 170, 1000, 1640, '#5A3A2A', o(8)) + r(100, 230, 880, 1520, '#2E1C14', o(6)));
  c += tin(jersey(320, 520, 400, 320, '#6E3F2E', -3) + jersey(760, 560, 380, 340, '#4E5A5E', 4) + jersey(320, 1130, 420, 370, '#7A6A4A', 2) + jersey(770, 1170, 400, 380, '#5A2E24', -4) + jersey(540, 1560, 780, 270, AZ, 1));
  c += tin(r(10, 1780, 1060, 170, '#6B4630', o(8)) + r(10, 1780, 1060, 26, '#8A6448')) + `<circle cx="360" cy="1866" r="18" fill="#C9A24A" ${o(4)}/><circle cx="720" cy="1866" r="18" fill="#C9A24A" ${o(4)}/>`;
  c += r(0, 0, 1080, 170, '#080403') + tin(r(-20, 140, 1120, 44, '#4A2E22', o(6))) + p('M100 230H980V330H100Z', '#000', 'opacity=".35"');
  return c;
}
// ---------- La tapa de la cómoda, vista desde donde estás de pie ----------
function tapa() {
  const VX = 540, VY = -400, fx = (x0, Y) => VX + (x0 - VX) * (Y - VY) / (520 - VY);
  let c = r(0, 0, 1080, 1920, '#120C0A') + tin(r(-20, -20, 1120, 520, '#3A2419')) + rayas('M0 0H1080V500H0Z', 10, 1080, 0, 500, 54, '#2F1D15', 18);
  c += tin(p('M-20 476H1100V522H-20Z', '#4A2E22', o(6)) + p('M-20 522H1100L1300 1940H-220Z', '#6B4630', o(7)));
  c += linea([-20, 250, 520, 790, 1060].map(x0 => `M${x0} 522L${fx(x0, 1940)} 1940`).join(''), '#3A2418', 6) + linea([120, 380, 650, 920].map(x0 => `M${x0} 560C${fx(x0, 900) + 20} 900 ${fx(x0, 1300) - 20} 1300 ${fx(x0, 1900)} 1900`).join(''), '#5A3A2A', 5, 'opacity=".7"');
  c += tin(`<ellipse cx="880" cy="640" rx="112" ry="40" fill="#B8A68C" ${o(5)}/><ellipse cx="880" cy="633" rx="82" ry="25" fill="#8A7A64"/><ellipse cx="862" cy="630" rx="20" ry="8" fill="#C9A24A" ${o(3)}/><ellipse cx="900" cy="638" rx="18" ry="7" fill="#A88A3A" ${o(3)}/>` + p('M120 566H330L352 680H98Z', '#4A2E22', o(6)) + p('M98 680H352V722H98Z', '#2E1C14', o(5)));
  return c;
}
function madera() {
  let c = r(0, 0, 1200, 2100, '#6B4630') + linea([0, 240, 480, 720, 960, 1200].map(X => `M${X} 0V2100`).join(''), '#3A2418', 7);
  c += linea([90, 330, 600, 830, 1080].map((X, i) => `M${X} 0C${X + 30} 500 ${X - 26} 1000 ${X + 14} 1500S${X - 10} 1900 ${X} 2100`).join(''), '#5A3A2A', 5, 'opacity=".75"') + linea('M150 300C170 340 160 380 140 400M700 1200C720 1240 714 1280 690 1300M1000 700C1020 740 1010 790 990 810', '#4A2E20', 4, 'opacity=".7"');
  return tin(c);
}
// ---------- La lámpara de la mesita, de cerca ----------
function lampara(luz) {
  let c = tin(p('M-60 1250H1140L1200 1960H-120Z', '#4A2E22', o(8)) + p('M-60 1250H1140V1282H-60Z', '#6B4630'));
  c += tin(p('M640 1390L960 1350L990 1430L670 1476Z', '#5A2E24', o(6)) + p('M670 1476L990 1430V1458L672 1504Z', PAP, o(4)));
  c += tin(p('M790 1140H890L880 1370H800Z', '#7C8E94', `opacity=".45" ${o(5)}`)) + linea('M806 1250H874', '#9FB6BF', 4, 'opacity=".6"') + linea('M804 1160L812 1350', '#FFFFFF', 4, 'opacity=".3"');
  c += tin(`<ellipse cx="400" cy="1312" rx="142" ry="34" fill="#2A1C16" ${o(6)}/>` + p('M336 1302C324 1200 368 1120 380 1060H420C432 1120 476 1200 464 1302Z', '#6B4630', o(6)) + p('M420 1060C432 1120 476 1200 464 1302H430C440 1200 410 1120 404 1060Z', '#4A2E22') + r(388, 900, 24, 166, '#2A1C16', o(4)));
  c += tin(p('M250 560H550L680 920H120Z', luz ? '#F6CC8E' : '#4A3828', o(8))) + linea('M300 600L210 900M400 580V910M500 600L590 900', luz ? '#E0A866' : '#3A2C20', 5, 'opacity=".6"');
  if (luz) c += p('M140 920H660L560 980H240Z', '#FFF1D2', 'opacity=".8"') + halo(400, 760, 340, 260, A.luz, .5);
  return c;
}
// ---------- Puerta del dormitorio, de cerca: nadie ----------
function puertaCerca() {
  let c = r(0, 0, 1080, 1920, '#2B1B14') + rayas('M0 0H1080V1920H0Z', 10, 1080, 0, 1920, 60, '#24160F', 18);
  c += tin(r(250, 80, 620, 1900, '#4A2E22', o(9)) + r(300, 130, 520, 1850, '#030201'));
  c += p('M300 1980L470 1250H650L820 1980Z', '#0C0705') + r(470, 560, 180, 690, '#070403') + linea('M470 1250L300 1980M650 1250L820 1980M470 1250H650', '#1A100B', 4) + halo(560, 900, 150, 280, '#3A2A20', .25);
  c += tin(p('M300 130L120 40V2000L300 1980Z', '#5A3A2A', o(8)) + p('M150 160L270 200V900L150 880ZM150 1000L270 1010V1800L150 1840Z', '#4A2E22', o(5))) + `<circle cx="282" cy="1000" r="16" fill="#C9A24A" ${o(4)}/>`;
  c += tin(r(930, 880, 90, 140, '#C9BFA8', `rx="10" ${o(5)}`) + r(958, 920, 34, 60, '#E8E0CC', `rx="5" ${o(4)}`));
  return c;
}
// ---------- Marco, dorso y teléfono ----------
const marco = () => plu(`<path fill-rule="evenodd" d="M0 0H960V1270H0ZM80 80V1190H880V80Z" fill="#4A2E20" ${o(9)}/>` + p('M0 0H960L880 80H80Z', '#6B4630') + p('M960 0V1270L880 1190V80Z', '#3A2418') + p('M0 1270H960L880 1190H80Z', '#2E1C14') + p('M0 0V1270L80 1190V80Z', '#5A3A2A') + linea('M0 0L80 80M960 0L880 80M0 1270L80 1190M960 1270L880 1190', K, 4) + linea('M30 38Q300 28 640 44M36 120Q30 500 40 900', '#8A6448', 4, 'opacity=".6"')) + r(70, 70, 820, 1130, 'none', 'stroke="#C9A24A" stroke-width="7"') + r(78, 78, 804, 1114, 'none', o(5));
const dorso = () => plu(r(0, 0, 960, 1270, '#4A2E20', o(9)) + r(56, 56, 848, 1158, '#9C7E5C', o(5)) + p('M430 470H530L590 1180H370Z', '#7A5E40', o(5)) + [[300, 56], [660, 56], [300, 1214], [660, 1214], [56, 400], [56, 870], [904, 400], [904, 870]].map(([X, Y]) => r(X - 18, Y - 10, 36, 20, '#A9A59A', o(3))).join('') + linea('M120 200H420M120 240H360', '#7A5E40', 5, 'opacity=".6"'));
const movil = () => plu(`<path fill-rule="evenodd" d="M50 0H420Q470 0 470 50V890Q470 940 420 940H50Q0 940 0 890V50Q0 0 50 0ZM26 80V860H444V80Z" fill="#15181C" ${o(7)}/>` + r(195, 30, 80, 12, '#2A2F35', 'rx="6"') + linea('M40 104l-12 12l12 12', '#C9C3B0', 5) + linea('M400 110h4M412 110h4M424 110h4', '#C9C3B0', 6));

export function placas() {
  const S = [], add = (n, w, h, c, e = {}) => S.push({ n, w, h, c, ...e });
  // Las fotos (en coordenadas del hueco del marco, 800 × 1110)
  add('f-familia', 800, 1110, fotoFamilia(0), { d: 2.4 });
  add('f-cerca', 800, 1110, fotoFamilia(1), { d: 2.4 });
  add('f-manos', 800, 1110, fotoManos(0), { d: 2.4 });
  add('f-manos-det', 400, 470, fotoManos(0), { x: -40, y: -640, vx: 40, vy: 640, d: 7 });
  add('f-sombra', 800, 1110, fotoManos(1), { d: 2.4 });
  add('marco', 960, 1270, marco(), { x: 480, y: 635, d: 1.8 });
  add('dorso', 960, 1270, dorso(), { x: 480, y: 635, d: 1.4 });
  add('movil', 470, 940, movil(), { x: 235, y: 470, d: 1.6 });
  // Dormitorio
  add('cuarto-b', 1840, 3540, cuartoB(REAL), { x: 320, y: 720, vx: -320, vy: -720, d: 1.5 });
  add('cuarto-b-flash', 1000, 1390, cuartoB(FLASH), { x: -90, y: -250, vx: 90, vy: 250, d: 2.4 });
  add('cuarto-a', 1080, 1920, cuartoA(), { d: 1.4 });
  add('puerta-cerca', 1080, 1920, puertaCerca(), { d: 1.3 });
  add('comoda', 1080, 1920, comoda(), { d: 1.3 });
  add('cajon', 860, 240, cajonFrente(), { x: 430, y: 120, d: 1.6 });
  add('cajon-dentro', 860, 300, cajonDentro(), { x: 430, y: 0, d: 1.4 });
  add('cajon-arriba', 1080, 1920, cajonArriba(), { d: 1.3 });
  add('tapa', 1080, 1920, tapa(), { d: 1.3 });
  add('madera', 1200, 2100, madera(), { x: 600, y: 1050, d: 1.4 });
  add('lampara', 1080, 1920, lampara(0), { d: 1.3 });
  add('lampara-on', 1080, 1920, lampara(1), { d: 1.3 });
  // Tus manos (la izquierda lleva la pulsera)
  const M = (n, pose, izq, e = {}) => add(n, 460, 1000, tu(pose, { izq }), { x: 230, y: 330, d: 2, b: 2, ...e });
  M('tu-i', 'sostiene', 1); M('tu-d', 'sostiene', 0); M('tu-i-rel', 'relajada', 1); M('tu-d-rel', 'relajada', 0); M('tu-i-puno', 'puno', 1); M('tu-d-puno', 'puno', 0); M('tu-palma', 'palma', 0);
  M('tu-i-q', 'sostiene', 1, { b: 1 }); M('tu-d-q', 'sostiene', 0, { b: 1 });
  add('tu-i-macro', 240, 220, tu('sostiene', { izq: 1 }), { vx: 110, vy: 230, d: 7 });
  // La figura y su sombra
  add('criatura', 300, 700, criatura({ x: 150, y: 670, sinOjos: 1 }), { x: 150, y: 670, d: 1.2 });
  add('garra', 260, 520, g(130, 470, 1, garra()), { x: 130, y: 470, d: 1.2 });
  return S;
}

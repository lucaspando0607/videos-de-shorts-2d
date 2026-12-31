// Dibujos de «Nunca tapes la cámara a las 3:00», hechos con el kit. Ambiente Hogar: la única luz de color es el ámbar de la lámpara.
// Cada placa se dibuja una vez y se mueve en planos.js. Las medidas que planos.js necesita (manilla, cámara, hoja, pantalla) se repiten allí.
import { T, mezcla, p, linea, g, r, letra, halo, azar } from '../../estilo/kit/nucleo.mjs';
import { persona } from '../../estilo/kit/personajes.mjs';
import { mano } from '../../estilo/kit/manos.mjs';
import * as O from '../../estilo/kit/objetos.mjs';
const A = T.ambientes.hogar, K = T.marca.tinta, H = T.marca.hueso, LUZ = A.luz;
const o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`, tin = c => `<g filter="url(#tinta)">${c}</g>`, plu = c => `<g filter="url(#pluma)">${c}</g>`;
const MADERA = '#6D4B38', MADERA_S = '#3D271D', MANGA = { amb: 'hogar', piel: 'morena', manga: '#3C3446' };
const FONDO = { x: 60, y: 60, vx: -60, vy: -60 };                      // placa a sangre: 1200 × 2040, coordenadas de pantalla

// La lista: hoja escolar con imanes y letra adulta («ordenada»). La 3 la escribió El Copista
const REGLAS = [['A las tres,', 'no abras la puerta.'], ['Si golpean,', 'no respondas.'], ['Si te mira desde', 'la cámara,', 'tapa la lente.']];
const lista = (e = {}) => O.lista({ amb: 'expediente', soporte: 'hogar', mano: 'ordenada', w: 760, tam: 62, intrusa: 3, reglas: REGLAS, ...e });

const papelPintado = (x0, y0, w, h, sem = 3) => { const a = azar(sem); let s = r(x0, y0, w, h, '#2A1A15'); for (let X = x0; X < x0 + w; X += 120) s += r(X + 20, y0, 54, h, '#311F18') + linea(`M${X + 96} ${y0}V${y0 + h}`, '#3A251C', 4, `opacity="${(.4 + a() * .3).toFixed(2)}"`); return s; };
const tablas = (y0, y1, fx = 540, sem = 5) => { let s = ''; for (let i = -8; i < 16; i++) s += `M${fx + (i - 4) * 70} ${y0}L${fx + (i - 4) * 230} ${y1}`; for (const [q, y] of [[0, y0 + 40], [1, y0 + 110], [2, y0 + 220], [3, y0 + 380]]) s += `M-60 ${y}H1140`; return linea(s, '#3A251C', 5); };
const vetas = (x0, y0, w, h, sem) => { const a = azar(sem); let s = ''; for (let i = 0; i < 7; i++) { const X = x0 + 20 + a() * (w - 40); s += `M${X.toFixed(0)} ${y0}C${(X + 14 - a() * 28).toFixed(0)} ${y0 + h * .3} ${(X - 10 + a() * 20).toFixed(0)} ${y0 + h * .7} ${(X + 6 - a() * 12).toFixed(0)} ${y0 + h}`; } return linea(s, '#4E3326', 3.5, 'opacity=".7"'); };

// Puerta del cuarto, vista desde la cama. Manilla aparte (pivote en 700,1000)
function cuarto() {
  let c = papelPintado(-60, -60, 1200, 1620) + tin(r(-60, 140, 1200, 18, '#3A251C', o(5)) + p('M-60 1500H1140V1980H-60Z', '#1D120E', o(8))) + tablas(1500, 1980);
  c += tin(p('M140 1700L940 1700L1060 1980H20Z', '#3A2620', o(6)) + linea('M190 1730H890M120 1840H960', '#5A3A2A', 6, 'opacity=".6"'));                 // alfombra
  c += tin(r(300, 390, 480, 1112, '#3A2519', o(9)) + r(340, 430, 400, 1070, MADERA, o(8)) + r(380, 480, 320, 420, mezcla(MADERA, K, .2), o(6)) + r(380, 980, 320, 440, mezcla(MADERA, K, .2), o(6)));
  c += vetas(340, 430, 400, 1070, 7) + p('M610 430H740V1500H600Z', MADERA_S, 'opacity=".55"') + r(340, 1490, 400, 12, '#050302');
  c += `<circle cx="700" cy="1000" r="30" fill="#8A6A3A" ${o(5)}/>` + r(694, 1050, 14, 26, '#050302', 'rx="5"');                                   // roseta y bocallave
  c += tin(r(-60, 1060, 260, 470, '#24160F', o(7)) + r(-60, 1040, 280, 40, '#3A251C', o(6)) + r(-40, 1120, 200, 160, '#1D120E', o(5)) + r(-40, 1310, 200, 160, '#1D120E', o(5)));   // cómoda
  c += tin(r(860, 300, 300, 1220, MADERA_S, o(9)) + r(880, 330, 280, 1160, mezcla(MADERA, K, .3), o(6))) + `<g transform="translate(902 640) rotate(2) scale(.2)">${lista()}</g>`; // armario, de lado
  c += g(60, 600, 1, tin(r(-40, -60, 160, 200, '#3A251C', o(6)) + r(-20, -40, 120, 160, '#1D120E')));                                                   // un cuadro
  return c;
}
// El armario de frente, con la hoja
function armario() {
  let c = papelPintado(-60, -60, 1200, 1620, 9) + tin(p('M-60 1560H1140V1980H-60Z', '#1D120E', o(8))) + tablas(1560, 1980, 540, 9);
  c += tin(r(110, 150, 860, 1430, MADERA_S, o(10)) + r(140, 190, 395, 1340, MADERA, o(7)) + r(545, 190, 395, 1340, mezcla(MADERA, K, .12), o(7)) + r(100, 120, 880, 50, '#4E3326', o(7)) + r(130, 1530, 820, 60, '#2B1B16', o(6)));
  c += vetas(140, 190, 395, 1340, 11) + vetas(545, 190, 395, 1340, 13) + p('M800 190H940V1530H780Z', MADERA_S, 'opacity=".45"');
  c += tin(r(500, 800, 22, 160, '#C09A74', `rx="10" ${o(5)}`) + r(558, 800, 22, 160, '#C09A74', `rx="10" ${o(5)}`));
  c += tin(r(980, 1180, 200, 400, '#2B1B16', o(7)) + r(970, 1160, 220, 30, '#4E3326', o(6)));                                                        // mesita
  return c;
}
// Estante junto a la cama: libros, una taza; la cámara va aparte
function estante() {
  let c = papelPintado(-60, -60, 1200, 2100, 15);
  c += tin(r(-60, 1150, 1200, 46, '#5A3A2A', o(8)) + r(-60, 1196, 1200, 20, '#2B1B16') + p('M120 1216L170 1216L150 1300Z', '#2B1B16', o(5)) + p('M900 1216L950 1216L930 1300Z', '#2B1B16', o(5)));
  const lib = [[40, 70, 330, '#5A3A2A'], [112, 56, 300, '#7A5236'], [170, 64, 350, '#3E2A22'], [236, 50, 280, '#8A6A4A'], [288, 74, 320, '#4E3326']];
  c += tin(lib.map(([X, w, h, col]) => r(X, 1150 - h, w, h, col, o(5)) + r(X + 8, 1150 - h * .8, w - 16, 14, mezcla(col, '#FFFFFF', .25), 'opacity=".5"')).join('') + p('M364 1150L420 860L484 872L430 1150Z', '#6D4B38', o(5)));
  c += O.taza({ x: 880, y: 1090, s: .8, color: '#A8754C' }).replace(/<path d="M-14 -30[^>]*\/>/, '');
  c += linea('M-60 1500C200 1520 600 1480 1140 1520', K, 4, 'opacity=".3"') + p('M-60 1560H1140V1980H-60Z', '#160E0B') + tin(p('M-60 1600C300 1560 700 1580 1140 1620V1980H-60Z', '#3A2A2A', o(7)));   // cabecera, abajo
  return c;
}
// Pasillo, desde el umbral: vacío
function pasillo() {
  const F = [540, 880];
  let c = r(-60, -60, 1200, 2100, '#120C0A') + tin(p('M-60 -60L430 700V1080L-60 1980Z', '#24160F') + p('M1140 -60L650 700V1080L1140 1980Z', '#1E130E') + p('M-60 -60H1140L650 700H430Z', '#100A08') + p('M-60 1980L430 1080H650L1140 1980Z', '#1A100C') + r(430, 700, 220, 380, '#1B120E', o(6)));
  c += tin(p('M455 760H625V900H455Z', '#2E2622', o(5)) + linea('M540 760V900M455 830H625', '#120C0A', 6));                                                // ventana del fondo, sin luz
  c += tin(p('M770 520L900 340V1350L770 1180Z', '#2B1B16', o(6)) + `<circle cx="790" cy="880" r="9" fill="#8A6A3A" ${o(3)}/>`);                         // otra puerta, cerrada
  c += tin(p('M190 460L300 560V900L190 920Z', '#2B1B16', o(5)) + p('M205 490L285 570V880L205 895Z', '#1B120E'));                                       // cuadro torcido
  c += tin(p('M470 1080H610L790 1980H290Z', '#2E1C17', o(5)) + linea('M500 1200H580M480 1350H600M455 1550H625', '#4E3326', 6, 'opacity=".6"'));        // alfombra
  let L = ''; for (let i = 1; i < 6; i++) { const u = i / 6; L += `M${430 - 490 * u} ${700 - 760 * u}L${430 - 490 * u} ${1080 + 900 * u}`; } c += linea(L, '#2A1A15', 4, 'opacity=".5"');
  c += tin(r(-60, -60, 180, 2100, '#3A2519', o(9)) + r(960, -60, 180, 2100, '#3A2519', o(9)) + r(-60, -60, 1200, 170, '#3A2519', o(9))) + linea('M120 110V1980M960 110V1980M120 110H960', LUZ, 5, 'opacity=".35"');
  return c;
}
// Cámara doméstica: cuerpo, lente, base. El piloto (rojo) lo enciende planos.js en (-58,-22)
const camara = () => plu(p('M-70 70H70L56 92H-56Z', '#1E2326', o(6)) + linea('M0 70V30', '#2B3236', 18) + `<rect x="-96" y="-82" width="192" height="120" rx="34" fill="#D8D2C4" ${o(7)}/>` + p('M40 -80C70 -80 96 -60 96 -30V6C96 26 80 38 56 38H30C56 20 62 -40 40 -80Z', '#A39C8C')
  + `<circle cx="12" cy="-22" r="40" fill="#1B1F22" ${o(6)}/><circle cx="12" cy="-22" r="24" fill="#0A0C0E"/><circle cx="12" cy="-22" r="10" fill="#22303A"/><ellipse cx="0" cy="-34" rx="9" ry="6" fill="#DCE8EC" opacity=".7"/><circle cx="-58" cy="-22" r="8" fill="#3A1A16" ${o(3)}/>`);
// El paño: en la mano (cuelga) y puesto sobre la cámara
const TELA = '#7A5236', TELA_S = '#4A2E20';
const panoMano = () => plu(p('M-150 0C-90 -20 90 -20 150 0C170 160 180 330 160 470C120 500 60 480 20 500C-30 520 -90 490 -150 500C-170 330 -170 160 -150 0Z', TELA, o(7)) + p('M60 -10C110 -14 150 0 150 0C170 160 180 330 160 470C130 490 100 486 70 490C100 320 100 140 60 -10Z', TELA_S) + linea('M-90 20C-80 180 -100 330 -86 480M-10 10C0 200 -20 340 -4 500', TELA_S, 5) + linea('M-150 60H150M-158 420H162', '#A8754C', 6, 'opacity=".6"'));
const panoPuesto = () => plu(p('M-150 120C-160 40 -130 -110 -40 -140C30 -160 120 -130 150 -40C170 30 180 90 190 130C120 150 60 130 0 150C-60 160 -110 140 -150 120Z', TELA, o(7)) + p('M40 -150C110 -130 160 -60 170 20C180 70 186 110 190 130C150 140 110 140 80 140C110 60 100 -60 40 -150Z', TELA_S) + linea('M-100 -60C-80 0 -96 60 -110 130M-20 -130C-10 -40 -30 40 -20 150M60 -120C70 -40 60 60 70 140', TELA_S, 5) + linea('M-156 100C-80 120 80 120 186 110', '#A8754C', 6, 'opacity=".6"'));
// Teléfono: pantalla de (-280,-500) a (280,500) respecto al centro
const telefono = () => p('M-306 -572Q-306 -602 -276 -602H276Q306 -602 306 -572V572Q306 602 276 602H-276Q-306 602 -306 572Z', '#0A0D10', 'stroke="#2E2A28" stroke-width="7"') + r(-280, -500, 560, 1000, '#050607') + r(-60, -560, 120, 18, '#1A1C1E', 'rx="9"') + `<circle cx="0" cy="551" r="22" fill="none" stroke="#2E2A28" stroke-width="4"/>`;

// La entidad: alta, delgada, de espaldas, con los nudillos contra la puerta. Pies en (0,0)
const PIELE = '#B9AE98', ROPAE = '#1B1512';
function ente(cara) {
  const cuerpo = p('M-70 -640C-96 -560 -100 -420 -86 -300L-74 -20H-20L-6 -300H6L20 -20H74L86 -300C100 -420 96 -560 70 -640C40 -664 -40 -664 -70 -640Z', ROPAE, o(6))
    + p('M-74 -20L-84 0H-14L-20 -20ZM20 -20L14 0H84L74 -20Z', '#0E0B0A', o(5)) + linea('M-30 -620C-36 -500 -30 -400 -40 -300', '#3A2D28', 4, 'opacity=".7"');
  const PM = mezcla(PIELE, K, .35);
  const brazoI = linea('M-70 -610C-110 -500 -116 -400 -104 -280', K, 40) + linea('M-70 -610C-110 -500 -116 -400 -104 -280', ROPAE, 28) + `<ellipse cx="-104" cy="-264" rx="15" ry="24" fill="${PM}" ${o(5)}/>` + linea('M-112 -244V-200M-102 -240V-190M-93 -244V-204', PM, 8);
  const brazoD = linea('M66 -610C120 -660 140 -720 110 -800', K, 40) + linea('M66 -610C120 -660 140 -720 110 -800', ROPAE, 28) + `<ellipse cx="108" cy="-822" rx="20" ry="23" fill="${PM}" ${o(5)}/>` + linea('M94 -836h26M92 -823h30M95 -810h24', K, 4, 'opacity=".7"');   // puño en alto: los nudillos
  const cuello = p('M-20 -660L-16 -700H16L20 -660Z', PIELE, o(5));
  const cabeza = cara ? g(0, -770, .42, persona({ amb: 'hogar', piel: PIELE, pelo: 'largo', colorPelo: '#120D0B', ropa: 'camisa', soloCabeza: true, ojos: 'copia', boca: 'apretada', cejas: 'neutras' }))
    : `<ellipse cx="0" cy="-772" rx="46" ry="62" fill="#120D0B" ${o(6)}/>` + p('M-46 -760C-52 -700 -40 -640 -30 -600H30C40 -640 52 -700 46 -760Z', '#120D0B', o(5)) + linea('M-24 -820C-30 -760 -20 -700 -26 -640M14 -826C20 -760 10 -700 18 -640', '#3A2D28', 4, 'opacity=".7"');
  return plu(brazoI + cuerpo + cuello + brazoD + cabeza);
}
// La entidad inclinada sobre la almohada (plano 17): busto, de cerca
function inclinada() {
  return plu(p('M-300 520C-280 300 -180 200 -40 180C80 170 200 220 260 330C300 400 320 470 330 520Z', ROPAE, o(8)) + linea('M-200 300C-150 260 -60 230 20 232', '#3A2D28', 5, 'opacity=".7"')
    + p('M-50 190L-40 110H50L60 190Z', PIELE, o(6)) + g(0, 0, 1, `<g transform="rotate(-24)">${persona({ amb: 'hogar', piel: PIELE, pelo: 'largo', colorPelo: '#120D0B', ropa: 'camisa', soloCabeza: true, ojos: 'copia', boca: 'apretada', cejas: 'neutras' })}</g>`)
    + linea('M240 330C300 420 320 560 300 700', K, 52) + linea('M240 330C300 420 320 560 300 700', ROPAE, 38) + `<ellipse cx="300" cy="720" rx="30" ry="40" fill="${PIELE}" ${o(5)}/>` + linea('M284 750V810M300 754V820M316 750V806', PIELE, 12));
}

// Vista de la cámara del estante: el cuarto, de arriba, con la puerta al fondo y la almohada abajo a la izquierda
function vista() {
  let c = papelPintado(-60, -60, 1200, 1460, 21) + tin(r(-60, 300, 1200, 14, '#3A251C') + p('M-60 1340H1140V1980H-60Z', '#2A1A15', o(7)));
  let L = ''; for (let i = -6; i < 14; i++) L += `M${540 + (i - 4) * 60} 1340L${540 + (i - 4) * 170} 1980`; for (const y of [1380, 1450, 1560, 1720]) L += `M-60 ${y}H1140`; c += linea(L, '#3A251C', 5);
  c += tin(r(360, 520, 360, 830, '#3A2519', o(8)) + r(390, 550, 300, 795, MADERA, o(7)) + r(420, 590, 240, 310, mezcla(MADERA, K, .2), o(5)) + r(420, 960, 240, 340, mezcla(MADERA, K, .2), o(5))) + vetas(390, 550, 300, 795, 17) + `<circle cx="650" cy="930" r="20" fill="#8A6A3A" ${o(4)}/>` + r(600, 926, 50, 14, '#C9A25E', `rx="6" ${o(3)}`);
  c += tin(r(820, 360, 320, 1060, MADERA_S, o(8)) + r(840, 390, 300, 1000, mezcla(MADERA, K, .3), o(5))) + `<g transform="translate(870 660) rotate(2) scale(.16)">${lista()}</g>`;
  c += tin(r(-60, 900, 240, 480, '#24160F', o(6)) + r(-60, 880, 260, 34, '#3A251C', o(5)));
  c += tin(p('M-60 1560C60 1520 260 1530 380 1600C440 1640 460 1760 440 1980H-60Z', '#5A4A40', o(8)) + p('M-60 1700C120 1650 300 1680 400 1760L420 1980H-60Z', '#3E322C', o(6)) + linea('M20 1600C80 1640 180 1660 300 1640', '#2A201C', 5));   // almohada y sábana
  return c;
}
// La cama, desde arriba: sábana con pliegues
function sabana() {
  let c = r(-60, -60, 1200, 2100, '#4A3A34') + tin(p('M-60 -60H1140V2040H-60Z', '#5A4A40'));
  // Manta a cuadros, para que se lea como tela de cama y no como pared
  let cu = ''; for (let X = -60; X < 1140; X += 240) cu += r(X + 150, -60, 70, 2100, '#4E3F38', 'opacity=".7"'); for (let Y = 60; Y < 2040; Y += 240) cu += r(-60, Y + 150, 1200, 70, '#4E3F38', 'opacity=".6"');
  for (let X = -60; X < 1140; X += 240) cu += linea(`M${X + 40} -60V2040`, '#7A6658', 4, 'opacity=".5"'); for (let Y = 60; Y < 2040; Y += 240) cu += linea(`M-60 ${Y + 40}H1140`, '#7A6658', 4, 'opacity=".45"');
  c += cu + p('M-60 1240C200 1180 420 1320 640 1260C820 1210 980 1300 1140 1260V2040H-60Z', '#000', 'opacity=".12"') + linea('M120 -60C160 600 60 1200 180 2040M760 -60C700 500 820 1300 720 2040', '#F2D9B8', 10, 'opacity=".08"');
  const a = azar(31); let L = '', S = ''; for (let i = 0; i < 12; i++) { const X = -40 + i * 100 + a() * 40, Y = 100 + a() * 300; L += `M${X.toFixed(0)} ${Y.toFixed(0)}C${(X + 60 + a() * 60).toFixed(0)} ${(Y + 400).toFixed(0)} ${(X - 40 + a() * 80).toFixed(0)} ${(Y + 900).toFixed(0)} ${(X + 30).toFixed(0)} ${(Y + 1500).toFixed(0)}`; S += `M${(X + 14).toFixed(0)} ${Y.toFixed(0)}C${(X + 74 + a() * 50).toFixed(0)} ${(Y + 400).toFixed(0)} ${(X - 20 + a() * 60).toFixed(0)} ${(Y + 900).toFixed(0)} ${(X + 44).toFixed(0)} ${(Y + 1500).toFixed(0)}`; }
  c += linea(S, '#3A2D28', 22, 'opacity=".55"') + linea(L, K, 4, 'opacity=".45"') + linea('M-60 260C300 300 700 230 1140 280', '#6E5C52', 30) + linea('M-60 260C300 300 700 230 1140 280', K, 5) + linea('M-60 300C300 336 700 268 1140 318', '#3A2D28', 8, 'opacity=".6"');
  return c;
}
// La cama, desde tu almohada: la sábana baja hasta los pies; al fondo, la puerta
function camaPov() {
  let c = papelPintado(-60, -60, 1200, 1100, 41) + tin(r(-60, 1000, 1200, 80, '#1D120E'));
  c += tin(r(400, 430, 280, 620, '#3A2519', o(7)) + r(420, 450, 240, 600, mezcla(MADERA, K, .25), o(6))) + `<circle cx="630" cy="760" r="12" fill="#8A6A3A" ${o(3)}/>`;
  c += tin(p('M-60 980C200 940 880 940 1140 980V1050H-60Z', '#3E2A22', o(7)) + p('M-60 1040C120 1000 960 1000 1140 1040L1140 1980H-60Z', '#5A4A40', o(8)) + p('M600 1050C780 1040 980 1060 1140 1090V1980H700C760 1700 700 1300 600 1050Z', '#463832'));
  c += linea('M120 1980C200 1600 300 1300 420 1080M460 1980C470 1600 500 1300 540 1060M860 1980C820 1600 760 1300 700 1070', '#3A2D28', 14, 'opacity=".6"') + linea('M220 1980C290 1640 360 1360 450 1090M940 1980C880 1640 800 1350 730 1080', K, 4, 'opacity=".4"');
  c += tin(p('M-60 1600C200 1560 300 1700 560 1680C780 1660 900 1580 1140 1620V1980H-60Z', '#6E5C52', o(7))) + linea('M-60 1660C200 1620 300 1760 560 1740C780 1720 900 1640 1140 1680', '#4A3A34', 8, 'opacity=".7"');   // el borde doblado de la sábana, cerca
  return c;
}
// Lámpara de mesilla: la luz ámbar de todo el episodio
const lamparita = () => tin(p('M-60 150H60L44 40H-44Z', '#4E3326', o(6)) + linea('M0 40V-40', '#2B1B16', 12)) + `<path d="M-110 -40H110L70 -200H-70Z" fill="${mezcla(LUZ, '#FFFFFF', .2)}" ${o(7)}/>` + p('M40 -200H70L110 -40H70Z', mezcla(LUZ, K, .25)) + halo(0, -120, 260, 220, LUZ, .55);

export function placas() {
  const S = [], add = (n, w, h, c, e = {}) => S.push({ n, w, h, c, ...e });
  // ---------- La lista ----------
  add('hoja', 860, 800, lista({ x: 50, y: 60 }), { d: 2 });
  add('hoja-macro', 800, 300, lista({ x: 50, y: 60 }), { d: 4.6, vx: 60, vy: 430 });
  add('brillo3', 860, 800, [['3.'], REGLAS[2]].map((L, i) => L.map((l, j) => letra(l, { x: i ? 167.8 : 108.9, y: 505.2 + j * 69.44, tam: 62, mano: 'ordenada', pulso: 0, color: '#FFE9C8' })).join('')).join(''), { d: 2 });
  // ---------- Lugares ----------
  const c = cuarto();
  add('cuarto', 1200, 2040, c, { ...FONDO, d: 1.2 });
  add('cuarto-macro', 560, 880, c, { x: -380, y: -640, vx: 380, vy: 640, d: 3 });
  add('manilla', 330, 120, plu(r(20, 40, 250, 40, '#C9A25E', `rx="18" ${o(6)}`) + r(30, 62, 236, 14, '#8A6A3A', 'rx="7"') + linea('M40 48H250', '#F2D9A0', 5, 'opacity=".8"') + `<circle cx="270" cy="60" r="34" fill="#C9A25E" ${o(6)}/><circle cx="262" cy="52" r="10" fill="#F2D9A0" opacity=".8"/>`), { x: 270, y: 60, d: 3 });
  add('armario', 1200, 2040, armario(), { ...FONDO, d: 1.2 });
  add('estante', 1200, 2040, estante(), { ...FONDO, d: 1.3 });
  add('pasillo', 1200, 2040, pasillo(), { ...FONDO, d: 1.2 });
  add('vista', 1200, 2040, vista(), { ...FONDO, d: 1.4 });
  add('sabana', 1200, 2100, sabana(), { ...FONDO, d: 1.3 });
  add('cama-pov', 1200, 2040, camaPov(), { ...FONDO, d: 1.2 });
  // Las piezas dibujadas alrededor de (0,0) se desplazan a su origen (x, y) para que quepan en la placa
  const en = (w, h, X, Y, c, e = {}) => ({ w, h, c: g(X, Y, 1, c), x: X, y: Y, ...e });
  const pon = (n, o) => add(n, o.w, o.h, o.c, o);
  pon('lamparita', en(560, 520, 280, 360, lamparita(), { d: 1.6 }));
  for (const h of ['2:59', '3:00']) add('reloj-' + h.replace(':', ''), 420, 240, O.reloj({ x: 50, y: 50, hora: h, color: LUZ }), { x: 210, y: 104, d: 2.6 });
  // ---------- Objetos ----------
  pon('camara', en(220, 200, 110, 100, camara(), { d: 3, b: 2 }));
  pon('pano-mano', en(380, 560, 190, 30, panoMano(), { d: 2, b: 2 }));
  pon('pano-puesto', en(420, 340, 200, 170, panoPuesto(), { d: 2.4, b: 2 }));
  pon('tel', en(640, 1240, 320, 620, telefono(), { d: 1.8 }));
  // ---------- La entidad (no parpadea: ojos «copia») ----------
  pon('ente', en(340, 940, 170, 920, ente(0), { d: 2, b: 2 }));
  pon('ente-cara', en(340, 940, 170, 920, ente(1), { d: 3, b: 2 }));
  pon('inclinada', en(760, 1100, 380, 260, inclinada(), { d: 2, b: 2 }));
  // ---------- Tus manos ----------
  for (const q of ['relajada', 'toca', 'sostiene', 'palma', 'puno']) add('tu-' + q, 460, 1000, mano(q, { ...MANGA, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 1.8, b: 2 });
  return S;
}

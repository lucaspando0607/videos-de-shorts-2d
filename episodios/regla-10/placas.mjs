// Dibujos del episodio, hechos con el kit. Cada placa se dibuja una vez y se mueve en planos.js.
// Nuevo: la familia (madre y padre impostores, Mateo, la madre y el padre verdaderos), Mateo de espaldas, el abrazo del recuerdo,
// la foto con el hueco, la cámara de video (con agarre), cocina, mesa, sala, escalera, bajo la cama, cuarto, jardín, caída y puerta.
// Todas las personas tienen el origen en el centro de la cabeza: así las caras recortadas coinciden con el cuerpo entero.
import { T, mezcla, p, linea, g, r, halo, azar } from '../../estilo/kit/nucleo.mjs';
import { piezas } from '../../estilo/kit/personajes.mjs';
import { mano } from '../../estilo/kit/manos.mjs';
import * as O from '../../estilo/kit/objetos.mjs';
const A = T.ambientes.hogar, K = T.marca.tinta, LUZ = A.luz;
const o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`, tin = c => `<g filter="url(#tinta)">${c}</g>`, plu = c => `<g filter="url(#pluma)">${c}</g>`;

// ---------- Reparto ----------
export const MI = { amb: 'hogar', piel: 'clara', pelo: 'recogido', colorPelo: '#21160F', ropa: 'abrigo', colorRopa: '#3A2542', cejas: 'neutras' };   // madre impostora
export const PI = { amb: 'hogar', piel: 'trigena', pelo: 'calvo', colorPelo: '#1E1612', barba: 1, colorBarba: '#1E1612', ropa: 'camisa', colorRopa: '#5C3F2A' };   // padre impostor
export const MT = { amb: 'hogar', piel: 'trigena', pelo: 'corto', colorPelo: '#3B2519', ropa: 'capucha', colorRopa: '#4F5D6B' };   // Mateo
export const MV = { amb: 'hogar', piel: 'trigena', pelo: 'largo', colorPelo: '#5A3925', ropa: 'vestido', colorRopa: '#B59E7C' };   // madre verdadera
export const PV = { amb: 'hogar', piel: 'trigena', pelo: 'corto', colorPelo: '#2B1D16', ropa: 'camisa', colorRopa: '#C9C1AD' };   // padre verdadero
const pielDe = k => mezcla(k, LUZ, .16), sombraDe = k => mezcla(mezcla(k, A.sombra, .74), LUZ, .05);

/** Cuencas de la imitación: redondas, sin párpado. Las pupilas (sin brillo) se dibujan en planos.js para que se muevan. */
const cuencas = () => [-1, 1].map(l => `<circle cx="${l * 42}" cy="-22" r="21" fill="${l < 0 ? '#EFE8D8' : mezcla('#EFE8D8', A.sombra, .25)}" stroke="${K}" stroke-width="5"/>`).join('');
const anguloso = linea('M-86 4L-60 50M86 4L60 50', K, 3.2, 'opacity=".5"') + linea('M-62 -40l-14 -4M62 -40l14 -4', K, 2.5, 'opacity=".4"');
const BOCA = {
  s0: linea('M-24 90Q0 92 25 89', K, 6) + linea('M-9 103Q0 105 10 103', K, 3, 'opacity=".45"'),
  s1: linea('M-30 88Q0 98 30 86', K, 6) + linea('M-34 84l-5 -3M34 82l5 -3', K, 3.5, 'opacity=".7"'),
  s2: linea('M-40 82Q0 106 40 80', K, 6.5) + linea('M-46 76l-6 -5M46 74l6 -5', K, 3.5, 'opacity=".7"') + linea('M-14 113Q0 116 14 113', K, 3, 'opacity=".45"'),
  hs: p('M-38 82Q0 96 38 80Q30 112 0 113Q-30 112 -38 82Z', '#2A0F12', `stroke="${K}" stroke-width="5"`) + p('M-30 84Q0 95 30 83L27 91Q0 100 -27 92Z', '#D9CDB8'),
  entre: p('M-18 88Q0 84 18 88Q14 100 0 101Q-14 100 -18 88Z', '#2A0F12', `stroke="${K}" stroke-width="4.5"`),
  sonrie: linea('M-30 86Q0 100 30 85', K, 6) + linea('M-34 82l-4 -3M34 81l4 -3', K, 3.2, 'opacity=".6"'),
};
/** Persona a partir de sus piezas, con ojos o boca a medida. solo: solo la cabeza. */
function cuerpo(q, { ojos, boca, extra = '', solo, encima = '' } = {}) {
  const z = piezas(q), gi = q.giro || 0;
  return `<g filter="url(#pluma)"><g transform="rotate(${gi} 0 170)">${z.detras}</g>${solo ? '' : z.cuello + z.cuerpo}${encima}<g transform="rotate(${gi} 0 170)">${z.cabeza}${ojos ?? z.ojos}${z.cejas}${z.nariz}${z.barba}${boca ?? z.boca}${extra}${z.gafas}${z.pelo}</g></g>`;
}
const impostora = boca => cuerpo(MI, { ojos: cuencas(), boca: BOCA[boca], extra: anguloso });

/** Mateo de espaldas: la nuca, las orejas y la capucha caída. */
function espalda() {
  const piel = pielDe('#C99068'), som = sombraDe('#C99068'), cp = MT.colorPelo, cr = MT.colorRopa, crs = mezcla(cr, K, .55), luz = mezcla(cr, LUZ, .7);
  const base = 'M-62 168C-120 196 -210 206 -238 262C-262 330 -268 460 -270 640L270 640C268 460 262 330 238 262C210 206 120 196 62 168C40 214 -40 214 -62 168Z';
  let s = p(base, cr, o()) + p('M36 206L62 168C120 196 210 206 238 262C262 330 268 460 270 640L64 640C96 520 60 420 74 330C56 290 40 250 36 206Z', crs);
  s += linea('M0 250V640', K, 4, 'opacity=".45"') + linea('M-232 268C-252 330 -260 440 -262 600', luz, 5, 'opacity=".55"');
  s += p('M-50 92L-58 200H58L50 92Z', som, `stroke="${K}" stroke-width="6"`) + p('M-52 120L-58 200H-24L-26 120Z', piel);
  s += p('M-120 150C-168 196 -140 280 0 290C140 280 168 196 120 150C90 236 -90 236 -120 150Z', mezcla(cr, K, .22), o()) + p('M30 236C80 230 130 214 150 180C160 230 130 272 60 286Z', crs, 'opacity=".8"') + linea('M-96 176C-60 236 60 236 96 176', luz, 4, 'opacity=".5"');
  s += p('M-94 -34C-116 -46 -120 -8 -106 14C-100 24 -94 24 -90 18Z', piel, `stroke="${K}" stroke-width="6"`) + p('M94 -34C116 -46 120 -8 106 14C100 24 94 24 90 18Z', som, `stroke="${K}" stroke-width="6"`);
  s += p('M-104 -40C-120 -150 -66 -206 0 -206C66 -206 120 -150 104 -40C102 30 84 92 52 122C22 132 -22 132 -52 122C-84 92 -102 30 -104 -40Z', cp, o()) + p('M10 -206C66 -206 120 -150 104 -40C102 30 84 92 52 122C40 126 26 128 14 129C40 60 44 -100 10 -206Z', mezcla(cp, K, .45));
  s += linea('M-78 -140C-50 -176 -10 -186 20 -180M-90 -60C-80 -110 -50 -140 -20 -150M-60 60C-70 20 -74 -20 -70 -60M-20 100C-30 60 -34 20 -30 -20', mezcla(cp, LUZ, .5), 4, 'opacity=".6"');
  return plu(s);
}

/** El abrazo del recuerdo: la madre verdadera consuela a Mateo pequeño. */
function abrazo(ojos) {
  const nino = { ...MT, pelo: 'flequillo', colorRopa: '#7C8C96' }, pi = pielDe('#C99068'), cr = MV.colorRopa;
  const ninoCab = g(-150, 250, .62, cuerpo(nino, { solo: 1, ojos: linea('M-67 -19Q-42 -6 -17 -21', K, 7) + linea('M17 -21Q42 -6 67 -19', K, 7), boca: BOCA.s0, extra: '<ellipse cx="-62" cy="40" rx="20" ry="11" fill="#D9836A" opacity=".35"/>' }));
  const ninoCuerpo = p('M-250 330C-260 420 -250 560 -240 640H-50C-40 560 -40 420 -60 330C-100 300 -210 300 -250 330Z', '#7C8C96', o()) + p('M-110 316C-80 330 -60 340 -60 360C-40 440 -40 560 -50 640H-110C-90 520 -100 400 -110 316Z', mezcla('#7C8C96', K, .45));
  const brazo = linea('M150 300C120 380 0 420 -130 390', K, 70) + linea('M150 300C120 380 0 420 -130 390', mezcla(cr, K, .35), 56) + `<ellipse cx="-150" cy="384" rx="44" ry="30" fill="${pi}" ${o(6)}/>` + linea('M-176 372l-20 -6M-182 388l-22 0M-176 402l-18 6', K, 3.5);
  return cuerpo({ ...MV, giro: -7, ojos: ojos === 'c' ? 'cerrados' : 'abiertos', mirada: [-7, 8], cejas: 'neutras' }, { encima: ninoCuerpo + ninoCab + brazo, boca: BOCA.sonrie });
}

/** Figura del jardín, vista desde el segundo piso: cabeza pequeña y cuerpo acortado. */
function figJ(q, pose) {
  const pi = pielDe('#C99068'), cr = q.colorRopa, crs = mezcla(cr, K, .5);
  const hombro = [[-70, 92], [70, 92]], fin = { abajo: [[-92, 300], [92, 300]], arriba: [[-150, -130], [150, -130]], senala: [[-300, 250], [96, 300]], cabeza: [[-58, -90], [58, -90]], pecho: [[-20, 170], [20, 170]] }[pose];
  const brazo = (i, d) => linea(d, K, 42) + linea(d, i ? crs : cr, 30);
  const curva = i => { const [a, b] = hombro[i], [c, e] = fin[i], mx = (a + c) / 2 + (i ? 30 : -30), my = (b + e) / 2 + 20; return `M${a} ${b}Q${mx} ${my} ${c} ${e}`; };
  const manoJ = i => `<ellipse cx="${fin[i][0]}" cy="${fin[i][1]}" rx="22" ry="18" fill="${pi}" ${o(5)}/>`;
  let s = p('M-62 330L-52 560H-12L-4 330Z', '#4A3C30', o(6)) + p('M4 330L12 560H52L62 330Z', mezcla('#4A3C30', K, .4), o(6));
  s += p('M-72 74C-94 130 -98 250 -86 340H86C98 250 94 130 72 74C40 60 -40 60 -72 74Z', cr, o(6)) + p('M20 64C50 66 64 70 72 74C94 130 98 250 86 340H30C50 240 44 130 20 64Z', crs);
  const atras = pose === 'arriba' || pose === 'cabeza';
  if (!atras) s += brazo(0, curva(0)) + brazo(1, curva(1)) + manoJ(0) + manoJ(1);
  else s += brazo(0, curva(0)) + brazo(1, curva(1));
  s += g(0, 0, .55, cuerpo(q, { solo: 1, ojos: [-1, 1].map(l => `<ellipse cx="${l * 42}" cy="-20" rx="13" ry="10" fill="${K}"/>`).join(''), boca: pose === 'cabeza' ? BOCA.entre : BOCA.s0 }));
  if (atras) s += manoJ(0) + manoJ(1);
  return plu(s);
}

// ---------- Cámara de video ----------
/** Pantalla abierta (hacia ti). La pantalla ocupa (36, 86) a (234, 234): ahí se dibuja la grabación. */
const CAM_GRIS = '#3A4248', CAM_OSC = '#1A1F23';
function camAbierta() {
  let s = r(230, 96, 290, 190, CAM_GRIS, `rx="28" ${o(7)}`) + p('M240 230H510Q520 230 520 250V258Q520 286 492 286H258Q230 286 230 258Z', CAM_OSC) + r(260, 70, 200, 36, CAM_OSC, `rx="14" ${o(6)}`) + r(500, 136, 62, 112, '#252B30', `rx="10" ${o(6)}`) + `<circle cx="562" cy="192" r="40" fill="#101417" ${o(6)}/><circle cx="562" cy="192" r="22" fill="#2E3A44"/><circle cx="554" cy="182" r="7" fill="#9FB6BF" opacity=".6"/>`;
  s += `<circle cx="300" cy="126" r="9" fill="#C8452F" ${o(3)}/>` + linea('M330 250H480', '#56626A', 6) + r(232, 150, 20, 90, '#2A3136', o(4));
  s += r(14, 66, 240, 184, '#22282C', `rx="16" ${o(7)}`) + r(36, 86, 198, 148, '#07090A', `rx="4"`) + linea('M24 240H244', '#3A4248', 4);
  return plu(s);
}
/** Cerrada, de lado (bajo la cama). */
function camCerrada() {
  let s = r(60, 90, 330, 190, CAM_GRIS, `rx="28" ${o(7)}`) + p('M70 230H380Q390 230 390 250V256Q390 280 362 280H88Q60 280 60 256Z', CAM_OSC) + r(100, 64, 220, 36, CAM_OSC, `rx="14" ${o(6)}`) + r(380, 132, 70, 116, '#252B30', `rx="10" ${o(6)}`);
  s += `<circle cx="452" cy="190" r="44" fill="#101417" ${o(6)}/><circle cx="452" cy="190" r="24" fill="#2E3A44"/><circle cx="444" cy="179" r="8" fill="#9FB6BF" opacity=".6"/>` + r(80, 110, 190, 120, '#2B3237', `rx="12" ${o(5)}`) + linea('M96 126H254', '#56626A', 4) + `<circle cx="150" cy="120" r="8" fill="#5A2620" ${o(3)}/>`;
  return s;
}
const MANO_T = { amb: 'hogar', piel: 'trigena', manga: MT.colorRopa }, MANO_MI = { amb: 'hogar', piel: 'clara', manga: MI.colorRopa }, MANO_MV = { amb: 'hogar', piel: 'trigena', manga: MV.colorRopa };
/** Los dedos rodean el cuerpo de la cámara (plano 15). La mano entra desde abajo a la derecha. */
function agarre() {
  const k = '#C99068', piel = pielDe(k), som = sombraDe(k);
  const dedo = (d, w) => linea(d, K, w + 12) + linea(d, piel, w) + linea(d, som, w * .34, `transform="translate(${w * .27} 0)"`);
  let s = camCerrada();
  s += linea('M300 380L440 600', K, 150) + linea('M300 380L440 600', MT.colorRopa, 136) + linea('M250 400L420 620', mezcla(MT.colorRopa, K, .5), 40, 'opacity=".6"');
  s += p('M112 262C104 330 160 382 262 386C350 388 396 346 398 270Z', piel, o(7)) + p('M330 272C380 276 398 270 398 270C396 340 360 384 300 386C340 350 344 300 330 272Z', som);
  const F = [[186, 212], [234, 204], [282, 202], [330, 210]];
  s += F.map(([X, Y]) => dedo(`M${X + 16} 300C${X + 16} 262 ${X + 6} ${Y + 30} ${X} ${Y}`, 30)).join('');
  s += F.map(([X, Y]) => `<ellipse cx="${X}" cy="${Y + 4}" rx="9" ry="12" fill="${mezcla(piel, '#FFFFFF', .35)}" stroke="${K}" stroke-width="2.5"/>`).join('') + linea('M180 262C200 254 330 254 356 264', som, 4, 'opacity=".7"');
  s += dedo('M140 300C110 276 102 244 110 212', 33) + `<ellipse cx="110" cy="216" rx="10" ry="13" fill="${mezcla(piel, '#FFFFFF', .35)}" stroke="${K}" stroke-width="2.5"/>`;
  return plu(s);
}
/** Mano con dos dedos estirados (aparta la persiana). */
function dosDedos() {
  const k = '#C99068', piel = pielDe(k), som = sombraDe(k);
  const dedo = (d, w) => linea(d, K, w + 12) + linea(d, piel, w) + linea(d, som, w * .34, `transform="translate(${w * .27} 0)"`);
  return mano('puno', { ...MANO_T, x: 230, y: 330, largo: 600 }) + g(230, 330, 1, plu(dedo('M-40 -110L-46 -250', 30) + dedo('M-8 -118L-8 -262', 31) + `<ellipse cx="-46" cy="-248" rx="8" ry="11" fill="${mezcla(piel, '#FFFFFF', .35)}" stroke="${K}" stroke-width="2.5"/><ellipse cx="-8" cy="-260" rx="8" ry="11" fill="${mezcla(piel, '#FFFFFF', .35)}" stroke="${K}" stroke-width="2.5"/>`));
}
/** Mateo aprieta la cámara contra el pecho (plano 24). */
function pecho() {
  const k = '#C99068', piel = pielDe(k), cr = MT.colorRopa, crs = mezcla(cr, K, .5);
  const brazo = (d, c) => linea(d, K, 84) + linea(d, c, 70);
  const enc = brazo('M-236 300C-250 440 -170 470 -60 384', cr) + g(-150, 170, .62, camCerrada()) + brazo('M236 300C250 440 180 450 60 364', crs)
    + `<ellipse cx="-44" cy="370" rx="46" ry="34" fill="${piel}" ${o(6)}/><ellipse cx="44" cy="350" rx="46" ry="34" fill="${sombraDe(k)}" ${o(6)}/>` + linea('M-74 358l-12 -18M-54 348l-6 -22M-34 346l0 -22M64 334l6 -22M44 330l0 -22', K, 4);
  return cuerpo({ ...MT, ojos: 'alerta', mirada: [0, -2], cejas: 'miedo' }, { boca: BOCA.entre, encima: enc });
}

// ---------- La foto familiar (con el hueco) ----------
export const FOTO = { x: 450, y: 350 };
function foto() {
  const id = 'fot';
  let dentro = r(100, 100, 700, 500, '#B6966E') + halo(450, 330, 300, 230, '#E8CFA0', .7) + p('M100 500C300 486 600 490 800 500V600H100Z', '#A08562', 'opacity=".6"');
  dentro += g(255, 300, .62, cuerpo({ ...MV }, { boca: BOCA.sonrie, ojos: piezas({ ...MV, mirada: [0, 0] }).ojos }));
  dentro += g(645, 296, .62, cuerpo({ ...PV }, { boca: BOCA.sonrie, ojos: piezas({ ...PV, mirada: [0, 0] }).ojos }));
  let s = r(20, 20, 860, 660, '#4A2E20', `rx="6" ${o(8)}`) + r(36, 36, 828, 628, '#5E3C2A') + linea('M40 40H860M40 40V660', '#8A6448', 5, 'opacity=".6"') + r(70, 70, 760, 560, '#E6DAC2', o(5));
  s += `<clipPath id="${id}"><rect x="100" y="100" width="700" height="500"/></clipPath><g clip-path="url(#${id})">${dentro}</g>` + r(100, 100, 700, 500, 'none', o(5));
  s += p('M100 100H330L180 600H100Z', '#FFFFFF', 'opacity=".07"') + p('M400 100H460L310 600H250Z', '#FFFFFF', 'opacity=".05"');
  return tin(r(20, 20, 860, 660, 'none')) + s;
}

// ---------- Decorados ----------
const rayas = (x0, y0, w, h, c1, c2) => r(x0, y0, w, h, c1) + Array.from({ length: Math.ceil(w / 130) + 1 }, (_, i) => r(x0 + i * 130, y0, 62, h, c2)).join('');
/** Persiana a media altura en (wx, wy, ww, wh). */
function ventanaCasa(wx, wy, ww, wh, baja = .55) {
  let s = r(wx, wy, ww, wh, mezcla(LUZ, '#FFF4E0', .35)) + halo(wx + ww * .5, wy + wh * .7, ww * .5, wh * .3, '#FFF6E6', .8) + p(`M${wx} ${wy + wh * .78}C${wx + ww * .2} ${wy + wh * .62} ${wx + ww * .35} ${wy + wh * .7} ${wx + ww * .5} ${wy + wh * .66}C${wx + ww * .7} ${wy + wh * .6} ${wx + ww * .85} ${wy + wh * .72} ${wx + ww} ${wy + wh * .68}V${wy + wh}H${wx}Z`, '#C27A3E', 'opacity=".55"');
  for (let y = wy; y < wy + wh * baja; y += 30) s += r(wx - 8, y, ww + 16, 23, '#C08250', `stroke="${K}" stroke-width="3"`) + linea(`M${wx} ${y + 5}H${wx + ww}`, '#F2C08A', 3, 'opacity=".6"');
  s += r(wx - 14, wy + wh * baja, ww + 28, 18, '#7A4A2A', o(5)) + linea(`M${wx + ww * .5} ${wy + wh * baja + 18}V${wy + wh}`, '#2B1B16', 14);
  s += r(wx, wy, ww, wh, 'none', 'stroke="#2B1B16" stroke-width="26"') + r(wx - 13, wy - 13, ww + 26, wh + 26, 'none', o(6)) + r(wx - 40, wy + wh + 6, ww + 80, 30, '#5A3A2A', o(6));
  return s;
}
function cocina() {
  let s = r(-60, -60, 1200, 2040, '#24160F') + tin(rayas(-60, -60, 1200, 1300, '#2E1D16', '#33211A'));
  s += tin(r(-60, 90, 410, 340, '#4A3024', o(8)) + r(-40, 112, 180, 296, '#3E281E', o(5)) + r(158, 112, 176, 296, '#3E281E', o(5)) + r(790, 90, 410, 340, '#4A3024', o(8)) + r(808, 112, 176, 296, '#3E281E', o(5)) + r(1000, 112, 180, 296, '#3E281E', o(5))
    + [[120, 380], [178, 380], [966, 380], [1024, 380]].map(([X, Y]) => r(X - 5, Y - 30, 10, 44, '#A8754C', o(3))).join(''));
  s += tin(ventanaCasa(390, 250, 360, 580));
  s += tin(r(-60, 870, 1200, 312, '#5E4434') + linea(Array.from({ length: 7 }, (_, i) => `M-60 ${880 + i * 50}H1140`).join(''), '#3E2A20', 4)) + linea(Array.from({ length: 21 }, (_, i) => `M${-60 + i * 60} 870V1182`).join(''), '#3E2A20', 3, 'opacity=".7"');
  s += tin(r(-60, 1180, 1200, 44, '#7A5440', o(7)) + r(-60, 1224, 1200, 760, '#3A2620', o(8)) + [0, 1, 2, 3, 4].map(i => r(-30 + i * 240, 1280, 210, 600, '#33211A', o(5)) + r(140 + i * 240, 1500, 14, 90, '#A8754C', o(3))).join(''));
  s += tin(p('M100 1180C96 1120 120 1090 170 1090C220 1090 244 1120 240 1180Z', '#6E5A4A', o(6)) + linea('M236 1120C270 1110 280 1140 262 1160', K, 7) + r(150, 1072, 40, 22, '#4A3A30', o(4)));
  s += tin(r(850, 1110, 190, 70, '#2A1E18', o(6)) + linea('M870 1110V1060H1020V1110', '#2A1E18', 8) + r(820, 1160, 250, 22, '#1E1612', o(4)));
  s += linea('M60 820H330', '#2B1B16', 8) + [90, 150, 210, 270].map((X, i) => linea(`M${X} 820V${870 + i * 6}`, '#6E5A4A', 5) + r(X - 12, 868 + i * 6, 24, 30, '#8A7460', o(3))).join('');
  s += p('M390 570L750 570L1140 1500V1980H560Z', LUZ, 'opacity=".07"') + p('M390 830H750L980 1180H520Z', LUZ, 'opacity=".1"');
  return s;
}
function encimera() {
  let s = tin(p('M-60 1210H1140V1980H-60Z', '#3A2620', o(8)) + r(-60, 1200, 1200, 50, '#7A5440', o(7)) + linea('M-60 1206H1140', '#B78A62', 5, 'opacity=".7"') + [0, 1, 2, 3, 4].map(i => r(-30 + i * 240, 1300, 210, 640, '#33211A', o(5))).join(''));
  s += tin(r(170, 1170, 330, 40, '#9A7450', `rx="8" ${o(6)}`) + p('M210 1170C206 1110 240 1092 300 1092C370 1092 410 1110 406 1170Z', '#C8945A', o(6)) + linea('M250 1120l20 40M300 1110l14 50M350 1114l10 46', '#8A5A30', 4));
  s += tin(p('M640 1200C630 1120 670 1100 760 1100C850 1100 890 1120 880 1200Z', '#8F897B', o(7)) + p('M820 1104C860 1110 884 1130 880 1200H830C836 1160 834 1130 820 1104Z', mezcla('#8F897B', K, .4)) + `<ellipse cx="760" cy="1104" rx="120" ry="18" fill="#E8D8A8" ${o(5)}/>`);
  s += `<ellipse cx="560" cy="1196" rx="36" ry="14" fill="#F2E9D8" ${o(4)}/><ellipse cx="610" cy="1199" rx="30" ry="12" fill="#F2E9D8" ${o(4)}/>`;
  return s;
}
function mesa() {
  let s = tin(p('M110 1250H970L1120 1560H-40Z', '#7A5440', o(8)) + p('M-40 1560H1120V1980H-40Z', '#5A3A2A', o(8)) + p('M-40 1560H1120V1600H-40Z', '#3A2620') + linea('M160 1300H930M90 1400H1000M30 1500H1060', '#8A6448', 4, 'opacity=".6"'));
  const plato = (X, Y) => `<ellipse cx="${X}" cy="${Y + 10}" rx="150" ry="52" fill="#1E1410" opacity=".5"/><ellipse cx="${X}" cy="${Y}" rx="150" ry="50" fill="#E6DCC8" ${o(6)}/><ellipse cx="${X}" cy="${Y}" rx="104" ry="32" fill="none" stroke="#B9AE98" stroke-width="4"/>` + p(`M${X - 70} ${Y - 6}C${X - 80} ${Y - 30} ${X - 20} ${Y - 40} ${X} ${Y - 22}C${X + 30} ${Y - 30} ${X + 40} ${Y} ${X + 10} ${Y + 10}C${X - 20} ${Y + 20} ${X - 60} ${Y + 14} ${X - 70} ${Y - 6}Z`, '#F6F0E2', o(4)) + `<ellipse cx="${X - 24}" cy="${Y - 10}" rx="20" ry="14" fill="#E7A43A" ${o(3)}/>` + r(X + 30, Y - 34, 70, 44, '#C08A4E', `rx="8" ${o(4)} transform="rotate(-8 ${X + 65} ${Y - 12})"`);
  s += tin(plato(330, 1380) + plato(760, 1380));
  s += tin(r(520, 1280, 46, 80, '#E2A04A', `rx="6" ${o(5)}`) + r(526, 1286, 34, 22, '#F6E1B0', 'opacity=".5"') + linea('M160 1460L250 1440M830 1458L930 1470', '#A9A59A', 9));
  s += p('M110 1250H970L1120 1560H-40Z', LUZ, 'opacity=".06"');
  return s;
}
function puertaCocina() {   // pared de la cocina con la puerta al pasillo (plano 4)
  let s = r(-60, -60, 1200, 2040, '#2E1D16') + tin(rayas(-60, -60, 1200, 2040, '#3A2620', '#40291F'));
  s += r(260, 300, 560, 1700, '#0C0806') + tin(p('M300 330H780V1990H300Z', '#140D0A') + p('M680 360L780 330V1990L680 1900Z', '#1C120E') + linea('M330 1100L620 820M380 1180L660 900', '#2A1A14', 14) + linea('M340 1090V1990M420 1010V1990M500 935V1990M580 860V1990', '#22150F', 8));
  s += tin(`<path fill-rule="evenodd" d="M220 260H860V1990H220ZM270 310V1990H810V310Z" fill="#5A3A2A" ${o(8)}/>` + linea('M238 280V1980', '#8A6448', 5, 'opacity=".6"')) + O.interruptor({ x: 950, y: 980, s: .7 });
  return s + p('M-60 -60H500L260 1990H-60Z', LUZ, 'opacity=".06"');
}
function sala() {
  let s = r(-60, -60, 1200, 2040, '#24160F') + tin(rayas(-60, -60, 1200, 1340, '#33221A', '#3A271E'));
  s += tin(r(-60, 1330, 1200, 40, '#2B1B16', o(6)) + p('M-60 1370H1140V1980H-60Z', '#3A271E'));
  let su = ''; for (let i = -6; i < 16; i++) su += `M${540 + (i - 5) * 80} 1370L${540 + (i - 5) * 200} 1980`; s += linea(su, '#2A1A12', 5);
  s += tin(`<ellipse cx="540" cy="1720" rx="520" ry="150" fill="#5A2E24" ${o(7)}/>`) + linea('M120 1720C300 1650 780 1650 960 1720', '#7A4234', 6);
  s += tin(r(-60, 280, 220, 1050, '#0E0907', o(8)) + r(150, 260, 36, 1080, '#5A3A2A', o(5)));
  s += tin(ventanaCasa(820, 260, 260, 560, .45)) + tin(p('M790 230C770 500 790 760 800 900H860C850 700 846 450 850 230Z', '#7A3E30', o(6)) + p('M1060 230C1080 500 1070 760 1066 900H1130V230Z', '#7A3E30', o(6)));
  s += tin(r(260, 980, 600, 350, '#4A2E20', o(9)) + r(260, 980, 600, 34, '#6E4A36', o(6)) + r(290, 1050, 260, 250, '#3E281E', o(5)) + r(570, 1050, 260, 250, '#3E281E', o(5)) + `<circle cx="530" cy="1170" r="9" fill="#C09A74" ${o(3)}/><circle cx="590" cy="1170" r="9" fill="#C09A74" ${o(3)}/>` + r(280, 1330, 30, 40, K) + r(810, 1330, 30, 40, K));
  s += tin(linea('M760 980V780', K, 7) + p('M700 790H820L790 700H730Z', '#8A5A3A', o(6)) + r(730, 960, 60, 22, '#2B1B16', o(4))) + halo(760, 820, 160, 110, LUZ, .45);
  s += tin(p('M320 980C310 920 340 900 380 900C420 900 444 920 436 980Z', '#5A3A2A', o(5)) + linea('M380 900C360 820 330 790 300 760M380 900C390 820 420 780 460 750M380 900C370 840 380 800 390 760', '#3E4A2A', 10));
  s += p('M820 820H1080L1140 1980H600Z', LUZ, 'opacity=".07"');
  return s;
}
function escalera() {
  let s = r(-60, -60, 1200, 2040, '#140D0A') + tin(p('M-60 -60L360 300V700L-60 1980Z', '#2A1A14') + p('M1140 -60L720 300V700L1140 1980Z', '#1E130F'));
  s += r(380, 120, 320, 470, mezcla(LUZ, '#FFF0D8', .2)) + halo(540, 380, 220, 260, '#FFE0B0', .7) + tin(r(380, 120, 320, 470, 'none', o(7)) + p('M380 120L470 150V560L380 590Z', '#3A2620', o(5)));
  const N = 13; for (let i = 0; i < N; i++) { const u0 = i / N, u1 = (i + 1) / N, y0 = mix(1980, 590, u0 ** .85), y1 = mix(1980, 590, u1 ** .85), xl0 = mix(-60, 380, u0 ** .85), xr0 = mix(1140, 700, u0 ** .85), xl1 = mix(-60, 380, u1 ** .85), xr1 = mix(1140, 700, u1 ** .85), ym = mix(y0, y1, .45);
    s += p(`M${xl0} ${y0}L${xr0} ${y0}L${mix(xr0, xr1, .45)} ${ym}L${mix(xl0, xl1, .45)} ${ym}Z`, '#1E130F', `stroke="${K}" stroke-width="4"`) + p(`M${mix(xl0, xl1, .45)} ${ym}L${mix(xr0, xr1, .45)} ${ym}L${xr1} ${y1}L${xl1} ${y1}Z`, i % 2 ? '#5A3A2A' : '#62402E', `stroke="${K}" stroke-width="4"`); }
  s += tin(linea('M-60 760L360 300', '#4A2E20', 26) + Array.from({ length: 8 }, (_, i) => { const u = i / 8, X = mix(-40, 340, u), Y = mix(740, 320, u), Yb = mix(1820, 640, u); return linea(`M${X} ${Y}V${Yb}`, '#3A2620', 12); }).join(''));
  return s + p('M380 590H700L1000 1980H100Z', LUZ, 'opacity=".09"');
}
const mix = (a, b, t) => a + (b - a) * t;
function bajoCama() {
  let s = r(-60, -60, 1200, 2040, '#0D0806');
  let su = ''; for (let i = -6; i < 16; i++) su += `M${540 + (i - 5) * 40} 700L${540 + (i - 5) * 230} 1980`; for (const y of [760, 850, 980, 1160, 1420, 1760]) su += `M-60 ${y}H1140`;
  s += tin(p('M-60 700H1140V1980H-60Z', '#2A1A12')) + linea(su, '#1A100B', 5) + p('M-60 700H1140V760H-60Z', '#0A0605', 'opacity=".8"');
  s += tin(r(-60, 380, 1200, 70, '#1A100B', o(6)) + Array.from({ length: 6 }, (_, i) => r(-60 + i * 220, 380, 60, 340, '#140C09', o(5))).join(''));
  s += tin(r(70, 940, 260, 170, '#3E2A1E', o(6)) + linea('M70 990H330', '#2A1A12', 5) + p('M760 1290C760 1240 800 1220 860 1226L960 1240C990 1250 990 1300 950 1306H780Z', '#2A2220', o(5)));
  const a = azar(4); for (let i = 0; i < 14; i++) { const X = a() * 1100, Y = 760 + a() * 600; s += `<ellipse cx="${X | 0}" cy="${Y | 0}" rx="${(10 + a() * 22) | 0}" ry="${(5 + a() * 8) | 0}" fill="#5A4A40" opacity=".35"/>`; }
  return s;
}
function colcha() {   // borde de la colcha, que se levanta (plano 15)
  return tin(p('M-60 -60H1140V420C1000 450 900 400 780 440C640 480 520 420 380 450C240 480 120 430 -60 460Z', '#6A4836', o(9)) + linea('M-60 380C120 350 240 400 380 370C520 340 640 400 780 360C900 330 1000 370 1140 340', '#8A6650', 8) + linea('M-60 300C200 280 500 320 1140 280', '#4E3426', 5, 'opacity=".8"'));
}
function cuarto() {
  let s = r(-60, -60, 1200, 2040, '#1E1714') + tin(rayas(-60, -60, 1200, 1400, '#2C2420', '#30271F'));
  s += tin(ventanaCasa(110, 300, 400, 640, .62));
  s += tin(r(640, 260, 300, 200, '#4A3A30', o(7)) + r(660, 280, 260, 160, '#2E2A2A') + p('M660 440L740 340L800 400L850 360L920 440Z', '#4A4440') + `<circle cx="870" cy="320" r="20" fill="#8A7A60"/>`);
  s += tin(r(620, 620, 420, 26, '#5A3A2A', o(5)) + [0, 1, 2, 3, 4, 5].map(i => r(640 + i * 52, 520 + (i % 3) * 14, 40, 100 - (i % 3) * 14, ['#6E3E30', '#3E4A5A', '#7A6A40', '#4A5A3E', '#6A4A5E', '#3E3A34'][i], o(4))).join(''));
  s += tin(r(-60, 1400, 1200, 30, '#2B1B16', o(5)) + p('M-60 1430H1140V1980H-60Z', '#2A1E18'));
  s += tin(p('M500 1180C640 1150 900 1150 1140 1170V1700H460C450 1500 460 1300 500 1180Z', '#3E4A56', o(8)) + p('M480 1200H1140V1260H470Z', '#E6DCC8', o(5)) + linea('M520 1400C700 1370 900 1390 1140 1380M520 1560C700 1530 900 1550 1140 1540', '#2E3640', 6));
  return s + p('M110 680H510L1000 1980H-60V1300Z', LUZ, 'opacity=".08"');
}
function jardin() {
  let s = r(-60, -60, 1200, 2040, '#4A4A2C') + tin(p('M-60 -60H1140V160H-60Z', '#3A3622') + linea(Array.from({ length: 24 }, (_, i) => `M${-60 + i * 52} 40V170`).join(''), '#6E5A3A', 12) + linea('M-60 70H1140M-60 130H1140', '#6E5A3A', 9));
  const a = azar(9); let pasto = ''; for (let i = 0; i < 160; i++) { const X = a() * 1200 - 60, Y = 200 + a() * 1500; pasto += `M${X | 0} ${Y | 0}l${(a() * 10 - 5) | 0} -${(14 + a() * 16) | 0}`; } s += linea(pasto, '#5E6038', 4, 'opacity=".7"');
  s += tin(p('M140 1980C200 1700 300 1460 460 1240C600 1050 820 600 900 160H1010C960 600 760 1100 600 1320C470 1500 380 1720 340 1980Z', '#8A7458', o(6)));
  let pi = ''; for (let i = 0; i < 16; i++) { const u = i / 16, X = mix(240, 950, u ** 1.1), Y = mix(1900, 200, u); pi += `<ellipse cx="${X | 0}" cy="${Y | 0}" rx="${(46 - 22 * u) | 0}" ry="${(20 - 9 * u) | 0}" fill="#A08A6A" stroke="${K}" stroke-width="3"/>`; } s += pi;
  s += tin(`<ellipse cx="150" cy="470" rx="250" ry="210" fill="#2E3A22" ${o(8)}/><ellipse cx="200" cy="430" rx="150" ry="120" fill="#3E4A2A"/>`) + linea('M120 520C150 420 190 360 260 320M160 560C210 480 250 440 300 420', '#22281A', 8);
  s += tin(p('M780 760C820 700 900 690 960 730C1010 690 1100 720 1120 780C1110 840 1020 860 960 840C900 870 800 850 780 760Z', '#5A4A2A', o(6)) + [[840, 760], [900, 790], [980, 770], [1050, 790]].map(([X, Y]) => `<circle cx="${X}" cy="${Y}" r="14" fill="#B4563A" ${o(3)}/>`).join(''));
  s += tin(p('M-60 1380L330 1490L450 1760H-60Z', '#5A2E22', o(8)) + linea('M-60 1450L360 1560M-60 1530L400 1650M-60 1610L430 1730', '#3E1E16', 7) + linea('M-60 1380L330 1490L450 1760', '#2A140E', 14) + r(150, 1760, 210, 60, '#7A6A58', o(6))) + halo(300, 1800, 200, 90, '#FFE0B0', .45);
  s += p('M-60 -60H1140V1980H-60Z', '#1A1208', 'opacity=".0"') + p('M560 200L1140 200V1300Z', LUZ, 'opacity=".07"');
  return s;
}
function caida() {   // asomado a la ventana (plano 25): bajo el alféizar, la pared cae dos pisos hasta el suelo, pequeño y lejos
  let s = r(-60, -60, 1200, 2040, '#45472A');
  const a = azar(21); let pasto = ''; for (let i = 0; i < 120; i++) { const X = a() * 1200 - 60, Y = a() * 500 - 60; pasto += `M${X | 0} ${Y | 0}l${(a() * 4 - 2) | 0} -${(5 + a() * 5) | 0}`; } s += linea(pasto, '#5A5C34', 2.5, 'opacity=".7"');
  s += tin(p('M500 -60H590L612 440H478Z', '#8A7458', o(4)) + `<ellipse cx="830" cy="150" rx="70" ry="46" fill="#2E3A22" ${o(5)}/><ellipse cx="200" cy="260" rx="56" ry="36" fill="#3E4A2A" ${o(5)}/><ellipse cx="700" cy="330" rx="40" ry="26" fill="#3E4A2A" ${o(4)}/>` + [[250, 250], [205, 240], [180, 268]].map(([X, Y]) => `<circle cx="${X}" cy="${Y}" r="7" fill="#B4563A"/>`).join(''));
  s += p('M180 470L250 430H830L900 470Z', '#1E2012', 'opacity=".55"');
  // La pared, en escorzo: cerca abajo, lejos arriba
  s += tin(p('M-60 880L-60 860L250 430H830L1140 860V880Z', '#7A6450', o(7)));
  let tablas = ''; for (let j = 1; j < 12; j++) { const u = (j / 12) ** 1.9, y = 430 + 430 * u, xl = mix(250, -60, u), xr = mix(830, 1140, u); tablas += `M${xl} ${y}H${xr}`; } s += linea(tablas, '#5A4838', 5);
  s += tin(p('M392 560H688L708 640H372Z', '#3A4A50', o(5)) + p('M400 566H520L470 636H382Z', '#8FA4A8', 'opacity=".35"') + linea('M540 560L540 640', '#2B1B16', 8) + p('M366 640H714L722 662H358Z', '#5A3A2A', o(4)) + p('M940 860L912 860L806 430L816 430Z', '#3A2E26', o(4)));
  s += p('M250 430H830L1140 860H-60Z', '#000', 'opacity=".12"') + p('M250 430H830L800 470H280Z', '#000', 'opacity=".25"');
  // Las jambas de la ventana, cerca: estás asomado
  s += tin(p('M-60 -60H90V880H-60Z', '#3A2620', o(8)) + p('M990 -60H1140V880H990Z', '#2B1B16', o(8)) + linea('M80 -60V860', '#7A5440', 6, 'opacity=".6"'));
  s += p('M250 430H540L330 880H-60V860Z', '#FFFFFF', 'opacity=".05"');
  // El alféizar, cerca
  s += tin(p('M-60 820H1140V1100H-60Z', '#5A3A2A', o(9)) + p('M-60 820H1140V860H-60Z', '#7A5440') + linea('M-60 826H1140', '#B78A62', 5, 'opacity=".7"'));
  return s;
}
function puerta() {
  let s = r(-60, -60, 1200, 2040, '#1E130F') + tin(r(40, -60, 1100, 2040, '#5A3A2A', o(9)) + r(150, 60, 380, 760, '#4E3224', o(7)) + r(640, 60, 380, 760, '#4E3224', o(7)) + r(150, 980, 380, 860, '#4E3224', o(7)) + r(640, 980, 380, 860, '#4E3224', o(7)) + r(-60, -60, 100, 2040, '#2A1A14', o(7)));
  s += linea('M200 120C210 400 190 600 206 780M700 140C690 400 712 600 700 760M220 1060C230 1400 210 1600 224 1800M720 1040C700 1400 730 1600 712 1800', '#4A2E20', 4, 'opacity=".7"');
  s += tin(r(110, 860, 110, 260, '#B49A6A', `rx="14" ${o(6)}`) + `<circle cx="165" cy="1060" r="14" fill="${K}"/>` + p('M159 1066H171L176 1094H154Z', K) + r(150, 1040, 30, 70, '#8E7A50', `rx="6" ${o(4)}`));
  return s + p('M40 -60H560L40 1980Z', LUZ, 'opacity=".05"');
}
const manija = () => plu(`<circle cx="0" cy="0" r="40" fill="#B49A6A" ${o(6)}/>` + p('M-10 -22L-300 -30C-330 -30 -334 6 -304 12L-8 24Z', '#C9B07A', o(7)) + p('M-300 0L-8 12L-8 24L-304 12Z', '#8E7A50') + `<circle cx="0" cy="0" r="12" fill="#6E5A3A"/>`);

export function placas() {
  const S = [], add = (n, w, h, c, e = {}) => S.push({ n, w, h, c, ...e }), FONDO = { x: 60, y: 60, vx: -60, vy: -60 };
  const persona = (n, c, d = 2.2) => add(n, 600, 960, c, { vx: -300, vy: -280, x: 300, y: 280, d, b: 2 });
  const cara = (n, c, d = 3.4) => add(n, 600, 760, c, { vx: -300, vy: -260, x: 300, y: 260, d, b: 2 });   // cara y hombros, para primeros planos
  // Madre impostora: cuatro bocas, las cuencas vacías (las pupilas van en planos.js)
  for (const b of ['s0', 's1', 's2', 'hs']) { const c = impostora(b); persona('mi-' + b, c); if (b !== 'hs') cara('mic-' + b, c); }
  add('mio', 260, 150, impostora('s2'), { vx: -130, vy: -95, x: 130, y: 95, d: 7, b: 2 });
  add('mi-palma', 460, 1000, mano('palma', { ...MANO_MI, x: 230, y: 300, largo: 640 }), { x: 230, y: 300, d: 1.9, b: 2 });
  add('mi-sostiene', 460, 1000, mano('sostiene', { ...MANO_MI, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 1.9, b: 2 });
  // Padre impostor
  persona('pi', cuerpo(PI, { ojos: cuencas(), boca: BOCA.s0 }));
  // Mateo
  const mt = (n, e, b, d) => persona(n, cuerpo({ ...MT, ...e }, { boca: b }), d);
  mt('mt-mira', { ojos: 'abiertos', mirada: [7, -2], cejas: 'miedo' }); mt('mt-mira2', { ojos: 'abiertos', mirada: [-6, 1], cejas: 'miedo' }); mt('mt-cierra', { ojos: 'cerrados', cejas: 'miedo' });
  mt('mt-abajo', { ojos: 'abiertos', mirada: [2, 9], cejas: 'miedo' }); mt('mt-lado', { ojos: 'abiertos', mirada: [-12, -3], cejas: 'miedo', giro: -6 }); mt('mt-alerta', { ojos: 'alerta', mirada: [0, 1], cejas: 'miedo' }, BOCA.entre);
  for (const [n, e, b] of [['mtc-alerta', { ojos: 'alerta', mirada: [0, 2], cejas: 'miedo' }, BOCA.entre], ['mtc-mira', { ojos: 'abiertos', mirada: [0, 6], cejas: 'miedo' }], ['mtc-cierra', { ojos: 'cerrados', cejas: 'miedo' }], ['mtc-b', { ojos: 'abiertos', mirada: [1, 9], cejas: 'miedo' }], ['mtc-a', { ojos: 'abiertos', mirada: [-8, 6], cejas: 'miedo' }]]) cara(n, cuerpo({ ...MT, ...e }, { boca: b }));
  persona('mt-esp', espalda());
  persona('mt-pecho', pecho());
  for (const n of ['relajada', 'sostiene']) add('tm-' + n, 460, 1000, mano(n, { ...MANO_T, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 1.9, b: 2 });
  add('tm-dos', 460, 1000, dosDedos(), { x: 230, y: 330, d: 1.9, b: 2 });
  // Madre verdadera (la grabación) y el recuerdo
  const mv = (n, e, b) => persona(n, cuerpo({ ...MV, ...e }, { boca: b }), 2.4);
  mv('mv-habla', { ojos: 'abiertos', mirada: [0, 0], cejas: 'miedo' }, BOCA.entre); mv('mv-triste', { ojos: 'abiertos', mirada: [0, 0], cejas: 'miedo', boca: 'triste' }); mv('mv-cierra', { ojos: 'cerrados', cejas: 'miedo', boca: 'triste' });
  mv('mv-lado', { ojos: 'alerta', mirada: [14, -3], cejas: 'miedo', boca: 'apretada' });
  add('mv-mano', 460, 1000, mano('relajada', { ...MANO_MV, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 1.9, b: 2 });
  persona('abrazo', abrazo('a')); persona('abrazo-c', abrazo('c'));
  // Jardín
  for (const pose of ['abajo', 'arriba', 'senala']) add('pj-' + pose, 700, 800, g(350, 220, 1, figJ(PV, pose)), { x: 350, y: 220, d: 1.4, b: 2 });
  for (const pose of ['pecho', 'cabeza']) add('mj-' + pose, 700, 800, g(350, 220, 1, figJ(MV, pose)), { x: 350, y: 220, d: 1.4, b: 2 });
  // Objetos
  add('cam', 620, 320, camAbierta(), { x: 300, y: 180, d: 2.6 });
  add('cam-cerrada', 520, 320, plu(camCerrada()), { x: 260, y: 180, d: 2.6 });
  add('cam-agarre', 520, 640, agarre(), { x: 260, y: 180, d: 2.4, b: 2 });
  add('taza', 260, 300, O.taza({ x: 110, y: 150, color: '#C8BBA0' }), { x: 110, y: 150, d: 2.4 });
  add('foto', 900, 700, foto(), { x: FOTO.x, y: FOTO.y, d: 2.4 });
  add('foto-m', 320, 440, foto(), { vx: 290, vy: 150, x: FOTO.x - 290, y: FOTO.y - 150, d: 6 });
  add('manija', 420, 120, manija(), { vx: -350, vy: -60, x: 350, y: 60, d: 2.4 });
  // Decorados
  add('cocina', 1200, 2040, cocina(), { ...FONDO, d: 1.2 });
  add('encimera', 1200, 2040, encimera(), FONDO);
  add('mesa', 1200, 2040, mesa(), { ...FONDO, d: 1.6 });
  add('puerta-cocina', 1200, 2040, puertaCocina(), FONDO);
  add('sala', 1200, 2040, sala(), FONDO);
  add('escalera', 1200, 2040, escalera(), FONDO);
  add('bajocama', 1200, 2040, bajoCama(), FONDO);
  add('colcha', 1200, 2040, colcha(), FONDO);
  add('cuarto', 1200, 2040, cuarto(), FONDO);
  add('jardin', 1200, 2040, jardin(), { ...FONDO, d: 2 });
  add('caida', 1200, 2040, caida(), FONDO);
  add('puerta', 1200, 2040, puerta(), { ...FONDO, d: 1.6 });
  return S;
}

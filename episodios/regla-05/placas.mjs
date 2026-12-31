// Dibujos de «Mi reflejo dejó de imitarme», hechos con el kit. Ambiente Mente: un baño claro de madrugada.
// La única luz de color es la bombilla lila sobre el espejo. Las medidas que planos.js necesita (cristal, cuello, grifo) se repiten allí.
import { T, mezcla, p, linea, g, r, halo, azar } from '../../estilo/kit/nucleo.mjs';
import { piezas, PIELES } from '../../estilo/kit/personajes.mjs';
import { mano } from '../../estilo/kit/manos.mjs';
const A = T.ambientes.mente, K = T.marca.tinta, LUZ = A.luz;
const o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`, tin = c => `<g filter="url(#tinta)">${c}</g>`, plu = c => `<g filter="url(#pluma)">${c}</g>`;
const ROPA = '#6E6480', PELO = '#2B2538', PIEL = mezcla(PIELES.trigena, '#F6F3EC', .3), PIEL_S = mezcla(mezcla(PIELES.trigena, A.medio, .55), LUZ, .05);
// Tú, el reflejo y el doble sois la misma figura neutra (ley 4): pelo corto, sudadera con capucha, sin rasgos de edad ni de género
const QUIEN = { amb: 'mente', piel: 'trigena', pelo: 'corto', colorPelo: PELO, ropa: 'capucha', colorRopa: ROPA, cejas: 'neutras' };
const MANGA = { amb: 'mente', piel: 'trigena', manga: ROPA };
const FONDO = { x: 60, y: 60, vx: -60, vy: -60 };                        // placa a sangre: 1200 × 2040, coordenadas de pantalla

const azulejos = (x0, y0, w, h, q, c1, c2, sem) => {
  const a = azar(sem); let s = '', L = '';
  for (let X = x0; X < x0 + w; X += q) for (let Y = y0; Y < y0 + h; Y += q) s += r(X, Y, Math.min(q, x0 + w - X), Math.min(q, y0 + h - Y), mezcla(c1, c2, a() * .6));
  for (let X = x0; X <= x0 + w; X += q) L += `M${X} ${y0}V${y0 + h}`; for (let Y = y0; Y <= y0 + h; Y += q) L += `M${x0} ${Y}H${x0 + w}`;
  return s + linea(L, '#A79DB3', 4, 'opacity=".75"');
};

// ---------- La pared del espejo, desde donde estás tú ----------
// Cristal: x 170-910, y 290-1110 (hueco transparente). Grifo: el caño termina en (540, 1392). Lavabo: centro (540, 1540).
function pared() {
  let c = `<clipPath id="hueco"><path clip-rule="evenodd" d="M-60 -60H1160V2000H-60ZM170 290V1110H910V290Z"/></clipPath><g clip-path="url(#hueco)">${azulejos(-60, -60, 1220, 1236, 110, '#E4DEE6', '#D2CAD9', 4) + halo(540, 250, 560, 330, LUZ, .5)}</g>`;
  c += `<path fill-rule="evenodd" d="M164 288H952V1156H164ZM148 268V1132H932V268Z" fill="#3A3348" opacity=".16"/>`;
  c += tin(`<path fill-rule="evenodd" d="M148 268H932V1132H148ZM170 290V1110H910V290Z" fill="#A49BB5" ${o(9)}/>`) + linea('M160 280H920', '#F3EFF7', 4, 'opacity=".8"') + linea('M160 1122H920', '#6F6680', 5, 'opacity=".6"');
  // La bombilla: un tubo lila sobre el marco
  c += tin(r(318, 190, 444, 54, '#6F6680', `rx="8" ${o(7)}`) + linea('M390 190V150M690 190V150', '#6F6680', 9)) + r(344, 238, 392, 30, '#FBF8FE', `rx="12" ${o(5)}`) + halo(540, 256, 270, 80, '#FFFFFF', .8);
  // Encimera, mueble y lavabo
  c += tin(r(-60, 1150, 1220, 26, '#B8AFC4', o(5)) + p('M-60 1176H1140V1720H-60Z', '#EEE9E3') + r(-60, 1716, 1220, 40, '#CFC7D7', o(6)) + r(-60, 1756, 1220, 300, '#A39AB2', o(7)) + linea('M540 1756V2000M90 1790V2000M990 1790V2000', K, 5, 'opacity=".55"'));
  c += linea('M-60 1184H1140', '#FFFFFF', 4, 'opacity=".7"') + p('M-60 1176H1140V1230C700 1214 300 1214 -60 1230Z', '#D9D2DE', 'opacity=".5"');
  c += tin(`<ellipse cx="540" cy="1540" rx="350" ry="134" fill="#DCD5E2" ${o(8)}/><ellipse cx="540" cy="1562" rx="298" ry="100" fill="#C3BACD" ${o(4)}/>`) + `<ellipse cx="540" cy="1590" rx="22" ry="9" fill="#4A4258" ${o(3)}/>` + linea('M262 1492C330 1440 440 1428 540 1430', '#FFFFFF', 6, 'opacity=".75"');
  // Grifo, visto desde arriba: el caño apunta hacia ti
  c += plu(`<ellipse cx="540" cy="1262" rx="56" ry="18" fill="#9C93AE" ${o(6)}/>` + r(518, 1180, 44, 84, '#CFC9D8', `rx="14" ${o(6)}`) + r(526, 1236, 28, 156, '#CFC9D8', `rx="13" ${o(6)}`) + linea('M534 1250V1378', '#FFFFFF', 5, 'opacity=".85"') + r(500, 1170, 80, 22, '#8E86A0', `rx="9" ${o(5)}`));
  // Vaso con cepillos (izquierda) y jabonera (derecha), fuera de la zona de los subtítulos
  const cepillo = (d, col) => linea(d, K, 17) + linea(d, col, 10);
  c += g(-80, 0, 1, plu(cepillo('M178 1222L150 1060', '#F2EEE3') + cepillo('M206 1222L236 1074', '#B7A9C9') + r(136, 1046, 26, 34, '#EDE7F3', `rx="6" ${o(4)}`) + r(222, 1060, 26, 34, '#EDE7F3', `rx="6" ${o(4)}`) + r(140, 1196, 104, 132, '#9D8FB6', `rx="12" ${o(6)}`) + r(214, 1200, 28, 124, '#7D7090', 'rx="8"')));
  c += plu(`<ellipse cx="900" cy="1320" rx="78" ry="24" fill="#CFC7D7" ${o(6)}/><ellipse cx="900" cy="1304" rx="48" ry="20" fill="#EBDDF2" ${o(5)}/>`) + linea('M872 1296Q890 1288 910 1292', '#FFFFFF', 4, 'opacity=".8"');
  return c;
}

// ---------- La sala a tu espalda: lo que muestra el espejo y lo que se ve desde dentro ----------
// Pared del fondo: x 120-960, y 220-1480. Puerta (entreabierta): x 150-480. Toalla: x 700-890.
function sala() {
  let c = r(-60, -60, 1220, 2100, '#D7D0DC');
  c += tin(p('M-60 -60H1140L960 220H120Z', '#E9E4ED', o(6)) + p('M-60 -60L120 220V1480L-60 1980Z', '#C6BDCF', o(6)) + p('M1140 -60L960 220V1480L1140 1980Z', '#C0B7CB', o(6)) + p('M-60 1980L120 1480H960L1140 1980Z', '#B3A9C0', o(6)));
  let L = ''; for (let i = 0; i <= 10; i++) { const X = 120 + i * 84; L += `M${X} 1480L${540 + (X - 540) * 1.9} 1980`; } for (const Y of [1540, 1620, 1730, 1880]) { const q = (Y - 1480) / 500; L += `M${120 - 180 * q} ${Y}H${960 + 180 * q}`; }
  for (const q of [.2, .45, .7]) L += `M${-60 + 180 * (1 - q)} ${980 - 30 * (1 - q)}L${-60 + 180 * (1 - q) + 1} ${1480 + 500 * q * .2}`;
  c += linea(L, '#8F86A0', 4, 'opacity=".55"') + linea('M120 980L-60 950M960 980L1140 950', '#A79DB3', 5, 'opacity=".7"');
  c += r(120, 220, 840, 760, '#DBD4E0') + azulejos(120, 980, 840, 500, 84, '#E4DEE6', '#D3CBDA', 9) + tin(r(116, 972, 848, 14, '#B8AFC4', o(4)));
  // La puerta, entreabierta: la única raya oscura del baño
  c += tin(r(150, 548, 330, 940, '#8E84A2', o(8)) + r(172, 568, 286, 920, '#B6ABC6', o(6)) + r(206, 612, 218, 360, '#A99DBB', o(5)) + r(206, 1034, 218, 400, '#A99DBB', o(5))) + r(452, 570, 12, 916, '#2E2838') + p('M380 568H458V1488H350Z', '#8E84A2', 'opacity=".35"');
  c += plu(`<circle cx="424" cy="1020" r="17" fill="#E2DAEA" ${o(5)}/>` + r(512, 930, 44, 66, '#F0ECF3', `rx="6" ${o(4)}`) + r(526, 946, 16, 32, '#CFC7D7', o(3)));
  // Toalla y cortina de la ducha
  c += tin(linea('M676 640H906', '#7D7488', 12)) + plu(p('M700 646H884L892 1052C840 1068 750 1064 694 1052Z', '#A99BC0', o(7)) + p('M822 646H884L892 1052C868 1060 848 1062 828 1062Z', '#8E80A8') + r(697, 962, 194, 24, '#8E80A8') + linea('M730 700C726 800 734 900 728 1000', '#C3B8D6', 5, 'opacity=".8"'));
  c += plu(p('M978 262L1140 70V1700L978 1446Z', '#CDC2DC', o(6)) + linea('M1012 236V1478M1052 190V1534M1096 140V1600', '#A79DB3', 6) + linea('M978 252L1140 56', '#6F6680', 10));
  c += halo(540, 300, 600, 380, LUZ, .35);
  return c;
}
// La encimera, vista desde el espejo: abajo, el grifo de espaldas
function lavaboDentro() {
  return tin(p('M-60 1600H1140V1980H-60Z', '#EEE9E3', o(7)) + linea('M-60 1612H1140', '#FFFFFF', 5, 'opacity=".7"') + `<ellipse cx="540" cy="1800" rx="360" ry="118" fill="#DCD5E2" ${o(8)}/><ellipse cx="540" cy="1786" rx="304" ry="88" fill="#C3BACD" ${o(4)}/>`)
    + plu(r(512, 1846, 56, 160, '#CFC9D8', `rx="16" ${o(6)}`) + r(524, 1760, 32, 110, '#CFC9D8', `rx="14" ${o(6)}`) + linea('M530 1780V1990', '#FFFFFF', 5, 'opacity=".8"'));
}
// Desde dentro del cristal: un vacío con las ondas de Mente alrededor del hueco del espejo (x 170-910, y 290-1110)
function marcoDentro() {
  const a = azar(12); let ondas = '';
  for (let i = 0; i < 30; i++) { const R = 470 + i * 62, cy = 700 + Math.sin(i) * 14; ondas += `M${540 - R} ${cy}C${540 - R} ${cy - R * 1.25} ${540 + R + a() * 40} ${cy - R * 1.3} ${540 + R} ${cy}C${540 + R} ${cy + R * 1.3} ${540 - R - a() * 40} ${cy + R * 1.25} ${540 - R} ${cy}Z`; }
  let c = `<path fill-rule="evenodd" d="M-160 -400H1240V2000H-160ZM170 290V1110H910V290Z" fill="#5C5370"/>`;
  c += `<clipPath id="vac"><path clip-rule="evenodd" d="M-160 -400H1240V2000H-160ZM170 290V1110H910V290Z"/></clipPath><g clip-path="url(#vac)">${plu(linea(ondas, '#352E44', 5, 'opacity=".75"'))}${halo(540, 700, 620, 560, '#8E84A2', .45)}</g>`;
  c += tin(`<path fill-rule="evenodd" d="M150 270H930V1130H150ZM170 290V1110H910V290Z" fill="#3A3348" ${o(8)}/>`) + linea('M172 292H908V1108H172Z', '#C9B6E4', 4, 'opacity=".55"');
  return c;
}

// ---------- La figura ----------
const sinBrillo = s => s.replace(/<circle cx="[^"]+" cy="[^"]+" r="2\.8" fill="#fff"\/>/g, '');   // el reflejo: pupilas sin brillo (la pista)
function cabeza(e = {}, brillo = 1) { const z = piezas({ ...QUIEN, ...e }), c = z.detras + z.cabeza + z.ojos + z.cejas + z.nariz + z.boca + z.pelo; return plu(brillo ? c : sinBrillo(c)); }
const torso = () => { const z = piezas(QUIEN); return plu(z.cuello + z.cuerpo); };
// De espaldas: nuca, pelo y la capucha caída sobre la espalda
const espalda = () => plu(p('M-94 -34C-116 -46 -120 -8 -106 14C-100 24 -94 24 -90 18Z', PIEL, o(6)) + p('M94 -34C116 -46 120 -8 106 14C100 24 94 24 90 18Z', PIEL_S, o(6)) + p('M-50 90L-58 200H58L50 90Z', PIEL_S, o(6))
  + p('M-62 168C-120 196 -210 206 -238 262C-262 330 -268 460 -270 640L270 640C268 460 262 330 238 262C210 206 120 196 62 168Z', ROPA, o(7)) + p('M36 206L62 168C120 196 210 206 238 262C262 330 268 460 270 640L64 640C96 520 60 420 74 330C56 290 40 250 36 206Z', mezcla(ROPA, K, .55))
  + p('M-104 -50C-112 -150 -60 -204 0 -204C60 -204 112 -150 104 -50C104 10 96 70 70 104C40 124 -40 124 -70 104C-96 70 -104 10 -104 -50Z', PELO, o(7)) + linea('M-60 -150C-40 -60 -50 20 -40 96M10 -190C20 -100 6 0 14 110M70 -140C80 -60 70 20 60 90', mezcla(PELO, LUZ, .45), 4, 'opacity=".7"')
  + p('M-120 150C-170 200 -140 290 -40 304C0 310 40 310 80 300C160 280 170 200 120 150C80 210 -80 214 -120 150Z', mezcla(ROPA, K, .2), o(7)) + linea('M-70 200C-20 236 40 236 86 204', mezcla(ROPA, '#FFFFFF', .3), 5, 'opacity=".6"'));
// Cadera y piernas (mismo origen: el cuello). brazos: lados con el brazo caído (-1 izquierda, 1 derecha de la pantalla)
function bajo(brazos, delante = 1) {
  const os = mezcla(ROPA, K, .55), pan = '#463E57';
  let c = brazos.map(s => { const X = v => s * v; return p(`M${X(246)} 540C${X(258)} 720 ${X(264)} 880 ${X(270)} 1040L${X(338)} 1040C${X(334)} 880 ${X(320)} 720 ${X(300)} 540Z`, s > 0 ? os : ROPA, o(7)) + `<ellipse cx="${X(304)}" cy="1080" rx="36" ry="48" fill="${s > 0 ? PIEL_S : PIEL}" ${o(6)}/>`; }).join('');
  c += p('M-226 1000L-214 1850H-36L-8 1090H8L36 1850H214L226 1000Z', pan, o(7)) + p('M60 1000H226L214 1850H120C140 1500 100 1200 60 1000Z', mezcla(pan, K, .45));
  c += `<ellipse cx="-126" cy="1872" rx="100" ry="42" fill="#2B2538" ${o(6)}/><ellipse cx="126" cy="1872" rx="100" ry="42" fill="#2B2538" ${o(6)}/>`;
  c += p('M-264 600C-258 760 -248 900 -236 1000H236C248 900 258 760 264 600Z', ROPA) + p('M64 600H264C258 760 248 900 236 1000H80C96 880 70 740 64 600Z', os) + linea('M-264 600C-258 760 -248 900 -236 1000H236C248 900 258 760 264 600', K, 7);
  c += r(-242, 968, 484, 52, mezcla(ROPA, K, .25), `rx="10" ${o(6)}`) + (delante ? p('M-140 790H140L168 948H-168Z', mezcla(ROPA, '#FFFFFF', .08), o(5)) + linea('M-110 800L-136 940M110 800L136 940', K, 4, 'opacity=".5"') : linea('M-40 700C-30 800 -44 880 -36 960M60 720C70 820 56 900 64 960', K, 4, 'opacity=".4"'));
  return plu(c);
}
// El dorso de tu mano derecha, abierta: la palma del kit sin líneas, con uñas y tendones
function dorso() {
  const una = mezcla(PIEL, '#FFFFFF', .35), U = [[-58.8, -202, -12], [-13.3, -230, -2], [35.8, -214, 8], [78, -167, 22], [-114.8, -114, -27]];
  const m = mano('palma', { ...MANGA, x: 230, y: 330, largo: 640 }).replace(/<path d="M-34 -18[^>]*\/>/, '');
  return m + g(230, 330, 1, plu(U.map(([X, Y, a]) => `<ellipse cx="${X}" cy="${Y}" rx="9" ry="13" transform="rotate(${a} ${X} ${Y})" fill="${una}" stroke="${K}" stroke-width="3"/>`).join('') + linea('M-30 -26L-38 -104M2 -20L-4 -114M30 -24L36 -106', PIEL_S, 4, 'opacity=".55"')));
}

export function placas() {
  const S = [], add = (n, w, h, c, e = {}) => S.push({ n, w, h, c, ...e });
  // ---------- Lugares ----------
  add('pared', 1200, 2040, pared(), { ...FONDO, d: 1.25 });
  add('sala', 1200, 2040, sala(), { ...FONDO, d: 1.25 });
  add('lavabo-dentro', 1200, 2040, lavaboDentro(), { ...FONDO, d: 1.1 });
  add('marco-dentro', 1400, 2400, marcoDentro(), { x: 160, y: 400, vx: -160, vy: -400, d: 1.1 });
  // ---------- La figura: el cuello (0,150 de la cabeza) es el origen de torso y cabeza ----------
  add('torso', 580, 620, g(290, -80, 1, torso()), { x: 290, y: 70, d: 2.2, b: 2 });
  add('espalda', 580, 880, g(290, 230, 1, espalda()), { x: 290, y: 380, d: 2, b: 2 });
  for (const [n, L, f] of [['bajo', [-1, 1], 1], ['bajo-sin', [], 1], ['bajo-d', [1], 1], ['bajo-espalda', [-1, 1], 0]]) add(n, 700, 1400, g(350, -540, 1, bajo(L, f)), { x: 350, y: -390, d: 1.4, b: 2 });
  const CABEZAS = { ref: [{ ojos: 'abiertos' }, 0], 'ref-c': [{ ojos: 'cerrados' }, 0], copia: [{ ojos: 'copia' }, 0], sonrie: [{ ojos: 'copia', boca: 'copia' }, 0],
    doble: [{ ojos: 'abiertos' }, 1], 'doble-c': [{ ojos: 'cerrados' }, 1], 'doble-mira': [{ ojos: 'abiertos', mirada: [0, 9] }, 1] };
  for (const [n, [e, b]] of Object.entries(CABEZAS)) {
    add('cab-' + n, 300, 470, g(150, 250, 1, cabeza(e, b)), { x: 150, y: 400, d: 3, b: 2 });
    // Primerísimo plano de los ojos: la misma cabeza recortada y con más densidad, con el mismo origen
    if (['ref', 'ref-c', 'copia', 'doble', 'doble-c'].includes(n)) add('ojos-' + n, 240, 330, g(150, 250, 1, cabeza(e, b)), { vx: 30, vy: 40, x: 120, y: 360, d: 7.5, b: 2 });
  }
  // ---------- Manos (las tuyas y las del reflejo son las mismas) ----------
  for (const q of ['palma', 'puno', 'senala', 'relajada']) add('tu-' + q, 460, 1000, mano(q, { ...MANGA, x: 230, y: 330, largo: 640 }), { x: 230, y: 330, d: 1.9, b: 2 });
  add('tu-dorso', 460, 1000, dorso(), { x: 230, y: 330, d: 1.9, b: 2 });
  return S;
}

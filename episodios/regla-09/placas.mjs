// Dibujos del episodio, hechos con el kit. Cada placa se dibuja una vez y se mueve en planos.js.
// Nuevo: monitor de bebé, cuna, bebé, la criatura (solo en la pantalla), dormitorio, habitación infantil y pasillo.
import { T, mezcla, p, linea, g, r, halo, azar } from '../../estilo/kit/nucleo.mjs';
import { persona, REPARTO } from '../../estilo/kit/personajes.mjs';
import { mano } from '../../estilo/kit/manos.mjs';
import * as O from '../../estilo/kit/objetos.mjs';
const A = T.ambientes.hogar, K = T.marca.tinta, LUZ = A.luz;
const o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`, tin = c => `<g filter="url(#tinta)">${c}</g>`, plu = c => `<g filter="url(#pluma)">${c}</g>`;
const PIJ = '#46525C', PIJS = mezcla(PIJ, K, .5), BATA = '#5E4E62';
const MADRE = { ...REPARTO.madre, amb: 'hogar', colorRopa: BATA };
const PADRE = { amb: 'hogar', piel: 'trigena', pelo: 'corto', ropa: 'camisa', colorRopa: PIJ };
const MANO_P = { amb: 'hogar', piel: 'trigena', manga: PIJ }, MANO_M = { amb: 'hogar', piel: 'morena', manga: BATA };
const PIEL_B = mezcla('#E3B898', LUZ, .16), SOM_B = mezcla('#E3B898', A.sombra, .62);
const ONE = '#CDB894', ONES = mezcla(ONE, A.sombra, .55), MANTA = '#B89A74', MANTAS = mezcla(MANTA, A.sombra, .55);
const MAD = '#8A6448', MADS = '#5E4030';
let uid = 0;
const estrella = (X, Y, R) => `M${X} ${Y - R}L${X + R * .3} ${Y - R * .3}L${X + R} ${Y}L${X + R * .3} ${Y + R * .3}L${X} ${Y + R}L${X - R * .3} ${Y + R * .3}L${X - R} ${Y}L${X - R * .3} ${Y - R * .3}Z`;
const papelEstrellas = (x0, y0, w, h, paso, col, sem) => { const a = azar(sem); let d = ''; for (let j = 0; j * paso * .9 < h; j++) for (let i = 0; i * paso < w + paso; i++) d += estrella(x0 + i * paso + (j % 2) * paso / 2 + (a() - .5) * 18, y0 + j * paso * .9 + (a() - .5) * 18, 9 + a() * 4); return p(d, col, 'opacity=".75"'); };

// ---------- El bebé ----------
function bebe({ ojos = 'cerrados', boca = 'cerrada', pupila = true } = {}) {   // pupila false: las pupilas se mueven aparte, en planos.js
  const CAB = 'M-150 6C-152 -104 -84 -160 0 -160C84 -160 152 -104 150 6C148 100 88 150 0 150C-88 150 -148 100 -150 6Z', id = 'bb' + (++uid);
  const ojo = X => ({
    cerrados: linea(`M${X - 28} -10Q${X} 12 ${X + 28} -10`, K, 7) + linea(`M${X - 18} 2l-7 10M${X} 6v11M${X + 18} 2l7 10`, K, 3.5),
    aprieta: linea(`M${X - 30} -2Q${X} -18 ${X + 30} -2`, K, 8) + linea(`M${X - 26} 12Q${X} 4 ${X + 26} 12`, K, 3.5, 'opacity=".6"'),
    copia: `<circle cx="${X}" cy="-6" r="27" fill="#EFE8D8" stroke="${K}" stroke-width="5"/>` + (pupila ? `<circle cx="${X}" cy="-6" r="9.5" fill="${K}"/>` : '')   // redondo, sin brillo
  })[ojos];
  const cejas = ojos === 'aprieta' ? linea('M-84 -50Q-60 -56 -34 -72M84 -50Q60 -56 34 -72', K, 6) : linea('M-84 -50Q-58 -60 -32 -54M84 -50Q58 -60 32 -54', '#8A5A40', 5, 'opacity=".7"');
  const B = {
    cerrada: linea('M-15 82Q0 89 15 82', K, 5.5) + linea('M-8 95Q0 98 8 95', K, 3, 'opacity=".4"'),
    llora: p('M-40 64Q0 50 40 64Q44 124 0 128Q-44 124 -40 64Z', '#3A1418', `stroke="${K}" stroke-width="6"`) + p('M-22 112Q0 98 22 112Q0 124 -22 112Z', '#B4565A'),
    o1: `<ellipse cx="0" cy="84" rx="11" ry="9" fill="#3A1418" stroke="${K}" stroke-width="5"/>`,
    o2: `<ellipse cx="0" cy="86" rx="15" ry="20" fill="#3A1418" stroke="${K}" stroke-width="5"/>`,
    habla: p('M-22 76Q0 68 22 76Q18 102 0 103Q-18 102 -22 76Z', '#3A1418', `stroke="${K}" stroke-width="5"`),
    copia: p('M-66 66Q0 100 66 62Q52 110 0 112Q-54 110 -66 66Z', '#D9CDB8', `stroke="${K}" stroke-width="5"`) + linea('M-50 76V98M-34 82V106M-17 86V110M0 87V111M17 86V110M34 82V106M50 75V97M-60 72Q0 104 60 70', K, 2.6),
    // La sonrisa, de menos a más (plano 15): comisuras, sonrisa cerrada y los dientes asomando
    s1: linea('M-26 80Q0 92 26 80', K, 5.5) + linea('M-30 76l-5 -4M30 76l5 -4', K, 3.5, 'opacity=".7"'),
    s2: linea('M-50 70Q0 102 50 68', K, 6) + linea('M-56 64l-7 -6M56 62l7 -6', K, 3.5, 'opacity=".7"'),
    s3: p('M-60 68Q0 98 60 64Q48 92 0 97Q-50 92 -60 68Z', '#D9CDB8', `stroke="${K}" stroke-width="5"`) + linea('M-34 79V89M-17 83V93M0 84V94M17 83V93M34 79V89', K, 2.4)
  }[boca];
  return plu(p('M-146 -12C-174 -22 -178 34 -148 46Z', PIEL_B, o(6)) + p('M146 -12C174 -22 178 34 148 46Z', SOM_B, o(6)) + p(CAB, PIEL_B)
    + `<clipPath id="${id}"><path d="${CAB}"/></clipPath><g clip-path="url(#${id})">${p('M14 -170L22 -70L8 -40C14 -10 18 20 28 40C22 56 8 60 -4 62L8 82L14 112L6 170L170 170L170 -170Z', SOM_B)}</g>`
    + `<ellipse cx="-80" cy="52" rx="30" ry="18" fill="#D9836A" opacity=".35"/><ellipse cx="80" cy="52" rx="28" ry="17" fill="#B0604A" opacity=".3"/>` + p(CAB, 'none', o(7))
    + linea('M-34 -156C-30 -186 4 -192 8 -168M6 -160C16 -190 46 -188 42 -162M-62 -138C-64 -158 -48 -168 -38 -160', '#3A2A20', 6) + ojo(-56) + ojo(56) + cejas + linea('M-4 24C-12 36 -4 44 9 40', K, 5) + B);
}
const bulto = () => plu(p('M-175 -8C-215 90 -205 270 -125 390C-62 460 62 460 125 390C205 270 215 90 175 -8C110 34 -110 34 -175 -8Z', MANTA, o(7)) + p('M40 26C110 20 150 8 175 -8C215 90 205 270 125 390C100 420 70 440 40 448C90 330 100 160 40 26Z', MANTAS)
  + linea('M-150 40C-80 70 80 70 150 40', mezcla(MANTA, '#FFFFFF', .25), 8) + linea('M-120 140C-60 200 0 220 60 210M-100 270C-40 320 20 330 80 300', mezcla(MANTA, K, .4), 5));
const manita = (X, Y, sx, c) => `<g transform="translate(${X} ${Y})">` + [[-22, -30], [-8, -40], [8, -40], [22, -32]].map(([a, b]) => linea(`M${a} -6L${a * 1.2} ${b}`, K, 20) + linea(`M${a} -6L${a * 1.2} ${b}`, c, 12)).join('') + linea(`M${-sx * 26} 10L${-sx * 46} -10`, K, 22) + linea(`M${-sx * 26} 10L${-sx * 46} -10`, c, 14) + `<ellipse cx="0" cy="6" rx="30" ry="28" fill="${c}" ${o(5)}/></g>`;
function brazos() {
  const brazo = (sx, c, piel) => { const d = `M${sx * 92} -20C${sx * 124} -90 ${sx * 166} -160 ${sx * 186} -224`; return linea(d, K, 60) + linea(d, c, 48) + manita(sx * 192, -250, sx, piel); };
  return plu(p('M-112 -40C-124 60 -104 180 -84 220H84C104 180 124 60 112 -40C60 -72 -60 -72 -112 -40Z', ONE, o(7)) + p('M30 -64C70 -60 96 -52 112 -40C124 60 104 180 84 220H40C60 120 56 20 30 -64Z', ONES) + brazo(-1, ONE, PIEL_B) + brazo(1, ONES, SOM_B));
}

// ---------- El monitor (receptor de los padres). La pantalla y las luces se animan en planos.js ----------
const monitor = () => plu(r(446, 0, 36, 110, '#1E1814', `rx="15" ${o(6)}`) + r(30, 60, 500, 580, '#2E2620', `rx="54" ${o(9)}`) + p('M478 62Q528 62 528 114V586Q528 638 476 638H424Q472 600 472 520V110Z', '#1A1512')
  + linea('M52 130V560', '#6A584A', 5, 'opacity=".7"') + r(52, 82, 456, 346, '#14100D', `rx="22" ${o(6)}`) + r(60, 90, 440, 330, '#050403', 'rx="14"')
  + [140, 200, 260, 320, 380].map(X => r(X, 467, 40, 26, '#1C140F', `rx="6" ${o(4)}`)).join('') + `<circle cx="92" cy="480" r="20" fill="#3A302A" ${o(5)}/><circle cx="468" cy="480" r="20" fill="#3A302A" ${o(5)}/>`
  + [548, 570, 592, 614].map(Y => linea(`M190 ${Y}H370`, '#120E0B', 9)).join('') + `<circle cx="480" cy="452" r="6" fill="${LUZ}"/>`);

// ---------- Lo que ve la cámara del cuarto (se tiñe de gris en la pantalla) ----------
function fCuarto() {
  let s = r(0, 0, 1000, 750, '#2E2019') + p('M0 0H1000V190L0 250Z', '#4A3428') + linea('M0 250L1000 190', K, 8);
  s += `<clipPath id="fp"><path d="M0 0H1000V190L0 250Z"/></clipPath><g clip-path="url(#fp)">${papelEstrellas(10, 20, 1000, 240, 90, '#6A4A38', 4)}</g>`;
  let tl = ''; for (let i = 0; i < 18; i++) tl += `M${-260 + i * 90} ${250 - i * 3.6}L${-760 + i * 170} 760`; s += linea(tl, '#22160F', 4);
  s += `<ellipse cx="560" cy="560" rx="330" ry="140" fill="#5A3E30" ${o(6)}/><ellipse cx="560" cy="560" rx="270" ry="106" fill="none" stroke="#6E4E3C" stroke-width="8"/>`;
  s += p('M760 30H885V205L760 214Z', '#100A08', o(6)) + p('M885 30L950 46V196L885 205Z', '#5A3A2A', o(5));
  s += p('M80 120H330V262L80 282Z', '#6A4A38', o(6)) + linea('M88 196H322', K, 4) + halo(160, 104, 110, 70, '#F2E0C0', .6) + p('M140 114C140 80 182 80 182 114Z', '#F2D9B0', o(4));
  return tin(s);
}
function fCuna() {
  let s = p('M30 268L372 246L376 300L26 326Z', mezcla(MAD, K, .3), o(5)) + p('M56 82L344 66L354 238L48 258Z', '#D8C8B0', o(5)) + p('M48 172L350 152L354 238L48 258Z', '#9A7A60');
  s += `<circle cx="196" cy="128" r="40" fill="${PIEL_B}" ${o(5)}/>` + linea('M174 126Q182 133 190 126M202 126Q210 133 218 126', K, 3.5) + linea('M190 146Q196 149 202 146', K, 3) + p('M140 162C160 142 240 138 260 158L262 202C230 212 170 214 140 202Z', '#C8AE8A', o(4));
  s += p('M40 66L360 48L372 246L30 268Z', 'none', `stroke="${MAD}" stroke-width="18" stroke-linejoin="round"`) + p('M40 66L360 48L372 246L30 268Z', 'none', o(4));
  let b = ''; for (let i = 1; i < 12; i++) { const u = i / 12; b += `M${40 + 320 * u} ${66 - 18 * u}v-46M${30 + 342 * u} ${268 - 22 * u}v52`; } s += linea(b, MAD, 7) + linea('M40 66v-46M360 48v-46M30 268v58M372 246v58', MAD, 12);
  return plu(s);
}
/** La criatura en brazos del padre. v: 'a' cabeza hacia él · 'mira' a la cámara · 'brazos' tiende los brazos. */
function criatura(v) {
  const CR = '#120C0A', RIM = '#9A8A7E', o2 = `stroke="${RIM}" stroke-width="5"`;
  let s = p('M-90 -360C-40 -380 60 -350 120 -318C130 -296 110 -284 90 -288C30 -300 -40 -310 -90 -318Z', CR, o2);
  s += linea('M100 -300C130 -240 150 -180 136 -110C130 -80 150 -60 170 -40', CR, 18) + linea('M80 -296C100 -230 104 -170 92 -100C88 -70 100 -50 116 -30', CR, 16) + linea('M170 -40l34 6M116 -30l30 8', CR, 8);
  s += linea('M-40 -330C-60 -270 -76 -200 -72 -130', CR, 14) + linea('M-72 -130l-16 52M-72 -130l-2 58M-72 -130l14 54', CR, 6);
  if (v === 'brazos') s += linea('M60 -330C150 -362 262 -382 382 -392', CR, 15) + linea('M382 -392l52 -20M382 -392l58 -2M382 -392l52 16M382 -392l40 28', CR, 6);
  else s += linea('M-8 -322C-22 -260 -36 -190 -42 -110', CR, 15) + linea('M-42 -110l-14 50M-42 -110l-2 56M-42 -110l12 52M-42 -110l22 44', CR, 6);
  if (v === 'a') s += `<ellipse cx="-112" cy="-356" rx="56" ry="38" transform="rotate(-24 -112 -356)" fill="${CR}" ${o2}/>` + [[-134, -352], [-104, -366]].map(([X, Y]) => `<circle cx="${X}" cy="${Y}" r="9" fill="#ECE4D4" stroke="${K}" stroke-width="3"/><circle cx="${X - 2}" cy="${Y - 2}" r="3.5" fill="${K}"/>`).join('');
  else s += `<ellipse cx="-118" cy="-374" rx="46" ry="60" transform="rotate(-10 -118 -374)" fill="${CR}" ${o2}/>` + [[-136, -384], [-100, -388]].map(([X, Y]) => `<circle cx="${X}" cy="${Y}" r="13" fill="#ECE4D4" stroke="${K}" stroke-width="3"/><circle cx="${X}" cy="${Y}" r="4.5" fill="${K}"/>`).join('') + linea('M-138 -342Q-118 -334 -98 -344', RIM, 3);
  return s;
}
function fPadre(v) {   // en la pantalla el pijama sale claro: así la criatura, casi negra, se lee contra él
  const PL = '#C99068', PIJ = '#8A96A0', PIJS = '#5E6870';
  let s = p('M-78 -200L-74 -24L-22 -20L-12 -200Z', PIJ, o(5)) + p('M12 -200L22 -20L74 -24L78 -200Z', PIJS, o(5)) + `<ellipse cx="-48" cy="-12" rx="34" ry="16" fill="${PL}" ${o(4)}/><ellipse cx="48" cy="-12" rx="34" ry="16" fill="${mezcla(PL, K, .4)}" ${o(4)}/>`;
  s += p('M-108 -436C-60 -462 60 -462 108 -436L96 -196H-96Z', PIJ, o(6)) + p('M20 -456C60 -456 90 -446 108 -436L96 -196H30C50 -300 40 -400 20 -456Z', PIJS);
  s += linea('M-104 -430L-124 -300', K, 58) + linea('M-104 -430L-124 -300', PIJ, 46) + linea('M104 -430L124 -300', K, 58) + linea('M104 -430L124 -300', PIJS, 46);
  s += `<ellipse cx="0" cy="-488" rx="62" ry="58" fill="#2A1D16" ${o(5)}/>` + linea('M-20 -500C0 -520 26 -510 22 -488M-36 -470C-20 -456 20 -452 40 -468', '#4A3A30', 4);   // cabeza gacha: solo la coronilla
  s += criatura(v);
  s += linea('M-124 -300L70 -268', K, 52) + linea('M-124 -300L70 -268', PIJ, 40) + `<ellipse cx="92" cy="-266" rx="30" ry="22" fill="${PL}" ${o(4)}/>`;
  s += linea('M124 -300L-30 -340', K, 50) + linea('M124 -300L-30 -340', PIJS, 38) + `<ellipse cx="-52" cy="-344" rx="28" ry="20" fill="${PL}" ${o(4)}/>`;
  return g(260, 640, 1, plu(s));
}
function fMadre() {
  const BATA = '#A898AC', RS = '#76687A', PL = '#9A6243';
  let s = p('M-70 -420C-30 -440 40 -440 72 -420L110 -30H-110Z', BATA, o(5)) + p('M30 -436C50 -436 64 -428 72 -420L110 -30H40C60 -150 50 -300 30 -436Z', RS) + `<ellipse cx="-40" cy="-14" rx="30" ry="14" fill="${PL}" ${o(4)}/><ellipse cx="40" cy="-14" rx="30" ry="14" fill="${PL}" ${o(4)}/>`;
  s += linea('M-60 -410L-250 -380', K, 40) + linea('M-60 -410L-250 -380', BATA, 30) + `<ellipse cx="-268" cy="-378" rx="24" ry="17" fill="${PL}" ${o(4)}/>`;
  s += linea('M50 -405L-210 -340', K, 40) + linea('M50 -405L-210 -340', RS, 30) + `<ellipse cx="-228" cy="-336" rx="24" ry="17" fill="${PL}" ${o(4)}/>`;
  s += p('M-56 -470C-60 -530 60 -530 56 -470C60 -420 50 -380 30 -360H-30C-50 -380 -60 -420 -56 -470Z', '#1A1413', o(5)) + linea('M-30 -500C-10 -514 20 -512 36 -496', '#4A3A34', 4);
  return g(300, 540, 1, plu(s));
}
function fBebe() {
  let s = r(0, 0, 1000, 750, '#CDBB9E') + linea('M80 120C300 100 600 140 920 110M60 690C300 650 700 710 940 670', '#B4A284', 8);
  s += g(810, 250, .8, `<circle cx="0" cy="0" r="70" fill="#8E7A62" ${o(6)}/><circle cx="-56" cy="-56" r="28" fill="#8E7A62" ${o(6)}/><circle cx="56" cy="-56" r="28" fill="#8E7A62" ${o(6)}/><circle cx="-22" cy="-8" r="7" fill="${K}"/><circle cx="22" cy="-8" r="7" fill="${K}"/><ellipse cx="0" cy="22" rx="22" ry="16" fill="#B49C80"/>`);
  s += g(500, 330, 1, bebe({ ojos: 'cerrados', boca: 'cerrada' }));
  s += tin(p('M130 760C150 560 290 462 500 462C710 462 850 560 870 760Z', '#9A7A60', o(7)) + linea('M260 560C360 520 640 520 740 560M220 660C380 620 620 620 780 660', '#7A5E48', 6));
  s += tin(r(-20, -20, 100, 800, MAD, o(7)) + r(920, -20, 100, 800, MAD, o(7)) + r(100, -20, 30, 800, MADS, o(5)) + r(870, -20, 30, 800, MADS, o(5)));
  return s;
}
function fCara(pupila = true) {   // pupila false: las pupilas se mueven aparte (plano 18)
  let s = r(0, 0, 1000, 750, '#3A2A22') + p('M0 0H1000V260L0 330Z', '#4A3428') + linea('M0 330L1000 260', K, 7);
  s += tin(p('M-20 560C200 470 520 500 760 600C860 640 960 700 1020 760H-20Z', PIJ, o(8)) + linea('M120 600C300 560 500 580 680 640', mezcla(PIJ, '#FFFFFF', .15), 6));
  s += plu(`<ellipse cx="470" cy="330" rx="165" ry="230" transform="rotate(8 470 330)" fill="#18110E" stroke="#6A5A50" stroke-width="6"/>` + linea('M360 160C400 120 480 110 540 130M610 300C624 360 620 420 600 470', '#6A5A50', 5)
    + [[408, 320], [548, 334]].map(([X, Y]) => `<circle cx="${X}" cy="${Y}" r="36" fill="#ECE4D4" stroke="${K}" stroke-width="6"/>` + (pupila ? `<circle cx="${X}" cy="${Y}" r="12" fill="${K}"/>` : '')).join('')
    + linea('M382 470C440 500 520 504 592 474', '#8A7A6C', 5) + linea('M640 560C680 500 700 470 720 430M670 580C720 520 750 490 774 450M700 600C750 550 790 520 820 490M730 620C770 590 810 570 850 550', '#18110E', 16));
  return s;
}

// ---------- Decorados ----------
function dormitorio() {
  let s = r(-60, -60, 1200, 2040, A.fondo) + tin(r(-60, -60, 1200, 1100, '#2A1A15') + Array.from({ length: 10 }, (_, i) => r(-60 + i * 130, -60, 62, 1100, '#301E18')).join(''));
  s += tin(r(100, 220, 320, 240, '#5A3A2A', o(8)) + r(126, 246, 268, 188, '#24160F') + p('M126 434L210 330L268 392L318 352L394 434Z', '#3E281E'));
  s += tin(r(-60, 640, 840, 420, '#3B271E', o(9)) + linea('M-60 700H780', '#4E3426', 8) + linea('M100 650V1050M300 650V1050M500 650V1050', '#2B1B16', 6, 'opacity=".7"'));
  s += tin(r(700, 700, 300, 360, '#3E281E', o(8)) + linea('M712 830H988', K, 5, 'opacity=".6"') + `<circle cx="850" cy="900" r="9" fill="#A8754C" ${o(4)}/>`);
  s += tin(linea('M850 700V520', K, 8) + p('M780 520H920L890 420H810Z', '#5A3E30', o(6)) + r(818, 690, 64, 16, '#2B1B16', o(5)));
  return s;
}
const cama = () => tin(p('M-60 860C120 820 380 812 600 830C680 838 720 870 720 930C720 1010 650 1050 560 1050H-60Z', '#8C7860', o(8)) + linea('M40 880C200 856 420 852 600 866', '#A8927A', 6, 'opacity=".7"')
  + p('M-60 1020H1140V1980H-60Z', '#3E3128', o(8)) + linea('M-60 1200C240 1160 560 1240 1140 1180M-60 1460C300 1410 640 1500 1140 1430M60 1700C400 1660 760 1750 1140 1690', '#2C221C', 8));
const manta = () => tin(p('M455 975C480 905 560 880 660 884C800 890 960 860 1140 880V1260C900 1280 700 1250 520 1220C470 1130 445 1040 455 975Z', '#6A4836', o(9)) + p('M820 888C960 866 1060 866 1140 880V1260C1040 1270 940 1266 860 1256C900 1150 880 990 820 888Z', mezcla('#6A4836', A.sombra, .5))
  + linea('M470 990C540 930 620 920 700 930', '#8A6650', 9) + linea('M600 1000C700 1060 820 1080 960 1060M560 1120C700 1160 860 1180 1040 1160', '#4E3426', 5, 'opacity=".8"'));
const mesita = () => tin(p('M380 1105H1200V2000H380Z', '#3A2620', o(10)) + p('M380 1105H1200V1150H380Z', '#5A3A2A', o(6)) + r(440, 1220, 700, 400, '#2E1E18', o(7)) + r(700, 1560, 180, 30, '#A8754C', `rx="12" ${o(5)}`)
  + linea('M460 1620C600 1610 800 1630 1140 1616M470 1720C700 1710 900 1740 1140 1726M470 1840C700 1830 900 1850 1140 1846', '#3A251C', 5))
  + plu(p('M444 990H514L506 1110H452Z', '#A8927A', 'opacity=".28"') + p('M444 990H514L506 1110H452Z', 'none', o(5)) + p('M449 1040H509L506 1110H452Z', '#C9B79A', 'opacity=".3"') + linea('M456 1000L462 1100', '#F2E6D0', 4, 'opacity=".5"'));
function cunaFrente() {
  return tin(r(290, 930, 32, 520, MAD, o(6)) + r(760, 930, 32, 520, MAD, o(6)) + `<circle cx="306" cy="926" r="20" fill="${MAD}" ${o(5)}/><circle cx="776" cy="926" r="20" fill="${MAD}" ${o(5)}/>` + r(290, 995, 500, 34, MAD, o(6)) + r(290, 1300, 500, 28, MADS, o(6))
    + Array.from({ length: 11 }, (_, i) => r(338 + i * 40, 1029, 14, 271, MAD, `stroke="${K}" stroke-width="4"`)).join('') + linea('M296 940V1440', '#B08A68', 4, 'opacity=".6"'));
}
function cuarto() {
  let s = r(-60, -60, 1200, 2040, '#1E130F') + tin(r(-60, -60, 1200, 1560, '#3A2620')) + papelEstrellas(-40, -30, 1200, 1500, 140, '#5A3A2C', 5);
  s += tin(r(-60, 1460, 1200, 40, '#2B1B16', o(6)) + p('M-60 1500H1140V1980H-60Z', '#24160F'));
  let su = ''; for (let i = -4; i < 14; i++) su += `M${540 + (i - 5) * 92} 1500L${540 + (i - 5) * 210} 1980`; for (const y of [1550, 1630, 1740, 1890]) su += `M-60 ${y}H1140`; s += linea(su, '#3A251C', 5);
  s += tin(`<ellipse cx="540" cy="1700" rx="430" ry="120" fill="#4A2E22" ${o(7)}/>`) + linea('M150 1700C300 1650 780 1650 930 1700', '#5E3C2C', 6);
  s += tin(r(20, 300, 230, 440, '#14141A', o(9)) + linea('M135 300V740M20 520H250', '#2B1B16', 12) + p('M-10 270C30 400 20 600 50 790H-60V270Z', '#6B4A3A', o(6)) + p('M270 270C230 400 240 600 210 790H300V270Z', '#6B4A3A', o(6)));
  s += tin(r(800, 700, 240, 24, '#5A3A2A', o(5))) + g(900, 672, [-.8, .8], O.camara({}));
  s += linea('M540 -60V720', K, 4) + tin(linea('M420 720H660', K, 7)) + linea('M420 720V780M540 720V805M660 720V780', K, 3) + p(estrella(420, 800, 26) + estrella(660, 800, 26), '#C8A36A', o(4)) + p('M540 800A30 30 0 1 0 560 856A24 24 0 1 1 540 800Z', '#D8C08A', o(4));
  s += tin(r(830, 1080, 330, 420, '#5A3A2A', o(8)) + p('M820 1060H1160V1090H820Z', '#6E4A36', o(6)) + linea('M840 1220H1150M840 1360H1150', K, 6) + `<circle cx="990" cy="1150" r="10" fill="#C09A74" ${o(4)}/><circle cx="990" cy="1290" r="10" fill="#C09A74" ${o(4)}/><circle cx="990" cy="1430" r="10" fill="#C09A74" ${o(4)}/>`);
  s += halo(870, 1010, 280, 220, LUZ, .5) + tin(p('M832 1062C832 1002 908 1002 908 1062Z', '#F6D29A', o(5)) + r(858, 1062, 24, 8, '#3A2A20'));
  s += tin(r(320, 1150, 440, 150, '#CDBB9E') + p('M330 1230C400 1190 520 1200 600 1220C680 1240 740 1220 750 1230V1300H330Z', '#9A7A60'));
  s += g(190, 1600, .7, `<circle cx="0" cy="0" r="70" fill="#8E7A62" ${o(6)}/><circle cx="-56" cy="-56" r="28" fill="#8E7A62" ${o(6)}/><circle cx="56" cy="-56" r="28" fill="#8E7A62" ${o(6)}/><ellipse cx="0" cy="110" rx="80" ry="70" fill="#8E7A62" ${o(6)}/><circle cx="-22" cy="-8" r="7" fill="${K}"/><circle cx="22" cy="-8" r="7" fill="${K}"/>`);
  return s + cunaFrente();
}
function marco() {   // pared del pasillo con la puerta del cuarto (plano 4)
  const hueco = 'M250 240V1830H830V240Z';
  return `<clipPath id="mh"><path clip-rule="evenodd" d="M-60 -60H1140V1980H-60Z${hueco}"/></clipPath><g clip-path="url(#mh)">${r(-60, -60, 1200, 2040, '#24160F')}${Array.from({ length: 10 }, (_, i) => r(-60 + i * 130, -60, 62, 2040, '#2A1A14')).join('')}</g>`
    + tin(`<path fill-rule="evenodd" d="M196 186H884V1900H196Z${hueco}" fill="#4A3024" ${o(8)}/>` + linea('M214 200V1890', '#6E4A36', 5, 'opacity=".7"'));
}
const hoja = () => tin(r(0, 0, 580, 1590, '#4E3426', o(8)) + r(60, 80, 460, 620, '#3E281E', o(6)) + r(60, 800, 460, 700, '#3E281E', o(6)) + p('M520 0H580V1590H500Z', '#2B1B16', 'opacity=".5"') + `<circle cx="70" cy="760" r="20" fill="#C9B57A" ${o(5)}/>`) + p(estrella(290, 340, 46), '#D8B46A', o(5));
function pasillo() {
  let s = r(-60, -60, 1200, 2040, '#C98A4E') + tin(p('M-60 -60H1140L760 520H320Z', '#E0AA6E') + p('M-60 -60L320 520V1250L-60 1980Z', '#B9783F') + p('M1140 -60L760 520V1250L1140 1980Z', '#A06432') + p('M-60 1980L320 1250H760L1140 1980Z', '#7A4A2A') + r(320, 520, 440, 730, '#8E5A32', o(6)));
  s += halo(540, 130, 280, 130, '#FFE4B8', .9) + tin(`<ellipse cx="540" cy="120" rx="90" ry="26" fill="#FFF0D0" ${o(5)}/>`) + tin(p('M60 500L220 560V760L60 720Z', '#5A3A2A', o(6)) + p('M1000 520L870 570V740L1000 700Z', '#5A3A2A', o(6)));
  let l = ''; for (let i = 1; i < 6; i++) { const u = i / 6; l += `M${320 + 440 * u} 1250L${-60 + 1200 * u} 1980`; } return s + linea(l, '#5E3A22', 5);
}
function marco2() {  // pared del cuarto con la puerta al pasillo (planos 11 y 14)
  const hueco = 'M160 120V1720H920V120Z';
  return `<clipPath id="m2"><path clip-rule="evenodd" d="M-60 -60H1140V1980H-60Z${hueco}"/></clipPath><g clip-path="url(#m2)">${r(-60, -60, 1200, 2040, '#2E1D17')}${papelEstrellas(-40, -30, 1200, 1800, 140, '#40291F', 6)}</g>`
    + tin(`<path fill-rule="evenodd" d="M108 68H972V1730H108Z${hueco}" fill="#3E281E" ${o(8)}/>` + r(-60, 1720, 1200, 260, '#1A100C', o(6)));
}
const hombro = () => tin(p('M-60 1180C140 1040 420 1010 640 1090C820 1150 980 1300 1140 1460V1980H-60Z', PIJ, o(9)) + p('M640 1090C820 1150 980 1300 1140 1460V1980H760C780 1600 720 1300 640 1090Z', PIJS)
  + linea('M60 1300C240 1220 420 1230 560 1290M120 1500C300 1440 480 1460 640 1540', mezcla(PIJ, '#FFFFFF', .14), 6) + linea('M300 1100C330 1300 320 1600 300 1980', K, 5, 'opacity=".5"'));

export function placas() {
  const S = [], add = (n, w, h, c, e = {}) => S.push({ n, w, h, c, ...e }), FONDO = { x: 60, y: 60, vx: -60, vy: -60 };
  // Dormitorio
  add('dormitorio', 1200, 2040, dormitorio(), FONDO);
  add('cama', 1200, 2040, cama(), { ...FONDO, d: 1.3 });
  add('manta', 1200, 2040, manta(), { ...FONDO, d: 1.2 });
  add('mesita', 1200, 2040, mesita(), FONDO);
  add('mj-duerme', 620, 420, g(300, 210, 1, `<g transform="rotate(-80)">${persona({ ...MADRE, soloCabeza: 1, ojos: 'cerrados', boca: 'neutra', cejas: 'neutras' })}</g>`), { x: 300, y: 210, d: 2.8, b: 2 });
  // Monitor
  const MON = monitor();
  add('monitor', 560, 660, MON, { x: 280, y: 255, d: 2.6 });
  add('monitor-m', 480, 280, MON, { x: 240, y: -125, vx: 40, vy: 380, d: 6 });
  // Lo que ve la cámara
  add('f-cuarto', 1000, 750, fCuarto(), { d: 1.7 });
  add('f-cuna', 400, 340, fCuna(), { x: 200, y: 170, d: 3 });
  for (const v of ['a', 'mira', 'brazos']) add('f-padre-' + v, 760, 680, fPadre(v), { x: 260, y: 640, d: 2 });
  add('f-madre', 460, 560, fMadre(), { x: 300, y: 540, d: 2 });
  add('f-bebe', 1000, 750, fBebe(), { d: 1.6 });
  add('f-cara', 1000, 750, fCara(), { d: 1.6 });
  add('f-cara-v', 1000, 750, fCara(false), { d: 1.6 });
  add('f-pupila', 80, 80, g(40, 40, 1, plu(`<circle cx="0" cy="0" r="12" fill="${K}"/>`)), { x: 40, y: 40, d: 1.6 });
  // Habitación del bebé, puerta y pasillo
  add('cuarto', 1200, 2040, cuarto(), { ...FONDO, d: 1.25 });
  add('cuna-frente', 1200, 2040, cunaFrente(), { ...FONDO, d: 1.25 });
  add('marco', 1200, 2040, marco(), FONDO);
  add('hoja', 580, 1590, hoja(), { x: 580, y: 0 });
  add('pasillo', 1200, 2040, pasillo(), FONDO);
  add('marco2', 1200, 2040, marco2(), FONDO);
  add('hombro', 1200, 2040, hombro(), FONDO);
  // El bebé (lo que parece)
  const caras = { 'b-duerme': ['cerrados', 'cerrada'], 'b-llora': ['aprieta', 'llora'], 'b-o1': ['cerrados', 'o1'], 'b-o2': ['cerrados', 'o2'], 'b-habla': ['cerrados', 'habla'], 'b-copia': ['copia', 'cerrada'], 'b-copia-habla': ['copia', 'habla'], 'b-sonrie': ['copia', 'copia'],
    // Plano 15: sin pupilas (se mueven aparte) y la sonrisa en cuatro pasos
    'b-copia-v': ['copia', 'cerrada', false], 'b-copia-habla-v': ['copia', 'habla', false], 'b-sonrie1-v': ['copia', 's1', false], 'b-sonrie2-v': ['copia', 's2', false], 'b-sonrie3-v': ['copia', 's3', false], 'b-sonrie-v': ['copia', 'copia', false] };
  for (const [n, [ojos, boca, pupila]] of Object.entries(caras)) {
    const c = g(200, 200, 1, bebe({ ojos, boca, pupila }));
    add(n, 400, 400, c, { x: 200, y: 200, d: 3, b: 2 });
    if (['b-duerme', 'b-o1', 'b-o2'].includes(n)) add(n + '-m', 300, 260, c, { x: 150, y: 60, vx: 50, vy: 140, d: 6, b: 2 });   // labios en macro
  }
  add('b-pupila', 80, 80, g(40, 40, 1, plu(`<circle cx="0" cy="0" r="9.5" fill="${K}"/>`)), { x: 40, y: 40, d: 3, b: 2 });
  add('b-bulto', 480, 520, g(240, 40, 1, bulto()), { x: 240, y: 40, d: 2.4, b: 2 });
  add('b-brazos', 480, 560, g(240, 300, 1, brazos()), { x: 240, y: 300, d: 2.2, b: 2 });
  // Manos
  add('p-relajada', 460, 1000, mano('relajada', { ...MANO_P, x: 230, y: 300, largo: 640 }), { x: 230, y: 300, d: 1.8, b: 2 });
  add('m-palma', 460, 1000, mano('palma', { ...MANO_M, x: 230, y: 300, largo: 640 }), { x: 230, y: 300, d: 1.8, b: 2 });
  // Él, sin voz (solo de la nariz para abajo) y ella en la puerta
  add('padre-boca', 300, 320, persona({ ...PADRE, x: 150, y: 5, boca: 'grito', ojos: 'alerta', cejas: 'miedo' }), { x: 150, y: 100, d: 3.8, b: 2 });
  add('padre-aprieta', 300, 320, persona({ ...PADRE, x: 150, y: 5, boca: 'apretada', ojos: 'alerta', cejas: 'miedo' }), { x: 150, y: 100, d: 3.8, b: 2 });
  const mj = (n, e) => add(n, 600, 900, persona({ ...MADRE, x: 300, y: 260, mirada: [0, 3], ...e }), { x: 300, y: 260, d: 2.2, b: 2 });
  mj('mj-puerta', { ojos: 'cansados', boca: 'neutra' }); mj('mj-habla', { ojos: 'cansados', boca: 'habla' }); mj('mj-cierra', { ojos: 'cerrados', boca: 'neutra' });
  return S;
}

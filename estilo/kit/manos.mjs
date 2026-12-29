// Manos. La muñeca está en (0,0) y los dedos apuntan hacia arriba.
import { T, ambiente, mezcla, p, linea, g } from './nucleo.mjs';
import { PIELES } from './personajes.mjs';
const K = T.marca.tinta;
export const POSES = ['palma', 'senala', 'puno', 'toca', 'sostiene', 'relajada'];
const dedo = (pts, w, c) => linea(pts, K, w + 12) + linea(pts, c.piel, w) + linea(pts, c.som, w * .34, `transform="translate(${w * .27} 0)"`);
const base = (pts, w, c) => linea(pts, c.piel, w);
const una = (x, y, a, c) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="11" transform="rotate(${a} ${x} ${y})" fill="${c.una}" stroke="${K}" stroke-width="2.5"/>`;
export function mano(pose = 'palma', o = {}) {
  const A = ambiente(o.amb), k = PIELES[o.piel] || o.piel || PIELES.trigena, cl = o.amb === 'mente';
  const c = { piel: mezcla(k, cl ? '#F6F3EC' : A.luz, cl ? .3 : .14), som: mezcla(k, cl ? A.medio : A.sombra, .6) }; c.una = mezcla(c.piel, '#FFFFFF', .35);
  const pal = d => p(d, c.piel, `stroke="${K}" stroke-width="7" stroke-linejoin="round"`);
  let s = '';
  if (pose === 'palma') {
    const D = [['M-40 -112L-62 -218', 31], ['M-9 -124L-14 -246', 32], ['M23 -120L38 -230', 31], ['M50 -98L84 -182', 27]];
    s = dedo('M-46 -42C-80 -62 -104 -92 -122 -128', 34, c) + D.map(d => dedo(...d, c)).join('') + pal('M-46 6C-66 -34 -68 -86 -56 -116C-28 -136 36 -134 64 -104C74 -70 60 -26 44 6Z')
      + D.map(([d, w]) => base(d.replace(/L(-?\d+) (-?\d+)/, (_, x, y) => { const [, a, b] = d.match(/M(-?\d+) (-?\d+)/); return `L${+a + (x - a) * .3} ${+b + (y - b) * .3}`; }), w - 1, c)).join('') + base('M-40 -40C-60 -50 -76 -64 -88 -80', 33, c)
      + linea('M-34 -18C-10 -40 -4 -78 -38 -92M-40 -84C-10 -72 24 -74 56 -92M-20 -100C10 -92 36 -98 60 -108', c.som, 5) + p('M62 -100C74 -70 60 -26 44 6L22 6C44 -30 54 -66 48 -100Z', c.som, 'opacity=".8"')
      + linea('M-58 -186l18 -4M-26 -196h24M22 -190l22 -5M-50 -156l17 -4M-24 -160h22M18 -158l20 -4', c.som, 3.5);
  } else if (pose === 'senala' || pose === 'toca') {
    const y = pose === 'toca' ? -196 : -246;
    s = dedo(`M-34 -104L-38 ${y}`, 34, c) + una(-39, y + 2, 0, c) + pal('M-44 6C-66 -34 -66 -86 -56 -116C-30 -142 40 -140 68 -106C78 -70 62 -26 44 6Z')
      + base('M-34 -100L-35 -136', 33, c) + [[-2, -122, -76], [29, -118, -74], [58, -106, -70]].map(([x, a, b]) => dedo(`M${x} ${a}L${x + 1} ${b}`, 29, c)).join('') + dedo('M-52 -34C-44 -60 -20 -74 8 -72', 33, c) + una(6, -72, 80, c)
      + linea('M-50 -176h22M-50 -140h20', c.som, 3.5) + p('M66 -44C62 -24 52 -8 44 6L10 6C36 -10 50 -26 56 -46Z', c.som, 'opacity=".8"');
  } else if (pose === 'puno') {
    s = pal('M-46 6C-70 -30 -72 -90 -58 -116C-30 -138 40 -138 68 -108C78 -70 62 -26 44 6Z') + [[-40, -118, -74], [-8, -124, -74], [24, -120, -72], [54, -108, -68]].map(([x, a, b]) => dedo(`M${x} ${a}L${x} ${b}`, 29, c)).join('') + dedo('M-58 -36C-50 -58 -26 -62 14 -60', 33, c) + una(12, -60, 84, c);
  } else if (pose === 'relajada') {
    const D = [['M-38 -106C-50 -150 -46 -180 -34 -204', 30], ['M-8 -118C-14 -160 -6 -196 4 -216', 31], ['M22 -114C22 -154 30 -184 38 -202', 30], ['M50 -96C54 -126 62 -148 70 -162', 26]];
    s = dedo('M-46 -40C-78 -66 -86 -100 -80 -130', 33, c) + una(-80, -134, 6, c) + D.map(d => dedo(...d, c)).join('') + una(-33, -206, 18, c) + una(5, -218, 18, c) + una(39, -204, 18, c) + una(71, -163, 22, c)
      + pal('M-44 6C-62 -34 -66 -86 -54 -112C-26 -132 36 -130 62 -100C72 -66 58 -26 42 6Z') + base('M-38 -100L-43 -134', 29, c) + base('M-8 -112L-11 -146', 30, c) + base('M22 -108L23 -142', 29, c) + base('M49 -92L52 -114', 25, c) + base('M-42 -40C-60 -54 -70 -70 -76 -84', 32, c) + linea('M-30 -100C-24 -80 -20 -60 -20 -44M2 -104C4 -84 6 -64 4 -46M30 -100C30 -80 28 -62 24 -48', c.som, 4, 'opacity=".6"');
  } else if (pose === 'sostiene') { // Pinza: el objeto va entre el pulgar y los dedos
    s = pal('M-40 6C-70 -30 -78 -80 -66 -120C-40 -140 20 -140 44 -110C60 -70 56 -26 40 6Z') + dedo('M-40 -60C-46 -110 -30 -150 -10 -176', 37, c) + una(-9, -178, 28, c) + linea('M-56 -96l26 6', c.som, 3.5) + p('M44 -100C60 -70 56 -26 40 6H14C38 -30 44 -64 34 -104Z', c.som, 'opacity=".8"');
  }
  const mg = o.manga ? manga(o.manga, o.largo || 420, o.franja) : '';
  return g(o.x || 0, o.y || 0, o.voltear ? [-(o.s || 1), o.s || 1] : (o.s || 1), `<g transform="rotate(${o.giro || 0})" filter="url(#pluma)">${p('M-44 -10L-50 60H50L44 -10Z', c.piel, `stroke="${K}" stroke-width="7"`)}${p('M44 -10L50 60H16L18 -10Z', c.som)}${s}${p('M-37 -14L-42 40H42L37 -14Z', c.piel)}${p('M37 -14L42 40H18L16 -14Z', c.som)}${mg}</g>`);
}
const manga = (color, L, franja) => p(`M-66 38C-30 26 30 26 66 38L98 ${L}H-98Z`, color, `stroke="${K}" stroke-width="7" stroke-linejoin="round"`) + p(`M66 38L98 ${L}H16C40 ${L * .6} 34 120 30 31Z`, mezcla(color, K, .5)) + (franja ? p('M-69 62C-30 50 30 50 69 62L72 92C30 80 -30 80 -72 92Z', franja, `stroke="${K}" stroke-width="4"`) : '') + linea(`M-60 ${L * .36}C-40 ${L * .46} -44 ${L * .54} -62 ${L * .62}M30 ${L * .42}C16 ${L * .55} 30 ${L * .68} 16 ${L * .8}`, K, 4, 'opacity=".5"');

/** Mano del Copista: casi normal, un poco demasiado larga, con tinta en las yemas. */
export function manoCopista(o = {}) {
  const c = { piel: '#A9A79B', som: '#5C6162', una: '#0B1014' };
  const D = ['M-38 -110C-60 -190 -58 -270 -30 -344', 'M-6 -122C-14 -210 -2 -300 22 -378', 'M24 -116C26 -200 44 -280 66 -346', 'M50 -96C60 -160 82 -220 104 -266'], fin = [[-30, -344], [22, -378], [66, -346], [104, -266]];
  const s = D.map((d, i) => dedo(d, 25 - (i === 3 ? 4 : 0), c)).join('') + dedo('M-44 -36C-92 -76 -112 -130 -104 -190', 27, c) + p('M-42 6C-62 -34 -66 -86 -54 -114C-26 -132 36 -130 62 -98C72 -66 58 -26 42 6Z', c.piel, `stroke="${K}" stroke-width="7"`)
    + ['M-38 -106L-46 -146', 'M-6 -116L-9 -156', 'M24 -110L26 -150', 'M49 -92L54 -122'].map((d, i) => base(d, 24 - (i === 3 ? 4 : 0), c)).join('') + base('M-42 -38C-66 -56 -80 -74 -88 -92', 26, c)
    + linea('M-34 -100C-28 -70 -20 -40 -16 0M0 -106C4 -76 6 -40 6 0M32 -100C30 -70 26 -40 24 0', c.som, 4) + linea('M-62 -226l22 2M-16 -236l24 2M36 -224l22 6M68 -178l18 6', c.som, 4)
    + ['M-46 -300C-42 -318 -36 -330 -30 -344', 'M10 -334C14 -350 18 -364 22 -378', 'M54 -306C58 -320 62 -334 66 -346', 'M94 -238C98 -248 101 -256 104 -266', 'M-109 -164C-106 -174 -104 -182 -104 -190'].map(d => linea(d, '#05070A', 26)).join('') + fin.map(([x, y]) => `<ellipse cx="${x - 4}" cy="${y + 4}" rx="4" ry="9" fill="#9FB6BF" opacity=".7"/>`).join('');
  return g(o.x || 0, o.y || 0, o.voltear ? [-(o.s || 1), o.s || 1] : (o.s || 1), `<g transform="rotate(${o.giro || 0})" filter="url(#pluma)">${p('M-40 -10L-34 260H34L42 -10Z', c.piel, `stroke="${K}" stroke-width="7"`)}${p('M42 -10L34 260H4L14 -10Z', c.som)}${s}${p('M-34 -16L-31 40H31L36 -16Z', c.piel)}${p('M36 -16L31 40H6L12 -16Z', c.som)}</g>`);
}
export const boligrafo = (o = {}) => g(o.x || 0, o.y || 0, o.s || 1, `<g transform="rotate(${o.giro || 0})" filter="url(#pluma)">${p('M-13 -190H13V60L4 92H-4L-13 60Z', '#23343D', `stroke="${K}" stroke-width="6" stroke-linejoin="round"`)}${p('M2 -186H9V58H2Z', '#0E171C')}${linea('M-6 -170V40', '#8FA9B5', 3.5)}${o.capuchon ? p('M-16 -200H16V-80H-16ZM10 -190H24V-100H16', '#101A20', `stroke="${K}" stroke-width="6"`) : p('M-4 92L0 106L4 92Z', '#DCE8EC')}</g>`);

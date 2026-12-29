// Logo, avatar, portada y fichas de referencia.
import { T, ambiente, mezcla, p, linea, g, r, letra, tintaFresca, punto, acabado, halo, svg } from './nucleo.mjs';
import { mano, manoCopista, boligrafo, POSES } from './manos.mjs';
import { persona, REPARTO, OJOS, BOCAS, CEJAS } from './personajes.mjs';
import * as O from './objetos.mjs'; import { ESCENAS } from './escenas.mjs';
const M = T.marca, K = M.tinta, tit = (s, x, y, t, c = M.hueso, a = 'start') => letra(s, { x, y, tam: t, mano: 'titulo', color: c, ancla: a }), txt = (s, x, y, t = 34, c = '#A9B7BC', a = 'start') => letra(s, { x, y, tam: t, mano: 'chat', color: c, ancla: a });

/** Logo: 1000 x 620. "INTRUSA" va en tinta fresca sobre papel y gotea. */
export const logo = ({ x = 0, y = 0, s = 1, color = M.hueso } = {}) => g(x, y, s, `<g filter="url(#pluma)">${tit('LA REGLA', 30, 250, 262, color)}<g transform="rotate(-2 480 430)">${p('M0 300L800 288L812 610L560 618L300 608L10 620Z', M.papel)}${p('M640 291L800 288L812 610L720 613Z', '#B99F68', 'opacity=".35"')}${tit('INTRUSA', 44, 540, 270, M.tintaFresca)}</g></g>` + gota(706, 500, 11, 74) + gota(262, 520, 8, 58));
const gota = (x, y, R, L) => p(`M${x - R * .5} ${y - 14}L${x - R * .35} ${y + L * .5}C${x - R} ${y + L * .8} ${x - R} ${y + L + R} ${x} ${y + L + R}C${x + R} ${y + L + R} ${x + R} ${y + L * .8} ${x + R * .35} ${y + L * .5}L${x + R * .5} ${y - 14}Z`, M.tintaFresca) + `<ellipse cx="${x - R * .35}" cy="${y + L}" rx="${R * .2}" ry="${R * .5}" fill="#DCE8EC"/>`;
/** Avatar: gota de tinta con un ojo que no parpadea. Lienzo 800 x 800. */
export const avatar = () => r(0, 0, 800, 800, M.papel) + p('M0 520L800 470V800H0Z', '#C9B27C', 'opacity=".5"') + `<g filter="url(#tinta)">${p('M400 70C430 210 640 330 640 510C640 650 530 730 400 730C270 730 160 650 160 510C160 330 370 210 400 70Z', M.tintaFresca)}<circle cx="400" cy="500" r="132" fill="${M.hueso}"/><circle cx="400" cy="500" r="44" fill="${M.tintaFresca}"/></g>` + linea('M218 480C226 410 262 360 300 320', '#8FA9B5', 16, 'opacity=".8"');
/** Portada reutilizable: escena de fondo + título de 2 o 3 palabras por línea. */
export const portada = ({ amb = 'neon', titulo = ['FARMACIA', 'DE TURNO'], numero = 1 } = {}) => ESCENAS[amb]({ sub: [] }) + `<linearGradient id="pd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K}" stop-opacity="0"/><stop offset=".5" stop-color="${K}" stop-opacity=".94"/></linearGradient><rect y="1000" width="1080" height="920" fill="url(#pd)"/>` + titulo.map((l, i) => tit(l, 70, 1400 + i * 205, Math.min(230, 1850 / l.length), i === titulo.length - 1 ? T.ambientes[amb].luz : M.hueso)).join('') + g(70, 1010, .26, logo()) ;

const ETI = { senala: 'señala', puno: 'puño', imitacion: 'imitación', 'mujer-farmacia': 'mujer de la farmacia', crayon: 'crayón', maquina: 'máquina' }, eti = k => ETI[k] || k;
const fondo = (w, h, t, sub) => r(0, 0, w, h, '#1A262C') + tit(t, 70, 130, 100) + txt(sub, 74, 184, 38);
export function laminaMarca() {
  let c = fondo(2000, 1500, 'MARCA', 'Lo que nunca cambia, sea cual sea la historia') + r(70, 240, 1130, 720, K) + logo({ x: 225, y: 270, s: 1 }) + `<svg x="1250" y="240" width="680" height="680" viewBox="0 0 800 800">${avatar()}</svg>`;
  [['Tinta', M.tinta], ['Sombra', M.sombra], ['Azul gris', M.azulGris], ['Papel', M.papel], ['Hueso', M.hueso]].forEach(([n, h], i) => c += r(70 + i * 372, 1040, 350, 220, h, 'stroke="#3E5560" stroke-width="3"') + txt(n, 70 + i * 372, 1310, 42, M.hueso) + txt(h, 70 + i * 372, 1355, 36));
  return c + txt('Logo sobre tinta. Avatar para el canal. La paleta base convive con una sola luz de color por episodio.', 70, 1440, 38);
}
export function laminaLetras() {
  let c = fondo(2000, 2230, 'LETRAS', 'Izquierda: persona, irregular y mate. Derecha: El Copista, misma letra, perfecta y húmeda'), y = 250;
  for (const k of ['jefe', 'ordenada', 'nerviosa', 'apretada', 'rotulador', 'crayon', 'maquina']) {
    c += r(70, y, 910, 168, M.papel) + r(1010, y, 920, 168, M.papel) + letra('No abras. ¿Quién llama?', { x: 100, y: y + 104, tam: k === 'rotulador' ? 62 : 74, mano: k, color: '#1B2A44' }) + tintaFresca(['No abras. ¿Quién llama?'], { x: 1040, y: y + 104, tam: k === 'rotulador' ? 62 : 74, mano: k }) + txt(`${eti(k)} · ${T.letras[k].uso}`, 74, y + 208, 34); y += 244;
  }
  return c + tit('TÍTULOS Y PORTADAS', 70, y + 84, 90) + letra('Subtítulos del video', { x: 760, y: y + 80, tam: 78, mano: 'subtitulo', color: M.hueso }) + letra('CAJERO 24 H', { x: 1470, y: y + 80, tam: 92, mano: 'terminal', color: '#3FE08A' }) + txt('titulo', 74, y + 130) + txt('subtitulo', 764, y + 130) + txt('terminal', 1474, y + 130);
}
export function laminaPersonajes() {
  let c = fondo(2400, 2620, 'PERSONAJES', 'Reparto base. Se combinan 9 peinados, 6 prendas, 4 tonos de piel, edad, barba y gafas');
  Object.entries(REPARTO).forEach(([k, o], i) => { const x = 260 + (i % 5) * 470, y = 440 + (i / 5 | 0) * 770; c += persona({ ...o, x, y, s: .78 }) + txt(eti(k), x, y + 556, 40, k === 'imitacion' ? '#E6D3A3' : M.hueso, 'middle'); });
  c += tit('EXPRESIONES', 70, 1930, 80);
  const E = [['calma', 'abiertos', 'neutras', 'neutra'], ['cansancio', 'cansados', 'neutras', 'apretada'], ['duda', 'abiertos', 'miedo', 'triste'], ['terror', 'alerta', 'miedo', 'grito'], ['enojo', 'abiertos', 'enojo', 'habla'], ['parpadeo', 'cerrados', 'neutras', 'neutra'], ['imitación', 'copia', 'neutras', 'copia']];
  E.forEach(([n, ojos, cejas, boca], i) => c += persona({ ...REPARTO.madre, ojos, cejas, boca, soloCabeza: 1, x: 230 + i * 324, y: 2215, s: .9, pelo: 'recogido' }) + txt(n, 230 + i * 324, 2430, 40, i === 6 ? '#E6D3A3' : M.hueso, 'middle'));
  return c + txt('Regla de oro: las personas parpadean cada 2 a 4 segundos. La imitación no parpadea nunca y sus pupilas no tienen brillo.', 74, 2540, 42, M.papel);
}
export function laminaObjetos() {
  let c = fondo(2400, 2080, 'MANOS Y OBJETOS', '«Tú» solo existes como manos. Cambia la manga y ya es otro protagonista');
  POSES.forEach((k, i) => c += mano(k, { x: 200 + i * 270, y: 560, s: 1, manga: ['#1F4A3A', '#6B3B2A', '#26375A', '#43385F', '#4C4840', '#7D7488'][i], franja: i ? '' : M.hueso, largo: 210, piel: ['trigena', 'morena', 'clara', 'oscura', 'trigena', 'clara'][i] }) + txt(eti(k), 200 + i * 270, 830, 38, M.hueso, 'middle'));
  c += manoCopista({ x: 1880, y: 640, s: .95 }) + boligrafo({ x: 2150, y: 450, s: 1.1 }) + boligrafo({ x: 2260, y: 450, s: 1.1, capuchon: 1 }) + txt('El Copista', 1880, 950, 38, M.papel, 'middle') + txt('bolígrafo', 2205, 640, 38, M.hueso, 'middle');
  const N = T.ambientes, L = [[O.puerta({ w: 210, h: 440, abierta: .25, numero: '13' }), 100, 1040, 'puerta', 105, 500], [O.ventana({ w: 230, h: 300 }), 400, 1000, 'ventana', 115, 540], [O.reloj({ hora: '3:00' }), 760, 1030, 'reloj', 130, 510], [O.interruptor(), 1170, 1100, 'interruptor', 0, 440], [O.camara(), 1430, 1110, 'cámara', 0, 430], [O.lampara({ cono: 0, s: .9 }), 1700, 1160, 'lámpara', 0, 380], [O.farol({ s: 1.1 }), 1960, 1230, 'farol', 0, 310], [O.vela({ s: 1.1 }), 2220, 1260, 'vela', 0, 280]];
  c += `<clipPath id="ob"><rect x="0" y="990" width="2400" height="1090"/></clipPath><g clip-path="url(#ob)">` + L.map(([d, x, y, n, tx, ty]) => g(x, y, 1, d) + txt(n, x + tx, y + ty, 38, M.hueso, 'middle')).join('') + '</g>';
  const Z = [[O.zapatos({ s: 1.2 }), 110, 1870, 'zapatos', 100], [O.taza({ s: 1.2 }), 520, 1800, 'taza', 0], [O.llaves({ s: 1.1 }), 880, 1770, 'llaves', 0], [`<svg x="0" y="0" width="1" height="1" overflow="visible">${O.carnet({ s: .42, foto: persona({ ...REPARTO.oficinista, amb: 'mente', x: -220, y: 54, s: .74 }) })}</svg>`, 1320, 1850, 'documento', 0], [O.telefono({ s: .3, h: 900, titulo: 'Jefe', sub: 'en línea', msgs: [{ texto: ['¿Todo bien?'] }, { texto: ['Acuérdate de mis', 'dos reglas.'] }] }), 1640, 1700, 'teléfono', 85]];
  return c + Z.map(([d, x, y, n, tx]) => g(x, y, 1, d) + txt(n, x + tx, 2040, 38, M.hueso, 'middle')).join('') + O.cajas(1950, 1790, 380, 160, N.neon, 4) + txt('estantería', 2140, 2040, 38, M.hueso, 'middle');
}
export function laminaAmbientes() {
  let c = fondo(2400, 2560, 'AMBIENTES', 'Cada historia elige uno. Cambian la luz, el soporte de las reglas y la letra; el trazo no cambia'), i = 0;
  for (const [k, A] of Object.entries(T.ambientes)) {
    const y = 250 + i++ * 325; c += r(70, y, 2260, 295, A.fondo, 'stroke="#3E5560" stroke-width="3"') + tit(A.nombre.toUpperCase(), 110, y + 120, 110, k === 'mente' ? '#3A3348' : A.luz) + txt(A.para, 112, y + 180, 38, k === 'mente' ? '#3A3348' : M.hueso) + txt('Reglas en: ' + A.soporte, 112, y + 232, 34, k === 'mente' ? '#5F566B' : '#A9B7BC');
    ['fondo', 'sombra', 'medio', 'claro', 'luz'].forEach((n, j) => c += r(850 + j * 152, y + 62, 136, 120, A[n], 'stroke="#808a8e" stroke-width="2"') + txt(A[n], 918 + j * 152, y + 224, 32, k === 'mente' ? '#3A3348' : '#C5D0D4', 'middle'));
    const R = { x: 1720, y: y + (k === 'expediente' ? 56 : 40), w: 480, tam: 46, reglas: [['No abras.'], ['No respondas.']], intrusa: 2, amb: k };
    c += k === 'pantalla' ? O.telefono({ x: 1750, y: y + 48, s: .82, w: 480, h: 240, titulo: 'Piso 13', sub: 'en línea', msgs: [{ texto: ['No respondas.'], intruso: 1 }] }) : `<clipPath id="am${i}"><rect x="1600" y="${y}" width="720" height="295"/></clipPath><g clip-path="url(#am${i})">${O.lista({ ...R, y: k === 'monte' || k === 'ruta' ? y + 60 : R.y })}</g>`;
  }
  return c;
}

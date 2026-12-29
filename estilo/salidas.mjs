// Todo lo que genera render.mjs. Añade aquí las imágenes de cada episodio nuevo.
import { T, svg, r } from './kit/nucleo.mjs';
import { ESCENAS } from './kit/escenas.mjs';
import { mano, manoCopista, boligrafo, POSES } from './kit/manos.mjs';
import { persona, piezas, REPARTO, OJOS, BOCAS, CEJAS } from './kit/personajes.mjs';
import * as O from './kit/objetos.mjs'; import * as M from './kit/marca.mjs';

export function salidas() {
  const S = [], add = (ruta, w, h, c, guardarSvg) => S.push({ ruta, w, h, svg: svg(w, h, c), guardarSvg });
  // Láminas de consulta
  add('laminas/1-marca', 2000, 1500, M.laminaMarca()); add('laminas/2-ambientes', 2400, 2560, M.laminaAmbientes());
  add('laminas/3-letras', 2000, 2230, M.laminaLetras()); add('laminas/4-personajes', 2400, 2620, M.laminaPersonajes()); add('laminas/5-manos-y-objetos', 2400, 2080, M.laminaObjetos());
  for (const [k, f] of Object.entries(ESCENAS)) add('laminas/escena-' + k, 1080, 1920, f());
  add('laminas/portada-ejemplo', 1080, 1920, M.portada());
  // Piezas con fondo transparente
  add('piezas/marca/logo', 860, 640, M.logo({ x: 20, y: 5 }), 1); add('piezas/marca/avatar', 800, 800, M.avatar(), 1);
  for (const [k, o] of Object.entries(REPARTO)) add('piezas/personajes/' + k, 700, 960, persona({ ...o, x: 350, y: 290 }), 1);
  for (const k of POSES) add('piezas/manos/' + k, 500, 900, mano(k, { x: 250, y: 420, s: 1.3, manga: '#1F4A3A', franja: T.marca.hueso }), 1);
  add('piezas/manos/copista', 500, 900, manoCopista({ x: 240, y: 560, s: 1.3 }), 1); add('piezas/manos/boligrafo', 200, 500, boligrafo({ x: 100, y: 280, s: 1.3 }), 1);
  // Marioneta: todas las capas comparten lienzo, se apilan sin mover nada
  const mk = 'mujer-farmacia', b = { ...REPARTO[mk], amb: 'neon' }, z = piezas(b), capa = (n, c) => add(`piezas/marioneta-${mk}/${n}`, 700, 960, `<g transform="translate(350 290)" filter="url(#pluma)">${c}</g>`);
  capa('01-pelo-detras', z.detras); capa('02-cuello', z.cuello); capa('03-cuerpo', z.cuerpo); capa('04-cabeza', z.cabeza);
  for (const o of OJOS) if (o !== 'copia') capa('05-ojos-' + o, piezas({ ...b, ojos: o }).ojos);
  for (const o of CEJAS) capa('06-cejas-' + o, piezas({ ...b, cejas: o }).cejas); capa('07-nariz', z.nariz);
  for (const o of BOCAS) if (o !== 'copia') capa('08-boca-' + o, piezas({ ...b, boca: o }).boca); capa('09-pelo-delante', z.pelo);
  // Guía para superponer en el editor: el texto importante va dentro del recuadro
  add('piezas/zona-segura', 1080, 1920, r(0, 0, 1080, 288, '#C8452F', 'opacity=".35"') + r(0, 1440, 1080, 480, '#C8452F', 'opacity=".35"') + r(918, 288, 162, 1152, '#C8452F', 'opacity=".35"') + r(0, 288, 918, 1152, 'none', 'stroke="#3FE08A" stroke-width="6"'));
  // Soportes vacíos para escribir reglas en el editor de video
  for (const k of Object.keys(T.ambientes)) if (k !== 'pantalla') add('piezas/soportes/' + k, 900, 900, O.lista({ amb: k, x: 100, y: 150, w: 700, tam: 60, reglas: [[' '], [' '], [' '], [' ']].map(() => ['', '']).slice(0, 3), sinNumero: 1 }));
  // Prueba de movimiento (solo con: node estilo/render.mjs demo)
  for (const i of [0, 1, 2, 3]) S.push({ ruta: 'demo/' + i, w: 1080, h: 1920, soloPedido: 1, svg: svg(1080, 1920, ESCENAS.neon({ gotas: 5 + i * 9, ojos: i === 3 ? 'cerrados' : 'cansados' }), { hervor: i % 3 }) });
  return S;
}

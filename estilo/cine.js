// Biblioteca de planos: lienzo, cámara con profundidad, luz, clima, subtítulos y acabado de papel.
// Sale del episodio 1 y la usan los episodios que produce el estudio. Se ejecuta en el navegador.
// Un episodio la importa en planos.js y exporta PLANOS = [(t, i, f) => {...}, …]:
//   t = segundo actual · i, f = inicio y fin del plano · mismo t, misma imagen (prohibido Math.random y Date.now).
// E = lo que devuelve eventos.mjs. Cada placa y cada evento que usa un plano queda anotado: así solo se rehace lo que cambió.
export const W = 1080, H = 1920, TINTA = '#0B1014', HUESO = '#F2EEE3';
export let c, x, I = {}, E = {}, aux, a2;
let aux3, a3, P = [], F = [], SUBS = [], FIN = 0, op = {};
export const usado = { placas: new Set(), eventos: new Set() };

// ---------- Números ----------
export const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
export const suave = t => t * t * (3 - 2 * t), sale = t => 1 - (1 - t) ** 3, entra = t => t ** 3, lin = t => t;
/** Avance 0..1 entre los segundos a y b, con curva. */
export const k = (t, a, b, f = suave) => f(lim((t - a) / (b - a)));
export const rebote = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
/** Personajes a 12 dibujos por segundo: usar doce(t) en su movimiento; cámara y luz, con t. */
export const doce = t => Math.floor(t * 12 + 1e-6) / 12;
export const onda = (t, s = 0) => Math.sin(t * 1.7 + s * 5.1) * .5 + Math.sin(t * 2.9 + s * 2.3) * .3 + Math.sin(t * 4.7 + s) * .2;
export const azar = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** Vibración tras uno o varios golpes (segundos). */
export const golpe = (t, L, amp, cae = 13) => [].concat(L).reduce((s, g) => t < g ? s : s + amp * Math.exp(-(t - g) * cae) * Math.cos((t - g) * 62), 0);
export const pestaneo = (t, L) => L.some(b => t >= b && t < b + .13);
/** Mano que golpea en los segundos L: 0 atrás, 1 contra el objeto. */
export const brazo = (t, L) => { const g = L.filter(q => q > t - .22).sort((a, b) => a - b)[0]; if (g === undefined) return 0; const d = t - g; return d < -.17 ? 0 : d < 0 ? entra((d + .17) / .17) : 1 - k(d, .09, .22); };

// ---------- Lienzo, placas y cámara ----------
export const lienzo = (w = W, h = H) => { const q = new OffscreenCanvas(w, h); return [q, q.getContext('2d')]; };
let hervor = 0;
/** Dibuja la placa n con su origen en (px,py). s escala · sx -1 espejo · r grados · a opacidad · m mezcla · f filtro. 's:n' es su silueta. */
export function D(n, px = 0, py = 0, { s = 1, sx = 1, r = 0, a = 1, m, f, ox, oy, y = x } = {}) {
  const o = I[n]; if (!o) throw new Error(`No existe la placa «${n}»` + (n.startsWith('s:') ? ' (añádela a opciones.siluetas)' : '')); if (a <= 0) return;
  y.save(); y.translate(px, py); if (r) y.rotate(r * Math.PI / 180); y.scale(s * sx, s); y.globalAlpha *= a; if (m) y.globalCompositeOperation = m; if (f) y.filter = f;
  y.drawImage(o.im[hervor % o.im.length], -(ox ?? o.x), -(oy ?? o.y), o.w, o.h); y.restore();
}
export let cam = { x: 540, y: 960, z: 1, r: 0 };
/** Capa con profundidad: p=0 no se mueve, 1 plano del foco, >1 más cerca. */
export function capa(p, fn, y = x) { y.save(); y.translate(540, 960); y.rotate((cam.r || 0) * Math.PI / 180); const z = 1 + (cam.z - 1) * p; y.scale(z, z); y.translate(-540 - (cam.x - 540) * p, -960 - (cam.y - 960) * p); fn(y); y.restore(); }
/** Temblor de cámara en mano. */
export const mano = (t, q = 1) => ({ dx: onda(t * .9, 1) * 7 * q, dy: onda(t * .8, 2) * 9 * q, dr: onda(t * .6, 3) * .35 * q });
export const camara = (t, X, Y, z, r = 0, q = 1) => { const m = mano(t, q / z); cam = { x: X + m.dx, y: Y + m.dy, z, r: r + m.dr }; };

// ---------- Luz, clima y color ----------
export const relleno = (col, a = 1, m) => { x.save(); x.globalAlpha = a; if (m) x.globalCompositeOperation = m; x.fillStyle = col; x.fillRect(0, 0, W, H); x.restore(); };
/** Luz o sombra radial. multiply oscurece los bordes; screen añade luz. */
export function foco(cx, cy, R, dentro, fuera, m = 'multiply', a = 1, r0 = 0, y = x) { y.save(); y.globalCompositeOperation = m; y.globalAlpha = a; const g = y.createRadialGradient(cx, cy, r0, cx, cy, R); g.addColorStop(0, dentro); g.addColorStop(1, fuera); y.fillStyle = g; y.fillRect(-W * 4, -H * 4, W * 9, H * 9); y.restore(); }
/** Etalonaje: devuelve los negros a su sitio. */
export function tono(con = 1.25, luz = .92, sat = 1.05) { x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'copy'; x.filter = `brightness(${luz}) contrast(${con}) saturate(${sat})`; x.drawImage(c, 0, 0); x.restore(); }
export function lluvia(y, t, n, sem, w, h, vel, largo, col, a, gr = 2.5) { const z = azar(sem); y.save(); y.strokeStyle = col; y.globalAlpha *= a; y.lineWidth = gr; y.lineCap = 'round'; y.beginPath(); for (let i = 0; i < n; i++) { const X = z() * (w + 200), v = vel * (.8 + z() * .4), l = largo * (.6 + z() * .8), Y = ((z() * h + t * v) % (h + 200)) - 100, d = -Y * .13; y.moveTo(X + d, Y); y.lineTo(X + d - l * .13, Y + l); } y.stroke(); y.restore(); }
/** Vapor o aliento: u avanza de 0 a 1. */
export function vapor(cx, cy, u, R, a, dir = 0, col = '205,225,225') { if (u <= 0 || u >= 1) return; x.save(); x.globalCompositeOperation = 'screen'; const z = azar(5); for (let i = 0; i < 16; i++) { const an = z() * 6.28, d = z() * R * .95 * u + R * .12, X = cx + Math.cos(an) * d + dir * R * u * (.5 + z() * .5), Y = cy + Math.sin(an) * d * .5 - R * .45 * u, q = R * (.2 + .6 * u) * (.6 + z() * .7), g = x.createRadialGradient(X, Y, 0, X, Y, q); g.addColorStop(0, `rgba(${col},${a * .055 * Math.sin(Math.PI * u ** .6)})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(X - q, Y - q, q * 2, q * 2); } x.restore(); }
/** Luz que falla (0..1), siempre por debajo de 3 destellos por segundo. */
export const neon = t => .9 + .1 * onda(t * 3, 4) - .35 * Math.exp(-((((t % 3.7) - 2.1) / .05) ** 2));

// ---------- Reglas en primer plano ----------
/** Acerca un soporte de reglas (placa). s: píxeles por unidad de la placa; (X,Y): punto de la placa que queda en (cx,cy).
 *  detalles: [{ n, x, y, desde }] placas de más densidad para acercamientos fuertes. brillo 0..1: reflejo que recorre la placa
 *  «mascara» (solo la tinta intrusa). sombra/extra: funciones que dibujan sobre el papel, en sus coordenadas. */
export function papel(t, n, X, Y, s, { r = 0, cx = 520, cy = 880, vib = 0, fondo = TINTA, detalles = [], mascara, brillo = -1, sombra, extra, oscuro = 'rgba(38,60,58,1)', quieto = .7 } = {}) {
  typeof fondo === 'function' ? fondo() : relleno(fondo);
  const m = mano(t, quieto), o = I[n]; x.save(); x.translate(cx + m.dx + vib, cy + m.dy + vib * .6); x.rotate((r + m.dr + vib * .12) * Math.PI / 180); x.scale(s, s); x.translate(-X, -Y);
  D(n, o.x, o.y); for (const d of detalles) if (s > (d.desde ?? 2.2)) D(d.n, d.x, d.y);
  if (mascara && brillo > -1) { const b = I[mascara]; a2.setTransform(1, 0, 0, 1, 0, 0); a2.globalCompositeOperation = 'source-over'; a2.clearRect(0, 0, W, H); a2.drawImage(b.im[0], 0, 0, W, W * b.h / b.w); a2.globalCompositeOperation = 'destination-in'; const g = a2.createLinearGradient(brillo * 1300 - 160, 700, brillo * 1300 + 160, 820); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.95)'); g.addColorStop(1, 'rgba(0,0,0,0)'); a2.fillStyle = g; a2.fillRect(0, 0, W, H); x.drawImage(aux, 0, 0, W, W * b.h / b.w, 0, 0, b.w, b.h); }
  if (sombra) { x.save(); x.globalCompositeOperation = 'multiply'; sombra(x); x.restore(); }
  if (extra) extra(x); x.restore();
  if (oscuro) foco(cx, cy - 60, 1250, 'rgba(255,255,255,1)', oscuro, 'multiply', 1, 200);
}

// ---------- Subtítulos y acabado ----------
function subtitulos(t) {
  const q = SUBS.find(([a, b]) => t >= a && t < b); if (!q) return; const u = .9 + .1 * rebote(k(t, q[0], q[0] + .17, lin)), n = q[2].length; x.save(); x.translate(W * .46, 1300); x.scale(u, u); x.textAlign = 'center'; x.lineJoin = 'round'; x.font = '700 84px "Barlow Condensed"';
  for (const f of [0, 1]) q[2].forEach((l, i) => { const y = (i - (n - 1) / 2) * 88 + 28; if (f) { x.fillStyle = op.claro ? TINTA : HUESO; x.fillText(l, 0, y); } else { x.strokeStyle = op.claro ? HUESO : TINTA; x.lineWidth = 19; x.strokeText(l, 0, y); } }); x.restore(); }

/** Lo llama el motor. planos: módulo planos.js; T: tiempos del episodio. */
export async function preparar({ canvas, indice, ruta, T, eventos, planos }) {
  c = canvas; x = c.getContext('2d', { willReadFrequently: false }); [aux, a2] = lienzo(); [aux3, a3] = lienzo();
  P = T.planos.map(p => [p.desde, p.hasta]); FIN = T.fin; SUBS = T.subs; F = planos.PLANOS; op = planos.opciones || {};
  if (!Array.isArray(F) || F.length !== P.length) throw new Error(`planos.js exporta ${F?.length ?? 'ningún'} PLANOS y el guion de voz tiene ${P.length}`);
  const S = {};
  await Promise.all(Object.entries(indice).map(async ([n, o]) => { S[n] = { ...o, im: await Promise.all(o.f.map(f => fetch(ruta + f).then(r => r.blob()).then(createImageBitmap))) }; }));
  for (const n of op.siluetas || []) { const o = S[n]; if (!o) throw new Error(`opciones.siluetas: no existe la placa «${n}»`); const im = o.im[0], [q, y] = lienzo(im.width, im.height); y.drawImage(im, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = op.colorSilueta || '#04100D'; y.fillRect(0, 0, q.width, q.height); S['s:' + n] = { ...o, im: [q] }; }
  I = new Proxy(S, { get: (o, n) => { if (typeof n === 'string' && o[n]) usado.placas.add(n.replace(/^s:/, '')); return o[n]; } });
  E = new Proxy(eventos, { get: (o, n) => { if (typeof n === 'string') { if (!(n in o)) throw new Error(`eventos.mjs no define «${n}»`); usado.eventos.add(n); } return o[n]; } });
}
export const fuentes = () => F.map(String);
export function dibujar(t) {
  hervor = Math.floor(t * 6); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; let n = P.findIndex(([a, b]) => t >= a - 1e-4 && t < b - 1e-4); if (n < 0) n = P.length - 1;
  const plano = (q, s) => { cam = { x: 540, y: 960, z: 1, r: 0 }; x.save(); F[q](s, P[q][0], P[q][1]); x.restore(); };
  plano(n, t);
  // El final se encadena con el fotograma 0: el bucle no salta
  const fin = op.bucle === false ? 0 : k(t, FIN - .28, FIN - 1 / 24);
  if (fin > 0) { a3.globalCompositeOperation = 'copy'; a3.drawImage(c, 0, 0); plano(0, 0); x.save(); x.globalAlpha = 1 - fin; x.drawImage(aux3, 0, 0); x.restore(); }
  // Acabado de papel impreso
  x.save(); x.globalCompositeOperation = 'soft-light'; x.globalAlpha = .2; x.drawImage(I.manchas.im[0], 0, 0); x.globalCompositeOperation = 'overlay'; x.globalAlpha = .2; x.drawImage(I.grano.im[Math.floor(t * 12) % 4], 0, 0); x.restore();
  const bucle = t > FIN - .8 ? k(t, FIN - .8, FIN - .1) : t < 1 ? 1 - k(t, .1, 1) : 0; if (!op.claro) foco(540, 864, 1500, 'rgba(0,0,0,0)', `rgba(0,0,0,${.7 - .35 * bucle})`, 'source-over', 1, 620);
  subtitulos(t);
}

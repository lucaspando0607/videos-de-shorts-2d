// Los 25 planos. dibujar(t) pinta el instante t: mismo t, misma imagen.
import * as E from './eventos.mjs';
const W = 1080, H = 1920, LUZ = '#3FE08A', TINTA = '#0B1014', HUESO = '#F2EEE3';
let c, x, I = {}, P;
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const suave = t => t * t * (3 - 2 * t), sale = t => 1 - (1 - t) ** 3, entra = t => t ** 3, lin = t => t;
const k = (t, a, b, f = suave) => f(lim((t - a) / (b - a)));
const rebote = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const doce = t => Math.floor(t * 12 + 1e-6) / 12;                       // personajes a 12 dibujos por segundo
const onda = (t, s = 0) => Math.sin(t * 1.7 + s * 5.1) * .5 + Math.sin(t * 2.9 + s * 2.3) * .3 + Math.sin(t * 4.7 + s) * .2;
const azar = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const golpe = (t, L, amp, cae = 13) => [].concat(L).reduce((s, g) => t < g ? s : s + amp * Math.exp(-(t - g) * cae) * Math.cos((t - g) * 62), 0);
const lienzo = (w = W, h = H) => { const q = new OffscreenCanvas(w, h); return [q, q.getContext('2d')]; };
let [aux, a2] = lienzo(), [aux3, a3] = lienzo();

export async function preparar(cv, ind, ruta, planos) {
  c = cv; x = c.getContext('2d', { willReadFrequently: false }); P = planos;
  await Promise.all(Object.entries(ind).map(async ([n, o]) => { I[n] = { ...o, im: await Promise.all(o.f.map(f => fetch(ruta + f).then(r => r.blob()).then(createImageBitmap))) }; }));
  for (const n of ['m-triste', 'm-grito', 'palma', 'copista', 'boli', 'puerta-dep']) { const o = I[n], im = o.im[0], [q, y] = lienzo(im.width, im.height); y.drawImage(im, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#04100D'; y.fillRect(0, 0, q.width, q.height); I['s:' + n] = { ...o, im: [q] }; }
}
/** Dibuja una placa con su origen en (px,py). */
let hervor = 0;
function D(n, px = 0, py = 0, { s = 1, sx = 1, r = 0, a = 1, m, f, ox, oy, y = x } = {}) {
  const o = I[n]; if (!o) throw new Error('placa ' + n); if (a <= 0) return;
  y.save(); y.translate(px, py); if (r) y.rotate(r * Math.PI / 180); y.scale(s * sx, s); y.globalAlpha *= a; if (m) y.globalCompositeOperation = m; if (f) y.filter = f;
  y.drawImage(o.im[hervor % o.im.length], -(ox ?? o.x), -(oy ?? o.y), o.w, o.h); y.restore();
}
/** Cámara con profundidad: p=0 no se mueve, 1 plano del foco, >1 más cerca. */
let cam = { x: 540, y: 960, z: 1, r: 0 };
function capa(p, fn, y = x) { y.save(); y.translate(540, 960); y.rotate((cam.r || 0) * Math.PI / 180); const z = 1 + (cam.z - 1) * p; y.scale(z, z); y.translate(-540 - (cam.x - 540) * p, -960 - (cam.y - 960) * p); fn(y); y.restore(); }
const mano = (t, q = 1) => ({ dx: onda(t * .9, 1) * 7 * q, dy: onda(t * .8, 2) * 9 * q, dr: onda(t * .6, 3) * .35 * q });
const camara = (t, X, Y, z, r = 0, q = 1) => { const m = mano(t, q / z); cam = { x: X + m.dx, y: Y + m.dy, z, r: r + m.dr }; };
const relleno = (col, a = 1, m) => { x.save(); x.globalAlpha = a; if (m) x.globalCompositeOperation = m; x.fillStyle = col; x.fillRect(0, 0, W, H); x.restore(); };
function foco(cx, cy, R, dentro, fuera, m = 'multiply', a = 1, r0 = 0, y = x) { y.save(); y.globalCompositeOperation = m; y.globalAlpha = a; const g = y.createRadialGradient(cx, cy, r0, cx, cy, R); g.addColorStop(0, dentro); g.addColorStop(1, fuera); y.fillStyle = g; y.fillRect(-W * 4, -H * 4, W * 9, H * 9); y.restore(); }
/** Etalonaje: devuelve los negros a su sitio. */
function tono(con = 1.25, luz = .92, sat = 1.05) { x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'copy'; x.filter = `brightness(${luz}) contrast(${con}) saturate(${sat})`; x.drawImage(c, 0, 0); x.restore(); }
function lluvia(y, t, n, sem, w, h, vel, largo, col, a, gr = 2.5) { const z = azar(sem); y.save(); y.strokeStyle = col; y.globalAlpha *= a; y.lineWidth = gr; y.lineCap = 'round'; y.beginPath(); for (let i = 0; i < n; i++) { const X = z() * (w + 200), v = vel * (.8 + z() * .4), l = largo * (.6 + z() * .8), Y = ((z() * h + t * v) % (h + 200)) - 100, d = -Y * .13; y.moveTo(X + d, Y); y.lineTo(X + d - l * .13, Y + l); } y.stroke(); y.restore(); }
function vapor(cx, cy, u, R, a, dir = 0, col = '205,225,225') { if (u <= 0 || u >= 1) return; x.save(); x.globalCompositeOperation = 'screen'; const z = azar(5); for (let i = 0; i < 16; i++) { const an = z() * 6.28, d = z() * R * .95 * u + R * .12, X = cx + Math.cos(an) * d + dir * R * u * (.5 + z() * .5), Y = cy + Math.sin(an) * d * .5 - R * .45 * u, q = R * (.2 + .6 * u) * (.6 + z() * .7), g = x.createRadialGradient(X, Y, 0, X, Y, q); g.addColorStop(0, `rgba(${col},${a * .055 * Math.sin(Math.PI * u ** .6)})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(X - q, Y - q, q * 2, q * 2); } x.restore(); }
// Neón: siempre por debajo de 3 destellos por segundo
const neon = t => .9 + .1 * onda(t * 3, 4) - .35 * Math.exp(-((((t % 3.7) - 2.1) / .05) ** 2));
const tubo = t => 1 - .55 * [3.02, 4.75, 7.4, 11.3].reduce((s, g) => s + Math.exp(-(((t - g) / .045) ** 2)), 0);

/** La ventanilla: calle, mujer, vaho, vidrio, pared y mostrador. */
function ventana(t, { fuera, mujer, niebla = .28, limpio, interior = 1, reflejo = 0, reflejo2 = 0, dedos = 0, borrosa = 0, reloj = '258', golpes = [], cerca, nota = 1, apagon = 0 } = {}) {
  const vib = golpe(t, golpes, 5), q = neon(t) * (1 - apagon);
  relleno('#0B1014');
  x.save(); capa(1, y => { y.beginPath(); y.rect(172, 402, 736, 776); const T = y.getTransform(); y.restore(); y.save(); x.setTransform(T); x.beginPath(); x.rect(172, 402, 736, 776); x.clip(); x.setTransform(1, 0, 0, 1, 0, 0); });
  // tras restaurar la capa el recorte se pierde: se rehace aquí
  x.restore(); x.save(); { const z = cam.z; x.translate(540, 960); x.rotate((cam.r || 0) * Math.PI / 180); x.scale(z, z); x.translate(-cam.x, -cam.y); x.beginPath(); x.rect(172, 402, 736, 776); x.clip(); x.setTransform(1, 0, 0, 1, 0, 0); }
  if (borrosa) x.filter = `blur(${borrosa}px)`;
  capa(.55, y => { D('calle', 0, 0); lluvia(y, t, 90, 5, 1080, 1300, 1500, 70, LUZ, .4); });
  if (q < .98) { x.filter = 'none'; relleno('#04100D', lim(1 - q) * .9); if (borrosa) x.filter = `blur(${borrosa}px)`; }
  if (fuera) capa(.75, fuera);
  if (mujer) capa(.85, mujer);
  x.filter = 'none';
  capa(.95, y => lluvia(y, t, 26, 9, 1080, 1300, 2100, 120, '#CFF5E0', .3, 3));
  // Reflejo de lo que hay detrás de ti: la puerta del depósito
  if (reflejo > 0) capa(1.08, () => { D('puerta-dep', 755, 1090, { s: .8, sx: -1, a: reflejo * (1 - reflejo2), m: 'screen', f: 'brightness(1.6)' }); if (reflejo2) D('puerta-dep2', 755, 1090, { s: .8, sx: -1, a: reflejo * reflejo2, m: 'screen', f: 'brightness(1.6)' }); });
  if (dedos > 0) capa(1.08, y => { y.save(); y.beginPath(); y.rect(640, 500, 236, 480); y.clip(); D('copista', 905 - 50 * dedos, 800, { s: .36, r: -84, a: .92 * lim(dedos * 2.5), f: 'brightness(.62)' }); y.restore(); });
  // Vaho, con lo que limpia la mano
  a2.setTransform(1, 0, 0, 1, 0, 0); a2.globalCompositeOperation = 'source-over'; a2.clearRect(0, 0, W, H);
  capa(1, y => { for (const [X, Y, R, a] of [[250, 1130, 330, 1], [840, 1140, 320, 1], [540, 1190, 420, .9], [560, 800, 620, .75], [220, 520, 330, .55], [880, 480, 330, .6]]) { const g = y.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, `rgba(138,186,166,${a * niebla * .8})`); g.addColorStop(1, 'rgba(138,186,166,0)'); y.fillStyle = g; y.fillRect(170, 400, 740, 780); }
    if (niebla > .5) { y.fillStyle = `rgba(74,122,104,${(niebla - .5) * 1.25})`; y.fillRect(170, 400, 740, 780); }
    if (limpio) { y.globalCompositeOperation = 'destination-out'; y.filter = 'blur(9px)'; limpio(y); y.filter = 'none'; y.globalCompositeOperation = 'source-over'; } }, a2);
  x.drawImage(aux, 0, 0);
  if (cerca) capa(1, cerca);
  capa(1, y => { y.fillStyle = 'rgba(255,255,255,.055)'; y.beginPath(); y.moveTo(170, 400); y.lineTo(450, 400); y.lineTo(210, 1180); y.lineTo(170, 1180); y.fill(); y.beginPath(); y.moveTo(530, 400); y.lineTo(600, 400); y.lineTo(360, 1180); y.lineTo(290, 1180); y.fill();
    y.strokeStyle = 'rgba(207,245,224,.4)'; y.lineWidth = 3; y.lineCap = 'round'; const z = azar(31); for (let i = 0; i < 16; i++) { const X = 185 + z() * 710, v = 18 + z() * 60, Y = 400 + ((z() * 780 + t * v) % 780), l = 14 + z() * 46; y.beginPath(); y.moveTo(X, Y - l); y.lineTo(X + (z() - .5) * 5, Y); y.stroke(); y.fillStyle = 'rgba(220,250,235,.55)'; y.beginPath(); y.arc(X, Y, 3.6, 0, 7); y.fill(); } });
  x.restore();
  capa(1, y => { y.translate(vib * .5, vib * .3); D('pared');
    if (nota) D('nota', 322 + vib, 958, { s: .335, r: -3 + vib * .25, ox: 430, oy: 440, f: `brightness(${mix(.5, .92, interior)})` });
    if (reloj) D('reloj-' + reloj, 540, 336, { s: .72 }); });
  capa(1.18, () => D('mostrador', 0, 0));
  // Luz: tubo frío dentro, verde fuera
  capa(1, y => { const f = interior * tubo(t); if (f > .02) { foco(540, 100, 900, `rgba(190,235,220,${.2 * f})`, 'rgba(190,235,220,0)', 'screen', 1, 0, y); } foco(540, 1250, 760, `rgba(63,224,138,${.1 * q})`, 'rgba(63,224,138,0)', 'screen', 1, 0, y); });
  if (interior < 1) { x.save(); x.beginPath(); capaMarco(); relleno('#101C20', (1 - interior) * .8, 'multiply'); x.restore(); }
  tono(1.32, .9);
}
// Todo menos el hueco del vidrio: la penumbra cae sobre la pared, no sobre la calle
function capaMarco() { const a = (cam.r || 0) * Math.PI / 180, z = cam.z, q = (X, Y) => { const u = (X - cam.x) * z, v = (Y - cam.y) * z; return [540 + u * Math.cos(a) - v * Math.sin(a), 960 + u * Math.sin(a) + v * Math.cos(a)]; }; x.rect(-10, -10, W + 20, H + 20); [[172, 402], [172, 1096], [908, 1096], [908, 402]].forEach(([X, Y], i) => x[i ? 'lineTo' : 'moveTo'](...q(X, Y))); x.closePath(); x.clip('evenodd'); }
const pestaneo = (t, L) => L.some(b => t >= b && t < b + .13);
const brazo = (t, L) => { const g = L.filter(q => q > t - .22).sort((a, b) => a - b)[0]; if (g === undefined) return 0; const d = t - g; return d < -.17 ? 0 : d < 0 ? entra((d + .17) / .17) : 1 - k(d, .09, .22); };   // 0 atrás, 1 contra el vidrio
const gritar = (t, abierta) => { const n = Math.floor(t * 8); return abierta && [1, 1, 0, 1, 0, 1, 1][n % 7] ? 'm-grito' : 'm-habla'; };

/** La nota en primer plano. s: píxeles por unidad; (X,Y): punto de la nota en el centro óptico. */
function papel(t, X, Y, s, { r = 0, sombra, brillo = -1, gota = 0, cx = 520, cy = 880, clave, tam = 330, vib = 0, extra } = {}) {
  relleno('#0C2420'); x.save(); x.filter = 'blur(14px)'; x.globalAlpha = .9; x.drawImage(I.calle.im[0], -200 - X * .2, 0, 1500, 1950); x.restore(); lluvia(x, t, 40, 5, W, H, 1500, 110, LUZ, .28, 4);
  const m = mano(t, .7); x.save(); x.translate(cx + m.dx + vib, cy + m.dy + vib * .6); x.rotate((r + m.dr + vib * .12) * Math.PI / 180); x.scale(s, s); x.translate(-X, -Y);
  D('nota'); if (s > 2.2) D('nota-macro', 521 - 90, 731 - 90); if (s > 8) D('nota-ultra', 521 - 30, 731 - 30);
  if (gota > 0) { x.strokeStyle = '#05070A'; x.lineWidth = 3.4; x.lineCap = 'round'; x.beginPath(); x.moveTo(521, 734); x.lineTo(521.5, 736 + gota * 24); x.stroke(); x.fillStyle = '#05070A'; x.beginPath(); x.arc(521.5, 737 + gota * 24, 2.9, 0, 7); x.fill(); x.fillStyle = '#DCE8EC'; x.beginPath(); x.arc(520.6, 736 + gota * 24, .8, 0, 7); x.fill(); }
  if (brillo > -1) { a2.setTransform(1, 0, 0, 1, 0, 0); a2.globalCompositeOperation = 'source-over'; a2.clearRect(0, 0, W, H); const o = I.brillo3; a2.drawImage(o.im[0], 0, 0, 1080, 1080 * o.h / o.w); a2.globalCompositeOperation = 'destination-in'; const g = a2.createLinearGradient(brillo * 1300 - 160, 700, brillo * 1300 + 160, 820); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.95)'); g.addColorStop(1, 'rgba(0,0,0,0)'); a2.fillStyle = g; a2.fillRect(0, 0, W, H); x.drawImage(aux, 0, 0, W, W * o.h / o.w, 0, 0, o.w, o.h); }
  if (sombra) { x.save(); x.beginPath(); x.rect(50, 40, 757, 778); x.clip(); x.globalCompositeOperation = 'multiply'; sombra(x); x.restore(); }
  if (extra) extra(x); x.restore();
  foco(cx, cy - 60, 1250, 'rgba(255,255,255,1)', 'rgba(38,60,58,1)', 'multiply', 1, 200);
  if (clave) { x.save(); x.translate(cx + m.dx, cy + m.dy); x.scale(1, .52); foco(0, 0, 900, 'rgba(255,255,255,1)', 'rgba(88,96,92,1)', 'multiply', 1, tam); x.restore(); }
  relleno('#BFE8D8', (1 - tubo(t)) * .5, 'multiply');
}
const LOOP = 36, LOOP4 = 18;                                             // mismo tamaño de punto en el primer y el último fotograma

const PLANOS = [
  (t) => { // 1 · La palma, a través del papel
    const u = k(t, .1, 1.2, q => 1 - (1 - q) ** 2.6), s = Math.exp(mix(Math.log(LOOP), Math.log(1.2), u)), g = E.PALMA0;
    papel(t, mix(521, 430, k(u, .3, 1)), mix(731, 420, k(u, .3, 1)), s, { r: mix(0, -2, u), cx: mix(540, 500, u), cy: mix(960, 735, u), vib: golpe(t, g, 34, 9),
      sombra: () => { const a = t < g ? 0 : 1 - k(t, 1.45, 1.95), y = 560 + 170 * k(t, 1.3, 1.95, entra); D('s:palma', 470, y, { s: 1.5, r: 6, a: .3 * a, f: 'blur(9px)' }); D('s:palma', 470, y, { s: 1.45, r: 6, a: .55 * a, f: 'blur(2.5px)' }); } });
    relleno('#E9FFF4', t < g ? 0 : .34 * Math.exp(-(t - g) * 22), 'screen'); },
  (t, i) => papel(t, 430, 420, mix(1.2, 1.36, k(t, i, i + 2.3)), { r: mix(-2, -1, k(t, i, i + 2.3)), cx: 500, cy: 735, brillo: mix(-.2, 1.1, k(t, i + .55, i + 1.7)), gota: k(t, i + .9, i + 2.4, lin) * .8 }),
  (t, i) => { // 3 · El mostrador
    camara(t, 540, mix(900, 930, k(t, i, i + 2.1)), mix(1.04, 1.13, k(t, i, i + 2.1))); ventana(t, { reflejo: .13 });
    const u = k(t, i + .1, i + .75, sale), m = mano(doce(t), 1); capa(1.45, () => { D('tu-relajada', 250 + m.dx + 26 * k(t, i + .9, i + 1.6), mix(2300, 1690, u) + m.dy, { s: 1.12, sx: -1, r: 17 }); D('tu-relajada', 850 - m.dx, mix(2360, 1720, u) - m.dy, { s: 1.12, r: -15 }); }); },
  (t, i) => { const u = k(t, i + .2, i + 2.3); papel(t, 385, 185, mix(1.5, 1.6, k(t, i, i + 2.5, lin)), { r: -2, cx: 505, cy: 830, clave: 1, extra: () => D('tu-toca', mix(230, 585, u) + 28, 250 + 150 + onda(doce(t) * 2, 5) * 3, { s: .74, r: -9 }) }); },
  (t, i) => { // 5 · El cerrojo
    camara(t, mix(640, 660, k(t, i, i + 1.5)), 960, mix(1.12, 1.24, k(t, i, i + 1.5))); relleno('#0B1014'); const v = golpe(t, E.CERROJO, 9, 9), mj = k(t, E.MANIJA, E.MANIJA + .28) - k(t, E.MANIJA + .34, E.MANIJA + .5);
    capa(1, y => { y.translate(v * .5, 0); D('puerta-calle'); y.save(); y.beginPath(); y.rect(96, 136, 468, 848); y.clip(); D('s:m-triste', mix(620, 380, k(t, i, i + 1.4)), 560, { s: 1.25, a: .8, f: 'blur(7px)' }); lluvia(y, t, 30, 3, 700, 1000, 1500, 80, LUZ, .4); y.restore(); });
    capa(1.06, () => { D('cerrojo', 748 + v, 800, { s: 1.25, r: v * .12 }); D('manija', 690, 1120, { s: 1.25, r: -13 * mj }); });
    foco(760, 930, 1050, 'rgba(255,255,255,1)', 'rgba(30,44,46,1)', 'multiply', 1, 230); foco(240, 480, 760, 'rgba(63,224,138,.26)', 'rgba(63,224,138,0)', 'screen', neon(t)); },
  (t, i) => papel(t, 385, 395, mix(1.5, 1.6, k(t, i, i + 2.5, lin)), { r: 1.5, cx: 505, cy: 830, clave: 1, vib: golpe(t, E.SORDOS, 6), // 6 · Una sombra cruza el papel
    sombra: () => { const X = mix(1150, 380, k(t, i + .25, i + 2.3, q => 1 - (1 - q) ** 1.6)); D('s:m-triste', X, 330 + Math.abs(Math.sin(doce(t) * 6)) * 12, { s: 1.35, a: .42, f: 'blur(8px)' }); } }),
  (t, i) => { // 7 · Se acerca cada vez que falla el neón
    const cortes = [i + .42, i + .95], n = cortes.filter(q => t >= q).length, ap = cortes.reduce((s, q) => s + Math.exp(-(((t - q) / .05) ** 2)), 0), [X, Y, s] = [[700, 900, .4], [650, 850, .66], [600, 790, 1.02]][n];
    camara(t, 560, mix(800, 790, k(t, i, i + 1.5)), mix(1.22, 1.34, k(t, i, i + 1.5))); ventana(t, { niebla: .34, golpes: E.SORDOS, apagon: lim(ap), interior: 1 - .5 * lim(ap), mujer: y => { foco(X, Y, 420 * s + 120, 'rgba(63,224,138,.5)', 'rgba(63,224,138,0)', 'screen', 1 - lim(ap), 0, y); D('s:m-triste', X, Y, { s, a: .97, f: `blur(${mix(4, 1.5, n / 2)}px)` }); } }); },
  (t, i) => { // 8 · Limpia el vaho
    const g = E.PALMAS[0], u = k(t, g + .2, g + 1.0), f = doce(t), X = 700 - 250 * u, Y = 800 + 70 * Math.sin(u * 3.1), b = k(t, g - .16, g, entra);
    camara(t, mix(600, 585, u), mix(800, 770, u), mix(1.5, 1.72, k(t, i, i + 1.9))); ventana(t, { niebla: .98, golpes: [g], interior: .75, nota: 0, reloj: 0,
      mujer: () => D(pestaneo(t, [i + 1.55]) ? 'm-cierra-t' : 'm-triste', 590, 780 + onda(f * 2) * 4, { s: 1.22, r: -2 }),
      limpio: y => { if (t < g) return; y.lineCap = 'round'; y.beginPath(); for (const [dx, dy, gr] of [[0, -78, 120], [14, 0, 150], [4, 84, 128], [26, 142, 70]]) { y.lineWidth = gr; y.beginPath(); y.moveTo(700 + dx, 800 + dy); for (let q = 0; q <= u; q += .04) y.lineTo(700 + dx - 250 * q, 800 + dy + 70 * Math.sin(q * 3.1) + 5 * Math.sin(q * 23 + dy)); y.stroke(); } },
      cerca: () => { if (b > 0) D('palma', X + 20, Y + 150 + (1 - b) * 120, { s: mix(.8, 1.08, b), r: 8 - 20 * u, a: lim(b * 1.5) * (1 - k(t, g + 1.05, g + 1.25)) }); } }); },
  (t, i) => { // 9 · De los pies a la palma
    const u = k(t, i + .52, i + .78, q => q * q * (3 - 2 * q)), vel = Math.sin(Math.PI * u);
    if (u < .5) { x.save(); x.translate(0, 1500 * u); camara(t, 540, 960, mix(1.05, 1.1, k(t, i, i + .6))); if (vel > .05) x.filter = `blur(${vel * 22}px)`; capa(.9, () => D('acera', -80, 200, { s: 1 })); relleno('#0E2320', 0); x.save(); x.fillStyle = '#122B27'; x.fillRect(-50, -1600, W + 100, 1830); x.restore(); capa(1, y => { y.save(); y.globalAlpha = .55; y.fillStyle = '#04100D'; y.beginPath(); y.ellipse(520, 1062, 330, 62, 0, 0, 7); y.fill(); y.restore(); D('pies', 520, 790 + golpe(t, i + .1, 3), { s: 1.15 }); const z = azar(8); y.strokeStyle = LUZ; y.lineWidth = 4; for (let q = 0; q < 7; q++) { const ph = (t * 1.6 + z()) % 1, X = 190 + z() * 700, Y = 1000 + z() * 190; y.globalAlpha = .6 * (1 - ph); y.beginPath(); y.ellipse(X, Y, 60 * ph, 15 * ph, 0, 0, 7); y.stroke(); } }); lluvia(x, t, 60, 5, W, 2400, 2100, 110, '#9FEFC8', .4, 3); foco(330, 900, 1000, 'rgba(255,255,255,1)', 'rgba(60,84,78,1)', 'multiply', 1, 260); x.restore(); }
    else { const f = doce(t), b = brazo(t, E.PALMAS); x.save(); x.translate(0, -1500 * (1 - u)); camara(t, 590, mix(800, 790, k(t, i + .8, i + 1.7)), mix(1.2, 1.3, k(t, i + .8, i + 1.7)) + Math.max(0, golpe(t, E.PALMAS, .025))); ventana(t, { niebla: .3, golpes: E.PALMAS, interior: .8, mujer: () => D(gritar(f, 1), 590 + b * 5, 760 + b * 8, { s: 1.12, r: -3 + b * 3 }), cerca: () => D('palma', 815 - b * 8, 1035 - b * 50, { s: mix(.86, 1.08, b), r: 8 }) }); x.restore(); if (vel > .05) { x.save(); x.filter = `blur(${vel * 20}px)`; x.drawImage(c, 0, 0); x.restore(); } } },
  (t, i) => { // 10 · Te suplica (y parpadea)
    const f = doce(t), b = brazo(t, E.PALMAS), cierra = pestaneo(t, [i + .42, i + 1.12]); camara(t, 600, mix(775, 765, k(t, i, i + 1.6)), mix(1.62, 1.82, k(t, i, i + 1.6)) + Math.max(0, golpe(t, E.PALMAS, .03)));
    ventana(t, { niebla: .3 + .12 * Math.max(0, Math.sin(t * 7)), golpes: E.PALMAS, interior: .7, nota: 0, reloj: 0, mujer: () => D(cierra ? 'm-cierra' : gritar(f, t > i + .5), 590 + onda(f * 3, 2) * 4, 765 + Math.sin(f * 9) * 5, { s: 1.16, r: -3 + onda(f * 2) * 2 }), cerca: () => D('palma', 840 - b * 8, 1010 - b * 40, { s: mix(.9, 1.1, b), r: 10 }) }); },
  (t, i) => { // 11 · Te señala
    const f = doce(t), u = rebote(k(t, i + .08, i + .34, lin)), z = mix(1.75, 2.05, rebote(k(t, i + .1, i + .32, lin))) + .07 * k(t, i + .4, i + 1.5); camara(t, 615, 795, z, mix(0, 5, k(t, i, i + .3)), 1.8);
    ventana(t, { niebla: .26, interior: .55, nota: 0, reloj: 0, golpes: [i + .3], mujer: () => D(f < i + .1 ? 'm-habla' : 'm-alerta', 545 + onda(f * 4, 1) * 5, 760 + onda(f * 5, 2) * 5, { s: 1.16, r: -5 }), cerca: () => D('senala', mix(860, 742, u) + onda(f * 6) * 4, mix(1330, 1040, u), { s: mix(.75, 1.02, u), r: 15 }) }); },
  (t, i) => papel(t, 385, 640, mix(1.44, 1.56, k(t, i, i + 2.2, lin)), { r: -1, cx: 505, cy: 830, clave: 1, brillo: mix(-.2, 1.15, k(t, i + .75, i + 1.75)), vib: golpe(t, E.LEJOS, 4), // 12 · La regla 3
    sombra: () => { const b = brazo(t, E.LEJOS); D('s:palma', 690, 620 - b * 20, { s: 1.15, r: 10, a: .1 + .3 * b, f: `blur(${mix(16, 5, b)}px)` }); } }),
  (t, i) => { // 13 · Las tres
    const ya = t >= E.MINUTO, z = mix(1, 1.08, k(t, i, i + 1.2)) + (ya ? .1 * Math.exp(-(t - E.MINUTO) * 9) : 0); camara(t, 540, 960, 1, 0, 1); relleno('#0E1B1D'); x.save(); x.filter = 'blur(18px)'; x.drawImage(I.pared.im[0], -700, -560, 2500, 2830); x.restore();
    x.save(); x.translate(500, 860); x.scale(z, z); x.rotate(mano(t).dr * .02); const ap = ya && t < E.MINUTO + .07; D(ya ? 'reloj-300' : 'reloj-259', 55, 0, { s: 2.15, a: 1, f: ap ? 'brightness(.35)' : 'none' }); x.restore(); foco(500, 860, 900, `rgba(63,224,138,${ap ? .05 : .3})`, 'rgba(63,224,138,0)', 'screen'); foco(500, 860, 1150, 'rgba(255,255,255,1)', 'rgba(24,34,36,1)', 'multiply', 1, 300); },
  (t, i) => { // 14 · El refugio
    const g = E.LEJOS, b = brazo(t, g), u = k(t, i, i + 2.1, lin); camara(t, 540, mix(1080, 1060, u), mix(1.08, 1.36, u), 0, 1.4); relleno('#0B1014');
    capa(1, y => { D('pasillo'); D('puerta-dep', 540, 1232, { s: .98 }); D('zapatos', 745, 1292, { s: .62 });
      y.save(); y.globalCompositeOperation = 'multiply'; D('s:m-grito', 560 + b * 6, 830 - b * 10, { s: .98, a: .55, r: b * 3, f: 'blur(7px)' }); D('s:palma', 775 - b * 8, 960 - b * 75, { s: .95, a: .55, r: 10, f: 'blur(6px)' }); y.restore();
      foco(540, 900, 900, `rgba(63,224,138,${.26 * neon(t)})`, 'rgba(63,224,138,0)', 'screen', 1, 60, y); }); tono(1.35, .92);
    foco(520, 900, 1300, 'rgba(255,255,255,1)', 'rgba(20,30,32,1)', 'multiply', 1, 260); relleno('#BFE8D8', .12 * tubo(t), 'soft-light'); },
  (t, i) => { // 15 · Obedeces
    const L = E.LUZ_FUERA, ap = t >= L, u = k(t, i, L - .04, sale), v = k(t, L + .15, L + .6), b = brazo(t, E.LEJOS); camara(t, 540, 960, mix(1.1, 1.16, k(t, i, i + 1.2)));
    capa(1, () => { D('azulejo'); D(ap ? 'inter-no' : 'inter-si', 480, 850, { s: 1.12 }); });
    if (!ap) foco(480, 700, 1200, 'rgba(235,255,247,.3)', 'rgba(235,255,247,0)', 'screen');
    capa(1.05, () => D('tu-toca', 660 + 40 * v, mix(1700, 1165, u) + (ap ? -34 * (1 - v) + 330 * v : 0), { s: 1.25, r: -14 }));
    if (ap) { relleno('#0B2A20', .9, 'multiply'); foco(250, 780, 950, `rgba(63,224,138,${.42 * neon(t)})`, 'rgba(63,224,138,0)', 'screen', k(t, L + .04, L + .2)); x.save(); x.globalAlpha = k(t, L + .06, L + .25); D('s:m-grito', 330 + b * 8, 640, { s: 1.5, a: .72, f: 'blur(9px)' }); D('s:palma', 700 - b * 10, 760 - b * 90, { s: 1.45, a: .72, r: 10, f: 'blur(8px)' }); x.restore(); }
    foco(480, 850, 1150, 'rgba(255,255,255,1)', 'rgba(36,50,50,1)', 'multiply', 1, 240); },
  (t, i) => { // 16 · La puerta se cierra
    const u = k(t, i + .05, E.PORTAZO, q => q ** 1.7), gap = 640 * (1 - u), x0 = 150, v = golpe(t, E.PORTAZO, 16, 12); relleno('#040708'); x.save(); x.translate(v, v * .5);
    if (gap > 1) { x.save(); x.beginPath(); x.rect(x0, -50, gap, 2050); x.clip(); x.fillStyle = '#1D3F3C'; x.fillRect(0, 0, W, 1240); x.fillStyle = '#163330'; x.fillRect(0, 1240, W, 700); x.strokeStyle = '#0B1014'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, 1240); x.lineTo(W, 1240); for (const q of [1330, 1480, 1700]) { x.moveTo(0, q); x.lineTo(W, q); } for (let q = -3; q < 8; q++) { x.moveTo(330 + q * 90, 1240); x.lineTo(150 + q * 230, 1920); } x.globalAlpha = .6; x.stroke(); x.globalAlpha = 1; D('zapatos', 345, 1420, { s: 1.75 }); foco(320, 900, 1000, `rgba(63,224,138,${.75 * neon(t)})`, 'rgba(63,224,138,.1)', 'overlay'); x.restore(); }
    D('hoja', x0 + gap - 20, -60, { s: 1 }); const g = x.createLinearGradient(x0 + gap, 0, x0 + gap + 420, 0); g.addColorStop(0, `rgba(63,224,138,${.22 * (1 - u)})`); g.addColorStop(1, 'rgba(63,224,138,0)'); x.fillStyle = g; x.fillRect(x0 + gap, 0, 420, H); x.fillStyle = '#05090A'; x.fillRect(-60, -60, x0 + 60, 2050); x.fillStyle = '#17302E'; x.fillRect(x0 - 16, -60, 16, 2050);
    if (gap > 1) { x.save(); x.globalCompositeOperation = 'screen'; x.filter = 'blur(16px)'; x.fillStyle = `rgba(63,224,138,${.55 * (1 - u * .4)})`; x.fillRect(x0 - 6, 0, 12, H); x.fillRect(x0 + gap - 6, 0, 10, H); x.restore(); } x.restore(); relleno('#020404', .25 + .72 * k(t, E.PORTAZO - .02, E.PORTAZO + .03)); },
  (t, i) => { // 17 · A salvo
    camara(t, 540, 960, mix(1.12, 1.04, k(t, i, i + 2.4, sale)), 0, 1.6); capa(1, () => D('deposito')); relleno('#1B2A2E', 1, 'multiply'); foco(520, 820, 900, 'rgba(120,160,165,.13)', 'rgba(120,160,165,0)', 'screen', k(t, i + .2, i + 1.6)); relleno('#020404', 1 - .8 * k(t, i, i + 1.5)); vapor(500, 1120, k(t, i + .15, i + 1.9, lin), 460, .75);
    const q = Math.exp(-(((t - i - 1.95) / .13) ** 2)); if (q > .02) { x.save(); x.globalCompositeOperation = 'screen'; foco(701, 812, 34, `rgba(190,215,220,${.75 * q})`, 'rgba(190,215,220,0)', 'screen'); x.restore(); } },
  (t, i) => movil(t, i), (t, i) => mensaje(t, i), (t, i) => mensaje(t, i - 3),
  (t, i) => { // 21 · Otra vez sus ojos
    const f = doce(t); x.save(); x.filter = 'none'; camara(t, 588, 735, mix(1.95, 2.12, k(t, i, i + 1.8)), 0, .7); ventana(t * .45 + 9, { niebla: .16, interior: .5, nota: 0, reloj: 0, mujer: () => D(pestaneo(t, [i + .8]) ? 'm-cierra-t' : 'm-triste', 575, 765 + onda(f) * 3, { s: 1.16, r: -1 }) }); x.restore(); recuerdo(t, i); },
  (t, i) => { // 22 · Lo que señalaba
    const f = doce(t), u = k(t, i + .3, i + 1.05), ab = k(t, i + 1.0, i + 1.5); camara(t, mix(500, 650, u), mix(840, 800, u), mix(1.75, 1.62, u) + .12 * k(t, i + 1, i + 1.9), 0, .7);
    ventana(t * .45 + 9, { niebla: .12, interior: .5, nota: 0, reloj: 0, borrosa: 9 * u, reflejo: mix(.1, 1, u), reflejo2: ab, dedos: k(t, i + 1.2, i + 1.55, sale), mujer: () => { D('m-triste', 400, 765, { s: 1.12, r: 2, a: 1 - .35 * u }); D('senala', 575, 1075, { s: 1.0, r: 34, a: 1 - .3 * u }); } }); recuerdo(t, i, 0); },
  (t, i) => { // 23 · Detrás de ti
    fondoMovil(t, i, 1); const m = mano(doce(t), k(t, i + 1, i + .6) * .6 + .5); D('tel-2', 470 + m.dx, 1790 + m.dy, { s: .72, r: -7 }); D('tu-sostiene', 640 + m.dx, 2030 + m.dy, { s: 1.35, r: -18 }); vapor(1010, 930, k(t, E.ALIENTO, E.ALIENTO + .95, lin), 640, 1.15, -.9); },
  (t, i) => { // 24 · Una mano que va a escribir
    fondoMovil(t, i, 1.25); const u = k(t, i + .05, i + 1.15, sale), e = k(t, i + 1.1, i + 1.6), f = doce(t), w = Math.sin(f * 11) * 6 * k(t, i + 1.25, i + 1.4); a2.setTransform(1, 0, 0, 1, 0, 0); a2.globalCompositeOperation = 'source-over'; a2.clearRect(0, 0, W, H);
    a2.save(); a2.translate(mix(1650, 1010, u) - 30 * e + w, mix(640, 900, u) + 30 * e); a2.rotate(-62 * Math.PI / 180); D('s:boli', 6, -575, { s: 2.3, r: 128, y: a2 }); D('s:copista', 0, 0, { s: 1.75, y: a2 }); a2.restore();
    x.save(); x.globalCompositeOperation = 'multiply'; x.globalAlpha = .5; x.filter = 'blur(22px)'; x.drawImage(aux, 14, 10); x.globalAlpha = .85; x.filter = 'blur(4px)'; x.drawImage(aux, 0, 0); x.restore(); },
  (t, i) => { // 25 · La regla 4 (y el punto que devuelve al principio)
    const luz = k(t, i + .04, i + .42), u = k(t, i + 1.12, i + 1.82, q => q ** 2.1), s = Math.exp(mix(Math.log(mix(1.2, 1.27, k(t, i, i + 1.2))), Math.log(LOOP4), u)), X = mix(400, 698, k(u, 0, .45)), Y = mix(285, 376, k(u, 0, .45)), cx = mix(505, 540, u), cy = mix(800, 960, u), m = mano(t, .8 * (1 - u));
    relleno('#93A5A8'); x.save(); x.translate(cx + m.dx, cy + m.dy); x.scale(s, s); x.translate(-X, -Y); x.save(); x.globalAlpha = .4; x.drawImage(I.manchas.im[0], -700, -900, 2300, 2700); x.restore(); D('regla4'); if (s > 2) D('regla4-macro', 548, 226); if (s > 5) D('regla4-ultra', 638, 316);
    if (u < .8) { D('s:copista', 846, -170, { s: .92, r: 187, a: .45, f: 'blur(9px)' }); D('copista', 826, -196, { s: .92, r: 187 }); } x.restore();
    const R = mix(260, 1150, luz) * mix(1, 2, u); foco(mix(500, 540, u), mix(1700, 830, luz), R, 'rgba(238,246,250,1)', `rgba(${Math.round(mix(9, 150, k(u, .4, 1)))},${Math.round(mix(14, 150, k(u, .4, 1)))},${Math.round(mix(17, 150, k(u, .4, 1)))},1)`, 'multiply', 1, R * .22);
    relleno('#FFFFFF', k(u, .5, 1) * .5, 'soft-light'); relleno('#FFE4A6', k(u, .5, 1) * .6, 'multiply');
    const fin = k(t, i + 1.72, i + 2 - 1 / 24); if (fin > 0) { a3.globalCompositeOperation = 'copy'; a3.drawImage(c, 0, 0); PLANOS[0](0, 0); x.save(); x.globalAlpha = 1 - fin; x.drawImage(aux3, 0, 0); x.restore(); } },   // encadena con el fotograma 0: el bucle no salta
];
function recuerdo(t, i, flash = 1) { relleno('#8FA39C', .5, 'color'); foco(520, 850, 1150, 'rgba(255,255,255,1)', 'rgba(30,44,42,1)', 'multiply', 1, 330); if (flash) relleno('#E9FFF4', .75 * Math.exp(-(t - i) * 13), 'screen'); }
function fondoMovil(t, i, q = 1) { camara(t, 540, 960, 1.05 + .04 * k(t, i, i + 2), 0, .6); capa(1, () => D('deposito')); foco(500, 1500, 1500, `rgba(${Math.round(225 * q)},${Math.round(238 * q)},${Math.round(250 * q)},1)`, 'rgba(8,13,16,1)', 'multiply', 1, 120); foco(500, 1560, 1350, `rgba(150,190,215,${.42 * q})`, 'rgba(150,190,215,0)', 'screen'); }
function movil(t, i) { // 18 · Tu jefe escribe
  const u = k(t, i + .02, i + .5, sale), f = doce(t), m = mano(f, 1.3), vb = t > E.MOVIL && t < E.MOVIL + .5 ? Math.sin(t * 190) * 3 : 0; camara(t, 540, 960, 1.05); capa(1, () => D('deposito')); relleno('#141F24', 1, 'multiply'); foco(500, 1000, 1150, `rgba(130,175,215,${.4 * u})`, 'rgba(130,175,215,0)', 'screen'); const X = 480 + m.dx + vb, Y = mix(2300, 930, u) + m.dy;
  D('tel-0', X, Y, { s: 1.06, r: -4 + m.dr }); D('tu-sostiene', X + 300, Y + 760, { s: 2.0, r: -20 }); foco(480, 900, 1100, 'rgba(255,255,255,1)', 'rgba(34,46,58,1)', 'multiply', 1, 420); }
function mensaje(t, i) { // 19 y 20 · Mismo plano: del mensaje a «dos reglas»
  const u = k(t, i + 2.75, i + 4.3), s = mix(mix(1.5, 1.56, k(t, i, i + 2.8)), 2.75, u), X = mix(290, 195, u), Y = mix(330, 372, u), n = t < E.MSJ1 + .05 ? 'tel-0' : t < E.MSJ2 ? 'tel-1' : 'tel-2', m = mano(t, 1 - .6 * u); relleno('#070B12'); x.save(); x.translate(500 + m.dx, 800 + m.dy); x.rotate(m.dr * .017); x.scale(s, s); x.translate(-X, -Y); D(n, 340, 590, { f: 'brightness(1.35) contrast(1.05)' });
  for (const [g, y0, h] of [[E.MSJ1 + .05, 246, 70], [E.MSJ2, 334, 118]]) { const q = 1 - k(t, g, g + .3); if (t >= g && q > 0) { x.fillStyle = `rgba(170,205,255,${.4 * q})`; x.beginPath(); x.roundRect(82, y0, 380, h, 20); x.fill(); } } x.restore();
  if (u > 0) { x.save(); x.translate(500, 800); x.scale(1, .32); foco(0, 0, mix(1900, 720, u), 'rgba(255,255,255,1)', `rgba(${Math.round(mix(255, 16, u))},${Math.round(mix(255, 20, u))},${Math.round(mix(255, 28, u))},1)`, 'multiply', 1, mix(900, 330, u)); x.restore(); } foco(500, 800, 1250, 'rgba(255,255,255,1)', 'rgba(50,60,80,1)', 'multiply', 1, 420); }

function subtitulos(t) {
  const q = E.SUBS.find(([a, b]) => t >= a && t < b); if (!q) return; const u = .9 + .1 * rebote(k(t, q[0], q[0] + .17, lin)), n = q[2].length; x.save(); x.translate(W * .46, 1300); x.scale(u, u); x.textAlign = 'center'; x.lineJoin = 'round'; x.font = '700 84px "Barlow Condensed"'; for (const f of [0, 1]) q[2].forEach((l, i) => { const y = (i - (n - 1) / 2) * 88 + 28; if (f) { x.fillStyle = HUESO; x.fillText(l, 0, y); } else { x.strokeStyle = TINTA; x.lineWidth = 19; x.strokeText(l, 0, y); } }); x.restore(); }
export function dibujar(t) {
  hervor = Math.floor(t * 6); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; let n = P.findIndex(([a, b]) => t >= a - 1e-4 && t < b - 1e-4); if (n < 0) n = P.length - 1;
  x.save(); PLANOS[n](t, P[n][0]); x.restore();
  // Acabado de papel impreso
  x.save(); x.globalCompositeOperation = 'soft-light'; x.globalAlpha = .2; x.drawImage(I.manchas.im[0], 0, 0); x.globalCompositeOperation = 'overlay'; x.globalAlpha = .2; x.drawImage(I.grano.im[Math.floor(t * 12) % 4], 0, 0); x.restore(); const bucle = t > 45.2 ? k(t, 45.2, 45.9) : t < 1 ? 1 - k(t, .1, 1) : 0; foco(540, 864, 1500, 'rgba(0,0,0,0)', `rgba(0,0,0,${.7 - .35 * bucle})`, 'source-over', 1, 620);
  subtitulos(t);
}

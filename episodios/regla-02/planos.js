import { x, I, E, W, H, D, capa, camara, mano, foco, relleno, tono, neon, lim, mix, k, sale, lin, doce, onda, azar, golpe, papel, lienzo } from '../../estilo/cine.js';
export const opciones = { siluetas: ['copista', 'tu-palma', 'mano-llave', 'llave'] };
const GL = a => `rgba(63,224,138,${a})`;

// ---------- Lo que comparten varios planos ----------
/** Luz del pasillo: el verde de los tubos, la viñeta y los negros. */
function luzPasillo(t) { foco(540, 560, 1150, GL(.13 * neon(t)), GL(0), 'screen'); foco(540, 820, 1250, 'rgba(255,255,255,1)', 'rgba(20,32,34,1)', 'multiply', 1, 240); tono(1.3, .93); }
/** El pasillo con n puertas (6, 8, 9 o 10). Coordenadas de pantalla. */
function corredor(n) { if (n === 6) return D('pasillo6'); D('pasillo10'); if (n >= 8) D('pn1'); if (n >= 9) D('pn2'); if (n >= 10) D('pn3'); }
/** Reflejo húmedo: la placa clara n, vista solo dentro de una franja inclinada que avanza con b (0..1). */
function brillar(y, n, cx, cy, half, b, a = .85) { if (b <= 0 || b >= 1) return; const X = cx + mix(-half, half, b); y.save(); y.beginPath(); y.moveTo(X - 22, cy - 400); y.lineTo(X + 30, cy - 400); y.lineTo(X - 30, cy + 400); y.lineTo(X - 82, cy + 400); y.closePath(); y.clip(); D(n, 0, 0, { a, m: 'screen', y }); y.restore(); }
/** La décima puerta, de frente. */
function puerta(t, { vib = 0, manilla = 0, mirilla = 1, mancha = 0, tinta = 0, brillo = 0, detalle = [], extra } = {}) {
  relleno('#070C0D');
  capa(1, y => { y.save(); y.translate(vib, vib * .3); D('p10'); for (const d of detalle) D(d);
    if (mancha > 0) { const g = y.createRadialGradient(540, 470, 0, 540, 470, 30 + 80 * mancha); g.addColorStop(0, `rgba(3,6,6,${.9 * lim(mancha * 1.5)})`); g.addColorStop(1, 'rgba(3,6,6,0)'); y.fillStyle = g; y.fillRect(380, 310, 320, 320); }
    if (mirilla > 0) D('mirilla', 540, 470, { s: mix(.3, 1, mirilla), a: lim(mirilla * 1.8) });
    if (tinta > 0) { y.save(); y.beginPath(); y.rect(440, 620, 60 + 80 * tinta, 140); y.clip(); D('tinta4b'); y.restore(); }
    brillar(y, 'tinta4b-brillo', 540, 695, 110, brillo);
    D('manilla10', 770, 1060, { r: -34 * manilla });
    if (extra) extra(y); y.restore(); });
  foco(540, 240, 1300, GL(.15 * neon(t)), GL(0), 'screen'); foco(540, 960, 1250, 'rgba(255,255,255,1)', 'rgba(18,30,32,1)', 'multiply', 1, 240); tono(1.26, .93);
}
/** Fondo de los planos de papel: el mostrador, fuera de foco. */
const mesa = () => { relleno('#0B1210'); x.save(); x.filter = 'blur(4px)'; D('mesa'); x.restore(); };
/** La lámpara sobre la libreta. */
const luzMesa = t => { foco(520, 700, 1100, `rgba(214,235,221,${.16 + .02 * onda(t * 2)})`, 'rgba(214,235,221,0)', 'screen'); foco(900, 200, 800, GL(.1 * neon(t)), GL(0), 'screen'); tono(1.22, .95); };
/** La raya q de la fila «Vie» (q de 0 a 9), en coordenadas de la libreta. */
const raya = q => { const z = azar(90 + q), gx = 310 + Math.floor(q / 5) * 150, j = q % 5, Y = 1180; if (j < 4) { const X = gx + j * 24 + (z() - .5) * 5; return [X, Y - 44 + (z() - .5) * 7, X + (z() - .5) * 7, Y + 4]; } return [gx - 12, Y - 2, gx + 86, Y - 40]; };
/** Teléfono: la pantalla ocupa (-280..280, -500..500) en sus coordenadas. */
function enPantalla(X, Y, s, r, fn) { x.save(); x.translate(X, Y); x.rotate(r * Math.PI / 180); x.scale(s, s); x.beginPath(); x.rect(-280, -500, 560, 1000); x.clip(); fn(); x.restore(); }

// La cámara de tu entrada: se compone aparte, a 8 imágenes por segundo, con ruido, líneas y su rótulo
let FC, fy, PC, py;
function camaraCasa(t, { z = 1, X = 540, Y = 960, cabeza = 0, abre = 0, manilla = 0, entra = 0 } = {}, { pix = 0, carga = 1, audio } = {}) {
  if (!FC) { [FC, fy] = lienzo(); [PC, py] = lienzo(540, 960); }
  fy.setTransform(1, 0, 0, 1, 0, 0); fy.globalAlpha = 1; fy.globalCompositeOperation = 'source-over'; fy.filter = 'none'; fy.imageSmoothingEnabled = true; fy.fillStyle = '#050D09'; fy.fillRect(0, 0, W, H);
  fy.save(); fy.translate(540, 960); fy.scale(z, z); fy.translate(-X, -Y);
  D('feed', 0, 0, { y: fy });
  const ca = Math.cos(abre * 1.25);
  fy.save(); fy.translate(345, 0); fy.scale(Math.max(.06, ca), 1); fy.translate(-345, 0); D('feed-hoja', 0, 0, { y: fy, f: abre > .01 ? `brightness(${(1 - .5 * abre).toFixed(2)})` : undefined }); fy.restore();
  D('feed-manilla', 345 + 355 * ca, 760, { y: fy, r: -40 * manilla });
  if (entra < 1) { const u = entra, q = 1 - .28 * u; fy.save(); fy.globalAlpha = 1 - k(u, .5, .92); if (u > .02) fy.filter = `brightness(${(1 - .7 * u).toFixed(2)})`; fy.translate(480 + 60 * u, 1480 - 300 * u); fy.scale(q, q); fy.translate(-480, -1480);
    D('fig-cuerpo', 0, 0, { y: fy }); D('fig-cabeza', 480, 850, { y: fy, r: cabeza }); fy.restore(); }
  fy.restore();
  const g = fy.createRadialGradient(540, 860, 320, 540, 860, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.62)'); fy.fillStyle = g; fy.fillRect(0, 0, W, H);
  if (pix) { const pw = Math.round(W / pix), ph = Math.round(H / pix); py.clearRect(0, 0, 540, 960); py.drawImage(FC, 0, 0, pw, ph); fy.imageSmoothingEnabled = false; fy.drawImage(PC, 0, 0, pw, ph, 0, 0, W, H); fy.imageSmoothingEnabled = true; }
  const gr = n => I.grano.im[(Math.floor(t * 12) + n) % I.grano.im.length];
  if (carga < 1) { const yc = Math.round(H * carga); fy.fillStyle = '#0A140F'; fy.fillRect(0, yc, W, H - yc); fy.globalAlpha = .6; fy.drawImage(gr(1), 0, yc, W, H - yc, 0, yc, W, H - yc); fy.globalAlpha = .8; fy.fillStyle = '#C8F0D2'; fy.fillRect(0, yc - 4, W, 5); fy.globalAlpha = 1; }
  fy.globalCompositeOperation = 'overlay'; fy.globalAlpha = .45; fy.drawImage(gr(2), 0, 0); fy.globalCompositeOperation = 'source-over';
  fy.globalAlpha = .2; fy.fillStyle = '#000'; for (let yy = 0; yy < H; yy += 6) fy.fillRect(0, yy, W, 2);
  const by = ((t * 240) % 2400) - 240, gb = fy.createLinearGradient(0, by - 110, 0, by + 110); gb.addColorStop(0, 'rgba(200,240,210,0)'); gb.addColorStop(.5, 'rgba(200,240,210,.08)'); gb.addColorStop(1, 'rgba(200,240,210,0)'); fy.globalAlpha = 1; fy.fillStyle = gb; fy.fillRect(0, by - 110, W, 220);
  D('feed-ui', 0, 0, { y: fy });
  if (audio) { const [a0, dur] = audio, on = t >= a0 && t < a0 + dur; fy.fillStyle = '#C8F0D2'; fy.beginPath(); fy.moveTo(100, 488); fy.lineTo(116, 488); fy.lineTo(136, 470); fy.lineTo(136, 530); fy.lineTo(116, 512); fy.lineTo(100, 512); fy.closePath(); fy.fill();
    for (let j = 0; j < 7; j++) { const h = on ? 10 + 52 * Math.abs(Math.sin(doce(t) * 23 + j * 1.7) * Math.sin(doce(t) * 7.1 + j)) : 6; fy.fillRect(156 + j * 20, 500 - h / 2, 11, h); } }
  return FC;
}
const verCamara = (t, o, post) => x.drawImage(camaraCasa(t, o, post), 0, 0);
const ocho = t => Math.floor(t * 8 + 1e-6) / 8;
const LOOP = 790;                                   // altura del «4B» en el primer y el último fotograma
const INCLINA = -22;                                // la figura de la cámara ladea la cabeza (planos 16-19)

export const PLANOS = [
  (t, i, f) => { // 1 · El lunes, seis puertas. En tu mano, una llave «4B»
    const u = k(t, .12, 1.95, q => 1 - (1 - q) ** 2.3), z = mix(1.5, 1, u) + .05 * k(t, 1.95, f, lin), b = 10 * (1 - u);
    relleno('#070C0D'); camara(t, 540, mix(800, 960, u), z, 0, .6);
    x.save(); if (b > .4) x.filter = `blur(${b.toFixed(1)}px)`; capa(1, () => corredor(6)); x.restore();
    const m = mano(doce(t), .7), s = Math.exp(mix(Math.log(3.3), Math.log(.8), u)), X = mix(540, 700, u) + m.dx * u, Y = mix(LOOP, 1110, u) + m.dy * u, r = mix(-6, -9, u) + m.dr * u;
    D('llave', X, Y, { s, r }); D('mano-llave', X, Y, { s, r }); luzPasillo(t); },
  (t, i, f) => { // 2 · Hoy tiene diez: el pasillo crece y salen puertas sin número
    const [a, b, c] = E.POPS, n = t < a ? 6 : t < b ? 8 : t < c ? 9 : 10, dip = E.POPS.reduce((s, g) => s + Math.exp(-(((t - g) / .07) ** 2)), 0);
    relleno('#070C0D'); camara(t, 540, 730, mix(1.8, 1.95, k(t, i, f, lin)), 0, .4); capa(1, () => corredor(n)); luzPasillo(t); relleno('#000', .5 * lim(dip)); },
  (t, i, f) => { // 3 · De la última vienen tres golpes
    const C = E.CORTE3;
    if (t < C) { const u = k(t, i, C, q => q ** 1.5), z = Math.exp(mix(Math.log(1.6), Math.log(3.6), u));
      relleno('#070C0D'); camara(t, 540, mix(760, 715, u), z, 0, .7); x.save(); if (u > .1) x.filter = `blur(${(1.6 * u).toFixed(1)}px)`; capa(1, () => { corredor(10); if (z > 1.7) D('pasillo10-fondo'); }); x.restore(); luzPasillo(t); return; }
    const v = golpe(t, E.NUDILLOS, 6, 15); camara(t, 540, 960, mix(1.0, 1.05, k(t, C, f, lin)) + Math.max(0, golpe(t, E.NUDILLOS, .012, 15)), 0, .5); puerta(t, { vib: v, mirilla: 0 }); },
  (t, i, f) => { // 4 · Recepción: la lista, pegada en la libreta de turno. Dejas la llave
    const u = k(t, i + .08, E.LLAVE, sale), m = mano(doce(t), .5 * (1 - u) + .15), w = k(t, i, f, lin);
    relleno('#0A1213'); camara(t, 540, mix(930, 900, w), mix(1.02, 1.1, w), 0, .6); capa(1, () => D('recepcion'));
    capa(1.15, () => { const X = mix(1000, 700, u) + m.dx, Y = mix(1600, 1055, u) + m.dy, r = mix(-34, -14, u); D('llave', X, Y, { s: .46, r }); D('mano-llave', X, Y, { s: .46, r }); });
    foco(470, 1000, 720, 'rgba(214,235,221,.2)', 'rgba(214,235,221,0)', 'screen'); foco(720, 480, 420, GL(.14 * neon(t)), GL(0), 'screen'); foco(540, 900, 1300, 'rgba(255,255,255,1)', 'rgba(16,26,28,1)', 'multiply', 1, 280); tono(1.28, .92); },
  (t, i, f) => { // 5 · Uno: cuenta las puertas. Diez rayas en la fila de hoy
    const R0 = E.RAYAS, dt = .21, tq = doce(t);
    papel(t, 'libreta', 500, 720, mix(.84, .88, k(t, i, f, lin)), { r: -2, cx: 520, cy: 790, fondo: mesa, oscuro: 'rgba(30,44,42,1)', extra: y => {
      y.strokeStyle = '#1B2A44'; y.lineWidth = 5; y.lineCap = 'round'; let tip = null;
      for (let q = 0; q < 10; q++) { const p0 = lim((tq - R0 - q * dt) / .13); if (p0 <= 0) break; const [x1, y1, x2, y2] = raya(q); y.beginPath(); y.moveTo(x1, y1); y.lineTo(mix(x1, x2, p0), mix(y1, y2, p0)); y.stroke(); tip = [mix(x1, x2, p0), mix(y1, y2, p0)]; }
      if (!tip) { const [x1, y1] = raya(0); tip = [x1, y1]; }
      const e = k(t, i, R0, sale); D('tu-lapiz', tip[0] + (1 - e) * 320, tip[1] + (1 - e) * 560, { s: 1.25, r: -32 }); } });
    luzMesa(t); },
  (t, i, f) => { // 6 · Dos: de madrugada, no abras ninguna. Y la manilla baja sola
    const C = E.CORTE6;
    if (t < C) { const u = k(t, i + .12, C - .1); papel(t, 'libreta', 470, 470, mix(1.42, 1.5, k(t, i, C, lin)), { r: 2.5, cx: 520, cy: 780, fondo: mesa, extra: () => D('tu-toca', mix(900, 760, u), 492 + onda(doce(t) * 2, 5) * 3, { s: .7, r: -78 }) }); luzMesa(t); return; }
    const u = k(t, E.MANILLA, f - .2), tr = u > 0 && u < 1 ? Math.sin(doce(t) * 40) * .025 : 0;
    camara(t, 720, 1040, mix(2.9, 3.05, k(t, C, f, lin)), 0, .5); puerta(t, { mirilla: 0, manilla: u + tr, detalle: ['p10-manilla'] }); },
  (t, i, f) => { // 7 · Tres: la misma letra, más oscura y húmeda (la pista). Lejos, un capuchón
    const C = E.CORTE7, ab = E.CAPUCHON_LEJOS;
    if (t < C) { papel(t, 'libreta', 470, 625, mix(1.62, 1.78, k(t, i, C, lin)), { r: -1.5, cx: 520, cy: 800, fondo: mesa, mascara: 'lib-brillo', brillo: mix(-.15, 1.05, k(t, i + .3, C - .2)),
      sombra: () => { const s = k(t, ab - .25, ab + 1.4, lin); if (s <= 0 || s >= 1) return; D('s:copista', mix(1080, 640, s), mix(280, 380, s), { s: 1.3, r: -72, a: .32 * Math.sin(Math.PI * s), f: 'blur(16px)' }); } }); luzMesa(t); return; }
    const gt = k(t, C + .45, f, lin);
    papel(t, 'libreta', 585, 652, mix(3.3, 3.6, k(t, C, f, lin)), { r: -1.5, cx: 520, cy: 800, fondo: mesa, detalles: [{ n: 'libreta-macro', x: 0, y: 0 }], mascara: 'lib-brillo', brillo: mix(.15, .85, k(t, C + .1, f - .2)),
      extra: y => { if (gt <= 0) return; y.strokeStyle = '#05070A'; y.lineWidth = 3.2; y.lineCap = 'round'; y.beginPath(); y.moveTo(678, 671); y.lineTo(678.5, 673 + gt * 26); y.stroke(); y.fillStyle = '#05070A'; y.beginPath(); y.arc(678.5, 674 + gt * 26, 2.8, 0, 7); y.fill(); y.fillStyle = '#DCE8EC'; y.beginPath(); y.arc(677.6, 673 + gt * 26, .8, 0, 7); y.fill(); } });
    luzMesa(t); },
  (t, i, f) => { // 8 · Detrás de la última, una voz conocida. Aparece una mirilla
    const C = E.CORTE8;
    if (t < C) { const u = k(t, i, C, lin); relleno('#070C0D'); camara(t, 540, 715, mix(2.1, 2.6, u), mix(0, -3, u), .8); capa(1, () => { corredor(10); D('pasillo10-fondo'); }); luzPasillo(t); return; }
    const m0 = E.MIRILLA, mi = k(t, m0 + .2, m0 + .95, sale);
    camara(t, 540, 640, mix(1.62, 1.75, k(t, C, f, lin)), 0, .5); puerta(t, { mirilla: mi, mancha: k(t, C + .04, m0 + .45) * (1 - .5 * mi) }); },
  (t, i, f) => { // 9 · «¿Ya llegaste?»: un ojo redondo, sin brillo, que no parpadea
    const foc = 1 - k(t, i, i + .35), q = k(t, i + .1, f, lin);
    relleno('#020404'); camara(t, 540, 860, mix(1.0, 1.08, k(t, i, f, lin)), 0, .25);
    x.save(); if (foc > .02) x.filter = `blur(${(foc * 9).toFixed(1)}px)`; capa(1, y => { D('ojo'); y.save(); y.globalCompositeOperation = 'screen'; y.filter = 'blur(6px)'; y.strokeStyle = 'rgba(210,245,230,.32)'; y.lineWidth = 16; y.lineCap = 'round'; const a0 = mix(3.5, 4.3, q); y.beginPath(); y.arc(540, 760, 372, a0, a0 + .5); y.stroke(); y.restore(); }); x.restore();
    foco(540, 760, 1100, 'rgba(255,255,255,1)', 'rgba(34,52,52,1)', 'multiply', 1, 460); foco(540, 260, 900, GL(.12 * neon(t)), GL(0), 'screen'); tono(1.25, .93); },
  (t, i, f) => { // 10 · Respondes: «Ya llegué». Tu mano en la madera, sin tocar la manilla
    const u = k(t, i + .04, E.APOYO, sale), ap = t > E.APOYO ? golpe(t, E.APOYO, 1, 14) : 0;
    camara(t, 600, 880, mix(1.22, 1.28, k(t, i, f, lin)), 0, .5);
    puerta(t, { extra: () => { const m = mano(doce(t), .35), X = mix(820, 701, u) + m.dx, Y = mix(1560, 979, u) + m.dy + ap * 3, s = mix(1.06, 1, u); D('s:tu-palma', X + 30 * u, Y + 22 * u, { s, r: -25, a: .5 * u, f: 'blur(3px)' }); D('tu-palma', X, Y, { s, r: -25 }); } }); },
  (t, i, f) => { // 11 · Sin voz: la placa vacía se escribe sola, con tinta fresca: «4B»
    const w = k(t, E.TINTA, E.TINTA_FIN, lin), b = k(t, E.TINTA_FIN + .05, f - .05);
    camara(t, 540, 700, mix(3.35, 3.55, k(t, i, f, lin)), 0, .35); puerta(t, { detalle: ['p10-placa'], tinta: w, brillo: b }); },
  (t, i, f) => { // 12 · El número de tu casa: tu llave junto a la placa, el mismo «4B»
    const u = k(t, E.LLAVE_SUBE, E.LLAVE_SUBE + .75, sale), m = mano(doce(t), .5);
    camara(t, 600, 790, mix(1.66, 1.74, k(t, i, f, lin)), 0, .45);
    puerta(t, { detalle: ['p10-placa'], tinta: 1, brillo: k(t, i + .55, f), extra: () => { const X = mix(800, 735, u) + m.dx * .6, Y = mix(1250, 700, u) + m.dy * .6, o = { s: .42, r: -6 + m.dr }; D('s:llave', X + 14, Y + 12, { ...o, a: .45, f: 'blur(3px)' }); D('llave', X, Y, o); D('mano-llave', X, Y, o); } }); },
  (t, i, f) => { // 13 · Vibra tu teléfono: aviso de la cámara de tu entrada
    const v = E.VIBRA, vb = (t > v && t < v + .42) || (t > v + .6 && t < v + 1.0) ? Math.sin(t * 190) * 4 : 0, luz = k(t, v, v + .12);
    camara(t, 540, 960, 1.04, 0, .5); x.save(); x.filter = 'blur(12px)'; capa(.5, () => D('p10')); x.restore(); relleno('#081012', .5, 'multiply');
    const m = mano(doce(t), .9), X = 480 + m.dx + vb, Y = 860 + m.dy, r = -5 + m.dr;
    D('tel-aviso', X, Y, { s: .9, r }); if (luz < 1) enPantalla(X, Y, .9, r, () => { x.fillStyle = `rgba(4,8,8,${1 - luz})`; x.fillRect(-280, -500, 560, 1000); });
    D('tu-sostiene', X + 270, Y + 690, { s: 1.8, r: -20 });
    foco(X, Y, 900, `rgba(170,230,200,${.14 * luz})`, 'rgba(170,230,200,0)', 'screen'); foco(480, 880, 1150, 'rgba(255,255,255,1)', 'rgba(26,38,40,1)', 'multiply', 1, 420); tono(1.2, .95); },
  (t, i, f) => { // 14 · La cámara de tu entrada muestra… (abres el aviso; la imagen empieza a cargar)
    const tq = E.TOQUE, ab = t >= tq + .08, m = mano(doce(t), .6), s = mix(1.28, 1.34, k(t, i, f, lin)), X = 520 + m.dx, Y = 860 + m.dy, r = -3;
    relleno('#060B0C'); x.save(); x.filter = 'blur(16px)'; capa(.4, () => D('p10')); x.restore(); relleno('#060B0C', .6);
    if (!ab) D('tel-aviso', X, Y, { s, r });
    else { enPantalla(X, Y, s, r, () => x.drawImage(camaraCasa(t, { z: 1, X: 520, Y: 980 }, { carga: mix(.04, .72, k(t, tq + .2, f, lin)) }), -280, -500, 560, 1000)); D('tel-app', X, Y, { s, r }); D('tel-marco', X, Y, { s, r }); }
    const e = k(t, i + .02, tq, sale) - .55 * k(t, tq + .1, tq + .55, sale); D('tu-toca', X + 152 + (1 - e) * 120, Y - 50 * s + 207 + (1 - e) * 700, { s: 1.3, r: -25 });
    foco(X, Y, 1000, 'rgba(170,230,200,.12)', 'rgba(170,230,200,0)', 'screen'); foco(520, 860, 1250, 'rgba(255,255,255,1)', 'rgba(24,36,38,1)', 'multiply', 1, 520); },
  (t, i, f) => { // 15 · …a alguien con tu uniforme: de espaldas, frente a tu puerta
    const tq = ocho(t); verCamara(t, { z: mix(1.0, 1.08, k(tq, i, f, lin)), X: 520, Y: 980 }, { carga: mix(.82, 1, k(t, i, i + .3, lin)) }); },
  (t, i, f) => { // 16 · Escuchas tu propia voz: la figura inclina la cabeza, siempre de espaldas
    const tq = ocho(t); verCamara(t, { z: mix(1.45, 1.55, k(tq, i, f, lin)), X: 490, Y: 960, cabeza: INCLINA * k(tq, i + .15, f - .1) }, { pix: 2 }); },
  (t, i, f) => { // 17 · «Ya llegué», por el altavoz. La figura, totalmente quieta
    const tq = ocho(t); verCamara(t, { z: mix(2.45, 2.55, k(tq, i, f, lin)), X: 485, Y: 830, cabeza: INCLINA }, { pix: 3, audio: [E.ECO_VOZ, 1.05] }); },
  (t, i, f) => { // 18 · Y desde dentro, alguien abre
    const tq = ocho(t), mz = k(tq, E.MANILLA_CASA, E.MANILLA_CASA + .45) * (1 - k(tq, E.ABRE + .3, E.ABRE + .8)), ab = .8 * k(tq, E.ABRE, f + .1, q => q ** 1.4);
    verCamara(t, { z: mix(1.75, 1.85, k(tq, i, f, lin)), X: 600, Y: 760, cabeza: INCLINA, manilla: mz, abre: ab, entra: .45 * k(tq, f - .6, f + .6, lin) }, { pix: 2 }); },
  (t, i, f) => { // 19 · Entra y la puerta se cierra (el golpe). La placa «4B» de tu casa, con tinta fresca
    const P = E.PORTAZO;
    if (t < P) { const tq = Math.floor(t * 12) / 12, en = mix(.22, 1, k(tq, i, P - .22, lin)), ab = .8 * (1 - k(tq, i + .15, P, q => q ** 2.2)), m = mano(doce(t), .7), X = 540 + m.dx, Y = 880 + m.dy, s = .92, r = -4 + m.dr;
      relleno('#060B0C'); x.save(); x.filter = 'blur(14px)'; D('p10'); x.restore(); relleno('#060B0C', .55);
      enPantalla(X, Y, s, r, () => x.drawImage(camaraCasa(t, { z: 1.05, X: 540, Y: 940, cabeza: INCLINA, abre: ab, entra: en }), -280, -500, 560, 1000)); D('tel-app', X, Y, { s, r }); D('tel-marco', X, Y, { s, r }); D('tu-sostiene', X + 275, Y + 700, { s: 1.85, r: -20 });
      foco(X, Y, 1000, 'rgba(170,230,200,.13)', 'rgba(170,230,200,0)', 'screen'); foco(540, 880, 1200, 'rgba(255,255,255,1)', 'rgba(24,36,38,1)', 'multiply', 1, 480); return; }
    const v = golpe(t, P, 22, 11), s = mix(3.05, 3.3, k(t, P, f - .3, sale));
    relleno('#0B1210'); x.save(); x.translate(540 + v, LOOP + v * .4); x.rotate(-6 * Math.PI / 180); x.scale(s, s); D('casa-placa'); brillar(x, 'casa-brillo', 0, 0, 230, k(t, P + .35, f - .15)); x.restore();
    foco(540, 560, 1150, GL(.13 * neon(t)), GL(0), 'screen'); foco(540, 820, 1250, 'rgba(255,255,255,1)', 'rgba(20,32,34,1)', 'multiply', 1, 240); tono(1.3, .93); },
];

import { x, E, W, H, D, capa, camara, cam, mano, foco, relleno, tono, lim, mix, k, sale, entra, lin, suave, doce, onda, golpe, papel } from '../../estilo/cine.js';
export const opciones = { siluetas: ['copista'] };

// ---------- Lo que comparten los planos ----------
// La sala está en coordenadas del mundo (1080×1920 desde tu silla). Monitor m: marco 200×200; pantalla 176×132 a (+12, +16).
const MON = m => [350 + ((m - 1) % 3) * 220, [260, 470, 760][Math.floor((m - 1) / 3)]];
const FEEDS = { 1: ['pasillo', 1], 2: ['entrada', 1], 3: ['escalera', 1], 4: ['parking', 1], 5: ['almacen', 1], 6: ['muelle', 1], 8: ['pasillo', -1], 9: ['parking', -1] };
const S7 = 176 / 1440, S1 = 1.8, ZFIN = S1 / S7;                          // la siete a pantalla completa (plano 1) = la siete del mundo × ZFIN
const TODAS = { 1: -99, 2: -99, 3: -99, 4: -99, 5: -99, 6: -99, 8: -99, 9: -99 };
const OSCURO = 'rgba(22,30,52,1)';

/** Imagen de la cámara siete (1440×1080) con su esquina en (X,Y) y escala s. cctv 0: la escena real, sin la cámara. */
function feed(t, { X, Y, s, hora = '03:00:05', puerta = 'a', manos = 1, figura = 0, caida = 1, rueda = 0, zoom = 1, zx = 720, zy = 540, cctv = 1, osd = 0, letra = 120, paso = 7, borroso = 0 } = {}) {
  x.save(); x.translate(X, Y); x.scale(s, s); x.beginPath(); x.rect(0, 0, 1440, 1080); x.clip();
  if (borroso) x.filter = `blur(${borroso}px)`;
  x.save(); x.translate(zx, zy); x.scale(zoom, zoom); x.translate(-zx, -zy);
  D(puerta === 'a' ? 'cenital' : 'cenital-c', 0, 0);
  if (figura) { x.save(); x.globalAlpha = .5 * figura; x.fillStyle = '#05070A'; x.beginPath(); x.ellipse(1095, 610, 120, 34, 0, 0, 7); x.fill(); x.restore(); D('sombra', 1080, 600, { s: .56, a: figura }); }
  if (manos) {
    const u = caida, ls = mix(1.05, .5, u), lx = mix(380, mix(528, 519, rueda), u), ly = mix(800, mix(372, 400, rueda), u), lr = mix(-40, 20 + 16 * Math.sin(rueda * 10) * (1 - rueda), u);
    D('linterna', lx, ly, { s: ls, r: lr });
    const hs = mix(1.02, .62, u);
    D('tu-tendida', mix(520, 650, u), mix(820, 520, u), { s: hs, sx: -1, r: mix(-6, 9, u) });
    D('tu-tendida', mix(960, 795, u), mix(800, 505, u), { s: hs, r: mix(24, -11, u) });
    if (u >= 1) { const a = lr * Math.PI / 180, ex = lx + Math.cos(a) * 75, ey = ly + Math.sin(a) * 75; x.save(); x.globalCompositeOperation = 'screen'; x.translate(ex, ey); x.rotate(a); const g = x.createLinearGradient(0, 0, 560, 0); g.addColorStop(0, 'rgba(225,238,255,.34)'); g.addColorStop(1, 'rgba(225,238,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(0, -20); x.lineTo(600, -190); x.lineTo(600, 190); x.lineTo(0, 20); x.fill(); x.restore(); }
  }
  x.restore(); x.filter = 'none';
  if (cctv) {
    x.globalCompositeOperation = 'saturation'; x.fillStyle = '#808080'; x.fillRect(0, 0, 1440, 1080);
    x.globalCompositeOperation = 'color'; x.globalAlpha = .6; x.fillStyle = '#7FB4FF'; x.fillRect(0, 0, 1440, 1080);
    x.globalCompositeOperation = 'screen'; x.globalAlpha = 1; x.fillStyle = 'rgba(46,68,104,.32)'; x.fillRect(0, 0, 1440, 1080);
    x.globalCompositeOperation = 'source-over'; x.fillStyle = 'rgba(2,4,10,.26)'; for (let y = 0; y < 1080; y += paso) x.fillRect(0, y, 1440, paso * .42);
    const yb = ((t * 150) % 1400) - 200, gb = x.createLinearGradient(0, yb, 0, yb + 200); gb.addColorStop(0, 'rgba(170,200,255,0)'); gb.addColorStop(.5, 'rgba(170,200,255,.07)'); gb.addColorStop(1, 'rgba(170,200,255,0)'); x.fillStyle = gb; x.fillRect(0, yb, 1440, 200);
    x.save(); x.globalCompositeOperation = 'multiply'; const v = x.createRadialGradient(720, 540, 380, 720, 540, 900); v.addColorStop(0, '#FFFFFF'); v.addColorStop(1, '#3A4660'); x.fillStyle = v; x.fillRect(0, 0, 1440, 1080); x.restore();
    if (osd) { x.save(); x.globalAlpha = osd; x.font = `${letra}px "VT323"`; x.fillStyle = '#E8F0FF'; x.fillText('CAM 07', 54, 24 + letra * .8); x.fillText(hora, 54, 24 + letra * 1.6); x.textAlign = 'right'; x.fillText('REC', 1390, 24 + letra * .8); x.beginPath(); x.arc(1390 - x.measureText('REC').width - letra * .3, 24 + letra * .55, letra * .16, 0, 7); x.fill(); x.restore(); }
  }
  x.restore();
}
/** El rótulo de la cámara cuando la siete llena el cuadro (plano 1 y final del 18). */
function osdPantalla(hora, a = 1) {
  if (a <= 0) return; x.save(); x.globalAlpha = a; x.font = '78px "VT323"'; x.fillStyle = '#E8F0FF'; x.shadowColor = 'rgba(127,180,255,.9)'; x.shadowBlur = 14;
  x.fillText('CAM 07', 96, 374); x.fillText(hora, 96, 450); x.textAlign = 'right'; x.fillText('REC', 900, 374); x.beginPath(); x.arc(900 - x.measureText('REC').width - 28, 350, 13, 0, 7); x.fill(); x.restore();
}
/** Las nueve pantallas. apaga: segundo en que se apaga cada una. siete: opciones de feed() para la cámara siete. */
function pantallas(t, apaga, siete) {
  for (let m = 1; m <= 9; m++) {
    const [bx, by] = MON(m), sx = bx + 12, sy = by + 16;
    x.save(); x.beginPath(); x.rect(sx, sy, 176, 132); x.clip();
    if (m === 7) { feed(t, { X: sx, Y: sy, s: S7, osd: 1, paso: 30, ...siete }); x.restore(); continue; }
    const d = t - (apaga[m] ?? 1e9), [n, f] = FEEDS[m];
    if (d < .14) {
      x.save(); x.translate(sx + 88, sy + 66); if (d > 0) { x.scale(1, 1 - .97 * k(d, 0, .14, entra)); x.filter = `brightness(${1 + 1.4 * k(d, 0, .14)})`; }
      D('cam-' + n, 0, 0, { s: .44, sx: f }); x.restore();
      x.fillStyle = 'rgba(0,0,0,.25)'; for (let y = sy; y < sy + 132; y += 4) x.fillRect(sx, y, 176, 1.8);
      x.fillStyle = 'rgba(170,200,255,.07)'; x.fillRect(sx, sy + ((t * 40 + m * 37) % 172) - 20, 176, 18);
    } else {
      x.fillStyle = '#020409'; x.fillRect(sx, sy, 176, 132);
      if (d < .36) { const w = 176 * (1 - k(d, .14, .36)); x.fillStyle = `rgba(210,228,255,${.9 * (1 - k(d, .22, .36))})`; x.fillRect(sx + 88 - w / 2, sy + 64, w, 4); }
    }
    x.fillStyle = 'rgba(150,180,240,.06)'; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + 70, sy); x.lineTo(sx + 20, sy + 132); x.lineTo(sx, sy + 132); x.fill();
    x.restore();
  }
}
/** La sala desde tu silla. fino: recortes de más densidad. medio: lo que va sobre el escritorio (en el mundo). luces: 0 apaga toda la luz añadida. */
function cuarto(t, { hora = '0259', puerta = 0, apaga = {}, siete = {}, fino = [], medio, luces = 1 } = {}) {
  const off = [1, 2, 3, 4, 5, 6, 8, 9].reduce((s, m) => s + k(t, apaga[m] ?? 1e9, (apaga[m] ?? 1e9) + .3), 0) / 8;
  relleno('#03050A');
  capa(1, y => {
    D('sala', 0, 0); for (const n of fino) D(n, 0, 0); D('hoja-' + puerta, 0, 0);
    D('reloj-' + hora, 368, 694, { s: .27 }); D('lista', 350, 955, { s: .31 });
    pantallas(t, apaga, siete);
    if (medio) medio(y);
    foco(680, 600, 1150, `rgba(127,180,255,${.17 * (1 - off) * luces})`, 'rgba(127,180,255,0)', 'screen', 1, 0, y);
    foco(450, 930, 430, `rgba(127,180,255,${.2 * luces})`, 'rgba(127,180,255,0)', 'screen', 1, 0, y);
    foco(620, 1230, 640, `rgba(127,180,255,${.11 * (1 - off) * luces})`, 'rgba(127,180,255,0)', 'screen', 1, 0, y);   // el escritorio, bajo los monitores
    foco(mix(640, 450, off), mix(720, 900, off), mix(1500, 900, off), 'rgba(255,255,255,1)', `rgba(${Math.round(mix(70, 22, off))},${Math.round(mix(82, 28, off))},${Math.round(mix(112, 46, off))},1)`, 'multiply', luces, mix(420, 160, off), y);
  });
}
/** Fondo de los primeros planos de la lista: la repisa y los monitores, desenfocados, en la misma posición que en la sala. */
function fondoLista(X, Y, s, cx, cy, { solo7 = 0, blur = 11 } = {}) {
  relleno('#04070D'); const Sw = s / .31, wx = 350 + .31 * X, wy = 955 + .31 * Y;
  x.save(); x.translate(cx, cy); x.scale(Sw, Sw); x.translate(-wx, -wy); x.filter = `blur(${blur}px)`;
  D('sala-m', 0, 0); D('reloj-' + (solo7 ? '0300' : '0259'), 368, 694, { s: .27 });
  for (let m = 1; m <= 9; m++) { if (solo7 && m !== 7) continue; const [bx, by] = MON(m); x.fillStyle = m === 7 ? '#7CA2E2' : '#4E6DAA'; x.fillRect(bx + 12, by + 16, 176, 132); }
  x.restore();
  return [cx + (450 - wx) * Sw, cy + (842 - wy) * Sw];                     // dónde queda la siete en pantalla
}
const papelOscuro = 'rgba(24,32,54,1)';

export const PLANOS = [
  (t, i, f) => { // 1 · La siete: tus manos en el suelo, 03:00:05
    const s = S1 * mix(1, 1.06, k(t, i, f, lin));
    feed(t, { X: 540 - 720 * s, Y: 960 - 540 * s, s, rueda: k(t, i, i + 1.6, sale) });
    osdPantalla('03:00:05'); tono(1.15, .96); },
  (t, i, f) => { // 2 · Tus manos de verdad, vivas. 03:00:00
    const u = k(t, i, f), fr = doce(t), b = Math.sin(fr * 2.3), toca = [i + .2, i + .6, i + 1.7, i + 2.1].some(q => t >= q && t < q + .2);
    camara(t, 470, mix(1010, 995, u), mix(1.52, 1.6, u));
    cuarto(t, { hora: '0300', apaga: TODAS, siete: { hora: '03:00:05', figura: 1, borroso: 4 }, fino: ['sala-m'],
      medio: () => { D('radio', 232, 1282, { s: .62, r: -6 }); D('linterna', 600, 1262, { s: .6, r: 4 }); } });
    capa(1.3, () => { D('tu-relajada', 320 + onda(fr, 1) * 4, 1360 + b * 6, { s: 1.02, sx: -1, r: 14 + onda(fr * .7, 3) }); D(toca ? 'tu-toca' : 'tu-relajada', 640 - onda(fr, 2) * 4, 1372 - b * 5, { s: 1.02, r: -12 }); });
    foco(520, 760, 1250, 'rgba(255,255,255,1)', OSCURO, 'multiply', 1, 360); tono(1.25, .94); },
  (t, i, f) => { // 3 · Un minuto antes: la sala. Dejas la radio y la linterna
    const u = k(t, i, f), [g1, g2] = E.DEJA, a = k(t, i + .02, g1, sale), b = k(t, i + .15, g2, sale), sl = k(t, g2 + .45, g2 + 1.2, entra), fr = doce(t), m = mano(fr, 1.2);
    camara(t, 540, mix(958, 972, u), mix(1.0, 1.05, u));
    cuarto(t, { hora: '0259', siete: { hora: '02:59:05', puerta: 'c', manos: 0 },
      medio: () => {
        const ry = t < g1 ? mix(2120, 1282, a) + m.dy : 1282, ly = t < g2 ? mix(2150, 1265, b) - m.dy : 1265;
        D('radio', 232, ry, { s: .62, r: -6 }); D('linterna', 880, ly, { s: .6, r: 4 });
        D('tu-sostiene', 258 + m.dx, (t < g1 ? ry : 1282) + 230 + 760 * sl, { s: 1.0, sx: -1, r: 14 });
        D('tu-sostiene', 902 - m.dx, (t < g2 ? ly : 1265) + 220 + 780 * sl, { s: 1.0, r: -12 }); } });
    foco(560, 900, 1400, 'rgba(255,255,255,1)', OSCURO, 'multiply', 1, 520); tono(1.22, .95); },
  (t, i, f) => { // 4 · La lista, pegada bajo la siete
    const u = k(t, i, f, lin), s = mix(1.1, 1.17, u), [mx, my] = fondoLista(440, 393, s, 505, 870);
    papel(t, 'lista', 440, 393, s, { r: mix(-1.5, -.6, u), cx: 505, cy: 870, fondo: () => {}, oscuro: papelOscuro });
    foco(mx, my, 900, 'rgba(127,180,255,.22)', 'rgba(127,180,255,0)', 'screen'); tono(1.18, .96); },
  (t, i, f) => { // 5 · Uno. Tu dedo recorre la regla (tinta mate)
    const u = k(t, E.DEDO, E.DEDO + 2.1, q => q < .5 ? 2 * q * q : 1 - 2 * (1 - q) ** 2), s = mix(1.62, 1.7, k(t, i, f, lin)), fr = doce(t), [mx, my] = fondoLista(380, 205, s, 505, 760);
    papel(t, 'lista', 380, 205, s, { r: -2, cx: 505, cy: 760, fondo: () => {}, oscuro: papelOscuro,
      extra: () => D('tu-toca', mix(210, 600, u) + onda(fr * 2, 5) * 2, 376 + onda(fr * 3, 2) * 3, { s: .7, r: -8 }) });
    foco(mx, my, 900, 'rgba(127,180,255,.2)', 'rgba(127,180,255,0)', 'screen'); tono(1.18, .96); },
  (t, i, f) => { // 6 · Dos. Los monitores: el almacén, vacío
    const u = k(t, i, f);
    camara(t, mix(655, 688, u), mix(568, 558, u), mix(2.45, 2.62, u));
    cuarto(t, { hora: '0259', fino: ['sala-m'], siete: { hora: '02:59:16', puerta: 'c', manos: 0 } });
    foco(540, 900, 1100, 'rgba(255,255,255,1)', OSCURO, 'multiply', 1, 380); tono(1.2, .96); },
  (t, i, f) => { // 7 · Tres. La regla 3: la tinta brilla con la luz azul
    const s = mix(1.5, 1.58, k(t, i, f, lin)), [mx, my] = fondoLista(430, 578, s, 505, 900);
    papel(t, 'lista', 430, 578, s, { r: 1, cx: 505, cy: 900, fondo: () => {}, oscuro: papelOscuro, mascara: 'brillo3', brillo: mix(-.2, 1.15, k(t, i + .35, i + 1.95)) });
    foco(mx, my, 1000, 'rgba(127,180,255,.24)', 'rgba(127,180,255,0)', 'screen'); tono(1.2, .96); },
  (t, i, f) => { // 8 · La mirada va a la puerta de servicio
    const u = k(t, i + .06, i + 1.3, q => 1 - (1 - q) ** 2.4);
    camara(t, mix(470, 172, u), mix(1040, 790, u), mix(1.95, 1.72, u), 0, 1);
    cuarto(t, { hora: '0259', fino: ['sala-m', 'sala-p'], siete: { hora: '02:59:22', puerta: 'c', manos: 0 } });
    capa(1, y => foco(160, 780, 520, 'rgba(127,180,255,.14)', 'rgba(127,180,255,0)', 'screen', k(t, i + .6, i + 1.6), 0, y));
    foco(540, 900, 1150, 'rgba(255,255,255,1)', OSCURO, 'multiply', 1, 360); tono(1.2, .95); },
  (t, i, f) => { // 9 · Se apagan, de dos en dos. La siete, no
    camara(t, 680, 690, mix(1.2, 1.27, k(t, i, f)));
    cuarto(t, { hora: '0259b', apaga: E.APAGA, siete: { hora: '02:59:36', puerta: 'c', manos: 0 }, medio: () => { D('radio', 232, 1282, { s: .62, r: -6 }); D('linterna', 880, 1265, { s: .6, r: 4 }); } });
    tono(1.22, .95); },
  (t, i, f) => { // 10 · Todos, menos uno: la siete ilumina la lista
    const u = k(t, i, f);
    camara(t, 482, mix(1058, 1046, u), mix(1.88, 2.0, u));
    cuarto(t, { hora: '0259b', apaga: TODAS, fino: ['sala-m'], siete: { hora: '02:59:40', puerta: 'c', manos: 0, borroso: 7 } });
    capa(1, y => { const g = y.createLinearGradient(0, 900, 0, 1200); g.addColorStop(0, 'rgba(127,180,255,.3)'); g.addColorStop(1, 'rgba(127,180,255,0)'); y.save(); y.globalCompositeOperation = 'screen'; y.fillStyle = g; y.beginPath(); y.moveTo(362, 910); y.lineTo(538, 910); y.lineTo(660, 1200); y.lineTo(260, 1200); y.fill(); y.restore(); });
    foco(520, 940, 1000, 'rgba(255,255,255,1)', 'rgba(14,18,32,1)', 'multiply', 1, 300); tono(1.28, .94); },
  (t, i, f) => { // 11 · Obedeces: desbloqueas el cerrojo (no abres)
    const c = E.CERROJO, u = k(t, c - .32, c, q => q * q), v = golpe(t, c, 7, 10), fr = doce(t), m = mano(fr, 1.3), d = -150 * u, ent = k(t, i, i + .32, sale), kx = 600 + d, ky = 805;
    camara(t, mix(602, 590, k(t, i, f)), 905, mix(1.25, 1.31, k(t, i, f)));
    relleno('#05080F');
    capa(1, () => { D('puerta-frente', 0, 0); D('pestillo', 520 + d + v, 840); D('cerrojo-guias', 0, 0); });
    capa(1.12, () => D('tu-toca', kx + 172 + (1 - ent) * 300 + m.dx * .5, ky + 164 + (1 - ent) * 360 + m.dy * .5, { s: 1.2, r: -35 }));
    D('linterna', 352 + m.dx, 1327 + m.dy, { s: 1.05, r: -58 }); D('tu-sostiene', 280 + m.dx, 1520 + m.dy, { s: 1.25, sx: -1, r: 24 });   // la otra mano, con la linterna encendida
    foco(560 + m.dx, 860 + m.dy, 520, 'rgba(215,230,255,.34)', 'rgba(215,230,255,0)', 'screen');
    foco(560, 880, 1100, 'rgba(255,255,255,1)', 'rgba(12,16,30,1)', 'multiply', 1, 260); tono(1.25, .95); },
  (t, i, f) => { // 12 · Vuelves al escritorio. Al fondo, la puerta se entreabre
    const u = k(t, i, i + .5, sale), n = Math.min(5, Math.floor(k(t, E.PUERTA, E.PUERTA_FIN, lin) * 6)), dj = k(t, i + .05, E.DEJA2, sale), sl = k(t, E.DEJA2 + .3, E.DEJA2 + 1.1, entra), fr = doce(t), m = mano(fr, 1);
    camara(t, mix(385, 360, u), mix(895, 960, u), mix(1.5, 1.42, u));
    cuarto(t, { hora: '0259c', apaga: TODAS, puerta: n, fino: ['sala-p'], siete: { hora: '02:59:57', manos: 0, borroso: 3 },
      medio: () => { D('radio', 232, 1282, { s: .62, r: -6 }); const ly = mix(1640, 1262, dj); D('linterna', 600, ly, { s: .6, r: 4 }); D('tu-sostiene', 622 - m.dx, ly + 220 + 820 * sl, { s: 1.0, r: -12 }); } });
    capa(1, y => foco(160, 800, 520, 'rgba(127,180,255,.36)', 'rgba(127,180,255,0)', 'screen', 1, 0, y));
    foco(420, 860, 1150, 'rgba(255,255,255,1)', OSCURO, 'multiply', 1, 340); tono(1.24, .94); },
  (t, i, f) => { // 13 · Miras la siete: la sala desde arriba
    const u = k(t, E.MIRA, E.MIRA + 1.35, q => 1 - (1 - q) ** 2.2), fr = doce(t);
    camara(t, mix(470, 450, u), mix(1390, 900, u), mix(1.72, 2.2, u), 0, 1);
    cuarto(t, { hora: '0300', apaga: TODAS, puerta: 'ab', fino: ['sala-m'], siete: { hora: '03:00:05', figura: 1, paso: 7 },
      medio: () => { D('radio', 232, 1282, { s: .62, r: -6 }); D('linterna', 600, 1262, { s: .6, r: 4 }); D('tu-relajada', 330, 1700 + onda(fr) * 3, { s: 1.05, sx: -1, r: 12 }); D('tu-relajada', 640, 1712 - onda(fr, 2) * 3, { s: 1.05, r: -10 }); } });
    foco(540, 860, 1150, 'rgba(255,255,255,1)', OSCURO, 'multiply', 1, 330); tono(1.24, .95); },
  (t, i, f) => { // 14 · Eres tú. 03:00:00 en el reloj, 03:00:05 en la siete
    const u = k(t, i, f), zz = k(t, E.ZOOM, E.ZOOM + 1.1, sale);
    camara(t, 450, 850, mix(3.85, 4.0, u), 0, .7);
    cuarto(t, { hora: '0300', apaga: TODAS, puerta: 'ab', fino: ['sala-m'], siete: { hora: '03:00:05', figura: 1, zoom: mix(1, 1.75, zz), zx: 700, zy: 480, letra: 120, paso: 7 } });
    foco(540, 860, 1050, 'rgba(255,255,255,1)', 'rgba(16,20,36,1)', 'multiply', 1, 360); tono(1.24, .95); },
  (t, i, f) => { // 15 · La puerta ya está abierta. Una sombra detrás de ti
    const u = k(t, i, f), sh = k(t, i + .1, i + 2.8, lin), al = k(t, i + .2, i + 1.7, sale), fr = doce(t), m = mano(fr, 1.6);
    camara(t, 172, mix(806, 790, u), mix(2.0, 2.12, u));
    cuarto(t, { hora: '0300', apaga: TODAS, puerta: 'ab', fino: ['sala-p'], siete: { hora: '03:00:05', figura: 1 } });
    capa(1, y => { foco(10, 760, 640, 'rgba(127,180,255,.3)', 'rgba(127,180,255,0)', 'screen', 1, 0, y);
      y.save(); y.globalCompositeOperation = 'multiply'; D('sombra', mix(-20, 30, sh), mix(1380, 1300, sh), { s: mix(1.15, 1.42, sh), a: mix(.35, .72, sh), f: 'blur(6px)' }); y.restore(); });
    // Tus manos, en pantalla: una se estira hacia la puerta; la otra tiembla con la linterna
    D('tu-toca', mix(780, 600, al) + m.dx * .4, mix(1660, 1260, al) + m.dy * .4, { s: 1.0, r: mix(-20, -40, al) });
    D('linterna', 204 + m.dx, 1552 + m.dy, { s: 1.0, r: -50 + m.dr * 5 }); D('tu-sostiene', 130 + m.dx, 1700 + m.dy, { s: 1.0, sx: -1, r: 30 });
    foco(170, 800, 1000, 'rgba(255,255,255,1)', 'rgba(12,16,30,1)', 'multiply', 1, 280); tono(1.26, .94); },
  (t, i, f) => { // 16 · Cinco segundos después: caen la linterna y tus manos. El golpe. Negro
    const g = E.GOLPE; if (t >= E.NEGRO) { relleno('#000000'); return; }
    const u = t >= g ? 1 : k(doce(t), i + .02, g, entra), v = golpe(t, g, 24, 10), s = S1 * mix(1.03, 1, k(t, i, g));
    feed(t, { X: 540 - 720 * s + v, Y: 960 - 540 * s + v * .6, s, cctv: 0, caida: u, rueda: k(t, g + .06, g + 1.5, sale) });
    foco(700, 560, 1050, 'rgba(255,255,255,1)', 'rgba(16,22,38,1)', 'multiply', 1, 300);
    relleno('#E9F2FF', t < g ? 0 : .3 * Math.exp(-(t - g) * 18), 'screen'); tono(1.2, .95); },
  (t, i, f) => { // 17 · La lista otra vez. Una mano con tinta recoge el bolígrafo
    const u = k(t, i + .25, i + 2.0, sale), up = k(t, E.TOMA, E.TOMA + 1.2), s = mix(1.2, 1.26, k(t, i, f, lin)), [mx, my] = fondoLista(440, 560, s, 505, 840, { solo7: 1 }), fr = doce(t), w = onda(fr * 2, 4) * 3;
    papel(t, 'lista', 440, 560, s, { r: -1, cx: 505, cy: 840, fondo: () => {}, oscuro: 'rgba(12,16,30,1)',
      extra: () => { const bx = 470 - 40 * up, by = 830 - 170 * up;
        D('capu', 700, 846, { r: 92 }); D('boli', bx, by, { r: 90 - 22 * up });
        D('s:copista', mix(1260, bx + 300, u) + 14, by + 54 + w + 10, { s: .78, r: -76 - 10 * up, a: .4, f: 'blur(8px)' });
        D('copista', mix(1260, bx + 300, u), by + 54 + w, { s: .78, r: -76 - 10 * up }); } });
    foco(mx, my, 1100, 'rgba(127,180,255,.26)', 'rgba(127,180,255,0)', 'screen'); foco(560, 1150, 430, 'rgba(127,180,255,.14)', 'rgba(127,180,255,0)', 'screen'); tono(1.28, .93); },
  (t, i, f) => { // 18 · Lo tapa. La siete sigue encendida: volvemos a la primera imagen
    const zu = k(t, i + .45, f - .03, suave), Z = Math.exp(mix(Math.log(2.3), Math.log(ZFIN), zu)), tp = E.TAPA, c = k(t, tp - .2, tp, entra), v = golpe(t, tp, 3, 14), fr = doce(t);
    const ox = (450 - 560) * 2.3 * (1 - zu), oy = (842 - 1000) * 2.3 * (1 - zu);   // la siete llega al centro sin derivar
    camara(t, 450 - ox / Z, 842 - oy / Z, Z, 0, 1 - zu);
    cuarto(t, { hora: '0300', apaga: TODAS, puerta: 'ab', fino: ['sala-m'], luces: 1 - zu, siete: { hora: '03:00:05', osd: 1 - k(zu, .3, .7), paso: 7 },
      medio: () => { const px = 738 - 18 * c + v, py = 1080; D('capu', 667, 1083, { s: .5, r: 90 }); D('boli', px, py, { s: .5, r: 90 }); D('copista', px + 150, py + 26 + onda(fr * 2) * 1.5, { s: .42, r: -78 }); } });
    foco(540, 900, 1100, 'rgba(255,255,255,1)', OSCURO, 'multiply', 1 - zu, 360);
    osdPantalla('03:00:05', k(zu, .72, 1)); tono(1.15, .96); },
];

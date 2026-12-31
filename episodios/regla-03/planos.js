import { x, c, I, E, TINTA, D, capa, camara, cam, mano, foco, relleno, tono, papel, mix, k, sale, entra, lin, doce, onda, azar, golpe } from '../../estilo/cine.js';
export const opciones = { siluetas: ['mano-negra'] };

// ---------- Lo que de verdad comparten los planos ----------
// Medidas de placas.mjs: ventana de la cabina, pantalla de la sala, reloj y punto de la regla 2
const LUZ = '127,180,255', WX = 360, WY = 470, WW = 480, WH = 380, SX = 90, SY = 330, SW = 900, SH = SW * 608 / 1080, RX = 690, RY = 345, PX = 586, PY = 402;
const VX = 600, VY = 660, VS = .46;                                   // la sala, vista a través de la ventana
/** La realidad se detiene al pulsar pausa; la película no. */
const ahora = t => Math.min(t, E.CONGELA);
/** Segundos del reloj de la cabina. Entre la taza de la película y la tuya pasan diez segundos (el corte los elide). */
const segReal = t => { const q = ahora(t); return q < E.P5 ? -10 + Math.floor(q - E.TAZA1 + 1e-6) : Math.floor(q - E.TAZA2 + 1e-6); };
/** El reloj de la película va diez segundos adelantado, y no se detiene. */
const segPeli = t => (t < E.P5 ? -10 + Math.floor(t - E.TAZA1 + 1e-6) : Math.floor(t - E.TAZA2 + 1e-6)) + 10;
const luzPeli = t => .9 + .08 * onda(t * 3.2, 3);

function agujas(cx, cy, R, seg, tiembla = 0) { // 7:10 y el segundero
  const v = d => [Math.sin(d * Math.PI / 180), -Math.cos(d * Math.PI / 180)], s = seg * 6 + tiembla;
  x.save(); x.lineCap = 'round'; x.strokeStyle = TINTA; x.fillStyle = TINTA;
  for (const [d, a, b, w] of [[(7 + 10 / 60) * 30, -.12, .5, .085], [60 + seg * .1, -.12, .74, .055], [s, -.26, .86, .024]]) { const [X, Y] = v(d); x.lineWidth = R * w; x.beginPath(); x.moveTo(cx + X * R * a, cy + Y * R * a); x.lineTo(cx + X * R * b, cy + Y * R * b); x.stroke(); }
  const [X, Y] = v(s); x.beginPath(); x.arc(cx - X * R * .2, cy - Y * R * .2, R * .05, 0, 7); x.fill(); x.beginPath(); x.arc(cx, cy, R * .07, 0, 7); x.fill(); x.restore();
}
/** Ojos de la sombra: redondos, sin brillo. No parpadean. */
function ojos(X, Y, s, sx = 1, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.lineWidth = 2.4 * s; x.strokeStyle = TINTA; for (const d of [-13, 13]) { x.fillStyle = '#D8E4F5'; x.beginPath(); x.arc(X + d * s * sx, Y, 7.5 * s, 0, 7); x.fill(); x.stroke(); x.fillStyle = TINTA; x.beginPath(); x.arc(X + d * s * sx, Y, 2.6 * s, 0, 7); x.fill(); } x.restore(); }
/** Polvo en el aire: queda suspendido cuando se detiene la realidad. */
function polvo(t, n, sem, X0, Y0, w, h, a, gr = 1) { const q = ahora(t), z = azar(sem); x.save(); x.globalCompositeOperation = 'screen'; for (let i = 0; i < n; i++) { const vx = 5 + z() * 16, vy = 3 + z() * 9, X = X0 + (((z() * w + q * vx + Math.sin(q * (.5 + z()) + i) * 10) % w) + w) % w, Y = Y0 + (((z() * h - q * vy) % h) + h) % h, R = (1.4 + z() * 3.6) * gr; x.fillStyle = `rgba(222,236,255,${a * (.3 + z() * .7)})`; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); } x.restore(); }
/** Recorta con un trazo hecho a la profundidad p de la cámara; lo de dentro se dibuja con capa(). Llamar tras x.save(). */
function recorte(p, fn) { const z = 1 + (cam.z - 1) * p; x.translate(540, 960); x.rotate((cam.r || 0) * Math.PI / 180); x.scale(z, z); x.translate(-540 - (cam.x - 540) * p, -960 - (cam.y - 960) * p); x.beginPath(); fn(x); x.clip(); x.setTransform(1, 0, 0, 1, 0, 0); }
const poli = P => { x.beginPath(); P.forEach(([X, Y], i) => i ? x.lineTo(X, Y) : x.moveTo(X, Y)); x.closePath(); };

/** La película proyectada en el rectángulo (X0,Y0,Wd): monocromo azul, lámpara que respira, rayas y motas de la copia. */
function peli(t, X0, Y0, Wd, { fx = 540, fy = 304, fz = 1, escena } = {}) {
  const Hd = Wd * 608 / 1080, s = Wd / 1080, z = azar(Math.floor(t * 12) + 7);
  x.save(); x.beginPath(); x.rect(X0, Y0, Wd, Hd); x.clip(); x.fillStyle = '#0E1526'; x.fillRect(X0, Y0, Wd, Hd);
  x.save(); x.translate(X0 + Wd / 2, Y0 + Hd / 2); x.scale(s * fz, s * fz); x.translate(-fx, -fy); D('peli-fondo'); if (escena) escena(); x.restore();
  x.globalCompositeOperation = 'color'; x.fillStyle = 'rgba(127,180,255,.62)'; x.fillRect(X0, Y0, Wd, Hd);
  x.globalCompositeOperation = 'screen'; x.fillStyle = `rgba(160,196,255,${.1 + .03 * onda(t * 7, 2)})`; x.fillRect(X0, Y0, Wd, Hd);
  x.globalCompositeOperation = 'source-over'; x.lineWidth = 2.2 * s; x.strokeStyle = 'rgba(225,238,255,.2)';
  for (let n = 0; n < 2; n++) { const X = X0 + z() * Wd, on = z() < .55, d = (z() - .5) * 8 * s; if (on) { x.beginPath(); x.moveTo(X, Y0); x.lineTo(X + d, Y0 + Hd); x.stroke(); } }
  x.fillStyle = 'rgba(4,6,12,.55)'; for (let n = 0; n < 3; n++) { const X = X0 + z() * Wd, Y = Y0 + z() * Hd, R = (2 + z() * 5) * s, on = z() < .45; if (on) { x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); } }
  const g = x.createRadialGradient(X0 + Wd / 2, Y0 + Hd / 2, Hd * .25, X0 + Wd / 2, Y0 + Hd / 2, Wd * .6); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); x.fillStyle = g; x.fillRect(X0, Y0, Wd, Hd);
  x.restore();
}
// Lo que hay dentro de la película (coordenadas de la película, 1080 × 608)
function relojPeli(t) { D('reloj', 880, 215, { s: .62 }); agujas(880, 215, 76 * .62, segPeli(t)); }
const botonPeli = () => foco(724, 350, 24, 'rgba(215,232,255,.9)', 'rgba(215,232,255,0)', 'screen');
function dePie(t, taza) { relojPeli(t); botonPeli(); if (taza) D('taza', 930, 372, { s: .5 }); D('tu-espalda', 560, 700, { s: .95 }); }
/** La misma caída, en la película y en la cabina: se arrastra, vuelca por el borde y cae. */
function tazaCae(t, G, X, Y, s) { const q = Math.max(0, t - G - .22), u = k(t, G, G + .3, entra); if (q > .7) return; D('taza', X + (24 * k(t, G - 1.6, G, lin) + 62 * u + 150 * q) * s, Y - 14 * u * s + 5200 * q * q * s, { s, r: 92 * u + 240 * q }); }

/** La sala desde la cabina, en sus coordenadas: butacas, pantalla con la película, haz del proyector. */
function salaMundo(t, { escena, fx, fy, fz, fig, haz = 1 } = {}) {
  D('sala'); peli(t, SX, SY, SW, { escena, fx, fy, fz });
  foco(540, 1080, 1250, `rgba(${LUZ},${.26 * luzPeli(t)})`, `rgba(${LUZ},0)`, 'screen', 1, 160);
  if (fig) fig();
  if (haz) { const P = [[380, -240], [SX, SY], [SX, SY + SH], [SX + SW, SY + SH], [SX + SW, SY]];
    x.save(); poli(P); x.rect(SX, SY, SW, SH); x.clip('evenodd'); const g = x.createLinearGradient(380, -240, 540, 520); g.addColorStop(0, `rgba(205,225,255,${.2 * haz * luzPeli(t)})`); g.addColorStop(1, `rgba(${LUZ},${.04 * haz})`);
    x.globalCompositeOperation = 'screen'; x.fillStyle = g; x.fillRect(-300, -400, 1700, 1400); x.globalCompositeOperation = 'source-over'; polvo(t, 80, 17, -60, -100, 1200, 940, .5 * haz); x.restore(); }
}
/** La cabina en general: la sala por la ventana, el haz, el proyector, el reloj, la mesa. */
function cabina(t, { escena, fx, fy, fz } = {}) {
  relleno('#070A12'); const q = ahora(t), L = luzPeli(t);
  x.save(); recorte(.96, y => y.rect(WX, WY, WW, WH)); capa(.96, () => { x.save(); x.translate(VX, VY); x.scale(VS, VS); x.translate(-540, -700); salaMundo(t, { escena, fx, fy, fz, haz: 0 }); x.restore(); }); x.restore();
  capa(1, () => { D('cabina'); D('reloj', RX, RY); agujas(RX, RY, 76, segReal(t));
    const Y = y => VY + (y - 700) * VS, X = v => VX + (v - 540) * VS, P = [[388, 752], [X(SX), Y(SY)], [X(SX + SW), Y(SY)], [X(SX + SW), Y(SY + SH)], [388, 784]];
    x.save(); poli(P); x.rect(X(SX), Y(SY), SW * VS, SH * VS); x.clip('evenodd'); const g = x.createRadialGradient(388, 768, 10, 388, 768, 520); g.addColorStop(0, `rgba(215,232,255,${.34 * L})`); g.addColorStop(1, `rgba(${LUZ},.05)`); x.globalCompositeOperation = 'screen'; x.fillStyle = g; x.fillRect(WX - 40, WY - 40, WW + 80, WH + 80); x.globalCompositeOperation = 'source-over'; polvo(t, 34, 5, 380, 470, 460, 330, .55); x.restore(); });
  capa(1.06, () => { D('proyector'); D('bobina', 118, 590, { s: .92, r: -q * 75 }); D('bobina', 262, 640, { s: .66, r: -q * 104 }); });
  capa(1.18, () => { D('mesa'); D('consola'); if (t < E.TAZA2) D('taza', 840, 1188, { s: .62 }); if (t < E.CONGELA) foco(640, 1118, 64, 'rgba(205,225,255,.75)', 'rgba(205,225,255,0)', 'screen'); });
  capa(1, () => foco(VX, VY, 1000, `rgba(${LUZ},${.2 * L})`, `rgba(${LUZ},0)`, 'screen', 1, 60));
  foco(580, 820, 1200, 'rgba(255,255,255,1)', 'rgba(18,24,40,1)', 'multiply', 1, 320); tono(1.28, .94);
}
/** 1 y final del 19 · La pantalla: tu cuerpo inmóvil y la sombra detrás, mirándote. */
function muerte(t, u) {
  camara(t, 540, 760, mix(1.42, 1.5, u), 0, .35); relleno('#05070C');
  capa(1, () => salaMundo(t, { escena: () => { relojPeli(t); botonPeli(); D('tu-caido', 470, 560, { s: .8 }); D('sombra', 700, 492, { s: .74, sx: .86 }); ojos(700, 492 - 418 * .74, .74, .86); } }));
  foco(540, 700, 1150, 'rgba(255,255,255,1)', 'rgba(16,22,36,1)', 'multiply', 1, 330); tono(1.3, .95);
}
function gota(g) { if (g <= 0) return; x.strokeStyle = '#05070A'; x.lineWidth = 3.4; x.lineCap = 'round'; x.beginPath(); x.moveTo(PX, PY + 3); x.lineTo(PX + .5, PY + 5 + g * 24); x.stroke(); x.fillStyle = '#05070A'; x.beginPath(); x.arc(PX + .5, PY + 6 + g * 24, 2.9, 0, 7); x.fill(); x.fillStyle = '#DCE8EC'; x.beginPath(); x.arc(PX - .4, PY + 5 + g * 24, .8, 0, 7); x.fill(); }
const fondoNota = () => { relleno('#0B1220'); x.save(); x.filter = 'blur(12px)'; x.translate(540 - 150 * 2.8, 800 - 400 * 2.8); x.scale(2.8, 2.8); D('cabina'); x.restore(); };

export const PLANOS = [
  (t, i, f) => muerte(t, k(t, i, f, lin)), // 1 · Acabas de verte morir
  (t, i) => { // 2 · Tus manos: todavía se mueven
    relleno('#070A12'); camara(t, 540, 960, 1.04, 0, .8);
    capa(.8, () => { x.save(); x.translate(540, 820); x.scale(1.5, 1.5); x.translate(-600, -1000); D('cabina'); D('reloj', RX, RY); D('mesa'); D('consola'); x.restore(); });
    x.save(); x.filter = 'blur(18px)'; x.drawImage(c, 0, 0); x.restore();
    foco(600, 380, 1300, `rgba(${LUZ},${.3 * luzPeli(t)})`, `rgba(${LUZ},0)`, 'screen');
    const f = doce(t), u = k(f, i, i + .35, sale), m = mano(f, 1.2), n = Math.floor((f - i - .5) * 3.4), cierra = f > i + .5;
    capa(1.1, () => { D(cierra && n % 2 === 0 ? 'tu-relajada' : 'tu-palma', 330 + m.dx, mix(2150, 1120, u) + m.dy, { s: 1.3, sx: -1, r: 12 }); D(cierra && n % 2 === 1 ? 'tu-relajada' : 'tu-palma', 760 - m.dx, mix(2220, 1150, u) - m.dy * .8, { s: 1.3, r: -12 }); });
    foco(540, 900, 1250, 'rgba(255,255,255,1)', 'rgba(16,22,36,1)', 'multiply', 1, 300); tono(1.3, .94); },
  (t, i, f) => { const u = k(t, i, f, lin); camara(t, mix(548, 566, u), mix(930, 900, u), mix(1.0, 1.07, u), 0, .9); cabina(t, { escena: () => dePie(t, 1) }); }, // 3 · La cabina y la sala vacía
  (t, i, f) => { const u = k(t, i, f, lin); camara(t, mix(616, 624, u), mix(596, 584, u), mix(1.95, 2.05, u), 0, .8); cabina(t, { escena: () => { relojPeli(t); botonPeli(); tazaCae(t, E.TAZA1, 930, 372, .5); }, fx: 860, fy: 268, fz: 2.5 }); }, // 4 · En la película cae una taza; el reloj de la película, diez segundos por delante
  (t, i, f) => { // 5 · Diez segundos después cae la tuya, igual. El reloj de la cabina llega al mismo segundo
    const u = k(t, i, f, lin), TX = 760; camara(t, 540, mix(990, 960, u), mix(1.0, 1.06, u), 0, .9); relleno('#090D18');
    capa(.75, () => { x.save(); x.translate(380 - RX * 2.2, 560 - RY * 2.2); x.scale(2.2, 2.2); foco(VX, 640, 300, `rgba(${LUZ},.55)`, `rgba(${LUZ},0)`, 'screen'); D('cabina'); D('reloj', RX, RY); agujas(RX, RY, 76, segReal(t)); x.restore(); });
    capa(1.05, () => { x.save(); x.lineJoin = 'round'; x.fillStyle = '#060910'; x.fillRect(TX, 1150, 700, 900); x.strokeStyle = TINTA; x.lineWidth = 8;
      for (const [P, col] of [[[[-80, 1150], [TX, 1150], [TX, 1232], [-80, 1232]], '#25324F'], [[[-80, 1232], [TX, 1232], [TX, 2010], [-80, 2010]], '#111829'], [[[TX, 1150], [TX + 30, 1172], [TX + 30, 2010], [TX, 2010]], '#0A0F1B']]) { poli(P); x.fillStyle = col; x.fill(); x.stroke(); }
      x.strokeStyle = 'rgba(160,195,255,.5)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-80, 1154); x.lineTo(TX - 4, 1154); x.stroke(); x.restore(); tazaCae(t, E.TAZA2, TX - 150, 1194, 1.5); });
    foco(60, 1050, 1100, `rgba(${LUZ},${.26 * luzPeli(t)})`, `rgba(${LUZ},0)`, 'screen'); foco(520, 820, 1150, 'rgba(255,255,255,1)', 'rgba(14,20,34,1)', 'multiply', 1, 300); tono(1.3, .94); },
  (t, i, f) => { // 6 · Hay tres reglas: la lista, pegada junto al proyector
    const u = k(t, i, f, sale), q = ahora(t), A = .82 / .26, ax = 291 - 40 * A, ay = 553 - 300 * A; camara(t, mix(520, 556, u), mix(860, 836, u), mix(1.06, 1.12, u), 0, .9); relleno('#0B1220');
    capa(.75, () => { x.save(); x.filter = 'blur(6px)'; x.translate(ax, ay); x.scale(A, A); D('cabina'); x.restore(); });
    capa(1, () => D('nota', 250, 520, { s: .82, r: -2 }));
    capa(1.2, () => { x.save(); x.filter = 'blur(5px)'; x.translate(ax, ay); x.scale(A, A); D('proyector'); D('bobina', 118, 590, { s: .92, r: -q * 75 }); D('bobina', 262, 640, { s: .66, r: -q * 104 }); x.restore(); });
    relleno('#B4C8EA', .32, 'multiply'); foco(600, 300, 1200, `rgba(${LUZ},.18)`, `rgba(${LUZ},0)`, 'screen'); foco(560, 820, 1100, 'rgba(255,255,255,1)', 'rgba(14,20,34,1)', 'multiply', 1, 330); tono(1.28, .95); },
  (t, i, f) => { // 7 · La puerta de la sala, cerrada. Detrás, la función
    const u = k(t, i, f, lin), L = luzPeli(t * 1.3 + 2); camara(t, 540, mix(960, 920, u), mix(1.16, 1.26, u), 0, .8); relleno('#090D18');
    capa(1, () => { D('puerta-sala'); foco(540, 690, 92, `rgba(${LUZ},${.7 * L})`, `rgba(${LUZ},0)`, 'screen', 1, 30); foco(540, 1450, 430, `rgba(${LUZ},${.32 * L})`, `rgba(${LUZ},0)`, 'screen'); });
    foco(540, 880, 1150, 'rgba(255,255,255,1)', 'rgba(12,16,28,1)', 'multiply', 1, 300); tono(1.3, .93); },
  (t, i, f) => { // 8 · La regla 2: la tinta brilla, húmeda. Lejos, un capuchón
    const B = i + 2.45, o = { mascara: 'brillo2', fondo: fondoNota, oscuro: 'rgba(22,30,48,1)' };
    if (t < B) papel(t, 'nota', 421, 350, mix(1.22, 1.3, k(t, i, B, lin)), { ...o, r: -1.5, cx: 520, cy: 760, brillo: mix(-.2, 1.15, k(t, i + .75, i + 2.1)) });
    else papel(t, 'nota', 395, 395, mix(1.82, 1.95, k(t, B, f, lin)), { ...o, r: 1, cx: 520, cy: 800, brillo: mix(-.3, 1.2, k(t, B + .4, B + 1.8)), detalles: [{ n: 'nota-macro', x: 160, y: 280, desde: 1.7 }], extra: () => gota(k(t, B + .9, f, lin) * .9) });
    relleno('#B4C8EA', .4, 'multiply'); tono(1.25, .95); },
  (t, i, f) => { // 9 · El interruptor, junto a la entrada de la cabina: tu mano se acerca y no lo toca
    const d = doce(t), u = k(d, i + .12, i + 1.0, sale), v = k(d, i + 3.25, i + 3.95, entra), m = mano(d, 1.1);
    camara(t, 560, mix(930, 910, k(t, i, f, lin)), 1.1, 0, .8); relleno('#090D18');
    capa(1, () => D('pared-luz')); relleno('#7FB4FF', .3, 'color');
    capa(1.12, () => D('tu-toca', 700 + m.dx, mix(2150, 1300, u) + 950 * v + m.dy, { s: 1.35, r: -10 }));
    foco(900, 500, 1300, `rgba(${LUZ},${.22 * luzPeli(t)})`, `rgba(${LUZ},0)`, 'screen'); foco(600, 900, 1150, 'rgba(255,255,255,1)', 'rgba(12,16,28,1)', 'multiply', 1, 280); tono(1.3, .93); },
  (t, i, f) => { // 10 · Ahora apareces tú: la película te muestra de espaldas, en la cabina
    const u = k(t, i, f, sale); camara(t, 540, mix(700, 650, u), mix(1.12, 1.3, u), 0, .9); relleno('#05070C');
    capa(1, () => salaMundo(t, { escena: () => dePie(t, 0) }));
    foco(540, 760, 1150, 'rgba(255,255,255,1)', 'rgba(16,22,36,1)', 'multiply', 1, 330); tono(1.3, .95); },
  (t, i, f) => { // 11 · En la película: una sombra te alcanza y caes
    const Wd = 3000, d = doce(t), a = k(d, i + .05, i + 1.55, q => 1 - (1 - q) ** 1.8), C = E.CAES, cae = k(d, C - .04, C + .36, entra);
    relleno('#020306'); camara(t, 540, 960, mix(1.0, 1.06, k(t, i, f, lin)), 0, .4);
    capa(1, () => peli(t, 540 - Wd / 2, 960 - Wd * 304 / 1080, Wd, { escena: () => { relojPeli(t); botonPeli();
      D('tu-espalda', 610 - 60 * cae, 640 + 330 * cae, { s: .7, r: -30 * cae });
      D(a > .85 ? 'sombra-alcanza' : 'sombra-camina', mix(250, 410, a), 690, { s: .9, sx: .86 }); } }));
    tono(1.3, .95); },
  (t, i, f) => { // 12 · Pulsas pausa
    const p = E.PULSA, d = doce(t), u = k(d, i, p, q => q * q * (3 - 2 * q)), hun = k(t, p, p + .05) - .6 * k(t, p + .08, p + .3);
    camara(t, 560, 960, mix(1.42, 1.5, k(t, i, f, lin)), 0, .7); relleno('#05070C');
    capa(1, () => { D('consola-cerca'); D('boton-luz', 560, 980, { s: 1 - .03 * hun }); foco(560, 980, 330, `rgba(190,215,255,${.3 + .1 * hun})`, 'rgba(190,215,255,0)', 'screen', 1, 120); });
    capa(1.1, () => D('tu-toca', mix(760, 661, u), mix(1820, 1290, u) + 12 * hun, { s: 1.5, r: -8 }));
    foco(560, 960, 1100, 'rgba(255,255,255,1)', 'rgba(12,16,28,1)', 'multiply', 1, 300); tono(1.3, .93); },
  (t, i, f) => { // 13 · El reloj se detiene; el polvo queda suspendido; el botón pierde su luz
    const C = E.CONGELA, tr = t > C ? Math.sin((t - C) * 60) * 2.4 * Math.exp(-(t - C) * 7) : 0, S = 3.3;
    camara(t, 540, 900, mix(1.0, 1.05, k(t, i, f, lin)), 0, t < C ? .6 : 0); relleno('#0B1220');
    capa(.6, () => { x.save(); x.filter = 'blur(10px)'; x.translate(540 - RX * S, 820 - RY * S); x.scale(S, S); D('cabina'); x.restore(); });
    capa(1, () => { D('reloj', 540, 820, { s: S }); agujas(540, 820, 76 * S, segReal(t), tr); });
    capa(1.1, () => { x.save(); poli([[-120, 420], [1200, 120], [1200, 640], [-120, 1080]]); x.clip(); x.globalCompositeOperation = 'screen'; x.fillStyle = `rgba(${LUZ},${.13 * luzPeli(t)})`; x.fillRect(-200, 0, 1500, 1200); x.globalCompositeOperation = 'source-over'; polvo(t, 60, 23, -120, 100, 1320, 1000, .85, 2.2); x.restore(); });
    foco(230, 1560, 300, `rgba(190,215,255,${.6 * (1 - k(t, C, C + .45))})`, 'rgba(190,215,255,0)', 'screen', 1, 30);
    foco(540, 820, 1100, 'rgba(255,255,255,1)', 'rgba(14,20,34,1)', 'multiply', 1, 300); tono(1.3, .94); },
  (t, i, f) => { // 14 · No puedes moverte: tu mano, congelada sobre el botón apagado. Solo cambia la luz de la película
    const u = k(t, i, f, lin); camara(t, 600, mix(1010, 990, u), mix(1.06, 1.14, u), mix(-6, -8, u), 0); relleno('#05070C');
    capa(1, () => D('consola-cerca')); capa(1.1, () => D('tu-toca', 661, 1290, { s: 1.5, r: -8 }));
    foco(760, 260, 1400, `rgba(${LUZ},${.24 * luzPeli(t * 1.7)})`, `rgba(${LUZ},0)`, 'screen');
    foco(600, 980, 1150, 'rgba(255,255,255,1)', 'rgba(12,16,28,1)', 'multiply', 1, 260); tono(1.32, .92); },
  (t, i, f) => { // 15 · Pero la película sigue: en la sala quieta, solo se mueve la sombra
    const d = doce(t), u = k(d, i - .4, f + .8, lin), pie = Math.floor(d * 2.4) % 2; camara(t, 540, 940, 1.0, 0, 0); relleno('#05070C');
    capa(1, () => salaMundo(t, { escena: () => { relojPeli(t); botonPeli(); D('tu-caido', 470, 560, { s: .8 }); D(pie ? 'sombra-camina' : 'sombra', mix(860, 600, u), 492, { s: .74, sx: -.86 }); } }));
    foco(540, 760, 1200, 'rgba(255,255,255,1)', 'rgba(14,20,32,1)', 'multiply', 1, 360); tono(1.3, .94); },
  (t, i, f) => { // 16 · La sombra gira hacia ti
    const G = E.GIRA, g = k(doce(t), G - .1, G + .45), Wd = 1920 * 1080 / 608, s = .74, sx = .86 * Math.max(.3, Math.abs(Math.cos(g * Math.PI)));
    relleno('#020306'); camara(t, 540, 960, mix(1.0, 1.07, k(t, i, f, lin)), 0, .3);
    capa(1, () => peli(t, 540 - Wd / 2, 0, Wd, { fx: 600, escena: () => { D('tu-caido', 470, 560, { s: .8 }); D('sombra', 600, 492, { s, sx }); ojos(600 + 18 * (1 - g) * s, 492 - 418 * s, s, sx / .86, k(g, .5, .85)); } }));
    tono(1.3, .95); },
  (t, i, f) => { // 17 · Algo empuja la pantalla desde dentro y la atraviesa (el único golpe fuerte)
    const G = E.GOLPE, u = k(t, i + .05, G, q => q ** 1.5), b = k(t, G, f, sale), v = golpe(t, G, 16, 9), BX = 566, BY = 930;
    camara(t, 540 + v, 600, mix(1.55, 1.68, k(t, i, f, lin)), 0, .4); relleno('#05070C');
    capa(1, () => salaMundo(t, { escena: () => { relojPeli(t); D('tu-caido', 470, 560, { s: .8 }); if (t < G) { D('sombra', 560, 492, { s: .74, sx: .86 }); ojos(560, 492 - 418 * .74, .74, .86); } }, haz: .7 }));
    if (t < G) { const R = mix(50, 220, u); x.save(); x.globalCompositeOperation = 'multiply'; D('s:mano-negra', BX, BY + 130, { s: .5 + .35 * u, a: .55 * u, f: 'blur(9px)' });
      let g = x.createRadialGradient(BX + R * .3, BY + R * .35, R * .1, BX, BY, R * 1.3); g.addColorStop(0, 'rgba(40,52,84,1)'); g.addColorStop(.6, 'rgba(150,170,210,1)'); g.addColorStop(1, 'rgba(255,255,255,1)'); x.fillStyle = g; x.fillRect(BX - R * 1.5, BY - R * 1.5, R * 3, R * 3);
      x.strokeStyle = `rgba(30,40,70,${.6 * u})`; x.lineWidth = 4; for (let n = 0; n < 9; n++) { const a = n * .7 + .3; x.beginPath(); x.moveTo(BX + Math.cos(a) * R * .55, BY + Math.sin(a) * R * .55); x.lineTo(BX + Math.cos(a) * R * 1.35, BY + Math.sin(a) * R * 1.35); x.stroke(); }
      x.globalCompositeOperation = 'screen'; g = x.createRadialGradient(BX - R * .35, BY - R * .4, 0, BX - R * .35, BY - R * .4, R * .7); g.addColorStop(0, `rgba(220,235,255,${.35 * u})`); g.addColorStop(1, 'rgba(220,235,255,0)'); x.fillStyle = g; x.fillRect(BX - R * 1.5, BY - R * 1.5, R * 3, R * 3); x.restore(); }
    else { const R = 150 + 70 * b; x.save(); x.fillStyle = '#020306'; x.beginPath(); for (let n = 0; n < 14; n++) { const a = n / 14 * 6.283, q = R * (.7 + .5 * azar(n + 40)()); x.lineTo(BX + Math.cos(a) * q, BY + Math.sin(a) * q * .9); } x.closePath(); x.fill(); x.strokeStyle = 'rgba(200,220,255,.55)'; x.lineWidth = 5; x.stroke(); x.restore();
      D('mano-negra', BX, BY + mix(40, 120, b), { s: mix(.8, 1.6, b), r: mix(6, -4, b) }); }
    relleno('#DDEBFF', t < G ? 0 : .3 * Math.exp(-(t - G) * 16), 'screen'); tono(1.3, .95); },
  (t, i, f) => { // 18 · La sala, congelada. La sombra sube por el pasillo, sin correr
    const B = E.PAUSASTE2, dos = t >= B, d = doce(t), pose = E.PASOS.filter(q => q <= t).length % 2 ? 'sombra-camina' : 'sombra'; let Y, s;
    if (!dos) { const u = k(d, i, B, lin); camara(t, 540, 900, 1.12, 0, 0); Y = mix(985, 1040, u); s = mix(.52, .6, u); }
    else { const u = k(d, B, f, lin); camara(t, 540, mix(1150, 1165, u), 1.5, 0, 0); Y = mix(1215, 1250, u); s = mix(.8, .86, u); }
    relleno('#05070C');
    capa(1, () => salaMundo(t, { escena: () => { relojPeli(t); botonPeli(); D('tu-caido', 470, 560, { s: .8 }); }, fig: () => { D(pose, 540, Y, { s, sx: .86 }); ojos(540, Y - 418 * s, s, .86); } }));
    foco(540, dos ? 900 : 1000, 1200, 'rgba(255,255,255,1)', 'rgba(12,16,28,1)', 'multiply', 1, 300); tono(1.32, .94); },
  (t, i, f) => { // 19 · Una mano negra, de dedos manchados de tinta, se posa en tu hombro. Clic. Y otra vez la pantalla
    if (t >= E.CORTE) return muerte(t - E.CORTE, 0);
    const a = k(doce(t), E.MANO, E.POSA, q => 1 - (1 - q) ** 2.4), cl = t > E.CLIC && t < E.CLIC + .12 ? 1 : 0;
    camara(t, 600, 1000, 1.1, -5, 0); relleno('#05070C');
    capa(1, () => D('consola-cerca')); capa(1.1, () => D('tu-toca', 661, 1290, { s: 1.5, r: -8 }));
    foco(760, 240, 1400, `rgba(${LUZ},${.22 * luzPeli(t)})`, `rgba(${LUZ},0)`, 'screen');
    capa(1.3, () => { const X = mix(-260, 150, a), Y = mix(250, 700, a) + cl * 6; D('hombro', 160, 0);
      x.save(); x.globalCompositeOperation = 'multiply'; D('s:mano-negra', X + 80, Y + 70, { s: 1.5, r: 145, a: .5 * a, f: 'blur(14px)' }); x.restore();
      foco(X + 230, Y + 300, 460, `rgba(${LUZ},${.3 * a})`, `rgba(${LUZ},0)`, 'screen');   // la luz de la pantalla, detrás: la recorta
      D('mano-negra', X, Y, { s: 1.45, r: 145, f: 'brightness(1.5)' }); });
    foco(560, 980, 1150, 'rgba(255,255,255,1)', 'rgba(10,14,24,1)', 'multiply', 1, 240); tono(1.32, .92); },
];

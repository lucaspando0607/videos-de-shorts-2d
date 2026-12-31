import { x, E, D, cam, capa, camara, mano, foco, relleno, tono, mix, k, sale, entra, lin, suave, rebote, doce, onda, golpe, pestaneo, brazo } from '../../estilo/cine.js';
// Mente: un baño claro de madrugada. La única luz de color es la bombilla lila sobre el espejo.
// «Tú» eres solo manos y la pantalla que se oscurece al parpadear. Mientras te imita, el reflejo tiene las pupilas sin brillo (cab-ref);
// cuando te controla, ojos de imitación (cab-copia), sin parpadeo. El doble, ya en tu cuerpo, es humano: brillo en los ojos y parpadea.
export const opciones = { claro: true };
const LILA = a => `rgba(201,182,228,${a})`;
const CRISTAL = [170, 290, 740, 820], CUELLO = 798, OJOS = 626, HORIZONTE = 736;   // en el espejo, el reflejo: cuello en (540, 798), ojos a 626. Desde dentro, los ojos del doble van al horizonte

/** La misma transformación que capa(p), aplicada a x (para recortar al cristal). */
const trans = p => { x.translate(540, 960); x.rotate((cam.r || 0) * Math.PI / 180); const z = 1 + (cam.z - 1) * p; x.scale(z, z); x.translate(-540 - (cam.x - 540) * p, -960 - (cam.y - 960) * p); };
/** El reflejo o el doble, de busto, con el cuello en (X,Y). r: inclinación de la cabeza · sx: giro (1 de frente, ~0 de canto). */
function busto(X, Y, s, cab, { r = 0, sx = 1, piernas = 'bajo' } = {}) { D('torso', X, Y, { s, sx }); if (piernas) D(piernas, X, Y, { s, sx }); D('cab-' + cab, X, Y, { s, r, sx }); }
/** Brillos del cristal: dos franjas diagonales. */
function brillos(y, X0 = 170, Y0 = 290, Y1 = 1110, a = 1) { y.save(); y.globalCompositeOperation = 'screen'; y.fillStyle = `rgba(255,255,255,${.09 * a})`; for (const [p, w] of [[X0 + 40, 250], [X0 + 360, 70]]) { y.beginPath(); y.moveTo(p, Y0); y.lineTo(p + w, Y0); y.lineTo(p + w - 320, Y1); y.lineTo(p - 320, Y1); y.fill(); } y.restore(); }
/** El grifo gotea: la gota se forma en el caño (540, 1392), cae al lavabo y deja un anillo. Coordenadas de la pared. */
function gotas(t, y) {
  y.save(); y.strokeStyle = '#0B1014'; y.lineWidth = 3; y.fillStyle = '#ECE6F5';
  for (const g of E.GOTAS) { const d = t - g;
    if (d > -.6 && d < 0) { const q = 1 + d / .6; y.beginPath(); y.ellipse(540, 1396 + 5 * q, 4 + 4 * q, 5 + 7 * q, 0, 0, 7); y.fill(); y.stroke(); }
    else if (d >= 0 && d < .25) { y.beginPath(); y.ellipse(540, 1404 + 180 * (d / .25) ** 2, 7, 11, 0, 0, 7); y.fill(); y.stroke(); }
    else if (d >= .25 && d < .6) { const q = (d - .25) / .35; y.strokeStyle = `rgba(11,16,20,${.55 * (1 - q)})`; y.beginPath(); y.ellipse(540, 1586, 22 + 70 * q, 7 + 18 * q, 0, 0, 7); y.stroke(); } }
  y.restore();
}
/** Desde donde estás tú: el espejo (la sala a tu espalda y el reflejo, en fig), la pared y el lavabo. cerca: tus manos, en coordenadas de pantalla. */
function espejo(t, { fig, cerca } = {}) {
  relleno('#DAD3DE');
  x.save(); trans(1); x.beginPath(); x.rect(...CRISTAL); x.clip(); x.setTransform(1, 0, 0, 1, 0, 0);
  capa(.8, () => D('sala', 540, 770, { s: .62, ox: 600, oy: 960 }));
  relleno('#B3A6C6', .2, 'multiply');                                    // lo reflejado, un punto más apagado
  if (fig) capa(.92, fig);
  capa(1, y => { foco(540, 300, 720, LILA(.42), LILA(0), 'screen', 1, 0, y); brillos(y); });
  x.restore();
  capa(1, y => { D('pared'); gotas(t, y); });
  if (cerca) cerca();
  foco(540, 190, 1000, LILA(.3), LILA(0), 'screen'); foco(540, 860, 1350, 'rgba(255,255,255,1)', 'rgba(146,134,168,1)', 'multiply', 1, 380);
}
/** Desde dentro del cristal: el baño, el doble en fig, la encimera abajo y el velo del vidrio. vib: el vidrio tiembla con tus golpes. */
function dentro(t, { fig, cerca, lavabo = 1, vib = 0, borroso = 0 } = {}) {
  relleno('#D7D0DC'); if (borroso) x.filter = `blur(${borroso}px)`;
  capa(.85, y => { y.translate(vib, vib * .4); D('sala'); });
  if (fig) capa(.95, y => { y.translate(vib, vib * .4); fig(y); });
  x.filter = 'none';
  if (lavabo) capa(1.1, () => D('lavabo-dentro'));
  relleno('#C9B6E4', .16, 'multiply'); brillos(x, 120, -60, 2000, 1.2); foco(540, -120, 1300, LILA(.34), LILA(0), 'screen');
  if (cerca) cerca();
  foco(540, 900, 1300, 'rgba(255,255,255,1)', 'rgba(118,106,140,1)', 'multiply', 1, 360);
}
/** Primerísimo plano de los ojos (en el centro, a la altura cy). Mismo encuadre en el plano 1 y el 18. */
function primerisimo(t, cab, s, { cy = 760, temblor = .5 } = {}) {
  const m = mano(t, temblor); relleno('#CFC7D5');
  x.save(); x.filter = 'blur(12px)'; D('sala', 540, 960, { s: 1.5, ox: 600, oy: 900 }); x.restore();
  x.save(); x.translate(540 + m.dx, cy + m.dy); x.rotate(m.dr * Math.PI / 180); x.scale(s, s); D('torso', 0, 172); D('cab-' + cab, 0, 172); D('ojos-' + cab, 0, 172); x.restore();
  foco(540, -160, 1300, LILA(.34), LILA(0), 'screen'); foco(540, cy, 1150, 'rgba(255,255,255,1)', 'rgba(118,106,138,1)', 'multiply', 1, 430); brillos(x, 60, -60, 2000, .8);
}
/** Tu parpadeo: 0 abierto, 1 cerrado. La pantalla se cierra desde arriba y desde abajo. */
const cierre = (t, b, d = .26) => { const q = 1 - Math.abs((t - b - d / 2) / (d / 2)); return q <= 0 ? 0 : Math.min(1, q * 1.3); };
function parpado(u) {
  if (u <= 0) return; const h = 1130 * u, c = 150 * u; x.save();
  for (const [col, e] of [['rgba(28,23,36,.35)', 70], ['#1C1724', 0]]) { x.fillStyle = col;
    x.beginPath(); x.moveTo(-20, -20); x.lineTo(1100, -20); x.lineTo(1100, h - c + e); x.quadraticCurveTo(540, h + c + e, -20, h - c + e); x.fill();
    x.beginPath(); x.moveTo(-20, 1940); x.lineTo(1100, 1940); x.lineTo(1100, 1920 - h + c - e); x.quadraticCurveTo(540, 1920 - h - c - e, -20, 1920 - h + c - e); x.fill(); }
  x.restore();
}

export const PLANOS = [
  (t, i, f) => { // 1 · Los ojos del reflejo: parpadeas tú y, medio segundo después, él
    primerisimo(t, pestaneo(t, [E.REF1]) ? 'ref-c' : 'ref', mix(7.4, 7.8, k(t, i, f, lin)));
    parpado(cierre(t, E.TU1)); tono(1.1, .98); },
  (t, i, f) => { // 2 · Levantas una mano; el reflejo la levanta medio segundo después
    const q = doce(t), u = k(q, E.SUBE, E.SUBE + .6, sale), v = k(q, E.SUBE + .5, E.SUBE + 1.1, sale), m = mano(q, 1.2);
    camara(t, 540, mix(790, 810, k(t, i, f, lin)), mix(1.02, 1.07, k(t, i, f, lin)), 0, .8);
    espejo(t, { fig: () => { busto(540, CUELLO, 1, 'ref'); D('tu-palma', 730, mix(1560, 1010, v), { s: .8, r: 5 }); },
      cerca: () => D('tu-dorso', 890 + m.dx, mix(2450, 1580, u) + m.dy, { s: 1.3, r: -7 }) });
    tono(1.1, .98); },
  (t, i, f) => { // 3 · Cierras el puño; él también, con menos retraso
    const d = .22, q = doce(t), yo = q >= E.PUNO, el = q >= E.PUNO + d, m = mano(q, 1.1), g1 = golpe(q, E.PUNO, 8), g2 = golpe(q, E.PUNO + d, 5);
    camara(t, mix(700, 690, k(t, i, f, lin)), mix(1030, 1010, k(t, i, f, lin)), mix(1.62, 1.72, k(t, i, f, lin)), 0, .7);
    espejo(t, { fig: () => { busto(540, CUELLO, 1, 'ref'); D(el ? 'tu-puno' : 'tu-palma', 730, 1010 + g2, { s: .8, r: 5 }); },
      cerca: () => D(yo ? 'tu-puno' : 'tu-dorso', 860 + m.dx, 1760 + m.dy + g1, { s: 1.6, r: -8 }) });
    tono(1.1, .98); },
  (t, i, f) => { // 4 · Abres y cierras los dedos: cada vez tarda menos, hasta ir a la vez
    const q = doce(t), R = [.14, .06, 0], cerrado = d => E.DEDOS.some((g, n) => q >= g + d[n] && q < g + .3 + d[n]), m = mano(q, 1);
    camara(t, 610, mix(840, 825, k(t, i, f, lin)), mix(1.5, 1.6, k(t, i, f, lin)), 0, .5);
    espejo(t, { fig: () => { busto(540, CUELLO, 1, 'ref'); D(cerrado(R) ? 'tu-puno' : 'tu-palma', 730, 1010, { s: .8, r: 5 }); },
      cerca: () => D(cerrado([0, 0, 0]) ? 'tu-puno' : 'tu-dorso', 940 + m.dx, 1830 + m.dy, { s: 1.75, r: -10, f: 'blur(5px)' }) });
    tono(1.1, .98); },
  (t, i, f) => { // 5 · Bajas las manos al lavabo… y una del reflejo empieza a subir sola
    const q = doce(t), u = k(q, E.BAJAS, E.BAJAS + .8, sale), sola = k(q, E.SOLA, E.SOLA + 1.3, sale), m = mano(q, .8);
    camara(t, 540, mix(1290, 1310, k(t, i, f, lin)), mix(1.2, 1.26, k(t, i, f, lin)), 0, .6);
    espejo(t, { fig: () => { busto(540, CUELLO, 1, 'ref'); D('tu-relajada', 350, mix(1050, 1250, u), { s: .8, sx: -1, r: -6 }); D('tu-relajada', 730, mix(1050, 1250, u) - 190 * sola, { s: .8, r: mix(6, 2, sola) }); },
      cerca: () => { D('tu-relajada', 240 + m.dx, mix(1480, 1770, u) + m.dy, { s: 1.35, sx: -1, r: 12 }); D('tu-relajada', 840 + m.dx, mix(1480, 1770, u) + m.dy, { s: 1.35, r: -12 }); } });
    tono(1.1, .98); },
  (t, i, f) => { // 6 · Esta vez se mueve él primero: levanta el índice… y tu mano lo sigue
    const C = E.CORTE6, q = doce(t), sube = k(q, i, i + .8, sale), dedo = q >= E.INDICE + .45;
    const suya = () => D(dedo ? 'tu-senala' : 'tu-relajada', 730, mix(1060, 990, sube), { s: .8, r: 5 });
    if (t < C) { camara(t, mix(655, 665, k(t, i, C, lin)), mix(905, 890, k(t, i, C, lin)), mix(2.15, 2.3, k(t, i, C, lin)), 0, .4); espejo(t, { fig: () => { busto(540, CUELLO, 1, 'copia'); suya(); } }); }
    else { const u = rebote(k(q, E.SIGUE, E.SIGUE + .3, lin)), tic = golpe(t, E.SIGUE, 12, 9), m = mano(q, 1);
      camara(t, 560, mix(1130, 1110, k(t, C, f, lin)), mix(1.1, 1.18, k(t, C, f, lin)), 0, .7);
      espejo(t, { fig: () => { busto(540, CUELLO, 1, 'copia'); suya(); }, cerca: () => { D('tu-relajada', 240 + m.dx, 1790 + m.dy, { s: 1.35, sx: -1, r: 12 }); D(q >= E.SIGUE ? 'tu-senala' : 'tu-relajada', mix(840, 870, u) + tic, mix(1790, 1480, u), { s: 1.35, r: mix(-12, -4, u) }); } }); }
    tono(1.1, .98); },
  (t, i, f) => { // 7 · Intentas bajarla: tu otra mano agarra la muñeca, y no puede
    const q = doce(t), u = k(q, E.AGARRA, E.AGARRA + .35, sale), tira = Math.sin(q * 23) * 8 * k(q, E.AGARRA + .3, E.AGARRA + .5), X = 650 + tira, Y = 1330 + Math.abs(tira) * .8;
    camara(t, 640, 1000, 1.3, 0, .6); x.save(); x.filter = 'blur(7px)'; espejo(t, { fig: () => { busto(540, CUELLO, 1, 'copia'); D('tu-senala', 730, 990, { s: .8, r: 5 }); } }); x.restore();
    foco(650, 1400, 900, 'rgba(255,255,255,1)', 'rgba(150,138,170,1)', 'multiply', 1, 300);
    D('tu-senala', X, Y, { s: 1.55, r: -4 });
    D('tu-puno', mix(-300, X - 117, u), mix(2050, Y + 207, u), { s: 1.45, sx: -1, r: mix(30, 64, u) });
    tono(1.1, .98); },
  (t, i, f) => { // 8 · Sonríe. Tu mano tiembla; la sonrisa, no
    const q = doce(t), ya = q >= E.SONRIE, tr = k(t, i + .3, f, lin), dx = Math.sin(q * 31) * 10 * tr, dy = Math.cos(q * 27) * 7 * tr;
    camara(t, 540, 690, mix(2.15, 2.3, k(t, i, f, lin)), 0, .25);
    espejo(t, { fig: () => busto(540, CUELLO, 1, ya ? 'sonrie' : 'copia'), cerca: () => D('tu-senala', 940 + dx, 1700 + dy, { s: 2.1, r: -6, f: 'blur(6px)' }) });
    tono(1.1, .98); },
  (t, i, f) => { // 9 · Inclina la cabeza, despacio; la cámara se inclina con él
    const u = k(doce(t), E.INCLINA, E.INCLINA + 2.3), v = k(t, E.INCLINA + .25, E.INCLINA + 2.6);
    camara(t, 540, mix(740, 730, k(t, i, f, lin)), 1.42, 8 * v, .3);
    espejo(t, { fig: () => busto(540, CUELLO, 1, 'sonrie', { r: -18 * u }) });
    tono(1.1, .98); },
  (t, i, f) => { // 10 · Intentas cerrar los ojos: las manos suben… y él las baja, tranquilo
    const q = doce(t), B = E.BAJA, sube = k(q, E.TAPA, E.TAPA + .9, sale), baja = k(q, B, B + .9), tuya = k(q, B + .2, B + 1.1, entra), tr = Math.sin(q * 29) * 7 * k(q, E.TAPA + .7, E.TAPA + 1) * (1 - tuya);
    camara(t, 540, 790, mix(1.05, 1.1, k(t, i, f, lin)), 0, .6);
    espejo(t, { fig: () => { busto(540, CUELLO, 1, 'sonrie'); const Y = mix(1500, 960, sube) + 560 * baja; D('tu-dorso', 400, Y, { s: .8, r: -10 }); D('tu-dorso', 680, Y, { s: .8, sx: -1, r: 10 }); },
      cerca: () => { const Y = mix(2500, 1560, sube) + 1000 * tuya + tr, s = mix(1.4, 1.75, sube); D('tu-palma', 300 - tr, Y, { s, sx: -1, r: 14 }); D('tu-palma', 780 + tr, Y, { s, r: -14 }); } });
    parpado(.38 * k(t, E.TAPA + .1, E.TAPA + .6) * (1 - k(t, B, B + .4))); tono(1.1, .98); },
  (t, i, f) => { // 11 · Sus ojos siguen abiertos: no parpadean mientras te controla
    primerisimo(t, 'copia', mix(5.3, 5.6, k(t, i, f, lin)), { temblor: .3 });
    const u = k(doce(t), i, i + .9, entra); if (u < 1) { D('tu-palma', 300, mix(1700, 2800, u), { s: 2.2, sx: -1, r: 12, f: 'blur(9px)' }); D('tu-palma', 790, mix(1720, 2820, u), { s: 2.2, r: -12, f: 'blur(9px)' }); }
    tono(1.1, .98); },
  (t, i, f) => { // 12 · Retrocede. Tú te quedas donde estás
    const q = doce(t), u = k(q, E.RETROCEDE, E.RETROCEDE + 1.7), s = mix(1, .55, u), paso = Math.abs(Math.sin(Math.PI * 2 * u)) * 8 * (u > 0 && u < 1 ? 1 : 0), m = mano(q, .5);
    camara(t, 540, 870, .97, 0, .4);
    espejo(t, { fig: () => busto(540 - 24 * u, OJOS + 172 * s - paso, s, 'copia'),
      cerca: () => { D('tu-relajada', 240 + m.dx, 1800 + m.dy, { s: 1.3, sx: -1, r: 12 }); D('tu-relajada', 840 + m.dx, 1800 + m.dy, { s: 1.3, r: -12 }); } });
    tono(1.1, .98); },
  (t, i, f) => { // 13 · Intentas seguirlo y no puedes: tus manos chocan contra un cristal
    const C = E.CHOQUE, q = doce(t), u = k(q, i, C, entra), pega = q >= C, v = golpe(t, C, 8, 12), tira = k(q, E.TIRA, E.TIRA + .4) * (1 - k(q, E.TIRA + .8, E.TIRA + 1.1, entra));
    camara(t, 540 + v, 900, 1.0, 0, .5 + tira);
    dentro(t, { borroso: 4, fig: () => busto(560, HORIZONTE + 172 * .74, .74, pestaneo(t, [i + 1.5]) ? 'doble-c' : 'doble'), cerca: () => {
      const s = mix(1.15, 1.55, u), Y = mix(2350, 1580, u) + 34 * tira, X = 40 * (1 - u);
      if (pega) for (const X0 of [320, 760]) foco(X0, Y - 260, 360, `rgba(255,255,255,${.6 * k(t, C, C + .5)})`, 'rgba(255,255,255,0)', 'screen');   // vaho de las manos en el vidrio
      D('tu-dorso', 320 - X, Y, { s, r: 9 }); D('tu-dorso', 760 + X, Y, { s, sx: -1, r: -9 }); } });
    tono(1.1, .97); },
  (t, i, f) => { // 14 · Retrocedes unos centímetros: aparecen los bordes del espejo. Estás dentro
    const u = k(t, i + .15, f - .25, q => 1 - (1 - q) ** 2.2);
    camara(t, 540, 700, mix(2.5, 1.0, u), 0, .35);
    relleno('#D7D0DC'); capa(.3, () => { D('sala'); busto(560, HORIZONTE + 172 * .74, .74, pestaneo(t, [E.PARPADEA14]) ? 'doble-c' : 'doble'); });
    relleno('#C9B6E4', .16, 'multiply'); foco(540, -120, 1300, LILA(.34), LILA(0), 'screen');
    capa(1, () => D('marco-dentro'));
    foco(540, 960, 1300, 'rgba(255,255,255,1)', 'rgba(96,86,114,1)', 'multiply', 1, 420); tono(1.12, .96); },
  (t, i, f) => { // 15 · Tu doble se mira las manos, como quien estrena un cuerpo
    const C = E.CORTE15, q = doce(t), b = onda(q * 2, 3), cara = pestaneo(t, [E.PARPADEA15]) ? 'doble-c' : 'doble-mira';
    const vuelta = n => Math.floor((q - i) * 1.6 + n) % 2 ? 'tu-palma' : 'tu-dorso';
    if (t < C) camara(t, 560, mix(940, 960, k(t, i, C, lin)), mix(1.3, 1.36, k(t, i, C, lin)), 0, .5);
    else camara(t, 565, mix(1120, 1110, k(t, C, f, lin)), mix(2.1, 2.2, k(t, C, f, lin)), 0, .4);
    dentro(t, { lavabo: 0, fig: () => { busto(560, HORIZONTE + 163 + b * 3, .95, cara, { r: b * 2, piernas: 'bajo-sin' }); D(vuelta(0), 440 + b * 6, 1280, { s: .78, r: 16 + b * 8 }); D(vuelta(1), 690 - b * 6, 1270, { s: .78, sx: -1, r: -14 - b * 8 }); } });
    tono(1.1, .97); },
  (t, i, f) => { // 16 · Levanta una mano: la tuya, dentro del espejo, la repite
    const C = E.CORTE16, q = doce(t), u = k(q, E.LEVANTA, E.LEVANTA + .6, sale), v = k(q, E.TUYA, E.TUYA + .7, sale), b = onda(q * 2, 5);
    const fig = () => { busto(560, HORIZONTE + 163 + b * 3, .95, pestaneo(t, [i + 1.2]) ? 'doble-c' : 'doble', { piernas: 'bajo-d' }); D('tu-palma', 380, mix(1700, 1190, u), { s: .82, sx: -1, r: -6 }); };
    if (t < C) { camara(t, 500, mix(960, 940, k(t, i, C, lin)), mix(1.55, 1.62, k(t, i, C, lin)), 0, .5); dentro(t, { lavabo: 0, fig }); }
    else { camara(t, 540, 960, mix(1.02, 1.08, k(t, C, f, lin)), 0, .6); dentro(t, { fig, cerca: () => D('tu-dorso', 210, mix(2450, 1600, v), { s: 1.3, sx: -1, r: 7 }) }); }
    tono(1.1, .97); },
  (t, i, f) => { // 17 · Se gira hacia la puerta; antes de salir, vuelve a mirar el espejo. Golpeas el cristal desde dentro
    const q = doce(t), G = E.GOLPES, v = golpe(t, G, 4, 14), w = k(q, E.GIRA + .25, E.MIRA - .15);
    const giro = a => Math.max(.03, Math.abs(1 - 2 * k(q, a, a + .2, lin))), sx = q < E.MIRA - .1 ? giro(E.GIRA) : giro(E.MIRA), atras = q >= E.GIRA + .1 && q < E.MIRA + .1;
    const s = mix(.9, .38, w), X = mix(600, 315, w), Y = HORIZONTE + 172 * s - Math.abs(Math.sin(q * 7)) * 10 * s * (w > 0 && w < 1 ? 1 : 0);
    const b0 = brazo(t, G.filter((_, n) => n % 2 === 0)), b1 = brazo(t, G.filter((_, n) => n % 2));
    camara(t, 540, 920, 1.02, 0, .6);
    dentro(t, { vib: v, fig: () => atras ? (D('espalda', X, Y, { s, sx }), D('bajo-espalda', X, Y, { s, sx })) : busto(X, Y, s, 'doble', { sx }), cerca: () => {
      D('tu-puno', 300 - 40 * b0, 1820 - 300 * b0, { s: mix(1.25, 1.45, b0), sx: -1, r: 24 }); D('tu-puno', 790 + 40 * b1, 1840 - 300 * b1, { s: mix(1.25, 1.45, b1), r: -24 }); } });
    tono(1.1, .97); },
  (t, i, f) => { // 18 · Ahora parpadea él primero; tú, medio segundo después (corta al plano 1)
    primerisimo(t, pestaneo(t, [E.DOBLE18]) ? 'doble-c' : 'doble', mix(7.15, 7.4, k(t, i, f, lin)));
    parpado(cierre(t, E.TU18)); tono(1.1, .98); },
];

import { x, E, W, H, D, capa, camara, mano, foco, relleno, tono, lim, mix, k, sale, entra, lin, doce, onda, azar, golpe, pestaneo } from '../../estilo/cine.js';
const AMB = a => `rgba(242,166,90,${lim(a)})`;
export const opciones = { siluetas: ['b-brazos'] };

// ---------- Lo que comparten los planos ----------
/** Luces del monitor mientras tararea. */
const nivelTar = t => t < E.TARAREO[1] ? .44 + .22 * onda(t * 5, 1) + .12 * Math.sin(doce(t) * 14) : 0;
const nivelVoz = (t, [a, b]) => t >= a - .03 && t < b + .05 ? .45 + .5 * Math.abs(Math.sin(doce(t) * 15 + 1)) * (.6 + .4 * Math.abs(Math.sin(doce(t) * 7))) : 0;
/** Boca abierta o cerrada mientras se dice una frase [desde, hasta]. */
const abre = (t, [a, b]) => t >= a && t < b && Math.sin(doce(t) * 19) + Math.sin(doce(t) * 31 + 2) > -.3;
const giro = (X, Y, r) => { const a = r * Math.PI / 180; return [X * Math.cos(a) - Y * Math.sin(a), X * Math.sin(a) + Y * Math.cos(a)]; };

/** El receptor del monitor. (X,Y): centro de la pantalla · s: escala · nivel 0..1: luces de sonido · feed(): lo que ve la cámara, en 1000×750. */
function aparato(t, X, Y, s, { r = 0, nivel = 0, feed, ruido = 0 } = {}) {
  D('monitor', X, Y, { s, r }); if (s > 2.6) D('monitor-m', X, Y, { s, r });
  x.save(); x.translate(X, Y); x.rotate(r * Math.PI / 180); x.scale(s, s);
  for (let i = 0; i < 5; i++) { const q = lim(nivel * 5 - i); if (q <= 0) continue; const cx = -120 + i * 60;
    x.save(); x.globalAlpha = q; x.fillStyle = '#F8C784'; x.beginPath(); x.roundRect(cx - 16, 217, 32, 16, 4); x.fill(); x.globalCompositeOperation = 'screen'; const g = x.createRadialGradient(cx, 225, 0, cx, 225, 64); g.addColorStop(0, AMB(.5)); g.addColorStop(1, AMB(0)); x.fillStyle = g; x.fillRect(cx - 64, 161, 128, 128); x.restore(); }
  x.save(); x.beginPath(); x.roundRect(-220, -165, 440, 330, 14); x.clip();
  if (feed) {
    const z = azar(Math.floor(t * 12) * 7 + 3), dx = ruido > 0 ? (z() - .5) * 60 * ruido : 0;
    x.save(); x.translate(-220 + dx, -165); x.scale(.44, .44); x.filter = 'grayscale(1) sepia(.5) contrast(1.15) brightness(.96)'; feed(); x.restore();
    x.fillStyle = 'rgba(0,0,0,.15)'; for (let yy = -165; yy < 165; yy += 3) x.fillRect(-220, yy, 440, 1.2);
    if (ruido > 0) { for (let q = 0; q < 22; q++) { x.globalAlpha = z() * ruido * .7; x.fillStyle = z() > .5 ? '#E8DCC6' : '#000000'; x.fillRect(-220, -165 + z() * 330, 440, 1 + z() * 7); } x.globalAlpha = 1; }
    const v = x.createRadialGradient(0, 0, 90, 0, 0, 290); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)'); x.fillStyle = v; x.fillRect(-220, -165, 440, 330);
    x.fillStyle = 'rgba(246,226,190,.78)'; x.font = '24px "VT323"'; x.textAlign = 'left'; x.fillText('CAM 1', -204, -140);
    for (let q = 0; q < 4; q++) x.fillRect(176 + q * 8, -142 - q * 4, 5, 4 + q * 4);
  }
  x.fillStyle = 'rgba(255,240,220,.05)'; x.beginPath(); x.moveTo(-220, -165); x.lineTo(-70, -165); x.lineTo(-170, 165); x.lineTo(-220, 165); x.fill();
  x.restore(); x.restore();
}
/** La cámara del cuarto: cuna, el padre con lo que sostiene y, si llega, ella. */
function fCuarto(t, { cri = 'a', madre = -1, luz = 0, mov = 0 } = {}) {   // mov: la figura respira y se balancea apenas
  D('f-cuarto', 0, 0);
  if (luz > 0) { x.save(); x.globalAlpha = luz; x.fillStyle = '#E8D8C0'; x.beginPath(); x.moveTo(762, 32); x.lineTo(884, 31); x.lineTo(884, 204); x.lineTo(762, 212); x.fill(); x.restore(); }
  D('f-cuna', 280, 470);
  if (madre >= 0) D('f-madre', mix(1010, 885, madre), mix(610, 640, madre));
  const q = doce(t); D('f-padre-' + cri, 650 + mov * onda(q * .6, 3) * 4, 700, { r: mov * onda(q * .45, 5) * 1.4, s: 1 + mov * .008 * Math.sin(q * 2.2) });
}
const fBebe = () => D('f-bebe', 0, 0);
/** La cara de la criatura en la pantalla. z: acercamiento · r: inclinación de la cabeza, en grados · [ox,oy]: hacia dónde miran las pupilas (0,0: a la cámara). No parpadea. */
const fCara = (z, r = 0, [ox, oy] = [0, 0]) => () => { x.save(); x.translate(478, 327); x.rotate(r * Math.PI / 180); x.scale(z, z); x.translate(-478, -327); D('f-cara-v', 0, 0); D('f-pupila', 408 + ox, 320 + oy); D('f-pupila', 548 + ox, 334 + oy); x.restore(); };
/** Pupilas de la imitación sobre una cara «-v» (sin pupilas) con centro en (X,Y). (dx,dy): mirada, en unidades de la placa (±10 como mucho). */
const pupilas = (X, Y, s, dx, dy) => { for (const o of [-56, 56]) D('b-pupila', X + (o + dx) * s, Y + (-6 + dy) * s, { s }); };
/** Las sombras respiran: el viñeteado crece y mengua apenas, despacio. */
const respira = (t, n) => 1 + .025 * onda(t * .7, n);
/** Bebé alzado por las axilas: torso, cara y tus manos. */
function alzado(X, Y, s, cara) {
  x.save(); x.translate(X, Y);
  D('b-brazos', 0, 150 * s, { s }); D(cara, 0, 0, { s });
  D('p-relajada', -240 * s, 250 * s, { s: s * .9, r: 72 }); D('p-relajada', 240 * s, 250 * s, { s: s * .9, sx: -1, r: -72 });
  x.restore();
}
/** Bulto en brazos con la cara: cuello en (X,Y), girado r grados. */
function enBrazos(X, Y, s, cara, r = 0) { const [hx, hy] = giro(0, -130 * s, r); D('b-bulto', X, Y, { s, r }); D(cara, X + hx, Y + hy, { s, r }); }
const oscuro = (cx, cy, R, col = 'rgba(18,11,8,1)', r0 = 260) => foco(cx, cy, R, 'rgba(255,255,255,1)', col, 'multiply', 1, r0);
/** Encuadre del primer fotograma (cerca del monitor). El plano 18 termina en el mismo, para que el bucle enlace. */
const INICIO = [660, 820, 1.3];

export const PLANOS = [
  (t, i, f) => { // 1 · El monitor llena el primer fotograma; al abrirse el encuadre aparece ella, dormida a tu lado
    const u = k(t, i, f), lv = nivelTar(t), b = 1 + .006 * Math.sin(t * 2.3);
    camara(t, mix(INICIO[0], 556, u), mix(INICIO[1], 884, u), mix(INICIO[2], 1.06, u), 0, .5); relleno('#120C0A');
    capa(.85, () => D('dormitorio'));
    capa(.95, () => { D('cama'); D('mj-duerme', 330, 900, { s: .95 * b }); D('manta'); });
    capa(1.12, () => { D('mesita'); aparato(t, 760, 720, 1, { nivel: lv, feed: fBebe }); });
    foco(760, 760, 900, AMB(.2 + .22 * lv), AMB(0), 'screen'); foco(380, 960, 520, AMB(.08 + .1 * lv), AMB(0), 'screen');
    oscuro(620, 820, 1250); tono(1.25, .93); },
  (t, i) => { // 2 · Primer plano: duerme con la boca cerrada mientras se oye su voz
    const u = k(t, i, i + 2.75, lin), lv = nivelTar(t), b = 1 + .006 * Math.sin(t * 2.3);
    camara(t, mix(372, 388, u), mix(912, 904, u), mix(2.3, 2.45, u), 0, .3); relleno('#120C0A');
    capa(.85, () => { x.filter = 'blur(10px)'; D('dormitorio'); });
    capa(.95, () => { x.filter = 'blur(3px)'; D('cama'); x.filter = 'none'; D('mj-duerme', 330, 900, { s: .95 * b }); x.filter = 'blur(2px)'; D('manta'); });
    foco(1180, 760, 950, AMB(.16 + .34 * lv), AMB(0), 'screen');
    oscuro(560, 900, 1150, 'rgba(14,9,7,1)', 240); tono(1.25, .93); },
  (t, i, f) => { // 3 · Acercamiento lento a la pantalla: el bebé duerme con la boca cerrada y «Ven a buscarme» llega con interferencia
    const u = k(t, i, f, lin), m = mano(t, .45), s = mix(1.8, 2.3, u), Y = mix(700, 670, u);
    const lv = Math.max(nivelVoz(t, E.VEN), nivelTar(t) * (1 - k(t, E.TARAREO[1] - .1, E.TARAREO[1] + .1)));
    const ru = t >= E.VEN[0] - .06 ? .45 * (1 - k(t, E.VEN[0], E.VEN[0] + .35)) : 0;   // interferencia breve al empezar la frase
    relleno('#140D0A'); camara(t, 860, 640, 1.7, 0, .3); capa(.6, () => { x.filter = 'blur(9px)'; D('dormitorio'); });
    x.fillStyle = '#2A1A14'; x.fillRect(0, Y + 380 * s, W, H); x.fillStyle = '#4A3024'; x.fillRect(0, Y + 380 * s, W, 40);
    aparato(t, 540 + m.dx, Y + m.dy, s, { feed: fBebe, nivel: lv, ruido: ru });
    foco(540, 760, 900, AMB(.14 + .3 * lv), AMB(0), 'screen'); oscuro(540, 760, 1200, 'rgba(16,10,8,1)', 330); tono(1.22, .94); },
  (t, i) => { // 4 · Entras: la puerta se abre a la luz de la lamparita
    const u = k(t, E.PUERTA, E.PUERTA + 1.3, q => 1 - (1 - q) ** 2), f = mix(1, .16, u), ex = 830 - 580 * f, m = mano(doce(t), .8), m2 = mano(doce(t) + .7, .8);
    const so = onda(doce(t) * .5, 4);   // la sombra del móvil, que se mece despacio sobre la pared del cuarto
    camara(t, 540, mix(960, 945, u), mix(1, 1.07, k(t, i, i + 1.8)), 0, .8); relleno('#0C0807');
    capa(.7, () => { x.save(); x.translate(92, 240); x.scale(.83, .83); D('cuarto'); x.restore(); foco(700, 1060, 620, AMB(.3), AMB(0), 'screen');
      x.save(); x.globalCompositeOperation = 'multiply'; x.globalAlpha = .5 * u; const gx = 600 + 70 * so, gs = x.createRadialGradient(gx, 820, 30, gx, 820, 280); gs.addColorStop(0, 'rgba(36,22,15,1)'); gs.addColorStop(1, 'rgba(36,22,15,0)'); x.fillStyle = gs; x.fillRect(gx - 280, 540, 560, 560); x.restore(); });
    capa(1, () => { D('marco'); x.save(); x.translate(830, 240); x.scale(f, 1); D('hoja', 0, 0, { f: `brightness(${mix(.8, .42, u)})` }); x.restore(); });
    capa(1.2, () => D('p-relajada', mix(ex + 120, Math.min(ex + 120, 700), u) + m.dx, 1190 + m.dy, { s: 1.08, r: -14 + 3 * k(t, E.PUERTA - .1, E.PUERTA + .5) }));   // la mano empuja a la altura del pomo, por encima de los subtítulos
    D('p-relajada', 890 + m2.dx, 1880 + m2.dy, { s: 1.15, sx: -1, r: -12 }); aparato(t, 850 + m2.dx, 1560 + m2.dy, .5, { r: -7, feed: fBebe });
    foco(850, 1500, 700, AMB(.2), AMB(0), 'screen'); oscuro(560, 980, 1250, 'rgba(12,7,5,1)', 240); tono(1.28, .92); },
  (t, i) => { // 5 · Llora y extiende los brazos; su sombra en la pared es demasiado larga
    const u = k(t, i, i + 2.2, lin), ar = k(t, i + .02, i + .3, sale), f = doce(t);
    camara(t, 560, mix(1150, 1130, u), mix(1.3, 1.38, u), 0, .7); relleno('#120C0A');
    capa(1, y => { D('cuarto');
      y.save(); y.translate(470, 990); y.transform(1, 0, -.32, 1.75, 0, 0); D('s:b-brazos', 0, 0, { s: .66, a: .55 * ar, f: 'blur(5px)', r: onda(f * 3) * 4 }); y.restore();
      D('b-brazos', 545 + onda(f * 3, 1) * 6, mix(1180, 1065, ar), { s: .5, r: onda(f * 4, 2) * 6 }); D('cuna-frente'); });
    foco(880, 1040, 900, AMB(.35), AMB(0), 'screen'); oscuro(620, 1000, 1200, 'rgba(24,14,10,1)', 280); tono(1.25, .92); },
  (t, i) => { // 6 · Tus manos lo rodean, se quedan quietas un instante y lo levantas
    const u = k(t, E.COGE, E.COGE + .9, sale), pre = k(t, i, E.COGE - .12, sale), f = doce(t), sh = Math.sin(f * 9) * 4;
    relleno('#100A08'); x.save(); x.filter = 'blur(10px)'; x.translate(0, 420 * u); x.translate(540, 960); x.scale(1.9, 1.9); x.translate(-540, -1180); D('cuarto'); x.restore();
    alzado(540 + sh, mix(1070, 790, u) + 34 * (1 - pre), mix(.95, 1.32, u), 'b-llora');   // la cara queda por encima de los subtítulos
    foco(940, 760, 900, AMB(.3), AMB(0), 'screen'); oscuro(540, 900, 1250, 'rgba(16,10,8,1)', 300); tono(1.25, .93); },
  (t, i) => { // 7 · Contra tu hombro. Calla de golpe y se queda quieto
    const calla = t >= E.LLANTO[1], f = doce(t), sh = calla ? 0 : Math.sin(f * 10) * 5;
    camara(t, 540, 900, mix(1, 1.04, k(t, i, i + 2.6)), 0, calla ? .2 : 1);
    relleno('#140D0A'); capa(.5, () => { x.filter = 'blur(12px)'; x.translate(-300, -380); x.scale(1.5, 1.5); D('cuarto'); });
    capa(1, () => { D('hombro'); x.translate(0, -120); D('b-bulto', 720, 1180, { s: 1.6, r: -30 }); D(calla ? 'b-duerme' : 'b-llora', 560 + sh, 800, { s: 2.3, r: -22 + sh * .3 }); });
    foco(1000, 700, 900, AMB(.32), AMB(0), 'screen'); oscuro(560, 820, 1150, 'rgba(16,10,8,1)', 320); tono(1.25, .93); },
  (t, i) => { // 8 · Desde arriba: canta con los ojos cerrados. Después, sus labios
    const f = doce(t), canta = t >= E.CANTO[0], boca = canta ? ['b-o1', 'b-o2', 'b-o2', 'b-o1', 'b-duerme', 'b-o1'][Math.floor(f * 4.5) % 6] : 'b-duerme', R = -40;
    relleno('#1A120E');
    if (t < E.LABIOS) {
      const ac = k(t, i, E.LABIOS, lin); camara(t, mix(540, 505, ac), mix(1010, 900, ac), mix(1.04, 1.24, ac), 0, .5);   // la cámara se acerca a su cara
      capa(.6, () => { x.filter = 'blur(12px)'; x.fillStyle = '#2E1E16'; x.fillRect(-200, -200, 1500, 2400); x.fillStyle = '#4A2E22'; x.beginPath(); x.ellipse(600, 1500, 600, 300, -.2, 0, 7); x.fill(); });
      const m = mano(f, .6), m2 = mano(f + 1.3, .5);   // tus brazos lo mecen apenas; cada mano a su aire
      capa(1, () => { x.translate(m.dx, m.dy); D('p-relajada', 250 + m2.dx, 960 + m2.dy, { s: 1.4, r: 125 + m2.dr * 4 }); enBrazos(600, 860, 1.4, boca, R + m.dr * 3); D('p-relajada', 840 - m2.dx, 1150 + m2.dy * .6, { s: 1.3, r: -55 - m2.dr * 4 }); });
      foco(980, 600, 900, AMB(.3), AMB(0), 'screen'); oscuro(520, 820, 1150 * respira(t, 1), 'rgba(18,11,8,1)', 300); tono(1.25, .93);
    } else {
      const s = mix(5, 5.7, k(t, E.LABIOS, E.CANTO[1], lin)), [mx, my] = giro(0, 82 * s, R), X = 540 - mx, Y = 820 - my, m = mano(t, .35);
      x.save(); x.translate(m.dx, m.dy); x.filter = 'blur(6px)'; enBrazos(X - giro(0, -130 * s, R)[0], Y - giro(0, -130 * s, R)[1], s, 'b-duerme', R); x.filter = 'none';
      D(boca, X, Y, { s, r: R }); D(boca + '-m', X, Y, { s, r: R }); x.restore();
      foco(900, 500, 900, AMB(.28), AMB(0), 'screen'); oscuro(540, 820, 1000, 'rgba(18,11,8,1)', 260); tono(1.25, .93);
    } },
  (t, i) => { // 9 · Retrocedes y miras el monitor sobre la cómoda
    const a = k(t, i, i + .7, sale), b = k(t, E.MIRE - .5, E.MIRE + .6), m = mano(doce(t), 1);
    camara(t, mix(mix(540, 560, a), 940, b), mix(mix(1150, 1040, a), 990, b), mix(mix(1.7, 1.06, a), 1.8, b), 0, 1); relleno('#120C0A');
    capa(1, () => { D('cuarto'); aparato(t, 1000, 925, .34, { feed: () => fCuarto(t) }); });
    enBrazos(560 + m.dx, 1840 + m.dy, 1.35, 'b-duerme', 6); D('p-relajada', 240 + m.dx, 1960 + m.dy, { s: 1.2, r: 38 }); D('p-relajada', 880 + m.dx, 1960 + m.dy, { s: 1.2, sx: -1, r: -38 });
    foco(mix(870, 980, b), 1000, 900, AMB(.32), AMB(0), 'screen'); oscuro(mix(600, 900, b), 1000, 1250, 'rgba(18,11,8,1)', 280); tono(1.25, .93); },
  (t, i) => { // 10 · PLANO CLAVE: en la pantalla tu hijo sigue en la cuna y tú sostienes otra cosa
    // Tras el golpe el encuadre se cierra solo un poco y se centra entre la cuna y el padre: los dos bebés siguen a la vista
    // Abajo, en tus brazos, el mismo bebé del plano 9: dormido y normal. La pantalla dice otra cosa
    const G = E.GOLPE, z0 = k(t, i, G - .05, lin), sn = k(t, G, G + .22, sale), ru = 1 - k(t, i, i + .38), v = golpe(t, G, 18, 10), m = mano(t, .25), b = 1 + .008 * Math.sin(doce(t) * 2.4);
    relleno('#0A0706');
    const s = mix(2.3, 2.42, z0) * mix(1, 1.18, sn), fx = mix(mix(0, 22, z0), -12, sn), fy = mix(0, 20, sn);
    aparato(t, 540 - fx * s + v + m.dx, mix(760, 800, sn) - fy * s + v * .5 + m.dy, s, { feed: () => fCuarto(t), ruido: ru });
    relleno('#FFF1DC', t < G ? 0 : .2 * Math.exp(-(t - G) * 18), 'screen'); oscuro(540, 760, 1150, 'rgba(10,6,5,1)', 380);
    x.save(); x.translate(v * .6 + m.dx * 1.6, 24 * sn + m.dy * 1.6); x.filter = 'brightness(.6) sepia(.12)';
    enBrazos(560, 1840, 1.35 * b, 'b-duerme', 6); D('p-relajada', 240, 1960, { s: 1.2, r: 38 }); D('p-relajada', 880, 1960, { s: 1.2, sx: -1, r: -38 }); x.restore();
    const gb = x.createLinearGradient(0, 1560, 0, 1920); gb.addColorStop(0, 'rgba(10,6,5,0)'); gb.addColorStop(1, 'rgba(10,6,5,.75)'); x.fillStyle = gb; x.fillRect(0, 1560, W, 360);
    tono(1.2, .95); },
  (t, i) => { // 11 · «Amor, ven un momento», con tu voz. Se enciende la luz del pasillo
    const L = k(t, E.LUZ, E.LUZ + .1), hab = abre(t, E.AMOR), u = k(t, i, i + 2.9, lin), f = doce(t), m = mano(f, .6), m2 = mano(f + 1.7, .45);
    const gi = -6 * k(f, E.AMOR[0] - .3, E.AMOR[0] + .6);   // al hablar, la cabeza se ladea despacio hacia el pasillo
    camara(t, 540, 900, mix(1, 1.04, u), 0, .5); relleno('#0B0706');
    capa(.5, () => { D('pasillo', 0, 0, { f: `blur(7px) brightness(${mix(.1, .95, L)})` }); D('marco2', 0, 0, { f: 'blur(7px) brightness(.7)' }); });
    capa(1, () => { x.translate(m.dx, m.dy); D('b-bulto', 540, 1020, { s: 1.25 }); D(hab ? 'b-habla' : 'b-duerme', 540, 1020 - 130 * 1.25, { s: 1.25, r: gi });
      D('p-relajada', 210 + m2.dx, 1420 + m2.dy, { s: 1.25, r: 35 + m2.dr * 4 }); D('p-relajada', 870 - m2.dx, 1420 + m2.dy * .7, { s: 1.25, sx: -1, r: -35 - m2.dr * 4 }); });
    foco(980, 1100, 800, AMB(.22), AMB(0), 'screen'); foco(540, 300, 1000, AMB(.4 * L), AMB(0), 'screen'); oscuro(540, 1000, 1200 * respira(t, 2), 'rgba(14,9,7,1)', 300); tono(1.28, .9); },
  (t, i) => { // 12 · Dices «Intenté gritar» con la boca apretada; coges aire, abres la boca al terminar la frase y no sale nada: silencio
    const G = E.GRITO, f = doce(t), tr = (Math.sin(f * 37) * 4 + Math.sin(f * 23) * 3) * k(t, G, G + .2), a = k(t, G - .05, G + .2, sale);
    const su = k(f, G - .5, G - .05), re = onda(f * 1.4, 3) * (1 - a), cu = k(f, G, G + .35, sale), m = mano(t, .5), ap = k(t, i, i + 2.2, lin);   // su: coge aire · cu: la mano sube a la garganta
    relleno('#0B0706'); x.save(); x.translate(540, 900); x.scale(1 + .03 * ap, 1 + .03 * ap); x.translate(-540 + m.dx, -900 + m.dy);   // cámara en mano que se acerca despacio
    D(t < G ? 'padre-aprieta' : 'padre-boca', 540 + tr, 780 + tr * .5 - 10 * su + 3 * re, { s: mix(3.25, 3.5, a) * (1 + .012 * su) });
    D('p-relajada', mix(360, 430, cu) + tr, mix(1500, 1400, cu) - 6 * su + 2 * re, { s: 1.25, r: mix(30, 22, cu) });
    x.restore();
    const g = x.createLinearGradient(0, 260, 0, 700); g.addColorStop(0, 'rgba(11,7,6,1)'); g.addColorStop(1, 'rgba(11,7,6,0)'); x.fillStyle = g; x.fillRect(0, 0, W, 700);
    const sl = k(t, G, G + .4);   // en el silencio la luz se encoge un poco
    foco(760, 1150, 900, AMB(.24 * (1 - .3 * sl)), AMB(0), 'screen'); oscuro(560, 920, 1050 * (1 - .07 * sl) * respira(t, 3), 'rgba(12,8,6,1)', 220); tono(1.3, .9); },
  (t, i) => { // 13 · El monitor no oye nada: las luces, apagadas
    const u = k(t, i, i + 2.6, lin), s = mix(3.35, 3.55, u), m = mano(t, .3), Y = 90 + m.dy - 20 * u;
    relleno('#0B0706'); x.fillStyle = '#2A1A14'; x.fillRect(0, Y + 380 * s, W, H);
    aparato(t, 540 + m.dx, Y, s, { feed: () => fCuarto(t) });
    foco(540, 380, 1000, AMB(.3), AMB(0), 'screen'); foco(540, 900, 700, AMB(.14), AMB(0), 'screen'); oscuro(540, 860, 1250, 'rgba(14,9,7,1)', 420); tono(1.2, .97); },
  (t, i) => { // 14 · Ella en la puerta, medio dormida. Parpadea
    const f = doce(t), cierra = pestaneo(t, [E.PARPADEO]), hab = abre(t, E.PASA);
    camara(t, 540, 900, mix(1, 1.04, k(t, i, i + 1.7, lin)), 0, .5); relleno('#0C0807');
    capa(.8, () => D('pasillo'));
    capa(1, () => D(cierra ? 'mj-cierra' : hab ? 'mj-habla' : 'mj-puerta', 540 + onda(f, 1) * 4, 700 + onda(f * .8, 2) * 3, { s: 1.6 }));
    capa(1.05, () => D('marco2'));
    const m = mano(f, .7); x.save(); x.filter = 'blur(9px) brightness(.55)'; enBrazos(560 + m.dx, 1700 + m.dy, 1.6, 'b-duerme', -4 + m.dr * 3); x.restore();   // tus brazos, que tiemblan apenas
    foco(540, 400, 700, AMB(.3), AMB(0), 'screen'); oscuro(540, 860, 1250 * respira(t, 4), 'rgba(14,9,7,1)', 360); tono(1.25, .93); },
  (t, i, f) => { // 15 · Abre los ojos (no parpadea) y habla mirando hacia ella. Al callar, la sonrisa crece en cuatro dibujos, los ojos se vuelven hacia ti y la cámara se le echa encima cada vez más deprisa
    const [A, B] = E.SONRISA, q = doce(t), ab = t >= i + .1, hab = abre(t, E.NADA), us = k(q, A, B, lin);
    const cara = !ab ? 'b-duerme' : t >= A ? ['b-sonrie1-v', 'b-sonrie2-v', 'b-sonrie3-v', 'b-sonrie-v'][Math.min(3, Math.floor(us * 4))] : hab ? 'b-copia-habla-v' : 'b-copia-v';
    const sn = k(t, A, B + .12, entra), mi = k(q, A - .1, B - .1), qu = 1 - k(t, A - .25, A);   // mi: la mirada vuelve a ti · qu: hasta sonreír se mece con tu respiración; después, inmóvil
    camara(t, 540, mix(900, 860, sn), mix(1, 1.07, k(t, i, f, lin)) * mix(1, 1.16, sn), 0, .12); relleno('#120C0A');
    capa(.5, () => { x.filter = 'blur(12px)'; x.translate(-260, -300); x.scale(1.5, 1.5); D('pasillo', 0, 0, { f: 'brightness(.35)' }); });
    capa(1, () => { D('hombro'); const bx = 560 + qu * onda(q * .8, 2) * 4, by = 1080 + qu * onda(q * .7, 4) * 5;
      enBrazos(bx, by, 2.3, cara); if (ab) pupilas(bx, by - 130 * 2.3, 2.3, mix(-9, 0, mi), mix(-5, 0, mi)); });   // la boca queda por encima de los subtítulos
    foco(260, 500, 900, AMB(.3 * (1 - .4 * sn)), AMB(0), 'screen'); oscuro(560, mix(880, 800, sn), mix(1100, 860, sn), 'rgba(14,9,7,1)', 300); tono(1.27, .92); },
  (t, i) => { // 16 · Ella tiende las manos para cogerlo
    const u = k(t, E.MANOS, E.MANOS + 1.05, sale), m = mano(doce(t), .5);
    relleno('#120C0A'); x.save(); x.filter = 'blur(14px)'; D('pasillo'); D('mj-puerta', 540, 560, { s: 2.6 }); x.restore();
    // Cada brazo baja de su hombro, casi paralelos: ni se cruzan ni se pisan las manos
    D('m-palma', mix(300, 360, u) + m.dx, mix(-260, 690, u) + m.dy, { s: 1.15, r: 178 + m.dr * 3 }); D('m-palma', mix(780, 720, u) - m.dx, mix(-320, 650, u) + m.dy, { s: 1.15, sx: -1, r: 182 - m.dr * 3 });
    enBrazos(540, 1800, 1.3, 'b-sonrie');   // la cara, por debajo de los subtítulos
    foco(540, 300, 900, AMB(.35), AMB(0), 'screen'); oscuro(540, 1000, 1200 * respira(t, 5), 'rgba(14,9,7,1)', 320); tono(1.25, .93); },
  (t, i) => { // 17 · En la pantalla: ella se acerca y la criatura le tiende los brazos y mira a la cámara
    const u = k(t, i, i + 3.2, lin), mira = t >= E.MIRA, s = mix(2.35, 2.6, u), fx = mix(30, 60, u), fy = mix(0, -10, u), v = golpe(t, E.MIRA, 3, 14), m = mano(t, .3);
    relleno('#0A0706');
    aparato(t, 540 - fx * s + v + m.dx, 760 - fy * s + m.dy, s, { feed: () => fCuarto(t, { cri: mira ? 'brazos' : 'a', madre: k(t, i, i + 2.6), luz: 1, mov: 1 }) });
    oscuro(540, 760, 1150, 'rgba(10,6,5,1)', 380); tono(1.2, .95); },
  (t, i, f) => { // 18 · La criatura, que miraba de reojo, mueve los ojos hacia ti desde el monitor; la cámara se acerca hasta el encuadre del primer fotograma (bucle)
    const u = k(t, i, f, lin), c = k(t, i, f), mo = k(doce(t), i + .35, i + 1.5), ojo = [mix(-13, 0, mo), mix(5, 0, mo)];
    camara(t, mix(540, INICIO[0], c), mix(900, INICIO[1], c), mix(1, INICIO[2], c), 0, .4 * (1 - u)); relleno('#120C0A');
    capa(.85, () => { x.filter = 'blur(7px) brightness(.8)'; x.translate(-210, -150); D('cuarto'); });
    capa(1.12, () => { D('mesita'); aparato(t, 760, 720, 1, { feed: fCara(mix(1, 1.3, u), -7 * k(doce(t), i + .3, f, sale), ojo), nivel: t > E.MIRA + .6 ? .3 + .18 * onda(t * 5, 2) : 0 }); });
    foco(760, 760, 900, AMB(.22), AMB(0), 'screen'); oscuro(620, 820, 1250); tono(1.25, .93); },
];

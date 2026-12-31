import { x, c, E, W, H, D, capa, camara, foco, relleno, tono, lim, mix, k, sale, entra, lin, doce, azar, golpe } from '../../estilo/cine.js';
// Ambiente Ruta: el interior de un auto de noche. Una sola luz de color, el ámbar del tablero.
export const opciones = {};
const AMB = a => `rgba(240,194,75,${a})`;

/** Dibuja la placa n de modo que su punto (lx, ly) quede en (tx, ty). */
function pon(n, tx, ty, lx, ly, { s = 1, r = 0, sx = 1, a = 1, f, m } = {}) {
  const q = r * Math.PI / 180, X = lx * s * sx, Y = ly * s;
  D(n, tx - (X * Math.cos(q) - Y * Math.sin(q)), ty - (X * Math.sin(q) + Y * Math.cos(q)), { s, r, sx, a, f, m });
}
/** Dónde cae el punto (px, py) de una placa colocada con pon(). */
function donde(tx, ty, lx, ly, px, py, { s = 1, r = 0, sx = 1 } = {}) {
  const q = r * Math.PI / 180, X = (px - lx) * s * sx, Y = (py - ly) * s;
  return [tx + X * Math.cos(q) - Y * Math.sin(q), ty + X * Math.sin(q) + Y * Math.cos(q)];
}
/** Raya central y postes que pasan: la carretera avanza (cámara y paisaje, a t). */
function asfalto(y, t, a = 1) {
  const Yy = u => 604 + 496 * u ** 2.4, Wd = u => 1.5 + 24 * u ** 2.4; y.save(); y.fillStyle = '#E8C35A';
  for (let i = 0; i < 9; i++) { const u0 = (i / 9 + t * .32) % 1, u1 = Math.min(1, u0 + .05); y.globalAlpha = a * .75 * lim(u0 * 6); y.beginPath(); y.moveTo(540 - Wd(u0), Yy(u0)); y.lineTo(540 + Wd(u0), Yy(u0)); y.lineTo(540 + Wd(u1), Yy(u1)); y.lineTo(540 - Wd(u1), Yy(u1)); y.fill(); }
  for (let i = 0; i < 4; i++) { const u = (i / 4 + t * .32 + .1) % 1, q = u ** 2.4, X = 566 + 760 * q, Yb = Yy(u), h = 6 + 110 * q, w = 3 + 14 * q; y.globalAlpha = a * lim(u * 5); y.fillStyle = '#0A0812'; y.fillRect(X, Yb - h, w, h); y.fillStyle = '#F0C24B'; y.fillRect(X, Yb - h, w, 4 + 12 * q); }
  y.restore();
}
/** Lo que refleja el retrovisor: el asiento trasero (y la copia). Centro (cx, cy); ms: escala del cristal (±508 × ±144). */
function espejo(y, cx, cy, ms, { copia = 1, a = 1, blur = 0, abre = false, cerca = false } = {}) {
  y.save(); y.translate(cx, cy); y.scale(ms, ms); y.beginPath(); y.roundRect(-508, -144, 1016, 288, 40); y.clip();
  y.fillStyle = '#0E0B16'; y.fillRect(-520, -160, 1040, 320); if (blur) y.filter = `blur(${blur}px)`;
  D('trasero', 0, 0, { s: .9, y });
  if (copia > 0) { D('copia', -170, -20, { s: .58, a: copia, y }); if (cerca) D(abre ? 'copia-cerca-abre' : 'copia-cerca', -170, -20, { s: .58, a: copia, y }); }
  y.filter = 'none'; y.fillStyle = `rgba(8,6,14,${1 - a})`; y.fillRect(-520, -160, 1040, 320);
  y.fillStyle = 'rgba(255,255,255,.05)'; y.beginPath(); y.moveTo(-200, -150); y.lineTo(-60, -150); y.lineTo(-300, 150); y.lineTo(-440, 150); y.fill(); y.restore();
}
/** El auto desde tu asiento: carretera, cabina, volante y tus manos. */
function cabina(t, { manos = 1, blanco = 0, vib = 0, scr = 'scr-alerta', luz = 1, espejoA = .2, copia = .35, blurEspejo = 1.5, reflejo = 0, radio = 0, volante = 1 } = {}) {
  relleno('#0B0912');
  capa(.45, y => { D('noche'); asfalto(y, t); });
  capa(1, y => { y.translate(vib * .3, vib * .2); D('cabina'); D(scr, 750, 1050, { s: .2889, f: luz < 1 ? `brightness(${.15 + .85 * luz})` : undefined });
    foco(750, 1050, 300, AMB(.22 * luz), AMB(0), 'screen', 1, 0, y); if (radio) foco(750, 1208, 90, AMB(.5 * radio * luz), AMB(0), 'screen', 1, 0, y);
    espejo(y, 540, 366, .343, { copia, a: espejoA, blur: blurEspejo });
    if (reflejo) { y.save(); y.beginPath(); y.moveTo(150, 300); y.lineTo(930, 300); y.lineTo(1062, 932); y.lineTo(18, 932); y.clip(); y.translate(760, 800); y.scale(.56, -.4); D(scr, 0, 0, { a: .3 * reflejo * luz, m: 'screen', f: 'blur(1.5px)', y }); y.restore(); } });
  if (volante) capa(1.06, y => { y.translate(vib, vib * .5); D('volante', 390, 1390); });
  if (manos) capa(1.1, y => { y.translate(vib * 1.2, vib * .6); for (const [X, Y, r, sx] of [[136, 1177, 20, 1], [644, 1177, -20, -1]]) { pon('tu-agarre', X, Y, 0, -168, { r, sx }); if (blanco) pon('tu-agarre-b', X, Y, 0, -168, { r, sx, a: blanco }); } });
  foco(720, 1120, 1150, AMB(.1 * luz), AMB(0), 'screen');
}
/** La consola central de cerca: pantalla, radio y perillas. */
function consola(t, { scr = 'scr-vacia', luzScr = 1, pulsos = [], vib = 0, radio = 0, voz = 0, perilla = 0, hunde = 0, extra } = {}) {
  relleno('#0B0912');
  capa(1, y => { y.translate(vib, vib * .5); D('consola');
    y.save(); y.beginPath(); y.rect(-60, -60, 1200, 262); y.clip(); y.translate(540, 250); y.scale(1, -.36); D(scr, 0, 280, { a: .08 * luzScr, m: 'screen', f: 'blur(6px)', y }); y.restore();   // reflejo en el tablero
    D(scr, 540, 580, { f: luzScr < 1 ? `brightness(${luzScr})` : undefined });
    if (scr !== 'scr-vacia') { const b = pulsos.reduce((s, q) => s + (t >= q ? Math.exp(-(t - q) * 7) : 0), 0); foco(204, 688, 120, AMB((.22 + .55 * lim(b)) * luzScr), AMB(0), 'screen', 1, 0, y); }
    foco(540, 580, 760, AMB(.13 * luzScr), AMB(0), 'screen', 1, 240, y);
    D('radio', 540, 1240); D('perilla', 235, 1270, { r: perilla, s: 1 - .07 * hunde }); D('perilla-sel', 845, 1270, { r: 40 });
    if (radio > 0) ondaRadio(y, t, radio, voz);
    if (extra) extra(y); });
}
/** La onda de la radio: estática a 12 cuadros por segundo; crece cuando la voz habla. */
function ondaRadio(y, t, on, voz) {
  y.save(); y.beginPath(); y.roundRect(332, 1082, 416, 156, 12); y.clip(); y.fillStyle = AMB(.13 * on); y.fillRect(330, 1080, 420, 160);
  y.strokeStyle = AMB(.14 * on); y.lineWidth = 2; y.beginPath(); for (let X = 352; X < 750; X += 40) { y.moveTo(X, 1086); y.lineTo(X, 1236); } y.moveTo(332, 1160); y.lineTo(748, 1160); y.stroke();
  const f = doce(t), z = azar(Math.round(f * 12) + 7); y.beginPath();
  for (let X = 334; X <= 746; X += 4) { const q = (X - 334) / 412, en = Math.sin(Math.PI * q), v = Math.sin(X * .19 + f * 40) * en * (6 + 58 * voz * (.65 + .35 * Math.sin(X * .05 + f * 23))) + (z() - .5) * en * (10 + 34 * (1 - voz)); X === 334 ? y.moveTo(X, 1160 + v) : y.lineTo(X, 1160 + v); }
  y.lineJoin = 'round'; y.strokeStyle = AMB(.55 * on); y.lineWidth = 12; y.filter = 'blur(6px)'; y.stroke(); y.filter = 'none'; y.strokeStyle = `rgba(252,222,140,${on})`; y.lineWidth = 4; y.stroke();
  y.restore(); foco(540, 1160, 380, AMB(.22 * on), AMB(0), 'screen', 1, 0, y);
}
const hablaRadio = t => E.RADIO_VOZ.reduce((s, [a, b]) => Math.max(s, k(t, a - .05, a + .08) * (1 - k(t, b - .05, b + .1))), 0);
const vineta = (X, Y, R, r0 = 260, os = 'rgba(16,12,26,1)') => foco(X, Y, R, 'rgba(255,255,255,1)', os, 'multiply', 1, r0);

export const PLANOS = [
  (t, i, f) => { // 1 · PASAJERO TRASERO SIN CINTURÓN. Tres pitidos y el golpe
    const u = k(t, i, f, lin); camara(t, mix(600, 615, u), mix(790, 770, u), mix(1, 1.08, u), 0, .3);
    consola(t, { scr: 'scr-alerta', pulsos: E.PITIDOS, vib: golpe(t, E.GOLPE, 9, 9) });
    relleno('#F0C24B', t < E.GOLPE ? 0 : .14 * Math.exp(-(t - E.GOLPE) * 12), 'screen'); vineta(560, 760, 1200, 300); tono(1.22, .95); },
  (t, i, f) => { // 2 · Tus manos aprietan el volante; el aviso, reflejado en el parabrisas
    const u = k(t, i, f, lin), d = doce(t), ap = k(t, i + .05, i + .45, sale), tr = ap * Math.sin(d * 37) * 1.6;
    camara(t, 530, mix(1010, 990, u), mix(1.04, 1.1, u), 0, .6); cabina(t, { reflejo: 1, blanco: .25 * ap, vib: tr }); vineta(520, 950, 1250, 320); tono(1.25, .92); },
  (t, i, f) => { // 3 · Pulsas IGNORAR: el aviso se va… y vuelve
    const u = k(t, i, f, lin), lleg = k(t, i + .05, E.PULSA, sale), sal = k(t, E.PULSA + .12, E.PULSA + .75, sale), fuera = t >= E.PULSA && t < E.VUELVE;
    camara(t, mix(560, 572, u), mix(770, 756, u), mix(.82, .87, u), 0, .5);
    consola(t, { scr: fuera ? 'scr-vacia' : 'scr-alerta', luzScr: fuera ? .55 : 1, pulsos: E.PITIDOS3, extra: y => {
      if (t >= E.PULSA && t < E.PULSA + .35) { const q = k(t, E.PULSA, E.PULSA + .35, lin); y.strokeStyle = AMB(.9 * (1 - q)); y.lineWidth = 6; y.beginPath(); y.arc(800, 753, 40 + 90 * q, 0, 7); y.stroke(); }
      const off = .55 * (1 - lleg) + .4 * sal, h = t >= E.PULSA && t < E.PULSA + .12 ? 6 : 0; pon('tu-toca', 800 + 420 * off, 753 + h + 900 * off, -39, -194, { s: 1.15, r: -24 }); } });
    vineta(560, 760, 1250, 300); tono(1.22, .94); },
  (t, i, f) => { // 4 · Desde arriba, entre los asientos: silencio… y un clic detrás
    const u = k(t, i, f, lin), q = t < E.CLIC ? 0 : Math.exp(-(t - E.CLIC) * 1.6), g = 1 - .65 * k(t, E.CALLA - .1, E.CALLA + .35);
    camara(t, 540, mix(900, 870, u), mix(1.06, 1.16, u), 0, .4); relleno('#07060B');
    capa(1, y => { D('entre'); foco(540, 2100, 1500, AMB(.5 * g), AMB(0), 'screen', 1, 0, y); foco(540, 1300, 700, AMB(.16 * g), AMB(0), 'screen', 1, 0, y);
      if (q > .01) { foco(520, 420, 110, AMB(.9 * q), AMB(0), 'screen', 1, 0, y); y.save(); y.globalAlpha = q; y.fillStyle = '#F0C24B'; y.fillRect(504, 398, 32, 10); y.restore(); } });
    vineta(540, 900, 1350, 380, 'rgba(18,14,28,1)'); tono(1.22, 1.02); },
  (t, i, f) => { // 5 · La pantalla cambia: CINTURÓN ABROCHADO
    const u = k(t, i, f, lin), ya = t >= E.CAMBIA, l = ya ? .35 + .65 * k(t, E.CAMBIA, E.CAMBIA + .2) : 1;
    camara(t, mix(712, 718, u), mix(753, 745, u), mix(1.7, 1.82, u), 0, .35); consola(t, { scr: ya ? 'scr-abrochado' : 'scr-alerta', luzScr: l });
    vineta(660, 700, 1000, 260); tono(1.22, .95); },
  (t, i, f) => { // 6 · El volante empieza a temblar entre tus manos
    const u = k(t, i, f, lin), tr = k(t, E.TIEMBLA, E.TIEMBLA + .7), d = doce(t), vib = tr * (Math.sin(d * 47) * 5 + Math.sin(d * 29) * 3.5);
    camara(t, 390, mix(1125, 1105, u), mix(1.62, 1.74, u), 0, .4); cabina(t, { vib, scr: 'scr-abrochado', blanco: .3 }); vineta(400, 1050, 1000, 260); tono(1.27, .92); },
  (t, i, f) => { // 7 · La radio se enciende sola
    const u = k(t, i, f, lin), on = k(t, E.RADIO, E.RADIO + .3, sale) * (.85 + .15 * Math.sin(doce(t) * 31));
    camara(t, 540, mix(1050, 1075, u), mix(.95, 1.0, u), 0, .4); consola(t, { scr: 'scr-abrochado', luzScr: .6, radio: on });
    vineta(540, 1120, 1150, 300); tono(1.24, .93); },
  (t, i, f) => { // 8 · «No mires atrás»: la onda dibuja tu voz. Tu mano se acerca al botón
    const u = k(t, i, f, lin), m = k(t, i + .1, f + .2, sale), d = doce(t);
    camara(t, mix(500, 488, u), mix(1170, 1180, u), mix(1.72, 1.8, u), 0, .4);
    consola(t, { scr: 'scr-abrochado', luzScr: .5, radio: 1, voz: hablaRadio(t), extra: () => pon('tu-toca', mix(60, 215, m) + Math.sin(d * 9) * 2, mix(1640, 1310, m), -39, -194, { s: 1.05, r: 22 }) });
    vineta(560, 1150, 950, 260); tono(1.25, .93); },
  (t, i, f) => { // 9 · Giras el volumen, pulsas apagar: no responde y la onda sigue
    const u = k(t, i, f, lin), gi = k(t, E.GIRA, E.GIRA + 1.0), rot = -170 * gi, cambio = E.APAGA - .35, d = doce(t);
    const hunde = [E.APAGA, E.APAGA2].reduce((s, q) => s + k(t, q - .06, q) * (1 - k(t, q + .05, q + .2)), 0);
    camara(t, mix(300, 310, u), mix(1235, 1225, u), mix(2.25, 2.35, u), 0, .35);
    consola(t, { scr: 'scr-abrochado', luzScr: .5, radio: 1, voz: hablaRadio(t), perilla: rot, hunde, extra: () => {
      if (t < cambio) { const sale1 = k(t, cambio - .2, cambio); pon('tu-sostiene', 235 - 120 * sale1, 1270 + 260 * sale1, -6, -150, { s: 1.18, r: -20 + rot * .45 }); }
      else { const lleg = k(t, cambio, cambio + .22, sale); pon('tu-toca', 235 - 90 * (1 - lleg) + Math.sin(d * 11) * 1.5, 1270 + 18 * hunde + 300 * (1 - lleg), -39, -194, { s: 1.2, r: 26 }); } } });
    vineta(400, 1080, 900, 240); tono(1.25, .93); },
  (t, i, f) => { // 10 · «Papá…»: una lágrima cae en tu mano. Al fondo, el retrovisor desenfocado
    const u = k(t, i, f, lin), L = E.LAGRIMA, cae = k(t, L - .55, L, entra), d = doce(t);
    x.save(); x.filter = 'blur(11px)'; camara(t, 548, mix(880, 870, u), 1.3, 0, .3); cabina(t, { manos: 0, volante: 0, scr: 'scr-abrochado', espejoA: .35, copia: .25, radio: 1 }); x.restore();
    relleno('#0B0912', .25); camara(t, 540, 960, mix(1, 1.04, u), 0, .4);
    const hs = { s: 1.9, r: 6, sx: -1 }, [lx, ly] = donde(600, 720, 0, -168, 10, -84, hs);
    capa(1, y => { D('volante', 560, 1514, { s: 2.4, f: 'brightness(2.1)' }); pon('tu-agarre', 600 + Math.sin(d * 23) * 1.2, 720, 0, -168, { ...hs }); pon('tu-agarre-b', 600, 720, 0, -168, { ...hs, a: .25 });
      if (t < L) { const Y = mix(-60, ly, cae); lagrima(y, lx + 4, Y, 1); }
      else { const q = k(t, L, L + .5, sale); y.save(); y.fillStyle = 'rgba(210,225,235,.32)'; y.strokeStyle = 'rgba(11,16,20,.5)'; y.lineWidth = 3; y.beginPath(); y.ellipse(lx, ly + 18 * q, 16 + 10 * q, 11 + 16 * q, .1, 0, 7); y.fill(); y.stroke(); y.fillStyle = 'rgba(255,240,200,.8)'; y.beginPath(); y.ellipse(lx - 7, ly - 3 + 14 * q, 4, 3, 0, 0, 7); y.fill(); y.restore(); } });
    foco(560, 860, 520, AMB(.1), AMB(0), 'screen'); vineta(560, 820, 1150, 300); tono(1.24, .93); },
  (t, i, f) => { // 11 · «Era su voz»: aprietas; los nudillos, blancos
    const u = k(t, i, f, lin), b = k(t, E.APRIETA, E.APRIETA + .6), d = doce(t), tr = Math.sin(d * 41) * 2.5 * b;
    relleno('#0B0912'); camara(t, 540, 960, mix(1, 1.05, u), 0, .4);
    x.save(); x.filter = 'blur(18px)'; for (const [X, Y, R] of [[200, 300, 120], [860, 420, 160], [620, 160, 90]]) foco(X, Y, R, AMB(.35), AMB(0), 'screen'); x.restore();
    capa(1, () => { D('volante', 520, 860 + 331 * 3.4, { s: 3.4, f: 'brightness(2.1)' }); pon('tu-agarre', 540 + tr, 860 - 6 * b, 0, -168, { s: 3.2, sx: -1, r: 4 }); pon('tu-agarre-b', 540 + tr, 860 - 6 * b, 0, -168, { s: 3.2, sx: -1, r: 4, a: b }); });
    foco(560, 760, 700, AMB(.08), AMB(0), 'screen'); vineta(540, 860, 1050, 280); tono(1.26, .92); },
  (t, i, f) => { // 12 · Una mano pequeña se posa en tu hombro: las yemas, con tinta fresca
    const u = k(t, i, f, lin), m = k(t, i + .05, E.HOMBRO, q => 1 - (1 - q) ** 2.4), d = doce(t), ms = { s: 1.3, r: mix(150, 168, m) };
    const X = mix(330, 610, m), Y = mix(330, 1000, m) + (t > E.HOMBRO ? Math.sin(d * 3) : 0);
    camara(t, 560, mix(930, 915, u), mix(1.04, 1.1, u), 0, .45); relleno('#0D0A15');
    capa(1, () => D('hombro'));
    capa(1.06, y => { pon('manita', X, Y, 0, -200, ms); const [bx, by] = donde(X, Y, 0, -200, 0, -196, ms), g = .5 + .5 * Math.sin(t * 2.2);
      foco(bx, by, 70, `rgba(210,232,240,${.16 + .14 * g})`, 'rgba(210,232,240,0)', 'screen', 1, 0, y); });
    foco(820, 300, 700, AMB(.1), AMB(0), 'screen'); vineta(600, 950, 1150, 300); tono(1.25, .92); },
  (t, i, f) => { // 13 · Silencio absoluto: la mirada sube al retrovisor
    const u = k(t, i + .05, f - .15, q => q * q * (3 - 2 * q)), vel = Math.sin(Math.PI * u);
    camara(t, mix(390, 540, u), mix(1170, 470, u), mix(1.3, 1.72, u), 0, .35); cabina(t, { scr: 'scr-abrochado', espejoA: mix(.2, .45, u), copia: .6, blurEspejo: 4, radio: 1 });
    if (vel > .08) { x.save(); x.filter = `blur(${vel * 9}px)`; x.globalAlpha = .85; x.drawImage(c, 0, 0); x.restore(); }
    vineta(540, 900, 1150, 300); tono(1.28, .9); },
  (t, i, f) => { // 14 · En el retrovisor, detrás: tu copia sonríe. No parpadea
    const u = k(t, i, f, lin), fo = k(t, i + .25, E.FOCO, sale), s = mix(1.32, 1.4, u), cx = 540 + 110 * s, cy = mix(770, 760, u), Z = 2.1;
    x.save(); x.filter = 'blur(10px)'; camara(t, 540 - (cx - 540) / Z, 366 - (cy - 960) / Z, Z, 0, .2); cabina(t, { manos: 0, volante: 0, scr: 'scr-abrochado', espejoA: 0, copia: 0, radio: 1 }); x.restore();
    camara(t, 540, 960, 1, 0, .25); relleno('#0B0912', .3);
    capa(1, y => { espejo(y, cx, cy, s, { copia: 1, blur: mix(7, 0, fo), a: mix(.45, 1, fo) }); D('retrovisor', cx, cy, { s }); });
    foco(540, cy + 300, 600, AMB(.12), AMB(0), 'screen'); vineta(470, cy, 1150, 330); tono(1.25, .94); },
  (t, i, f) => { // 15 · «Gracias por mirarme»: solo se mueve la boca
    const u = k(t, i, f, lin), s = mix(3.05, 3.14, u), cx = 500 + 170 * s, cy = 760 + 20 * s, Z = 4, f8 = Math.floor(t * 8), abre = E.HABLA.some(([a, b]) => t >= a && t < b) && [1, 0, 1, 1, 0, 1, 0][f8 % 7] === 1;
    x.save(); x.filter = 'blur(16px)'; camara(t, 540 - (cx - 540) / Z, 366 - (cy - 960) / Z, Z, 0, .2); cabina(t, { manos: 0, volante: 0, scr: 'scr-abrochado', espejoA: 0, copia: 0, radio: 1 }); x.restore();
    camara(t, 540, 960, 1, 0, .2); relleno('#0B0912', .3);
    capa(1, y => { espejo(y, cx, cy, s, { copia: 1, cerca: true, abre }); D('retrovisor', cx, cy, { s }); });
    foco(500, 1200, 700, AMB(.1), AMB(0), 'screen'); vineta(500, 760, 1000, 280); tono(1.25, .94); },
  (t, i, f) => { // 16 · Las luces del tablero parpadean dos veces. Después, el volante sin manos
    const u = k(t, i, f, lin), ap = E.PARPADEO.some(b => t >= b && t < b + .14), ya = t >= E.PARPADEO[1] + .14;
    camara(t, 540, mix(1000, 985, u), mix(.97, 1.0, u), mix(-2, -3, u), .5);
    cabina(t, { manos: !ya, copia: ya ? 0 : .5, espejoA: .4, luz: ap ? 0 : 1, scr: 'scr-abrochado', radio: 1 });
    if (ap) relleno('#020104', .86); vineta(540, 980, 1250, 340); tono(1.28, .9); },
  (t, i, f) => { // 17 · Estás atrás. El cinturón no cede. Delante, tu copia conduce
    const u = k(t, i, f, lin), d = doce(t), tir = E.TIRON.reduce((s, q) => s + (t >= q ? Math.exp(-(t - q) * 8) * Math.sin((t - q) * 38) : 0), 0), B = [600, 1150], R = -34, hs = { s: 1.25, r: -8 };
    camara(t, 540, mix(930, 915, u), mix(1.04, 1.08, u), 0, .6); relleno('#0B0912');
    capa(.3, y => { y.save(); y.translate(540, 600); y.scale(.66, .66); y.translate(-540, -640); D('noche'); asfalto(y, t); y.restore(); });
    capa(.8, y => { D('pov-fondo'); y.save(); y.beginPath(); y.roundRect(430, 402, 220, 58, 14); y.clip(); y.fillStyle = '#0E0B16'; y.fillRect(430, 402, 220, 58); D('ojos-copia', 540, 432, { s: .95, y }); y.restore();
      foco(562, 826, 160, AMB(.3), AMB(0), 'screen', 1, 0, y); foco(540, 560, 260, AMB(.12), AMB(0), 'screen', 1, 0, y); D('nuca', 275, 470, { s: .62 }); D('pov-asientos'); foco(560, 900, 560, AMB(.14), AMB(0), 'screen', 1, 0, y); });
    capa(1.15, () => { const tira = 8 * tir, L = [B[0] + tira * .55, B[1] - tira * .85]; pon('lengueta', L[0], L[1], 0, 0, { r: R, s: 1.25 }); D('hebilla', B[0], B[1], hs);
      const [gx, gy] = donde(L[0], L[1], 0, 0, 0, -330, { r: R, s: 1.25 }), [bx, by] = donde(B[0], B[1], 0, 0, 34, 30, hs);
      foco(bx - 30, by, 120, AMB(.3), AMB(0), 'screen');
      pon('tu-sostiene', gx, gy, -6, -150, { s: 1.05, r: R + 22 + 5 * tir, sx: -1 });
      pon('tu-toca', bx + Math.sin(d * 13) * 1.5, by, -39, -194, { s: 1.05, r: -78 }); });
    foco(600, 1100, 420, AMB(.12), AMB(0), 'screen'); vineta(560, 900, 1250, 340); tono(1.24, .97); },
  (t, i, f) => { // 18 · Se suelta… y el tablero vuelve a avisar: PASAJERO TRASERO SIN CINTURÓN
    if (t < E.TABLERO) { const sl = k(t, E.SUELTA, E.SUELTA + .2, entra), d = doce(t), B = [540, 900], R = -34, hs = { s: 1.25, r: -8 };
      camara(t, 540, mix(960, 950, k(t, i, E.TABLERO, lin)), 1.7, 0, .5); relleno('#0B0912');
      capa(.5, y => { y.filter = 'blur(10px)'; D('pov-asientos'); y.filter = 'none'; });
      capa(1, () => { pon('lengueta', B[0] + 300 * sl, B[1] - 460 * sl, 0, 0, { r: R, s: 1.25, f: sl > .2 ? `blur(${sl * 5}px)` : undefined }); D('hebilla', B[0], B[1], hs);
        const [bx, by] = donde(B[0], B[1], 0, 0, 34, 30, hs); foco(bx - 30, by, 140, AMB(.3), AMB(0), 'screen');
        pon('tu-toca', bx + Math.sin(d * 13) - (t > E.SUELTA - .1 ? 8 : 0), by, -39, -194, { s: 1.05, r: -78 }); });
      vineta(560, 1000, 900, 240); tono(1.27, .91); return; }
    const u = k(t, E.TABLERO, f, lin); camara(t, mix(612, 600, u), mix(774, 790, u), mix(1.06, 1, u), 0, .3);
    consola(t, { scr: 'scr-alerta', pulsos: E.PITIDOS_FIN }); vineta(560, 760, 1200, 300); tono(1.22, .95); },
];
/** Una lágrima que cae: gota con brillo ámbar. */
function lagrima(y, X, Y, a) { y.save(); y.globalAlpha = a; y.fillStyle = 'rgba(205,222,232,.55)'; y.strokeStyle = 'rgba(11,16,20,.7)'; y.lineWidth = 3; y.beginPath(); y.moveTo(X, Y - 26); y.bezierCurveTo(X + 4, Y - 12, X + 14, Y - 2, X + 13, Y + 7); y.arc(X, Y + 7, 13, 0, Math.PI); y.bezierCurveTo(X - 14, Y - 2, X - 4, Y - 12, X, Y - 26); y.fill(); y.stroke(); y.fillStyle = 'rgba(255,232,170,.85)'; y.beginPath(); y.ellipse(X - 5, Y + 3, 3, 4.5, 0, 0, 7); y.fill(); y.restore(); }

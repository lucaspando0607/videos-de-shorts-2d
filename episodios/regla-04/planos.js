import { x, c, E, W, H, D, capa, camara, mano, foco, relleno, tono, lim, mix, k, sale, entra, lin, suave, doce, golpe, papel, azar } from '../../estilo/cine.js';
// Hogar: la única luz de color es el ámbar de la lámpara de la mesilla. La imagen de la cámara es gris (infrarrojo).
export const opciones = { siluetas: ['ente'], colorSilueta: '#0A0605' };
const AMBAR = a => `rgba(242,166,90,${a})`, GRIS = 'grayscale(1) brightness(1.35) contrast(1.25)';
const ambar = (X, Y, R, a, y = x) => foco(X, Y, R, AMBAR(a), AMBAR(0), 'screen', 1, 0, y);
const sombra = (X, Y, R, col, r0 = 200) => foco(X, Y, R, 'rgba(255,255,255,1)', col, 'multiply', 1, r0);

/** La puerta del cuarto desde la cama: mismo encuadre al principio y al final (el bucle no salta). v: vibración · b: manilla 0..1 */
function puerta(t, v = 0, b = 0) {
  relleno('#120C0A'); capa(1, () => { D('cuarto', v, 0); D('manilla', 700 + v, 1000, { r: -16 * b }); });
  ambar(-80, 1500, 1400, .34); sombra(690, 990, 1050, 'rgba(22,13,10,1)', 230); tono(1.3, .9);
}
/** Piloto rojo de la cámara (está en (-58,-22) de su dibujo). */
function piloto(X, Y, s, a = 1) {
  if (a <= 0) return; const px = X - 58 * s, py = Y - 22 * s; x.save(); x.globalAlpha = a; x.fillStyle = '#FF4A30'; x.beginPath(); x.arc(px, py, 7.5 * s, 0, 7); x.fill(); x.restore();
  foco(px, py, 52 * s, `rgba(255,74,48,${.5 * a})`, 'rgba(255,74,48,0)', 'screen');
}
/** Lo que ve la cámara del estante, en coordenadas de pantalla. quien: 'puerta' | 'cara' | 'cama' | null */
function imagenCam(y, quien, filtro = '') {
  y.save(); y.filter = GRIS + filtro; D('vista', 0, 0, { y });
  if (quien === 'puerta') D('ente', 548, 1395, { s: .92, y });
  if (quien === 'cara') D('ente-cara', 548, 1395, { s: .92, y });
  if (quien === 'cama') { D('inclinada', 380, 1420, { s: 1.2, r: -28, a: .8, f: 'grayscale(1) brightness(8) blur(10px)', y }); D('inclinada', 380, 1420, { s: 1.2, r: -28, f: GRIS + ' brightness(1.6)', y }); }   // inclinada sobre la cama: el cuerpo entra por la derecha, la cara junto a tu almohada
  y.restore();
  y.save(); y.globalCompositeOperation = 'multiply'; const g = y.createRadialGradient(540, 900, 320, 540, 900, 1250); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#3A3A3A'); y.fillStyle = g; y.fillRect(0, 0, 1080, 1920); y.restore();
  y.save(); y.fillStyle = 'rgba(0,0,0,.13)'; for (let q = 0; q < 1920; q += 8) y.fillRect(0, q, 1080, 3); y.restore();
}
/** Rótulos de la transmisión: siguen ahí aunque la imagen esté negra. */
function rotulos(t, y) {
  y.save(); y.font = '78px "VT323"'; y.fillStyle = 'rgba(236,236,230,.9)'; y.fillText('CAM 1', 64, 150);
  y.textAlign = 'right'; y.fillText('EN VIVO', 1016, 150); if (Math.floor(t * 1.25) % 2 === 0) { y.fillStyle = '#E8432E'; y.beginPath(); y.arc(752, 124, 16, 0, 7); y.fill(); }
  y.textAlign = 'left'; y.fillStyle = 'rgba(236,236,230,.8)'; y.fillText(`03:00:${String(Math.max(0, Math.floor(t - E.MINUTO)) % 60).padStart(2, '0')}`, 64, 1846); y.restore();
}
/** Teléfono centrado en (X,Y). La pantalla va de (-280,-500) a (280,500); dentro(y) dibuja en coordenadas de pantalla (1080×1920). */
function movil(X, Y, s, r, dentro, { luz = 1, mano: conMano = 1 } = {}) {
  if (luz > 0) foco(X, Y, 980 * s, `rgba(196,202,208,${.15 * luz})`, 'rgba(196,202,208,0)', 'screen');
  x.save(); x.translate(X, Y); x.rotate(r * Math.PI / 180); x.scale(s, s); D('tel');
  x.save(); x.beginPath(); x.rect(-280, -500, 560, 1000); x.clip(); x.fillStyle = '#030404'; x.fillRect(-280, -500, 560, 1000);
  if (dentro) { x.translate(-280, -500); x.scale(560 / 1080, 1000 / 1920); dentro(x); } x.restore();
  x.fillStyle = 'rgba(255,255,255,.035)'; x.beginPath(); x.moveTo(-280, -500); x.lineTo(40, -500); x.lineTo(-280, 300); x.fill();
  if (conMano) D('tu-sostiene', 250, 700, { s: 1.5, r: -24 }); x.restore();
}

export const PLANOS = [
  (t, i, f) => { // 1 · Tres golpes; con el tercero, la manilla baja un poco
    const G = E.PUERTA, b = k(t, G[2] + .02, G[2] + .2, sale) * (1 - .6 * k(t, G[2] + .8, G[2] + 1.7));
    camara(t, 565, 930, mix(1.34, 1.42, k(t, i, f, lin)), 0, .6); puerta(t, golpe(t, G, 5, 12), b); },
  (t, i, f) => { // 2 · Abres: el pasillo, vacío
    const u = k(t, i + .08, i + 1.3, sale), ex = mix(958, -300, u), ar = mix(112, -300, u), ab = mix(1980, 2450, u);
    camara(t, 540, 950, mix(1.04, 1.16, k(t, i + .9, f, lin)), 0, .8); relleno('#0C0807');
    const P = (q, v) => [mix(122, ex, q), mix(mix(112, ar, q), mix(1980, ab, q), v)];
    capa(1, y => { D('pasillo');   // la luz de tu cuarto entra al pasillo cuando abres
      y.save(); y.globalCompositeOperation = 'screen'; const g = y.createLinearGradient(0, 1980, 0, 1080); g.addColorStop(0, AMBAR(.42 * u)); g.addColorStop(1, AMBAR(.05 * u)); y.fillStyle = g; y.beginPath(); y.moveTo(120, 1980); y.lineTo(430, 1080); y.lineTo(650, 1080); y.lineTo(960, 1980); y.fill(); y.restore();
      ambar(540, 2050, 1500, .45 * u, y); ambar(540, 880, 420, .1 * u, y);
      if (ex > -290) { const quad = (q0, q1, v0, v1, col, w) => { y.beginPath(); [[q0, v0], [q1, v0], [q1, v1], [q0, v1]].forEach(([q, v], n) => y[n ? 'lineTo' : 'moveTo'](...P(q, v))); y.closePath(); y.fillStyle = col; y.fill(); y.lineWidth = w; y.strokeStyle = '#0B1014'; y.stroke(); };
        quad(0, 1, 0, 1, '#3D271D', 10); quad(.14, .86, .07, .44, '#4A3023', 6); quad(.14, .86, .53, .92, '#4A3023', 6);
        const [kx, ky] = P(.9, .5); y.fillStyle = '#8A6A3A'; y.beginPath(); y.arc(kx, ky, 22 * mix(1, 1.6, u), 0, 7); y.fill(); y.stroke();
        const sl = k(u, .72, 1); D('tu-sostiene', kx + 18, ky + 190 + 700 * sl, { s: mix(1.15, 1.6, u), r: mix(-10, 6, u) }); } });
    sombra(540, 920, 1250, 'rgba(30,19,14,1)', 260); tono(1.22, 1.02); },
  (t, i, f) => { // 3 · Instalas la cámara en el estante; se enciende el piloto
    const u = k(t, i + .02, i + .75, sale), suelta = k(t, i + .9, i + 1.55, entra), Y = mix(830, 1058, u), X = mix(700, 640, u);
    camara(t, 600, mix(1000, 1015, k(t, i, f, lin)), mix(1.5, 1.58, k(t, i, f, lin)), 0, .7); relleno('#140D0A');
    capa(1, () => { D('estante'); D('camara', X, Y, { s: 1.15, r: mix(-8, 0, u) }); piloto(X, Y, 1.15, k(t, E.ENCIENDE, E.ENCIENDE + .08)); D('tu-sostiene', X + 150 + 120 * suelta, Y + 230 + 600 * suelta, { s: 1.15, r: -30 }); });
    ambar(-100, 1700, 1200, .3); sombra(620, 1000, 950, 'rgba(22,13,10,1)', 200); tono(1.28, .9); },
  (t, i, f) => { // 4 · El encuadre gira hacia el armario (la cámara sigue mirando la puerta)
    const u = k(t, i - .12, i + .34), vel = Math.sin(Math.PI * u), w = k(t, i + .34, f, sale); relleno('#140D0A');
    if (u < .5) { x.save(); x.translate(-1800 * u, 0); camara(t, 600, 1015, 1.58, 0, .7); capa(1, () => { D('estante'); D('camara', 640, 1058, { s: 1.15 }); piloto(640, 1058, 1.15); }); ambar(-100, 1700, 1200, .3); x.restore(); }
    else { x.save(); x.translate(1800 * (1 - u), 0); camara(t, mix(560, 430, w), mix(930, 800, w), mix(1.0, 1.32, w), 0, .7); capa(1, () => { D('armario'); D('hoja', 160, 560, { s: .44, r: -2 }); D('reloj-259', 1060, 1112, { s: .42 }); }); ambar(-200, 1300, 1500, .3); ambar(1060, 1100, 300, .2); x.restore(); }
    if (vel > .05) { x.save(); x.filter = `blur(${vel * 28}px)`; x.drawImage(c, 0, 0); x.restore(); }
    sombra(420, 760, 1050, 'rgba(22,13,10,1)', 200); tono(1.28, .9); },
  (t, i, f) => { // 5 · Las dos primeras reglas; al fondo, el reloj pasa a las 3:00
    const ya = t >= E.MINUTO, q = ya ? Math.exp(-(t - E.MINUTO) * 6) : 0;
    papel(t, 'hoja', 430, 330, mix(1.12, 1.18, k(t, i, f, lin)), { r: -1.5, cx: 500, cy: 640, oscuro: 'rgba(40,24,18,1)',
      fondo: () => { relleno('#140D0A'); x.save(); x.filter = 'blur(14px) brightness(.7)'; x.translate(-420, -560); x.scale(1.7, 1.7); D('armario'); x.restore(); } });
    D(ya ? 'reloj-300' : 'reloj-259', 700, 1300, { s: .62, f: 'blur(1.4px) brightness(.85)' }); ambar(700, 1290, 340, .16 + .14 * q);
    ambar(-100, 300, 1300, .2); tono(1.22, .92); },
  (t, i, f) => { // 6 · Vuelven a golpear: tomas el teléfono y abres la transmisión
    const G = E.VUELVEN, v = golpe(t, G, 4, 12), u = k(t, G[2] + .05, E.TEL - .05, sale), on = k(t, E.TEL, E.TEL + .25), m = mano(doce(t), 1.4);
    camara(t, 540, 830, mix(1.14, 1.2, k(t, i, f, lin)), 0, 1); relleno('#120C0A');
    capa(1, y => { y.translate(v * .6, 0); D('cama-pov'); }); ambar(-120, 1200, 1300, .3); sombra(540, 760, 1000, 'rgba(22,13,10,1)', 180);
    if (u > 0) movil(540 + m.dx, mix(2500, 800, u) + m.dy, .62, -3 + m.dr, y => { if (on > 0) { imagenCam(y, 'puerta', ' blur(20px)'); rotulos(t, y); y.save(); y.font = '64px "VT323"'; y.fillStyle = '#ECECE6'; y.textAlign = 'center'; y.fillText('CONECTANDO…', 540, 980); y.restore(); y.fillStyle = `rgba(0,0,0,${1 - on})`; y.fillRect(0, 0, 1080, 1920); } }, { luz: on });
    tono(1.28, .9); },
  (t, i, f) => { // 7 · En la pantalla: alguien frente a tu puerta, dentro del cuarto
    const w = k(t, i, f, lin), m = mano(doce(t), 1.1); relleno('#0D0908');
    x.save(); x.filter = 'blur(18px) brightness(.55)'; x.translate(-200, -300); x.scale(1.4, 1.4); D('cama-pov'); x.restore(); ambar(-120, 1500, 1200, .18);
    movil(520 + m.dx, 800 + m.dy, mix(1.16, 1.3, w), -2 + m.dr, y => { y.save(); y.translate(540, 960); y.scale(1.55, 1.55); y.translate(-560, -1010); imagenCam(y, 'puerta'); y.restore(); rotulos(t, y); });
    tono(1.25, .92); },
  (t, i, f) => { // 8 · Levantas la vista: la puerta, vacía
    const u = k(t, i, i + 1.15, sale); camara(t, 560, mix(1380, 950, u), mix(1.1, 1.0, u), 0, 1); relleno('#120C0A');
    capa(1, () => D('cuarto')); capa(1.7, () => { x.save(); x.filter = 'blur(12px)'; movil(560, 2180, .9, 6, y => { imagenCam(y, 'puerta'); }, { mano: 0, luz: .7 }); x.restore(); });
    ambar(-80, 1500, 1400, .34); sombra(560, 960, 1150, 'rgba(22,13,10,1)', 260); tono(1.3, .9); },
  (t, i, f) => { // 9 · Vuelves a la pantalla: en el mismo sitio, ahora mira a la cámara
    const w = k(t, i + .05, f, q => q * q * (3 - 2 * q)), Z = mix(1.12, 2.3, w), cy = mix(940, 690, w), m = mano(doce(t), .6); relleno('#000');
    x.save(); x.translate(540 + m.dx, 960 + m.dy); x.scale(Z, Z); x.translate(-548, -cy); imagenCam(x, 'cara'); x.restore(); rotulos(t, x);
    x.save(); x.font = '60px "VT323"'; x.fillStyle = 'rgba(236,236,230,.8)'; x.textAlign = 'right'; x.fillText(`ZOOM ×${Z.toFixed(1)}`, 1016, 1846); x.restore(); },
  (t, i, f) => { // 10 · Giro rápido a la hoja: la tinta de la regla 3 brilla
    const u = k(t, i, i + .34, sale); relleno('#140D0A'); x.save(); x.translate(1000 * (1 - u), 0);
    papel(t, 'hoja', 430, 400, mix(.98, 1.05, k(t, i, f, lin)), { r: 2, cx: 520, cy: 830, oscuro: 'rgba(40,24,18,1)', mascara: 'brillo3', brillo: mix(-.2, 1.15, k(t, i + .8, i + 2.4)),
      fondo: () => { relleno('#140D0A'); x.save(); x.filter = 'blur(10px) brightness(.75)'; x.translate(-200, -400); x.scale(1.4, 1.4); D('armario'); x.restore(); } });
    x.restore(); if (u < .95) { x.save(); x.filter = `blur(${(1 - u) * 30}px)`; x.drawImage(c, 0, 0); x.restore(); }
    ambar(-100, 400, 1300, .2); tono(1.22, .92); },
  (t, i, f) => { // 11 · Primer plano de la regla 3 (el capuchón suena lejos y la tinta vuelve a brillar)
    papel(t, 'hoja', 341, 585, mix(1.78, 1.88, k(t, i, f, lin)), { r: -2, cx: 474, cy: 1000, oscuro: 'rgba(30,18,14,1)', quieto: .5,
      fondo: () => { relleno('#140D0A'); x.save(); x.filter = 'blur(12px) brightness(.95)'; x.translate(-900, -1500); x.scale(2.6, 2.6); D('armario'); x.restore(); },
      detalles: [{ n: 'hoja-macro', x: 60, y: 430, desde: 1.5 }], mascara: 'brillo3', brillo: mix(-.2, 1.1, k(t, E.PLUMA - .1, E.PLUMA + 1.7)) });
    sombra(520, 860, 900, 'rgba(26,15,11,1)', 330); ambar(-150, 500, 1100, .18); tono(1.2, .94); },
  (t, i, f) => { // 12 · La tapas: el paño cae sobre la cámara
    const L = E.TAPA, u = k(t, i + .02, L, sale), puesto = t >= L, va = k(t, L + .35, L + 1.2, entra), apaga = k(t, L + .12, L + .4);
    camara(t, 630, 1010, mix(1.85, 1.98, k(t, i, f, lin)), 0, .7); relleno('#140D0A');
    capa(1, () => { D('estante'); D('camara', 640, 1058, { s: 1.15 });
      if (!puesto) { piloto(640, 1058, 1.15); const px = mix(900, 652, u), py = mix(560, 905, u); D('pano-mano', px, py, { s: .95, r: mix(-16, 0, u) }); D('tu-sostiene', px + 12, py + 180, { s: 1.05, r: -6 }); }
      else { D('pano-puesto', 652, 1048, { s: 1.12 }); D('tu-palma', 700 + 100 * va, 1140 + 800 * va, { s: 1.05, r: -12 }); foco(560, 1226, 150, `rgba(255,74,48,${.55 + .12 * Math.sin((t - L) * 3)})`, 'rgba(255,74,48,0)', 'screen'); } });
    ambar(-100, 1700, 1200, .3); sombra(640, 1040, 900, 'rgba(22,13,10,1)', 180); tono(1.28, .9);
    // Tu otra mano sostiene el teléfono, abajo: la transmisión se oscurece con el paño y queda negra
    x.save(); x.filter = 'blur(7px)'; movil(250, 1720, .62, -14, y => { if (apaga < 1) { imagenCam(y, null); y.fillStyle = `rgba(40,30,24,${lim(u * 1.2)})`; y.fillRect(0, 0, 1080, 1920 * u); y.fillStyle = `rgba(0,0,0,${apaga})`; y.fillRect(0, 0, 1080, 1920); } rotulos(t, y); }, { luz: 1 - apaga }); x.restore(); },
  (t, i, f) => { // 13 · Los golpes se detienen: tus manos sueltan la sábana. El teléfono, negro, sigue «en vivo»
    const sl = k(t, i + .2, f, sale); camara(t, 540, mix(930, 950, k(t, i, f, lin)), mix(1.04, 1.08, k(t, i, f, lin)), 0, .5); relleno('#2A201C');
    capa(1, () => { D('sabana'); movil(560, 640, .55, 9, y => rotulos(t, y), { mano: 0, luz: 0 }); });
    capa(1.05, () => { D(t >= i + .5 ? 'tu-relajada' : 'tu-puno', 250 - 14 * sl, 1560 + 40 * sl, { s: 1.35, sx: -1, r: 14 }); D(t >= i + .8 ? 'tu-relajada' : 'tu-puno', 820 + 10 * sl, 1580 + 36 * sl, { s: 1.35, r: -14 }); });
    ambar(-200, 200, 1500, .3); sombra(520, 1000, 1150, 'rgba(26,16,12,1)', 280); tono(1.25, .9); },
  (t, i, f) => { // 14 · Dos golpes detrás de tu cabeza: la mano se paraliza
    const G = E.CABECERA, v = golpe(t, G, 5, 14) + golpe(t, E.GOLPE, 28, 10), sl = k(t, i, G[0], lin), cierra = t >= G[0] + .09;
    camara(t, 560, 1060, mix(1.9, 1.98, k(t, i, f, lin)), 0, t < G[0] ? .4 : .05); relleno('#2A201C');
    capa(1, y => { y.translate(v, v * .4); D('sabana'); D(cierra ? 'tu-puno' : 'tu-relajada', 520 + 60 * sl, 1380 - 20 * sl, { s: 1.2, r: -10 }); });
    ambar(-200, 200, 1500, .3); sombra(560, 1000, 900, 'rgba(26,16,12,1)', 160); tono(1.3, .88); },
  (t, i, f) => { // 15 · Golpean tu cabecera: la cama tiembla y una sombra cae sobre la sábana
    const v = golpe(t, E.GOLPE, 22, 9), u = k(t, i + .05, f - .15, sale); camara(t, 540, 1000, mix(1.12, 1.2, k(t, i, f, lin)), 0, 1.2); relleno('#120C0A');
    capa(1, y => { y.translate(v * .6, v); D('cama-pov'); ambar(540, 2300, 1400, .3, y);
      // La sombra de alguien de pie detrás de la cabecera: la cabeza avanza sobre la sábana hacia tus pies
      y.save(); y.beginPath(); y.rect(-200, 1040, 1500, 1200); y.clip(); y.globalCompositeOperation = 'multiply'; D('s:ente', 520, 2700, { s: mix(.95, 2.0, u), a: .85, f: 'blur(5px)', y }); y.restore(); });
    sombra(540, 1200, 1100, 'rgba(22,13,10,1)', 200); tono(1.32, .88); },
  (t, i, f) => { // 16 · Arrancas el paño
    const L = E.DESTAPA, u = k(t, L, L + .32, sale), vel = Math.sin(Math.PI * k(t, L, L + .32, lin));
    camara(t, 640, 1030, mix(1.78, 1.62, k(t, i, f, sale)), -5, 1.6); relleno('#140D0A');
    capa(1, () => { D('estante'); D('camara', 640, 1058, { s: 1.15 }); piloto(640, 1058, 1.15, k(u, .3, .5)); x.save(); if (vel > .05) x.filter = `blur(${vel * 14}px)`;
      D('pano-puesto', 652 + 760 * u, 1048 - 820 * u, { s: 1.12, r: 60 * u }); D('tu-puno', 720 + 760 * u, 1180 - 820 * u, { s: 1.1, r: 20 + 30 * u }); x.restore(); });
    foco(260, 2050, 1000, `rgba(196,202,208,${.2 * k(u, .4, 1)})`, 'rgba(196,202,208,0)', 'screen');
    ambar(-100, 1700, 1200, .3); sombra(640, 1040, 900, 'rgba(22,13,10,1)', 180); tono(1.3, .9); },
  (t, i, f) => { // 17 · La transmisión vuelve: inmóvil junto a la cama, inclinada hacia ti
    const w = k(t, i, f, lin), m = mano(doce(t), 1.5); relleno('#0D0908');
    x.save(); x.filter = 'blur(18px) brightness(.5)'; x.translate(-200, -300); x.scale(1.4, 1.4); D('sabana'); x.restore(); ambar(-120, 1500, 1200, .16);
    movil(560 + m.dx, 880 + m.dy, mix(1.32, 1.46, w), 4 + m.dr, y => { y.save(); const Z = mix(1.0, 1.3, w); y.translate(540, 960); y.scale(Z, Z); y.translate(-mix(520, 440, w), -mix(1100, 1420, w)); imagenCam(y, 'cama'); y.restore(); rotulos(t, y); });
    tono(1.25, .92); },
  (t, i, f) => { // 18 · La pantalla se apaga; levantas la vista a la puerta. Tres golpes detrás de ti
    const u = k(t, i + .3, i + 1.05, sale), off = t >= E.APAGA, fl = golpe(t, E.DETRAS, 3, 10);
    camara(t, 565 + fl, mix(1520, 930, u), mix(1.2, 1.34, u), 0, .6 * (1 - u));
    puerta(t); capa(1.6, () => { x.save(); x.filter = 'blur(10px)'; movil(560, 2060, .9, 5, off ? null : y => imagenCam(y, 'cama'), { mano: 0, luz: off ? 0 : .7 }); x.restore(); }); },
];

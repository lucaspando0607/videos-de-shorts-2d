import { x, E, W, H, HUESO, TINTA, D, capa, camara, mano, foco, relleno, tono, lim, mix, k, sale, entra, lin, suave, doce, onda, azar, golpe, pestaneo } from '../../estilo/cine.js';
// Hogar por la mañana: una sola luz ámbar, lateral, que parte las caras en dos. La pantalla de la cámara es la única ventana fría.
const AMBAR = '242,166,90', FRIA = '200,220,235';
export const opciones = { siluetas: ['pi', 'mi-s2'] };

// ---------- Lo que se comparte ----------
/** Pupilas de la imitación: sin brillo, dentro de las cuencas de una persona dibujada en (X,Y) a escala s. */
function pupilas(X, Y, s, dx = 0, dy = 0, R = 6.5) { x.save(); x.translate(X, Y); x.scale(s, s); x.fillStyle = TINTA; for (const l of [-1, 1]) { x.beginPath(); x.arc(l * 42 + dx, -22 + dy, R, 0, 7); x.fill(); } x.restore(); }
/** La mitad derecha del cuadro, en sombra. */
function mitad(cx, ancho, col) { x.save(); const g = x.createLinearGradient(cx - ancho, 0, cx + ancho, 0); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, col); x.globalCompositeOperation = 'multiply'; x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore(); }
const ambar = (X, Y, R, a) => foco(X, Y, R, `rgba(${AMBAR},${a})`, `rgba(${AMBAR},0)`, 'screen');
const fria = (X, Y, R, a) => foco(X, Y, R, `rgba(${FRIA},${a})`, `rgba(${FRIA},0)`, 'screen');
const borde = (X, Y, R, r0, col = 'rgba(22,13,9,1)') => foco(X, Y, R, 'rgba(255,255,255,1)', col, 'multiply', 1, r0);
const borroso = (n, b, X = 0, Y = 0, o = {}) => { x.save(); x.filter = `blur(${b}px)`; D(n, X, Y, o); x.restore(); };
/** ¿Habla en este instante? Abre y cierra la boca dentro de sus tramos de voz. */
const habla = (q, L) => L.some(([a, b]) => q >= a && q < b) && [1, 1, 0, 1, 1, 0, 1, 0][Math.floor(q * 10) % 8] === 1;
/** El picaporte: gira despacio, sin ruido, desde el plano 23 hasta el final. */
const giro = t => 30 * k(t, E.GIRA[0], E.GIRA[1], lin);

// Letras de la pantalla (las decisiones). Centradas en la zona segura (x = 460), lejos del 15 % derecho y del 25 % de abajo.
function rotulo(txt, X, Y, tam, { a = 1, fam = '"League Gothic"', peso = 400, col = HUESO, max = 820, al = 'center' } = {}) {
  if (a <= 0) return; x.save(); x.globalAlpha = a; x.textAlign = al; let z = tam; x.font = `${peso} ${z}px ${fam}`; while (x.measureText(txt).width > max && z > 24) { z -= 2; x.font = `${peso} ${z}px ${fam}`; }
  x.lineJoin = 'round'; x.strokeStyle = TINTA; x.lineWidth = z * .19; x.strokeText(txt, X, Y); x.fillStyle = col; x.fillText(txt, X, Y); x.restore();
}
function opcionUI(letra, lineas, X, Y, w, h, { a = 1, luz = 0, tam = 58, fam = '"Barlow Condensed"', peso = 700 } = {}) {
  if (a <= 0) return; x.save(); x.globalAlpha = a;
  x.fillStyle = luz > 0 ? `rgba(${Math.round(mix(14, 120, luz))},${Math.round(mix(10, 70, luz))},${Math.round(mix(8, 30, luz))},.84)` : 'rgba(14,10,8,.78)'; x.beginPath(); x.roundRect(X, Y, w, h, 22); x.fill();
  x.lineWidth = 4 + 3 * luz; x.strokeStyle = luz > 0 ? `rgba(${AMBAR},${.6 + .4 * luz})` : 'rgba(242,238,227,.55)'; x.stroke();
  x.fillStyle = luz > 0 ? `rgb(${AMBAR})` : HUESO; x.beginPath(); x.arc(X + 64, Y + h / 2, 38, 0, 7); x.fill();
  x.fillStyle = TINTA; x.textAlign = 'center'; x.font = '400 64px "League Gothic"'; x.fillText(letra, X + 64, Y + h / 2 + 23);
  x.textAlign = 'left'; x.fillStyle = HUESO; x.font = `${peso} ${tam}px ${fam}`; lineas.forEach((l, j) => x.fillText(l, X + 128, Y + h / 2 + 20 + (j - (lineas.length - 1) / 2) * tam * 1.02)); x.restore();
}
/** Primera decisión: título, dos opciones y una barra de 3 s. */
function interfaz(t, a, luzB = 0) {
  if (a <= 0) return; const [b0, b1] = E.BARRA, q = 1 - k(t, b0, b1, lin);
  rotulo('¿QUÉ HARÍAS TÚ?', 460, 396, 122, { a });
  opcionUI('A', ['Mirarla a los ojos.'], 70, 1006, 780, 110, { a, tam: 64 });
  opcionUI('B', ['Comprobar la', 'fotografía familiar.'], 70, 1132, 780, 170, { a, luz: luzB, tam: 64 });
  x.save(); x.globalAlpha = a; x.fillStyle = 'rgba(14,10,8,.7)'; x.beginPath(); x.roundRect(66, 1318, 788, 30, 15); x.fill(); x.fillStyle = `rgb(${AMBAR})`; x.beginPath(); x.roundRect(72, 1324, Math.max(1, 776 * q), 18, 9); x.fill(); x.restore();
}

// ---------- La grabación (pantalla de 640 × 480) ----------
/** Lo que se ve en la cámara: la madre verdadera, llorando, con interferencias suaves (menos de 3 por segundo). */
function grab(t, { lado = 0, limpia = -1, salto = -1 } = {}) {
  const q = doce(t), s = .8, resp = Math.sin(q * 5.4) * 4 + Math.sin(q * 11) * 1.5;
  x.save(); x.fillStyle = '#4E463F'; x.fillRect(0, 0, 640, 480);
  x.fillStyle = '#3A322C'; x.fillRect(470, 30, 170, 450); x.fillStyle = '#16110E'; x.fillRect(492, 52, 130, 428);
  const lg = x.createRadialGradient(80, 110, 0, 80, 110, 260); lg.addColorStop(0, 'rgba(230,205,160,.55)'); lg.addColorStop(1, 'rgba(230,205,160,0)'); x.fillStyle = lg; x.fillRect(0, 0, 640, 480);
  const sj = salto >= 0 ? k(t, salto, salto + .02, lin) * (1 - k(t, salto + .1, salto + .13, lin)) : 0;
  const X = 300 + 16 * sj, Y = 210 + resp - 40 * sj, n = lado ? 'mv-lado' : pestaneo(q, E.PARPADEO_MV) ? 'mv-cierra' : habla(q, E.HABLA_MV) ? 'mv-habla' : 'mv-triste';
  D(n, X, Y, { s });
  // Lágrimas: dos surcos brillantes y una gota que baja
  x.save(); x.translate(X, Y); x.scale(s, s); x.lineCap = 'round'; x.strokeStyle = 'rgba(214,232,240,.75)'; x.lineWidth = 4;
  x.beginPath(); x.moveTo(-40, -2); x.quadraticCurveTo(-48, 30, -44, 70); x.moveTo(44, -2); x.quadraticCurveTo(50, 26, 46, 58); x.stroke();
  const gy = (q * .7) % 1; x.fillStyle = 'rgba(226,240,246,.85)'; x.beginPath(); x.arc(-46 + 2 * gy, 4 + 66 * gy, 4.5, 0, 7); x.fill(); x.restore();
  if (limpia >= 0) { const u = k(q, limpia, limpia + .4) * (1 - k(q, limpia + .7, limpia + 1.1)); if (u > .01) D('mv-mano', X - 70 * s + 30 * u, Y + mix(560, 120, u) * s, { s: .62, r: 14 }); }
  // Imagen de video: color lavado, líneas, interferencias
  x.globalCompositeOperation = 'color'; x.fillStyle = 'rgba(140,142,140,.62)'; x.fillRect(0, 0, 640, 480); x.globalCompositeOperation = 'source-over';
  x.fillStyle = 'rgba(0,0,0,.13)'; for (let y = 0; y < 480; y += 4) x.fillRect(0, y, 640, 1.6);
  const z = azar(Math.floor(t * 2.3) + 7); for (let j = 0; j < 2; j++) { const y = z() * 480, h = 4 + z() * 10; x.fillStyle = `rgba(235,235,228,${.06 + .06 * z()})`; x.fillRect(0, y, 640, h); x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(0, y + h, 640, h * .6); }
  if (sj > 0) { x.fillStyle = `rgba(240,240,232,${.22 * sj})`; x.fillRect(0, 170, 640, 54); x.fillStyle = `rgba(0,0,0,${.3 * sj})`; x.fillRect(0, 224, 640, 22); }
  const vg = x.createRadialGradient(320, 240, 160, 320, 240, 420); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); x.fillStyle = vg; x.fillRect(0, 0, 640, 480);
  x.font = '38px "VT323"'; x.fillStyle = 'rgba(236,236,226,.85)'; x.textAlign = 'left'; x.fillText('PLAY  00:00:' + String(14 + Math.max(0, Math.floor(t - E.MVOZ))).padStart(2, '0'), 26, 46);
  x.restore();
}
/** Dibuja la grabación dentro de la pantalla de la placa «cam» puesta en (X,Y) a escala s y giro r. */
function enPantalla(X, Y, s, r, fn) { x.save(); x.translate(X, Y); x.rotate(r * Math.PI / 180); x.scale(s, s); x.translate(-300, -180); x.beginPath(); x.rect(36, 86, 198, 148); x.clip(); x.translate(36, 86); x.scale(198 / 640, 148 / 480); fn(); x.restore(); }

export const PLANOS = [
  (t, i, f) => { // 1 · «Esta mañana mi madre tenía otra cara»: no parpadea; los ojos se mueven y la sonrisa llega despacio
    const q = doce(t), v = golpe(t, E.GOLPE, 10, 9), b = q < i + 1.3 ? 's0' : q < i + 2.5 ? 's1' : 's2';
    const dx = mix(-7, 0, k(q, i + .9, i + 1.5)) + 3 * k(q, i + 3.2, i + 3.7), dy = mix(3, 0, k(q, i + .9, i + 1.5));
    camara(t, 540, 930, mix(1, 1.05, k(t, i, f, lin)), 0, .45); relleno('#120C0A');
    capa(.4, () => borroso('cocina', 18));
    capa(1, () => { D('mic-' + b, 540 + v, 930, { s: 3.3 }); pupilas(540 + v, 930, 3.3, dx, dy); });
    ambar(120, 760, 1000, .32); mitad(610, 150, 'rgba(66,44,34,1)'); borde(520, 900, 1250, 380);
    if (t >= E.GOLPE) relleno('#000', .3 * Math.exp(-(t - E.GOLPE) * 6));
    tono(1.25, .95);
  },
  (t, i, f) => { // 2 · La cámara retrocede: prepara el desayuno, sin parpadear
    const q = doce(t), u = k(t, i, i + 2.7, sale), bx = Math.sin(q * 7) * 4, by = Math.abs(Math.sin(q * 7)) * 3;
    camara(t, mix(560, 590, u), mix(712, 800, u), mix(2.8, 1.55, u), 0, .6); relleno('#120C0A');
    capa(1, () => D('cocina', 0, 0));
    capa(1, () => { D('mi-s2', 560 + bx, 700 + by, { s: 1.15 }); pupilas(560 + bx, 700 + by, 1.15); });
    capa(1, y => { D('encimera', 0, 0); const a = q * 9; y.strokeStyle = '#1E1A16'; y.lineWidth = 10; y.lineCap = 'round'; y.beginPath(); y.moveTo(760 + Math.cos(a) * 34, 1104 + Math.sin(a) * 8); y.lineTo(690 + Math.cos(a) * 14, 1000); y.stroke(); });
    ambar(570, 520, 760, .22); borde(560, 860, 1250, 320); tono(1.25, .93);
  },
  (t, i, f) => { // 3 · «Mi padre también tenía otro rostro»: levanta la mirada hacia ti
    const q = doce(t), sube = k(q, i + 1.1, i + 2.5);
    camara(t, mix(610, 640, k(t, i, f, lin)), 1000, mix(1, 1.05, k(t, i, f, lin)), 1.5, .5); relleno('#120C0A');
    capa(1, () => D('cocina', 0, 0));
    capa(1, () => { const Y = 912 - 12 * sube; D('pi', 520, Y, { s: .82 }); pupilas(520, Y, .82, 0, mix(10, 0, sube));
      D('mi-s2', 852, 806, { s: .76 }); pupilas(852, 806, .76, -3, 0); D('mi-sostiene', 955, 1196, { s: .46, r: -14 }); D('taza', 912, 1080, { s: .5 }); });
    capa(1.08, () => D('mesa', 0, 0));
    ambar(560, 560, 860, .22); borde(540, 960, 1300, 320); tono(1.25, .93);
  },
  (t, i, f) => { // 4 · Contraplano: Mateo parpadea; el padre gira la cabeza hacia él
    const q = doce(t), gira = k(q, i + .3, i + 2.6), cierra = pestaneo(q, [i + .7, i + 2.3]), n = cierra ? 'mt-cierra' : q < i + 1.5 ? 'mt-mira' : 'mt-mira2';
    camara(t, 540, 900, mix(1.08, 1.18, k(t, i, f, lin)), 0, .6); relleno('#0C0806');
    capa(1, () => D('puerta-cocina', 0, 0));
    capa(1, () => D(n, 540, 800 + onda(q * 2) * 4, { s: 1.75 }));
    ambar(80, 760, 1000, .3); mitad(640, 220, 'rgba(56,38,28,1)');
    capa(1.5, () => borroso('s:pi', 12, mix(70, 160, gira), 1200, { s: 2.3, r: mix(8, -10, gira) }));
    borde(560, 860, 1250, 330); tono(1.25, .93);
  },
  (t, i, f) => { // 5 · Deja la taza. Los dos miran a Mateo: ni un parpadeo
    const q = doce(t), L = E.TAZA, baja = k(q, i + .05, L, sale), suelta = k(q, L + .25, L + .85, entra), v = golpe(t, L, 3, 14);
    camara(t, 540, 960, mix(1.02, 1.07, k(t, i, f, lin)), 0, .5); relleno('#120C0A');
    capa(.5, () => borroso('cocina', 12));
    capa(.8, () => { x.save(); x.filter = 'blur(2.5px)'; D('pi', 320, 790, { s: .95 }); pupilas(320, 790, .95, 5, 1); D(habla(q, E.HABLA) ? 'mi-hs' : 'mi-s2', 770, 770, { s: .95 }); pupilas(770, 770, .95, -5, 1); x.restore(); });
    capa(1, y => { y.save(); y.translate(540, 1500); y.scale(1.7, 1.7); y.translate(-540, -1380); D('mesa', 0, 0); y.restore(); });
    capa(1.05, () => { const Y = mix(1060, 1322, baja) + v; D('taza', 560, Y, { s: 1.05 }); D('mi-sostiene', 820 + 360 * suelta, Y + 30 - 220 * suelta, { s: .95, r: -100 }); });
    ambar(560, 600, 900, .2); borde(540, 1000, 1250, 300); tono(1.25, .93);
  },
  (t, i, f) => { // 6 · «¿Otra vez tuviste pesadillas, cariño?»: se acerca con la sonrisa fija
    const q = doce(t), u = k(q, i, f + .3, lin), s = mix(1.85, 2.4, u), X = mix(610, 560, u), Y = mix(750, 715, u);
    camara(t, 540, 960, 1.04, 0, .5); relleno('#120C0A');
    capa(.5, () => borroso('cocina', 14, 0, -120));
    capa(1, () => { D(habla(q, E.HABLA) ? 'mi-hs' : 'mi-s2', X, Y, { s }); pupilas(X, Y, s, -3, 1); });
    capa(1.4, () => borroso('mt-esp', 7, 1050, 990, { s: 2.6 }));
    ambar(120, 700, 1000, .28); mitad(X + 60, 220, 'rgba(60,40,30,1)'); borde(520, 860, 1250, 340); tono(1.25, .93);
  },
  (t, i, f) => { // 7 · «Ven, mírame»: la mano hacia la mejilla; Mateo retrocede. Recuerdo: la madre verdadera, que parpadea
    const q = doce(t), R = E.RECUERDO;
    if (t < R) {
      const u = k(q, i, R, sale), w = k(t, i + .15, R, sale);
      camara(t, 540, 900, mix(1.12, .98, w), mix(0, -3.5, w), .9); relleno('#120C0A');
      capa(.5, () => borroso('cocina', 16, 0, -160));
      capa(1, () => { D(habla(q, E.HABLA) ? 'mi-hs' : 'mi-s2', 540, 690, { s: 2.45 }); pupilas(540, 690, 2.45, 0, 0, 7.5); });
      capa(1.25, () => D('mi-palma', mix(640, 590, u), mix(2150, 1330, u), { s: mix(1.6, 2.3, u), r: mix(-20, -8, u) }));
      ambar(110, 700, 1000, .28); mitad(640, 220, 'rgba(60,40,30,1)'); borde(540, 860, 1250, 330); tono(1.25, .93);
    } else {
      camara(t, 540, 900, mix(1.04, 1.1, k(t, R, f, lin)), 0, .4); relleno('#2A1E16');
      capa(.6, () => borroso('sala', 14));
      capa(1, () => D(pestaneo(q, [R + .3]) ? 'abrazo-c' : 'abrazo', 560, 740, { s: 1.8 }));
      relleno('#B49A80', .55, 'color'); relleno('#F2E2C8', .12, 'screen'); borde(540, 860, 1100, 300, 'rgba(60,44,34,1)');
      relleno('#FFF2DC', .5 * Math.exp(-(t - R) * 12), 'screen');
    }
  },
  (t, i, f) => { // 8 · «Observa sus ojos»: se oscurecen, redondos y sin brillo. No parpadean
    const u = k(t, i + .15, f - .1), s = mix(5.3, 5.9, k(t, i, f, lin)), m = mano(t, .35), X = 540 + m.dx, Y = 940 + m.dy;
    relleno('#120C0A'); D('mic-s2', X, Y, { s }); D('mio', X, Y, { s });
    x.save(); x.translate(X, Y); x.scale(s, s); x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgba(110,88,78,${.75 * u})`; for (const l of [-1, 1]) { x.beginPath(); x.arc(l * 42, -22, 18.5, 0, 7); x.fill(); } x.restore();
    pupilas(X, Y, s, 0, 0, mix(6.5, 15.5, u));
    ambar(60, 700, 900, .25); mitad(650, 200, 'rgba(56,36,28,1)'); borde(540, 860, 1200, 360); tono(1.3, .92);
  },
  (t, i, f) => { // 9 · La imagen se congela: ¿qué harías tú?
    camara(i + .1, 540, 900, mix(.98, 1.01, k(t, i, f, lin)), -3.5, 0); relleno('#120C0A');
    capa(.5, () => borroso('cocina', 16, 0, -160));
    capa(1, () => { x.save(); x.filter = 'blur(3px)'; D('mi-s2', 540, 690, { s: 2.45 }); pupilas(540, 690, 2.45, 0, 0, 14); x.restore(); });
    capa(1.25, () => D('mi-palma', 590, 1330, { s: 2.3, r: -8 }));
    relleno('#6E625A', .55, 'color'); relleno('#000', .38);
    const lt = E.BARRA[0], ph = t < lt ? 0 : ((t - lt) / .83) % 1, pulso = Math.exp(-ph * 9) + .6 * Math.exp(-Math.max(0, ph - .18) * 9) * (ph > .18 ? 1 : 0);
    borde(540, 900, mix(1150, 1050, pulso * (t < E.BARRA[1] ? 1 : 0)), 300, 'rgba(10,6,5,1)');
    tono(1.2, .92); interfaz(t, k(t, i, i + .25));
  },
  (t, i, f) => { // 10 · Mateo elige la B; la interfaz desaparece y se da la vuelta
    const q = doce(t), B = E.BARRA[1], luz = k(t, B, B + .12), a = 1 - k(t, B + .35, B + .7), va = k(q, B + .5, f - .1, entra);
    camara(t, 540, 880, 1.04, 0, .6); relleno('#0C0806');
    capa(1, () => D('puerta-cocina', 0, 0));
    const n = pestaneo(q, [i + .55]) ? 'mt-cierra' : t < B + .45 ? 'mt-abajo' : 'mt-lado';
    capa(1, () => { if (va > .02) x.filter = `blur(${va * 16}px)`; D(n, 540 - 760 * va, 700 + onda(q * 2) * 4, { s: 1.92, r: -6 * va }); x.filter = 'none'; });
    ambar(1000, 700, 1000, .26); mitad(470, 240, 'rgba(56,38,28,1)'); borde(540, 860, 1250, 320); relleno('#000', .22 * a);
    tono(1.22, .93); interfaz(t, a, luz);
  },
  (t, i, f) => { // 11 · «Busqué nuestra fotografía familiar»: cruza la sala hasta el aparador
    const q = doce(t), u = k(t, i, f, suave), paso = Math.sin(q * 8.5);
    camara(t, mix(420, 560, u), 1000, mix(1.12, 1.18, u), 0, .8); relleno('#120C0A');
    capa(1, () => { D('sala', 0, 0); D('foto', 600, 922, { s: .15 }); });
    capa(1.3, y => { y.fillStyle = '#2A1812'; y.beginPath(); y.moveTo(-200, 1560); y.bezierCurveTo(100, 1470, 500, 1480, 900, 1520); y.lineTo(900, 2400); y.lineTo(-200, 2400); y.closePath(); y.fill(); y.strokeStyle = TINTA; y.lineWidth = 9; y.stroke(); });
    x.save(); x.filter = 'brightness(.78)'; D('mt-esp', mix(250, 430, u), mix(760, 800, u) - Math.abs(paso) * 14, { s: mix(1.72, 1.5, u), r: paso * 1.5 }); x.restore();
    ambar(980, 560, 900, .25); borde(560, 900, 1300, 320); tono(1.25, .93);
  },
  (t, i, f) => { // 12 · La foto: sus padres de verdad y un hueco entre los dos. Las manos tiemblan
    const F = E.FOTO, tiembla = mix(.5, 2.4, k(t, i, F + .3)), m = mano(t * 1.7, tiembla), s = mix(1.02, 1.2, k(t, i, f, lin)) + .06 * k(t, F, F + .8), X = 540 + m.dx, Y = 800 + m.dy;
    relleno('#1A110D'); borroso('sala', 16, -200, -300, { s: 1.3 }); relleno('#000', .35);
    x.save(); x.translate(X, Y); x.rotate(m.dr * .035); x.translate(-X, -Y);
    D('foto', X, Y, { s }); D('tm-sostiene', X - 410 * s, Y + 430 * s, { s: 1.25, r: 24 }); D('tm-sostiene', X + 410 * s, Y + 430 * s, { s: 1.25, r: -24, sx: -1 });
    x.restore();
    ambar(80, 600, 1000, .25); borde(X, Y - 20, mix(1050, 800, k(t, F, F + .6)), 360); tono(1.22, .94);
  },
  (t, i, f) => { // 13 · «Yo.»: en el cristal del marco, ella, de pie detrás de él
    const m = mano(t * 1.8, 2.2), s = mix(2.35, 2.75, k(t, i, f, lin)), ap = k(t, E.YO - .45, E.YO + .55), X = 540 + m.dx, Y = 860 + m.dy;
    relleno('#120C0A'); x.save(); x.translate(X, Y); x.scale(s, s); x.translate(-450, -400); D('foto', 450, 350); D('foto-m', 450, 350);
    x.beginPath(); x.rect(100, 100, 700, 500); x.clip();
    x.globalCompositeOperation = 'multiply'; x.filter = 'blur(3px)'; D('s:mi-s2', 452, 322, { s: .52, a: .62 * ap }); x.filter = 'none'; x.globalCompositeOperation = 'screen';
    for (const l of [-1, 1]) { x.fillStyle = `rgba(236,228,210,${.6 * ap})`; x.beginPath(); x.arc(452 + l * 42 * .52, 322 - 22 * .52, 21 * .52, 0, 7); x.fill(); }
    x.globalCompositeOperation = 'source-over'; x.fillStyle = `rgba(11,16,20,${.85 * ap})`; for (const l of [-1, 1]) { x.beginPath(); x.arc(452 + l * 42 * .52, 322 - 22 * .52, 3.6, 0, 7); x.fill(); }
    x.restore();
    ambar(60, 600, 900, .2); borde(540, 880, 950, 260, 'rgba(14,8,6,1)'); tono(1.28, .92);
  },
  (t, i, f) => { // 14 · «Corrí a mi habitación»: escaleras arriba, a la carrera
    const q = doce(t), u = k(t, i, f, lin), paso = Math.sin(q * 11);
    camara(t, 540, mix(1380, 700, u), mix(1.0, 1.5, u), paso * 1.4, 1.6); relleno('#0C0806');
    capa(1, () => { if (u > .02) x.filter = 'blur(2px)'; D('escalera', 0, 0); x.filter = 'none'; });
    const sube = (q * 3.4) % 1;
    x.save(); x.filter = `blur(${2 + Math.abs(paso) * 3}px) brightness(.7)`; D('mt-esp', 470 + paso * 22, mix(900, 760, u) - 46 * Math.sin(Math.PI * sube), { s: mix(1.9, 1.6, u), r: paso * 3 }); x.restore();
    x.save(); const g = x.createLinearGradient(0, 1380, 0, 1920); g.addColorStop(0, 'rgba(8,5,4,0)'); g.addColorStop(1, 'rgba(8,5,4,.95)'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore();
    ambar(540, 300, 700, .3); borde(540, 820, 1250, 300); tono(1.25, .93);
  },
  (t, i, f) => { // 15 · Bajo la cama: levanta la colcha y agarra una cámara que nunca había visto
    const q = doce(t), lev = k(q, i + .05, i + .6, sale), C = E.COGE, llega = k(q, i + .7, C, sale), saca = k(q, C + .45, f + .2, entra);
    camara(t, 540, 1000, mix(1.04, 1.1, k(t, i, f, lin)), 0, .5); relleno('#0D0806');
    capa(1, () => D('bajocama', 0, 0));
    // Al otro lado de la colcha, el cuarto con luz de mañana
    capa(1, y => { y.save(); y.beginPath(); y.rect(-60, 250, 1200, 470); y.clip(); y.filter = 'blur(10px) brightness(1.25)'; D('cuarto', 0, -900); y.filter = 'none'; y.restore(); });
    capa(1.1, () => { const Yc = 300 - 250 * lev; D('colcha', 0, Yc); D('tm-relajada', 430, Yc + 250, { s: 1.05, r: 180 }); });
    capa(1, y => { y.fillStyle = '#0A0605'; y.fillRect(-60, -60, 1200, 300); y.fillStyle = '#140C09'; for (let j = 0; j < 6; j++) y.fillRect(-60 + j * 220, -60, 70, 320); y.strokeStyle = TINTA; y.lineWidth = 6; y.strokeRect(-60, 230, 1200, 30); });
    foco(540, 480, 1000, `rgba(${AMBAR},${.15 + .4 * lev})`, `rgba(${AMBAR},0)`, 'screen'); ambar(560, 1150, 700, .1 + .22 * lev);
    capa(1, () => { if (t < C) { D('cam-cerrada', 560, 1180, { s: 1, r: -4 }); D('tm-relajada', mix(1000, 700, llega), mix(2000, 1430, llega), { s: 1.1, r: -36 }); } else D('cam-agarre', 560 + 620 * saca, 1180 - 480 * saca, { s: 1, r: -4 + 12 * saca }); });
    borde(560, 1100, 1250, 300, 'rgba(10,6,5,1)'); tono(1.25, .95);
  },
  (t, i, f) => { // 16 · La pantalla se enciende sola: su cara, iluminada desde abajo
    const q = doce(t), Ei = E.ENCIENDE, on = k(t, Ei, Ei + .18), m = mano(q, .8);
    camara(t, 540, 900, mix(1.05, 1.1, k(t, i, f, lin)), 0, .5); relleno('#0C0806');
    capa(.7, () => borroso('cuarto', 6));
    capa(1, () => { D(pestaneo(q, [Ei + .35]) ? 'mt-cierra' : 'mt-abajo', 540, 700 + onda(q * 2) * 3, { s: 1.92 });
      D('cam-cerrada', 560 + m.dx, 1430 + m.dy, { s: 1.15, sx: -1 }); D('tm-sostiene', 330 + m.dx, 1660 + m.dy, { s: 1.2, r: 22 }); D('tm-sostiene', 800 + m.dx, 1670 + m.dy, { s: 1.2, r: -22, sx: -1 }); });
    ambar(60, 700, 900, .26); mitad(640, 220, 'rgba(50,34,26,1)'); borde(540, 900, 1250, 300);
    if (on > 0) { fria(560, 1260, 900, .42 * on); fria(560, 880, 520, .16 * on); }
    tono(1.25, .93);
  },
  (t, i, f) => { // 17 · La grabación: «Mateo, si estás viendo esto, escapa por la ventana». Parpadea
    const m = mano(t, 1); relleno('#07090A'); x.save(); x.translate(m.dx, m.dy);
    x.fillStyle = '#22282C'; x.strokeStyle = TINTA; x.lineWidth = 9; x.beginPath(); x.roundRect(26, 410, 1028, 816, 34); x.fill(); x.stroke();
    x.save(); x.beginPath(); x.rect(60, 444, 960, 720); x.clip(); x.translate(60, 444); x.scale(1.5, 1.5); grab(t); x.restore();
    x.strokeStyle = '#0B0E10'; x.lineWidth = 6; x.strokeRect(60, 444, 960, 720);
    D('tm-sostiene', 150, 1400, { s: 1.3, r: 30 }); D('tm-sostiene', 930, 1400, { s: 1.3, r: -30, sx: -1 }); x.restore();
    borde(540, 800, 950, 560, 'rgba(8,6,6,1)');
  },
  (t, i, f) => { // 18 · «No abras la puerta.»: se seca una lágrima, la imagen salta y mira fuera de cuadro
    const m = mano(t, 1.2), X = 900 + m.dx, Y = 930 + m.dy, s = 2.6, r = -3 + m.dr;
    relleno('#0C0806'); borroso('mt-abajo', 12, 560, 260, { s: 2.6 }); relleno('#000', .45);
    D('cam', X, Y, { s, r }); enPantalla(X, Y, s, r, () => grab(t, { salto: E.SALTO, limpia: E.LIMPIA, lado: t > E.MIRA_FUERA ? 1 : 0 }));
    D('tm-sostiene', X - 660, Y + 400, { s: 1.35, r: 25 }); D('tm-sostiene', X - 80, Y + 490, { s: 1.35, r: -10, sx: -1 });
    fria(470, 880, 700, .18); borde(520, 900, 1100, 380, 'rgba(8,6,6,1)'); tono(1.2, .95);
  },
  (t, i, f) => { // 19 · La reconoce: parpadea y entreabre la boca
    const q = doce(t), n = pestaneo(q, [i + .3]) ? 'mtc-cierra' : q < i + .7 ? 'mtc-b' : 'mtc-alerta';
    camara(t, 540, 940, mix(1, 1.06, k(t, i, f, lin)), 0, .4); relleno('#0C0806');
    capa(.4, () => { x.save(); x.filter = 'blur(14px) brightness(.6)'; D('cuarto', 0, 0); x.restore(); });
    capa(1, () => D(n, 540, 900, { s: 3.2 }));
    fria(540, 1560, 1050, .4); ambar(40, 760, 900, .2); mitad(640, 170, 'rgba(46,32,26,1)'); borde(540, 900, 1200, 360); tono(1.25, .94);
  },
  (t, i, f) => { // 20 · «Pero al mirar por la ventana,»: dos dedos apartan la persiana
    const q = doce(t), tira = k(q, E.PERSIANA, E.PERSIANA + .5, sale), m = mano(t, .7), fx = 470 + m.dx, PASO = 92, ALTO = 70, J = 10;
    relleno('#E9B47C'); borroso('jardin', 9, -100, -300, { s: 1.2 }); foco(540, 960, 900, 'rgba(255,236,206,.55)', 'rgba(255,236,206,0)', 'screen');
    let yJ = 0;
    for (let j = -1; j < 22; j++) {
      const y0 = j * PASO + 60 + m.dy * .3, cae = j >= J ? tira * 130 * Math.exp(-(j - J) * .75) : 0, Y = X0 => y0 + cae * Math.exp(-(((X0 - fx) / 240) ** 2));
      if (j === J) yJ = Y(fx);
      x.beginPath(); x.moveTo(-40, Y(-40)); for (let X0 = 0; X0 <= 1120; X0 += 40) x.lineTo(X0, Y(X0)); for (let X0 = 1120; X0 >= -40; X0 -= 40) x.lineTo(X0, Y(X0) + ALTO); x.closePath();
      x.fillStyle = '#B4764A'; x.fill(); x.strokeStyle = TINTA; x.lineWidth = 4; x.stroke();
      x.beginPath(); x.moveTo(-40, Y(-40) + 7); for (let X0 = 0; X0 <= 1120; X0 += 40) x.lineTo(X0, Y(X0) + 7); x.strokeStyle = 'rgba(242,196,140,.7)'; x.lineWidth = 4; x.stroke();
    }
    x.strokeStyle = 'rgba(30,20,14,.7)'; x.lineWidth = 5; for (const X0 of [220, 860]) { x.beginPath(); x.moveTo(X0, 0); x.lineTo(X0, H); x.stroke(); }
    D('tm-dos', fx + 24, yJ + 300, { s: 1.2, r: 3 });
    borde(500, 960, 1150, 380, 'rgba(36,22,14,1)'); tono(1.18, .96);
  },
  (t, i, f) => { // 21 · «vi a mis verdaderos padres en el jardín»: el padre señala la puerta principal
    const q = doce(t), S0 = E.SENALA, zu = k(t, i + 1.3, f, suave);
    camara(t, mix(540, 640, zu), mix(980, 1060, zu), mix(1, 1.85, zu), 0, .5); relleno('#3A3A22');
    capa(1, y => { D('jardin', 0, 0); y.fillStyle = 'rgba(20,16,8,.45)'; for (const [X, Y] of [[600, 1300], [756, 1310]]) { y.beginPath(); y.ellipse(X, Y, 90, 26, -.25, 0, 7); y.fill(); }
      const pp = q < S0 - .45 ? 'abajo' : q < S0 ? 'arriba' : 'senala', mp = q < i + 1 ? 'pecho' : 'cabeza';
      x.save(); x.filter = 'blur(1.2px)'; D('pj-' + pp, 560, 1040 + (pp === 'arriba' ? -6 : 0), { s: .5 }); D('mj-' + mp, 720, 1062, { s: .48 }); x.restore(); });
    x.save(); x.filter = 'blur(12px)'; x.fillStyle = '#3A2418'; x.fillRect(-40, -40, 1160, 220); x.fillRect(-40, 1800, 1160, 160); x.restore();
    ambar(900, 300, 1100, .22); borde(560, 960, 1250, 360, 'rgba(30,24,12,1)'); tono(1.2, .95);
  },
  (t, i, f) => { // 22 · «Me pedían que bajara»: se gira hacia la cámara; en la pantalla, ella sigue mirando
    const q = doce(t), u = k(q, i + .45, i + .85), m = mano(q, 1);
    camara(t, 420, 760, 1.18, 0, .5); relleno('#120C0A');
    capa(1, () => D('cuarto', 0, 0));
    const n = q < i + .45 ? 'mt-lado' : q < i + .62 ? 'mt-mira2' : pestaneo(q, [i + 1.35]) ? 'mt-cierra' : 'mt-abajo';
    capa(1, () => D(n, 470, 700 + onda(q * 2) * 3 + 12 * u, { s: 1.92 }));
    mitad(700, 260, 'rgba(50,34,26,1)');
    const X = 900 + m.dx, Y = 1540 + m.dy, s = 2.1, r = -10;
    D('cam', X, Y, { s, r }); enPantalla(X, Y, s, r, () => grab(t)); D('tm-sostiene', X - 330, Y + 330, { s: 1.4, r: 14 });
    ambar(260, 620, 900, .3); fria(560, 1500, 700, .22); borde(500, 900, 1250, 330); tono(1.22, .94);
  },
  (t, i, f) => { // 23 · «La última vez que elegiste,»: el picaporte empieza a girar, sin ruido
    const m = mano(t, .5); relleno('#120C0A');
    x.save(); x.translate(560 + m.dx, 900 + m.dy); x.scale(2.3, 2.3); x.translate(-300, -930); D('puerta', 0, 0); D('manija', 165, 920, { sx: -1, r: giro(t) });
    x.strokeStyle = TINTA; x.lineWidth = 4; x.fillStyle = '#B49A6A'; x.beginPath(); x.arc(165, 1086, 13, 0, 7); x.fill(); x.stroke(); x.restore();
    ambar(0, 900, 800, .26); borde(420, 880, 950, 260); tono(1.28, .93);
  },
  (t, i, f) => { // 24 · «alguien murió.»: retrocede con la cámara contra el pecho; el picaporte sigue girando
    const q = doce(t), u = k(q, i, f, sale), tb = mano(t * 2.4, 1.6);
    camara(t, 560, 900, 1, 0, .6); relleno('#0C0806');
    capa(1, () => D('cuarto', 0, 0));
    capa(1, () => D('mt-pecho', 600 + tb.dx, mix(600, 680, u), { s: mix(1.7, 1.45, u) }));
    x.save(); const g = x.createLinearGradient(0, 1450, 0, 1920); g.addColorStop(0, 'rgba(8,5,4,0)'); g.addColorStop(1, 'rgba(8,5,4,.92)'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore();
    capa(1.6, () => { x.save(); x.filter = 'blur(5px)'; x.fillStyle = '#3A2418'; x.fillRect(-300, -300, 420, 2600); x.strokeStyle = TINTA; x.lineWidth = 10; x.strokeRect(-300, -300, 420, 2600); D('manija', 40, 1120, { s: 1, sx: -1, r: giro(t) }); x.restore(); });
    ambar(420, 600, 900, .26); mitad(700, 240, 'rgba(48,32,24,1)'); borde(560, 860, 1200, 300); tono(1.25, .92);
  },
  (t, i, f) => { // 25 · ¿Qué debería hacer Mateo? Arriba, la caída; abajo, la puerta
    const u = k(t, i, f, lin), a = k(t, i + .1, i + .4), m = mano(t, .5);
    relleno('#0C0806');
    x.save(); x.beginPath(); x.rect(0, 0, W, 900); x.clip(); x.translate(540, 450); x.scale(mix(1, 1.08, u), mix(1, 1.08, u)); x.translate(-540, -450); D('caida', 0, 0); x.restore();
    x.save(); x.beginPath(); x.rect(0, 0, W, 900); x.clip(); D('tm-relajada', 270 + m.dx, 1060, { s: 1.05, r: 6 }); D('tm-relajada', 800 + m.dx, 1066, { s: 1.05, r: -6, sx: -1 }); x.restore();
    x.save(); x.beginPath(); x.rect(0, 1030, W, 890); x.clip(); x.translate(560 + m.dx, 1450 + m.dy); x.scale(1.55, 1.55); x.translate(-300, -930); D('puerta', 0, 0); D('manija', 165, 920, { sx: -1, r: giro(t) }); x.restore();
    ambar(300, 300, 800, .18); relleno('#000', .22);
    x.fillStyle = TINTA; x.fillRect(0, 900, W, 130); x.fillStyle = `rgba(${AMBAR},.6)`; x.fillRect(0, 900, W, 4); x.fillRect(0, 1026, W, 4);
    rotulo('¿QUÉ DEBERÍA HACER MATEO?', 460, 1000, 86, { a });
    opcionUI('A', ['ESCAPAR POR LA VENTANA'], 70, 640, 780, 112, { a, tam: 64, fam: '"League Gothic"', peso: 400 });
    opcionUI('B', ['BAJAR CON SUS PADRES'], 70, 1100, 780, 112, { a, tam: 64, fam: '"League Gothic"', peso: 400 });
  },
  (t, i, f) => { // 26 · Comenta A o B. La puerta empieza a abrirse: en la rendija, media cara (vuelve al plano 1)
    const ab = k(doce(t), E.ABRE, f - .3, q => q ** 1.3), gap = 520 * ab, m = mano(t, .4);
    relleno('#0C0806');
    if (gap > 1) { x.save(); x.beginPath(); x.rect(40, 0, gap, H); x.clip(); relleno('#4A3022'); ambar(200, 760, 900, .8); D('mic-s0', 540, 930, { s: 3.3 }); pupilas(540, 930, 3.3); mitad(610, 150, 'rgba(66,44,34,1)'); x.restore(); }
    x.save(); x.translate(m.dx, m.dy); x.save(); x.translate(40 + gap, 0); x.scale(1 - .25 * ab, 1); x.translate(-40, 0); D('puerta', 0, 0); D('manija', 165, 920, { sx: -1, r: giro(t) }); x.restore();
    x.fillStyle = '#1E130F'; x.fillRect(-20, -20, 60, H + 40); x.restore();
    if (gap > 1) { x.save(); x.globalCompositeOperation = 'screen'; x.filter = 'blur(14px)'; x.fillStyle = `rgba(${AMBAR},.5)`; x.fillRect(32, 0, 14, H); x.fillRect(32 + gap, 0, 12, H); x.restore(); }
    borde(500, 900, 1200, 320); relleno('#000', .45 * k(t, f - .55, f - .05));
    rotulo('COMENTA A O B', 460, 420, 150, { a: k(t, i + .05, i + .35) * (1 - k(t, f - .5, f - .2)) });
  },
];

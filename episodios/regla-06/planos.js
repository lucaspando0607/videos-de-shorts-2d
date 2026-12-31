import { x, c, E, W, H, D, capa, camara, mano, foco, relleno, tono, lim, mix, k, sale, entra, lin, suave, doce, golpe } from '../../estilo/cine.js';
export const opciones = { siluetas: ['criatura', 'garra'], colorSilueta: '#0A0605' };
const AMB = 'rgba(242,166,90,', BLANCO = 'rgba(255,255,255,1)';   // la única luz de color: la lámpara
const rot = (X, Y, a) => [X * Math.cos(a) - Y * Math.sin(a), X * Math.sin(a) + Y * Math.cos(a)];

/** Marco con su foto. cont(y) dibuja la foto en coordenadas del hueco (800 × 1110). dorso: se ve la parte de atrás. */
function marco(FX, FY, S, R, cont, { sy = 1, sx = 1, brillo = .5, dorso } = {}) {
  x.save(); x.translate(FX, FY); x.rotate(R * Math.PI / 180); x.scale(S * sx, S * sy);
  if (dorso) { D('dorso', 0, 0); x.restore(); return; }
  x.save(); x.beginPath(); x.rect(-402, -557, 804, 1114); x.clip(); x.translate(-400, -555); cont(x);
  x.globalCompositeOperation = 'screen'; x.fillStyle = `rgba(255,236,214,${.08 * brillo})`; x.beginPath(); x.moveTo(140, 0); x.lineTo(430, 0); x.lineTo(80, 1110); x.lineTo(-210, 1110); x.fill(); x.beginPath(); x.moveTo(540, 0); x.lineTo(610, 0); x.lineTo(260, 1110); x.lineTo(190, 1110); x.fill(); x.restore();
  D('marco', 0, 0); x.restore();
}
/** Tus dos manos sujetan el marco: el pulgar de cada una cae en (±ex, ey) del marco. La izquierda lleva la pulsera. */
function manos(FX, FY, S, R, { sh = 1, sy = 1, ang = 22, ex = 410, ey = 565, q = '', dy = 0 } = {}) {
  const a = R * Math.PI / 180;
  for (const g of [-1, 1]) {
    const [cx, cy] = rot(g * ex * S, ey * S * sy, a), r = R - g * ang, [tx, ty] = rot(-g * 10 * sh, -168 * sh, r * Math.PI / 180);
    D(g < 0 ? 'tu-i' + q : 'tu-d' + q, FX + cx - tx, FY + cy - ty + dy, { s: sh, r });
  }
}
const cuarto = () => D('cuarto-b-flash', -72, -200, { s: .8 });   // la foto del dormitorio, tomada desde la puerta

export const PLANOS = [
  (t, i, f) => { // 1 · Posaron seis. Hay siete.
    const u = k(t, i, f, lin);
    camara(t, mix(540, 590, u), mix(960, 905, u), mix(1, 1.08, u), 0, .5);
    relleno('#120C0A'); capa(1, () => marco(540, 960, 1.5, 0, () => D('f-familia', 0, 0), { brillo: .7 }));
    foco(300, 760, 1200, AMB + '.14)', AMB + '0)', 'screen'); foco(760, 660, 1050, BLANCO, 'rgba(52,36,28,1)', 'multiply', 1, 340); tono(1.16, .96);
  },
  (t, i, f) => { // 2 · Tus manos, la pulsera. «Esa puerta…»
    const q = k(t, E.PUERTA, f - .1), m = mano(doce(t), .9), S = .58, FX = 540 + m.dx * .5, FY = 620 + m.dy * .5, R = -1.5 + m.dr * 2, DX = FX + (628 - 400) * S, DY = FY + (500 - 555) * S;
    camara(t, mix(540, DX, q), mix(930, DY, q), mix(1.02, 2, q), 0, .7);
    relleno('#120C0A'); capa(.35, () => D('cuarto-b', 110, 110, { s: .72, f: 'blur(10px)' })); relleno('#1A0F0A', .3, 'multiply');
    capa(1, () => { marco(FX, FY, S, R, () => D('f-familia', 0, 0)); manos(FX, FY, S, R, { sh: 1.18, ang: 18 }); });
    foco(420, 700, 1300, AMB + '.16)', AMB + '0)', 'screen'); foco(540, 760, 1200, BLANCO, 'rgba(40,26,20,1)', 'multiply', 1, 320); tono(1.2, .94);
  },
  (t, i, f) => { // 3 · A la mañana siguiente, estaba más cerca
    const u = k(t, i, f, lin), S = 1.85, FX = 540 - (370 - 400) * S, FY = 900 - (584 - 555) * S;
    camara(t, 540, mix(940, 905, u), mix(1, 1.16, u), 0, .5);
    relleno('#120C0A'); capa(1, () => marco(FX, FY, S, .8, () => D('f-cerca', 0, 0), { brillo: .8 }));
    foco(540, 900, 1050, BLANCO, 'rgba(38,26,20,1)', 'multiply', 1, 260); relleno('#FFE9C8', .05, 'soft-light'); tono(1.2, .96);
  },
  (t, i, f) => { // 4 · Desde arriba: la foto que sacaste, en el móvil, junto al marco
    const u = k(t, i, i + .4, sale), w = k(t, i, f, lin), m = mano(doce(t), .7), hl = k(t, i + .5, i + 1.0);
    camara(t, 540, mix(930, 900, w), mix(1.03, 1.1, w), 0, .4);
    relleno('#120C0A');
    capa(1, () => { D('madera', 540, 960);
      x.save(); x.globalAlpha = .5; x.filter = 'blur(14px)'; x.fillStyle = '#000'; x.translate(726, 734); x.rotate(5 * Math.PI / 180); x.fillRect(-230, -305, 460, 610); x.restore();
      marco(700, 700, .48, 5, () => D('f-cerca', 0, 0), { brillo: .4 });
      const PX = mix(-160, 300, u) + m.dx, PY = mix(1060, 850, u) + m.dy, PR = mix(-22, -7, u);
      x.save(); x.translate(PX, PY); x.rotate(PR * Math.PI / 180); x.save(); x.globalAlpha = .5; x.filter = 'blur(12px)'; x.fillStyle = '#000'; x.fillRect(-205, -440, 470, 940); x.restore();
      x.save(); x.beginPath(); x.rect(-209, -390, 418, 780); x.clip(); x.fillStyle = '#050505'; x.fillRect(-209, -390, 418, 780); D('f-familia', -209, -290, { s: .5225 }); x.restore(); D('movil', 0, 0); x.restore();
      const [tx, ty] = rot(10 * 1.05, -168 * 1.05, (PR + 58) * Math.PI / 180), [cx, cy] = rot(-215, 120, PR * Math.PI / 180); D('tu-i', PX + cx - tx, PY + cy - ty, { s: 1.05, r: PR + 58 });
      // la figura: junto a la puerta en el móvil, delante de todos en el marco
      const [ax, ay] = rot(-209 + 628 * .5225, -290 + 500 * .5225, PR * Math.PI / 180), [bx, by] = rot((370 - 400) * .48, (590 - 555) * .48, 5 * Math.PI / 180);
      foco(PX + ax, PY + ay, 120, AMB + '.4)', AMB + '0)', 'screen', hl); foco(700 + bx, 700 + by, 190, AMB + '.32)', AMB + '0)', 'screen', hl);
    });
    foco(540, 1500, 1400, AMB + '.18)', AMB + '0)', 'screen'); foco(540, 820, 1150, BLANCO, 'rgba(36,22,16,1)', 'multiply', 1, 300); tono(1.2, .95);
  },
  (t, i, f) => { // 5 · Guardas el marco en el cajón y lo cierras
    const baja = k(t, i, i + .75), a = 1 - k(t, i + .95, E.CAJON, q => q * q), fuera = k(t, i + .7, i + 1.05, entra), pm = k(t, i + .78, i + 1.05, sale) * (1 - k(t, E.CAJON + .25, f + .3)), v = golpe(t, E.CAJON, 6, 14), m = mano(doce(t), .8), w = k(t, i, f, lin);
    camara(t, 540, mix(860, 900, w), mix(1.05, 1.12, w), 0, .5);
    relleno('#120C0A');
    capa(1, () => { x.translate(v * .4, 0); D('comoda', 0, 0);
      const fs = 1 + .1 * a, fy = 740 + 220 * a, top = fy - 120 * fs;
      x.save(); x.beginPath(); x.rect(0, 600, W, Math.max(0, top - 600)); x.clip(); D('cajon-dentro', 540, top - 300 * fs, { s: fs }); x.restore();
      if (a > .3) { const MY = mix(300, top - 60, baja), sy = mix(1, .42, baja); x.save(); x.beginPath(); x.rect(0, 0, W, top + 2); x.clip(); marco(540 + m.dx * (1 - baja), MY, .42, mix(-4, 0, baja), null, { dorso: 1, sy }); manos(540 + m.dx * (1 - baja), MY, .42, mix(-4, 0, baja), { sy, ex: 455, ey: 160, ang: 58, dy: 700 * fuera }); x.restore(); }
      D('cajon', 540, fy, { s: fs });
      if (pm > 0) D('tu-palma', 610 + m.dx, mix(1950, fy + 170, pm), { s: 1.12, r: -5 });
    });
    foco(260, 600, 1300, AMB + '.2)', AMB + '0)', 'screen'); foco(520, 860, 1150, BLANCO, 'rgba(34,22,16,1)', 'multiply', 1, 300); tono(1.2, .94);
  },
  (t, i, f) => { // 6 · Esa noche: el dormitorio a oscuras, la puerta. El obturador.
    const O = E.OBT1, ya = t >= O + .06, sob = golpe(t, O, 9, 8), u = k(t, i, f, lin), m = mano(doce(t), .5);
    camara(t, 610, mix(900, 860, u), mix(1, 1.1, u) + Math.max(0, golpe(t, O, .012)), 0, .35);
    relleno('#050302'); capa(1, () => D('cuarto-a', 0, 0)); relleno('#6A5A56', .7, 'multiply');
    capa(1, () => { foco(320, 790, 460, AMB + '.2)', AMB + '0)', 'screen', 1, 0, x); foco(680, 1180, 260, AMB + '.06)', AMB + '0)', 'screen', 1, 0, x); });
    capa(1.3, () => { D(ya ? 'tu-i-puno' : 'tu-i-rel', 300 + m.dx, 1900 + sob + m.dy, { s: 1.1, r: 10 }); D(ya ? 'tu-d-puno' : 'tu-d-rel', 800 - m.dx, 1920 + sob - m.dy, { s: 1.1, r: -10 }); });
    relleno('#9A8478', .45, 'multiply'); foco(660, 900, 1250, BLANCO, 'rgba(40,30,26,1)', 'multiply', 1, 260); tono(1.15, 1);
  },
  (t, i, f) => { // 7 · Enciendes la lámpara. No hay nadie.
    const L = E.LUZ, on = t >= L, u = k(t, i, L - .12, sale), tira = k(t, L - .16, L, entra) * (1 - k(t, L + .1, L + .4)), w = k(t, i, f, lin), m = mano(doce(t), .6), e = k(t, L, L + .1);
    camara(t, 480, mix(960, 940, w), mix(1.04, 1.1, w), 0, .5);
    relleno('#050302'); capa(.3, () => D('cuarto-a', -110, -290, { s: 1.35, f: 'blur(12px)' }));
    capa(1, () => { D(on ? 'lampara-on' : 'lampara', 0, 0);
      x.save(); x.strokeStyle = '#0B1014'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(560, 905); x.lineTo(560, 1074 + 40 * tira); x.stroke(); x.strokeStyle = '#C9A24A'; x.lineWidth = 4; x.setLineDash([7, 5]); x.stroke(); x.setLineDash([]); x.fillStyle = '#C9A24A'; x.beginPath(); x.arc(560, 1084 + 40 * tira, 11, 0, 7); x.fill(); x.lineWidth = 4; x.strokeStyle = '#0B1014'; x.stroke(); x.restore();
      D('tu-d', mix(820, 628, u) + m.dx * (1 - tira), mix(1760, 1294, u) + 40 * tira + m.dy * (1 - tira), { s: 1.2, r: -15 }); });
    relleno('#4A3C36', mix(.8, 0, e), 'multiply');
    foco(400, 980, 1250, AMB + '.42)', AMB + '0)', 'screen', e); foco(420, 900, 1250, BLANCO, 'rgba(30,18,12,1)', 'multiply', 1, 300); tono(1.2, .93);
  },
  (t, i, f) => { // 8 · Abres el cajón y recuperas el marco
    const a = k(t, i, i + .4, sale), h = k(t, i + .2, i + .65, sale), lv = k(t, i + .6, f + .3, q => q * q), m = mano(doce(t), .6);
    camara(t, 540, 960, mix(1.1, 1.03, a), 0, .5);
    relleno('#080403');
    capa(1, () => { x.translate(0, mix(-240, 0, a)); D('cajon-arriba', 0, 0);
      const FY = mix(900, 830, lv), S = mix(.6, .7, lv), R = mix(7, 2, lv);
      x.save(); x.globalAlpha = .5 * (1 - lv * .4); x.filter = `blur(${8 + 22 * lv}px)`; x.fillStyle = '#000'; x.translate(560 + 30 * lv, FY + 30 + 40 * lv); x.rotate(R * Math.PI / 180); x.fillRect(-480 * S, -635 * S, 960 * S, 1270 * S); x.restore();
      marco(540 + m.dx * lv, FY + m.dy * lv, S, R, null, { dorso: 1 }); manos(540 + m.dx * lv, FY + m.dy * lv, S, R, { ex: 470, ey: 260, ang: 48, dy: mix(800, 0, h) });
    });
    foco(540, 1700, 1400, AMB + '.26)', AMB + '0)', 'screen'); foco(540, 1000, 1150, BLANCO, 'rgba(26,16,10,1)', 'multiply', 1, 240); tono(1.22, .93);
  },
  (t, i, f) => { // 9 · Le das la vuelta: ya no está tu familia
    const v = k(t, i, i + .4, lin), sx = v < .5 ? 1 - 2 * v : 2 * v - 1, m = mano(doce(t), .8), w = k(t, i, f, lin), S = .95, FX = 540 + m.dx * .5, FY = 690 + m.dy * .5;
    camara(t, 540, mix(950, 930, w), mix(1, 1.06, w), 0, .6);
    relleno('#120C0A'); capa(.35, () => D('cuarto-b', 90, 40, { s: .76, f: 'blur(11px)' })); foco(860, 620, 800, AMB + '.26)', AMB + '0)', 'screen');
    capa(1, () => { marco(FX, FY, S, m.dr, cuarto, { dorso: v < .5, sx: Math.max(.03, sx) }); manos(FX, FY, S, m.dr, { ex: 452, ey: 140, ang: 62, sh: 1.05 }); });
    foco(540, 760, 1150, BLANCO, 'rgba(38,24,18,1)', 'multiply', 1, 300); tono(1.18, .95);
  },
  (t, i, f) => { // 10 · La foto coincide con tu habitación: tomada desde la puerta
    const a = k(t, i + .05, i + 1.6), m = mano(doce(t), mix(.9, .3, a)), w = k(t, i, f, lin), S = .8, FX = 540 + mix(64, 0, a) + m.dx, FY = 740 + mix(-40, 0, a) + m.dy, R = mix(-4.5, 0, a) + m.dr * .6;
    camara(t, 540, mix(930, 905, w), mix(1, 1.04, w), 0, .35);
    relleno('#120C0A'); const X0 = 540 - 590 * .64, Y0 = 740 - 945 * .64;
    capa(1, () => { D('cuarto-b', X0, Y0, { s: .64 }); foco(X0 + 923 * .64, Y0 + 750 * .64, 700, AMB + '.3)', AMB + '0)', 'screen', 1, 0, x); foco(X0 + 923 * .64, Y0 + 750 * .64, 1500, BLANCO, 'rgba(120,84,62,1)', 'multiply', 1, 260, x); });
    capa(1, () => { marco(FX, FY, S, R, cuarto, { brillo: .5 }); manos(FX, FY, S, R, { ex: 452, ey: 200, ang: 62 }); });
    foco(540, 860, 1350, BLANCO, 'rgba(110,80,62,1)', 'multiply', 1, 520); tono(1.12, 1.02);
  },
  (t, i, f) => { // 11 · Miras hacia la puerta: no hay nadie
    const w = k(t, i, i + .36, sale), vel = Math.sin(Math.PI * k(t, i, i + .36, lin)), u = k(t, i + .36, f, lin);
    camara(t, 560, mix(940, 880, u), mix(1.05, 1.16, u), mix(-5, 0, w), .7);
    relleno('#2B1B14'); capa(1, () => { x.translate(mix(1000, 0, w), 0); D('puerta-cerca', 0, 0); });
    foco(260, 1100, 1300, AMB + '.28)', AMB + '0)', 'screen'); foco(560, 900, 1200, BLANCO, 'rgba(40,28,22,1)', 'multiply', 1, 300); tono(1.18, .97);
    if (vel > .05) { x.save(); x.filter = `blur(${vel * 26}px)`; x.drawImage(c, 0, 0); x.restore(); }
  },
  (t, i, f) => { // 12 · Otro obturador, mucho más cerca
    const O = E.OBT2, s2 = golpe(t, O, 14, 10), m = mano(doce(t), 1.15), w = k(t, i, f, lin), d = k(t, O, O + .5), S = .62;
    camara(t, 540, 960, mix(1.03, 1.1, w) + Math.max(0, golpe(t, O, .025)), 0, .6);
    relleno('#120C0A'); capa(.8, () => D('tapa', 0, 0)); foco(540, 1900, 1500, AMB + '.25)', AMB + '0)', 'screen');
    const FX = 540 + m.dx + s2, FY = 960 + m.dy, R = -3 + m.dr;
    capa(1, () => { marco(FX, FY, S, R, cuarto, { sy: .8 }); manos(FX, FY, S, R, { sy: .8 }); });
    foco(540, 1000, 1200, BLANCO, 'rgba(36,22,16,1)', 'multiply', 1, 260); relleno('#120C0A', .3 * d, 'multiply'); tono(1.2, .94);
  },
  (t, i, f) => { // 13 · La foto vuelve a cambiar: tus manos
    const w = k(t, i, f, lin), dev = k(t, i, i + .75, q => 1 - (1 - q) ** 2);
    camara(t, 540, mix(940, 900, w), mix(1, 1.09, w), 0, .5);
    relleno('#120C0A'); capa(.6, () => D('tapa', 0, 200, { f: 'blur(8px)' }));
    capa(1, () => marco(540, 820, 1.12, 1.2, y => { D('f-manos', 0, 0); y.fillStyle = `rgba(246,240,228,${.95 * (1 - dev)})`; y.fillRect(0, 0, 800, 1110); }, { brillo: .6 }));
    foco(540, 820, 1150, BLANCO, 'rgba(40,26,20,1)', 'multiply', 1, 300); tono(1.18, .95);
  },
  (t, i, f) => { // 14 · Tu pulsera y la misma pulsera en la foto
    const w = k(t, i, f, lin), rf = k(t, i + .85, i + 1.4), Sp = 2.3, NX = 183, NY = 911, FX = 680 - (NX - 400) * Sp, FY = 930 - (NY - 555) * Sp, m = mano(doce(t), .5);
    camara(t, mix(330, 620, rf), mix(780, 900, rf), mix(1.05, 1.12, w), 0, .5);
    relleno('#120C0A'); capa(.5, () => D('tapa', 0, 0, { s: 1.2, f: 'blur(10px)' }));
    capa(1, () => { x.save(); x.filter = `blur(${mix(6, 0, rf)}px)`; marco(FX, FY, Sp, 0, () => { D('f-manos', 0, 0); D('f-manos-det', 0, 0); }, { brillo: .4 }); x.restore(); });
    capa(1.5, () => { x.save(); x.filter = `blur(${mix(0, 9, rf)}px)`; x.translate(230 + m.dx, 640 + m.dy); x.rotate(30 * Math.PI / 180); x.scale(2.4, 2.4); D('tu-i', 0, 0); D('tu-i-macro', 110 - 230, 230 - 330); x.restore(); });
    foco(mix(330, 640, rf), mix(760, 920, rf), 1000, BLANCO, 'rgba(34,22,16,1)', 'multiply', 1, 300); foco(200, 1700, 1300, AMB + '.18)', AMB + '0)', 'screen'); tono(1.2, .95);
  },
  (t, i, f) => { // 15 · Tomada desde detrás de ti
    const u = k(t, i, f - .2), Sp = 2.25;
    camara(t, 540, 960, mix(1, 1.08, u), mix(0, -2, u), .4);
    const PX = mix(183, 120, u), PY = mix(905, 1035, u), FX = 540 - (PX - 400) * Sp, FY = 900 - (PY - 555) * Sp;
    relleno('#120C0A'); capa(1, () => marco(FX, FY, Sp, 0, () => { D('f-manos', 0, 0); D('f-manos-det', 0, 0); }, { brillo: .4 }));
    foco(540, 900, 1000, BLANCO, 'rgba(30,20,14,1)', 'multiply', 1, 260); tono(1.22, .94);
  },
  (t, i, f) => { // 16 · Una sombra alta sube sobre tus manos
    const u = k(t, E.SOMBRA, f + .5, q => q ** 1.25), m = mano(doce(t), .8), S = .6, FX = 540 + m.dx, FY = 900 + m.dy, R = -2 + m.dr;
    camara(t, 540, 960, mix(1.02, 1.07, k(t, i, f, lin)), 0, .3);
    relleno('#120C0A'); capa(.8, () => D('tapa', 0, 0)); foco(540, 2000, 1600, AMB + '.3)', AMB + '0)', 'screen');
    capa(1, () => { marco(FX, FY, S, R, () => D('f-manos', 0, 0), { sy: .8 }); manos(FX, FY, S, R, { sy: .8 }); });
    capa(1, () => { x.save(); x.globalCompositeOperation = 'multiply'; x.translate(640, mix(3000, 2000, u)); x.transform(1, 0, .06, 1, 0, 0); D('s:criatura', 0, 0, { s: 2.6, sx: .74, a: .86, f: 'blur(9px)' }); x.restore(); });
    foco(540, 1000, 1200, BLANCO, 'rgba(30,20,14,1)', 'multiply', 1, 260); tono(1.22, .93);
  },
  (t, i, f) => { // 17 · «Ahora sonríe». Tus manos, completamente quietas.
    const u = k(t, i, f, lin), g = k(t, i + .2, f, q => q ** 1.4), S = .6, FX = 540, FY = 900, R = -2;
    camara(t, 380, 1080, mix(1.5, 1.56, u), 0, 0);
    relleno('#120C0A'); capa(.8, () => D('tapa', 0, 0)); foco(540, 2000, 1600, AMB + '.3)', AMB + '0)', 'screen');
    capa(1, () => { marco(FX, FY, S, R, () => D('f-manos', 0, 0), { sy: .8 }); manos(FX, FY, S, R, { sy: .8, q: '-q' }); });
    capa(1, () => { x.save(); x.globalCompositeOperation = 'multiply'; x.translate(640 + 30 * g, 2000); x.transform(1, 0, .06 - .05 * g, 1, 0, 0); D('s:criatura', 0, 0, { s: 2.6, sx: .74, a: .86, f: 'blur(9px)' }); x.restore();
      x.save(); x.globalCompositeOperation = 'multiply'; D('s:garra', mix(60, 200, g), mix(1500, 1330, g), { s: 1.5, r: 28, a: .8, f: 'blur(7px)' }); x.restore(); });
    foco(380, 1080, 1000, BLANCO, 'rgba(24,16,12,1)', 'multiply', 1, 220); tono(1.24, .92);
  },
  (t, i, f) => { // 18 · Flash. El marco cae. La foto nueva. Negro.
    if (t >= E.NEGRO) { relleno('#000'); return; }
    const G = E.GOLPE, C = E.CAE, fl = t < G ? 0 : Math.exp(-(t - G) * 8), cae = k(t, G + .02, C, entra), reb = golpe(t, C, 8, 15), z = k(t, C + .2, E.NEGRO - .05);
    const S0 = .62, Z = 1.5 / S0, FX = 540, FY = 930;
    camara(t, mix(540, FX, z), mix(960, FY, z), mix(1, Z, z), mix(0, -4, z), .3 * (1 - z));
    relleno('#120C0A');
    capa(1, () => { D('madera', 540, 960, { s: 1.1 });
      const S = mix(.95, S0, cae), R = mix(-10, 4, cae) + reb * .3, Y = mix(1000, FY, cae) + reb;
      x.save(); x.globalAlpha = .55 * cae; x.filter = `blur(${mix(30, 10, cae)}px)`; x.fillStyle = '#000'; x.translate(FX + 22, Y + 30); x.rotate(R * Math.PI / 180); x.fillRect(-480 * S, -635 * S, 960 * S, 1270 * S); x.restore();
      marco(FX, Y, S, R, () => D('f-sombra', 0, 0), { brillo: .5 });
      if (t < G + .08) manos(FX, Y, S, R, { q: '-q' });
    });
    foco(540, 960, 1300, BLANCO, 'rgba(30,20,14,1)', 'multiply', 1, mix(300, 700, z)); tono(1.18, .95);
    relleno('#FFF8EE', fl * .96);
  },
];

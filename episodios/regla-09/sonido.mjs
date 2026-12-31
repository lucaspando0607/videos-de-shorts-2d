// Un solo golpe fuerte: al cerrar «seguía en la cuna». La base grave muere al intentar gritar y no vuelve antes del giro.
// La canción de cuna es sintética (un tarareo sin palabras): por el monitor al principio, en la boca del bebé en el plano 8
// y otra vez, muy baja, por el monitor al final, para que el bucle enlace con el primer plano.
export default function ({ S, T, E, seco, eco, amb, musica }) {
  const { filtro, env, hacer, SR } = S, fin = T.fin, P = (n, d = 0) => T.p(n).desde + d;
  const k = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };

  // ---------- Canción de cuna (melodía propia), tarareada ----------
  const NOTAS = [[69, .55], [66, .35], [62, .7], [64, .35], [66, .35], [69, .7], [71, .45], [69, .45], [66, .9], [64, .35], [62, 1.1], [0, .5]];
  const TOT = NOTAS.reduce((s, q) => s + q[1], 0), hz = m => 440 * 2 ** ((m - 69) / 12);
  function tararear(seg, desde = 0) {
    let fase = 0, fv = hz(62);
    const b = hacer(seg, t => {
      let u = (t + desde) % TOT, i = 0; while (u > NOTAS[i][1] && i < NOTAS.length - 1) { u -= NOTAS[i][1]; i++; }
      const [m, d] = NOTAS[i]; if (m) fv += (hz(m) - fv) * .0016;
      fase += fv * (1 + .007 * Math.sin(6.283 * 5.3 * t)) / SR;
      const a = m ? Math.min(1, u / .07) * Math.max(0, Math.min(1, (d - u) / .1)) ** .6 : 0;
      let s = 0; for (let h = 1; h <= 7; h++) s += Math.sin(6.283 * h * fase) / h ** 1.5; return s * a;
    });
    return filtro(filtro(b, 'lp', 1300), 'hp', 140);
  }
  const radio = b => { const q = filtro(filtro(b, 'hp', 420), 'lp', 2600); for (let i = 0; i < q.length; i++) q[i] = Math.tanh(q[i] * 2.2) * .6; return q; };
  const bordes = (a, z) => (t, d) => Math.max(0, Math.min(1, t / a, (d - t) / z));

  // ---------- Ambiente: la casa de noche y el soplido del monitor ----------
  const enMonitor = t => (t < P(4) ? 1 : 0) + (t >= P(9) && t < P(11) ? .9 : 0) + (t >= P(13) && t < P(14) ? .8 : 0) + (t >= P(17) ? 1 : 0) + .25;
  amb.pon(filtro(filtro(S.ruido(fin), 'lp', 320), 'hp', 35), 0, .16);
  amb.pon(env(filtro(filtro(S.ruido(fin), 'hp', 2800), 'lp', 6500), t => enMonitor(t)), 0, .018, .3);
  amb.curva(t => Math.min(1, t / .04)
    * (1 - .6 * k(t, E.LLANTO[1], E.LLANTO[1] + .05) * (1 - k(t, E.LLANTO[1] + .8, E.LLANTO[1] + 1.6)))   // el silencio tras el llanto
    * (1 - .9 * k(t, P(12) - .03, P(12)) * (1 - k(t, P(14) - .2, P(14) + .3)))                           // sin voz: silencio casi absoluto
    * (1 - k(t, E.SILENCIO[0] - .02, E.SILENCIO[0] + .03) * (1 - k(t, E.SILENCIO[1] - .05, E.SILENCIO[1] + .25))));   // al abrir la boca, nada: silencio total un instante

  // 1-3 · Ella tararea por el monitor mientras duerme a tu lado
  // Se aparta (−6 dB) mientras habla el narrador, para que la voz se entienda desde el primer segundo
  const aparta = q => 1 - .5 * T.frases.reduce((m, f) => Math.max(m, k(q, f.desde - .15, f.desde) * (1 - k(q, f.hasta, f.hasta + .2))), 0);
  const h1 = env(radio(tararear(E.TARAREO[1] - E.TARAREO[0] + .3)), (t, d) => bordes(.02, .3)(t, d) * aparta(t + E.TARAREO[0])); seco.pon(h1, E.TARAREO[0], .09, .35);
  // Crujidos de la señal cada vez que el monitor aparece (planos 2-3, 9, 13, 17 y 18)
  for (const q of [P(2, .4), P(3, .05), E.MIRE + .1, P(13, .15), P(17, .12), P(18, .3)]) seco.pon(env(filtro(S.ruido(.06), 'bp', 3000, .8), bordes(.005, .04)), q, .03, .35);
  // 3 · Interferencia breve al empezar «Ven a buscarme» (la misma que se ve en la pantalla), baja para no tapar la voz
  seco.pon(env(filtro(S.ruido(.38), 'bp', 2600, .6), (t, d) => (1 - t / d) ** 1.5 * (.6 + .4 * Math.sign(Math.sin(t * 70)))), E.VEN[0] - .06, .045, .35);

  // 4 · La puerta
  const ch = filtro(S.chirrido(1.2, 26, 52), 'lp', 1800); seco.pon(ch, E.PUERTA, .16, .15); eco.pon(ch, E.PUERTA, .08, .15);

  // 5-7 · El llanto, que se corta en seco
  function llorar(seg) {
    let fase = 0; const r = S.ruido(seg);
    const b = hacer(seg, (t, i) => { const c = t % 1.12, w = c < .86 ? Math.sin(Math.PI * c / .86) : 0, gasp = c > .92 && c < 1.04 ? Math.sin(Math.PI * (c - .92) / .12) : 0, f = 410 + 120 * w + 18 * Math.sin(t * 37) + (c < .1 ? 60 * (1 - c / .1) : 0);
      fase += f / SR; let s = 0; for (let h = 1; h <= 9; h++) s += Math.sin(6.283 * h * fase) / h; return Math.tanh(1.6 * s) * w ** .5 + r[i] * (.08 * w + .25 * gasp); });
    return S.sumar(env(filtro(b, 'bp', 1150, .9), () => 1.2), env(filtro(b, 'bp', 2700, 1.4), () => .5));
  }
  const ll = env(llorar(E.LLANTO[1] - E.LLANTO[0]), (t, d) => Math.max(0, Math.min(1, t / .04, (d - t) / .012)) * (.5 + .5 * k(t + E.LLANTO[0], P(6), P(6, .5))));
  seco.pon(ll, E.LLANTO[0], .06); eco.pon(ll, E.LLANTO[0], .05);
  seco.pon(S.roce(.7, 1500), E.COGE, .07, -.1).pon(S.roce(.5, 1100), E.COGE + .6, .05, .1);

  // 8 · Canta con la voz de ella: cerca, sin monitor
  const h2 = env(filtro(tararear(E.CANTO[1] - E.CANTO[0], 2.6), 'lp', 800), bordes(.05, .03)); seco.pon(h2, E.CANTO[0], .045, -.05); eco.pon(h2, E.CANTO[0], .02);

  // 9 · Retrocedes
  const paso = () => S.sumar(env(filtro(S.ruido(.2), 'lp', 260), t => Math.exp(-t / .04) * 1.6), hacer(.25, t => Math.sin(6.283 * 62 * t) * Math.exp(-t / .05)));
  seco.pon(paso(), P(9, .06), .22, -.1).pon(paso(), P(9, .46), .2, .1); seco.pon(filtro(S.chirrido(.5, 18, 24), 'lp', 1000), P(9, .52), .07, .2);

  // 10 · Interferencia y el golpe
  seco.pon(env(filtro(S.ruido(.45), 'bp', 2400, .5), (t, d) => (1 - t / d) ** 1.5 * (.6 + .4 * Math.sign(Math.sin(t * 90)))), P(10), .11, .2);
  const golpe = S.sumar(hacer(1.5, t => Math.sin(6.283 * (38 * t + 3 * (1 - Math.exp(-t / .04)))) * Math.exp(-t / .35)), env(filtro(S.ruido(.5), 'lp', 900), t => Math.exp(-t / .06) * 1.4), env(filtro(S.ruido(.3), 'bp', 2600, 1.2), t => Math.exp(-t / .02) * .6));
  seco.pon(golpe, E.GOLPE, .68); eco.pon(golpe, E.GOLPE, .32);   // fuerte, pero sin sobresaltar de más ni apretar el limitador

  // Base grave: desde que entras hasta que intentas gritar. Baja mientras el bebé canta y se hunde un instante antes del golpe
  const tA = P(4), tB = P(12) - .02;
  const canta = q => 1 - .65 * k(q, E.CANTO[0] - .25, E.CANTO[0] + .15) * (1 - k(q, E.CANTO[1] - .1, E.CANTO[1] + .5));
  musica.pon(env(S.tension(tB - tA, 41, [70, 380]), (t, d) => { const q = t + tA; return (.2 + .8 * k(q, tA, E.GOLPE)) * canta(q) * (1 - .75 * k(q, E.GOLPE - .55, E.GOLPE - .1) * (q < E.GOLPE ? 1 : 0)) * Math.max(0, Math.min(1, (d - t) / .01)); }), tA, .12);
  musica.pon(env(hacer(tB - E.GOLPE, t => Math.sin(6.283 * 1244 * t) + Math.sin(6.283 * 1318 * t)), (t, d) => Math.min(1, t / .8, (d - t) / .01)), E.GOLPE, .006);

  // 11 · La luz del pasillo
  const cl = S.clic(1300, .007, 260); seco.pon(filtro(cl, 'lp', 1800), E.LUZ, .14, .25); eco.pon(cl, E.LUZ, .1, .25);
  // 13-14 · Sus pasos, al final del silencio: cada uno algo más cerca, para que la tensión suba antes de verla
  E.PASOS.forEach((q, n) => { const b = filtro(paso(), 'lp', 500); seco.pon(b, q, .1 + .05 * n, .3 - .15 * n); eco.pon(b, q, .06, .2); });
  // 15 · La sonrisa: un soplo que crece con ella y con el acercamiento, y el clic al completarse
  const ds = E.SONRISA[1] - E.SONRISA[0] + .1;
  seco.pon(env(filtro(S.ruido(ds), 'bp', 900, .7), (t, d) => (t / d) ** 2.4), E.SONRISA[0], .035);
  seco.pon(filtro(S.clic(3800, .002, 1200), 'hp', 1500), E.SONRIE, .05);
  // 15-18 · Sin graves: solo un tono fino que sube
  seco.pon(env(hacer(fin - P(15), t => Math.sin(6.283 * 1108 * t) + Math.sin(6.283 * 1174 * t)), (t, d) => (t / d) ** 2), P(15), .008);
  // 17-18 · El monitor vuelve a tararear, apenas
  seco.pon(env(radio(tararear(fin - E.MIRA, 1.2)), bordes(.6, .02)), E.MIRA, .035, .35);
}

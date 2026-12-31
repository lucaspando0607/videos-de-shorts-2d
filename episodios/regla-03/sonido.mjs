// Un solo golpe fuerte: la mano que rompe la pantalla. Lo demás, por debajo de la voz.
// Al pulsar pausa el mundo se calla de golpe: proyector, reloj y base grave. Solo quedan crujidos, pasos y el capuchón.
export default function ({ S, T, E, seco, eco, amb, musica }) {
  const { filtro, env, hacer, ruido, sumar, SR } = S, P = (n, d = 0) => T.p(n).desde + d, C = E.CONGELA, corta = (t, d) => Math.min(1, t / .04, (d - t) / .015);

  // Proyector antiguo: motor y obturador (24 golpes por segundo). Se apaga en seco con la pausa
  const motor = hacer(C, t => .55 * Math.sin(6.283 * 48 * t) + .3 * Math.sin(6.283 * 96 * t + .7) + .12 * Math.sin(6.283 * 144 * t + 1.3));
  const obt = filtro(filtro(hacer(C, t => { const q = (t * 24) % 1; return Math.exp(-q * 26) * (S.azar() * 2 - 1); }), 'bp', 1500, .9), 'lp', 2600);
  amb.pon(env(filtro(motor, 'lp', 260), corta), 0, .06, -.35).pon(env(obt, corta), 0, .04, -.4).pon(env(filtro(ruido(C), 'lp', 420), corta), 0, .03, .1);
  // Base grave, casi inaudible: desaparece con la pausa, mucho antes del giro
  musica.pon(env(S.tension(C, 32.7, [60, 150]), (t, d) => Math.min(1, t / .3, (d - t) / .015)), 0, .06);

  // Gancho: un grave contenido (no es el golpe fuerte)
  const grave = hacer(1.4, t => Math.sin(6.283 * (38 * t + 2.2 * (1 - Math.exp(-t / .05)))) * Math.exp(-t / .38));
  seco.pon(grave, E.GRAVE, .36); eco.pon(grave, E.GRAVE, .18);

  // Reloj de la cabina: un tic por segundo, con la imagen. El último intento, al detenerse
  const tic = filtro(S.clic(3400, .0018, 1300), 'hp', 900);
  for (let n = -12; n < 45; n++) { const a = E.TAZA1 + n, b = E.TAZA2 + n; if (a > 0 && a < E.P5) seco.pon(tic, a, .045, .4); if (b >= E.P5 && b < C) seco.pon(tic, b, b < P(6) ? .08 : .045, .4); }
  seco.pon(tic, C, .028, .4);

  // 4 y 5 · La taza: el mismo sonido, idéntico, dos veces
  const choque = sumar(hacer(.5, t => [[2210, .6, .09], [3470, .45, .07], [5130, .3, .05], [1290, .35, .11]].reduce((s, [f, a, d]) => s + a * Math.sin(6.283 * f * t) * Math.exp(-t / d), 0)), env(filtro(ruido(.08), 'lp', 1200), t => 1.4 * Math.exp(-t / .015)));
  const taza = new Float32Array(choque.length + Math.round(.13 * SR)); taza.set(choque); for (let j = 0; j < choque.length; j++) taza[j + Math.round(.13 * SR)] += choque[j] * .35;
  for (const g of [E.TAZA1, E.TAZA2]) { seco.pon(taza, g + .55, .22, .25); eco.pon(taza, g + .55, .1, .25); }

  // Papel, manos
  seco.pon(S.roce(.5, 2200), P(2, .05), .045, 0).pon(S.roce(.4, 3000), P(6, .1), .035, -.1).pon(S.roce(.35, 2900), P(8, .1), .035, .1).pon(S.roce(.3, 3100), P(8, 2.45), .03, .1);
  seco.pon(S.roce(.4, 2000), P(9, .2), .03, .2).pon(S.roce(.4, 2000), P(9, 3.3), .025, .2);
  // 8 · Un capuchón, lejos (la pista)
  seco.pon(filtro(S.capuchon(), 'lp', 2600), E.PLUMA_LEJOS, .16, -.75); eco.pon(S.capuchon(), E.PLUMA_LEJOS, .3, -.75);

  // 10 y 11 · Tu respiración se acelera
  for (let t = P(10, .05), n = 0; t < E.CAES; n++) { const d = Math.max(.3, .5 - .014 * n); seco.pon(S.aliento(d * .9, { f: 600 + 40 * (n % 2), sube: n % 2 === 0 }), t, .04 + .002 * n, -.05); t += d; }
  seco.pon(filtro(grave, 'lp', 200), E.CAES + .3, .14); eco.pon(filtro(grave, 'lp', 200), E.CAES + .3, .1);      // caes, dentro de la película

  // 12 · El botón
  seco.pon(S.clic(1400, .006, 280), E.PULSA, .26, .1).pon(hacer(.25, t => Math.sin(6.283 * 90 * t) * Math.exp(-t / .05)), E.PULSA, .1);

  // Después de la pausa: silencio casi absoluto. Crujidos y pasos lentos de la sombra
  seco.pon(filtro(S.chirrido(.5, 24, 34), 'lp', 1000), P(15, .55), .05, .6).pon(filtro(S.chirrido(.6, 20, 28), 'lp', 900), P(16, 2.1), .045, -.5);
  const paso = sumar(env(filtro(ruido(.16), 'lp', 380), t => Math.exp(-t / .03)), hacer(.2, t => .7 * Math.sin(6.283 * 70 * t) * Math.exp(-t / .045)));
  E.PASOS.forEach((t, i) => { seco.pon(paso, t, .07 + .006 * i, i % 2 ? .15 : -.15); eco.pon(paso, t, .16); });

  // 17 · El golpe fuerte (el único): la mano rompe la tela
  const G = E.GOLPE, boom = hacer(1.8, t => Math.sin(6.283 * (34 * t + 3 * (1 - Math.exp(-t / .06)))) * Math.exp(-t / .45));
  const rasgo = env(filtro(ruido(.5), 'bp', t => 1400 - 1600 * t, .8), t => Math.exp(-t / .12)), tela = env(filtro(ruido(.9), 'lp', 900), t => Math.exp(-t / .25));
  seco.pon(boom, G, .95).pon(rasgo, G, .55, .05).pon(tela, G, .35); eco.pon(boom, G, .45).pon(rasgo, G, .3);
  musica.pon(env(filtro(ruido(P(19) - G), 'lp', 160), (t, d) => Math.min(1, t / .4, (d - t) / .3)), G + .2, .035);

  // 19 · Silencio. El capuchón, junto al oído
  seco.pon(S.capuchon(), E.CLIC, .75, .5);
}

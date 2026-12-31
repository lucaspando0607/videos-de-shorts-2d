// La firma es el obturador: cada vez suena más cerca (planos 6, 12 y 18). Un solo golpe fuerte: el último, con el flash.
// La base grave se apaga antes del giro; el plano 16 queda en silencio absoluto. Sin capuchón: El Copista no está en esta historia.
export default function ({ S, T, E, extras, seco, eco, amb, musica }) {
  const { filtro, env, SR } = S, k = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); }, P = (n, d = 0) => T.p(n).desde + d;
  const TAU = Math.PI * 2;
  /** Obturador de cámara de carrete: espejo, cortina, espejo y el arrastre de la película. */
  const obturador = (carrete = 1) => { const o = new Float32Array(Math.round(.5 * SR)), pon = (b, t0, g) => { const i0 = Math.round(t0 * SR); for (let i = 0; i < b.length && i0 + i < o.length; i++) o[i0 + i] += b[i] * g; };
    pon(S.clic(2400, .004, 520), 0, .9); pon(S.clic(4200, .0025, 1300), .012, .55); pon(S.clic(1800, .006, 380), .072, 1); pon(S.clic(3100, .003, 900), .084, .5);
    pon(env(filtro(S.ruido(.2), 'bp', 2600, 2), (t, d) => Math.sin(Math.PI * t / d) * (.6 + .4 * Math.sin(t * 190))), .16, .14 * carrete); return o; };

  // Casa de noche: aire de la habitación. Se va apagando desde el plano 13 y no vuelve.
  amb.pon(filtro(filtro(S.ruido(T.fin), 'lp', 420), 'hp', 60), 0, .05).pon(filtro(S.ruido(T.fin), 'bp', 2400, .7), 0, .006, .2);
  amb.curva(t => k(t, .05, .8) * (1 - k(t, P(13), P(16))));
  // Base grave muy sutil: nace al principio y desaparece antes del giro (plano 15)
  const fg = P(15) - .1; musica.pon(env(S.hacer(fg, t => Math.sin(TAU * 43 * t) + .35 * Math.sin(TAU * 64.6 * t + 1)), (t, d) => Math.min(1, t / 1.2, (d - t) / 3.5)), 0, .05);
  // Tensión que crece desde la foto del dormitorio y se retira con la base
  musica.pon(env(S.tension(P(15) - P(9), 41, [80, 380]), (t, d) => Math.min((t / (P(13) - P(9))) ** 1.5, 1, (d - t) / (P(15) - P(13)))), P(9), .07);

  // 2 · Los dedos en el marco · 4 · El móvil sobre la madera
  seco.pon(S.roce(.35, 2300), P(2, .15), .03, -.2).pon(filtro(S.roce(.4, 1200), 'lp', 2000), P(4, .05), .05, -.3).pon(filtro(S.clic(700, .01, 180), 'lp', 1200), P(4, .4), .1, -.3);
  // 5 · El marco dentro del cajón, el cajón se desliza y cierra
  seco.pon(filtro(S.clic(900, .008, 200), 'lp', 1400), P(5, .74), .12, 0).pon(filtro(S.roce(E.CAJON - P(5, .95), 520), 'lp', 900), P(5, .95), .12, .1);
  const golpeMadera = (f = 120, d = .07) => S.hacer(.45, t => Math.sin(TAU * f * t) * Math.exp(-t / d) + .5 * Math.sin(TAU * f * 2.7 * t) * Math.exp(-t / (d * .5)));
  seco.pon(golpeMadera(), E.CAJON, .3, .1).pon(S.clic(1200, .006, 300), E.CAJON + .01, .12, .1); eco.pon(golpeMadera(), E.CAJON, .12);
  // 6 · Primer obturador: en algún lugar de la habitación, lejos
  const o1 = filtro(obturador(.6), 'lp', 1700); seco.pon(o1, E.OBT1, .17, -.6); eco.pon(o1, E.OBT1, .34, -.6);
  // 7 · La cadena de la lámpara, la respiración contenida
  seco.pon(S.aliento(.7, { sube: true, f: 520 }), P(7, .05), .05, 0).pon(S.clic(1500, .006, 300), E.LUZ, .26, -.35).pon(filtro(S.chirrido(.12, 60, 90), 'lp', 2500), E.LUZ - .14, .05, -.35);
  amb.pon(env(S.hacer(T.fin - E.LUZ, t => Math.sin(TAU * 100 * t) + .4 * Math.sin(TAU * 200 * t)), t => Math.min(1, t / .1)), E.LUZ, .004, -.3);
  seco.pon(S.aliento(1.1, { f: 460 }), P(7, 1.2), .045, 0);
  // 8 · Madera y cristal
  seco.pon(filtro(S.roce(.45, 600), 'lp', 1000), P(8), .13, .1).pon(S.clic(5200, .002, 2400), P(8, .82), .05, .1).pon(S.clic(6100, .0015, 3100), P(8, .9), .03, .1).pon(S.roce(.3, 1800), P(8, .7), .03);
  // 9 · Le das la vuelta al marco · 11 · Te giras
  seco.pon(S.roce(.25, 2600), P(9, .05), .04).pon(S.soplo(.38, 280, 1700), E.GIRO, .2, .4);
  // 12 · Segundo obturador: mucho más cerca, a tu espalda
  const o2 = filtro(obturador(1), 'lp', 6500); seco.pon(o2, E.OBT2, .42, .2); eco.pon(o2, E.OBT2, .14, .2);
  // 13 · La foto se revela · 14 · Un roce del marco
  seco.pon(filtro(S.soplo(.7, 2400, 900, .3), 'hp', 600), P(13, .02), .05).pon(S.roce(.3, 2900), P(14, .3), .025, -.2);
  // 16 · Silencio absoluto. 17 · La voz, justo detrás de ti; el flash empieza a cargar
  const v = extras.entidad; if (v) { seco.pon(filtro(v, 'hp', 140), E.SONRIE, 1.05, .05); eco.pon(v, E.SONRIE, .06); }
  const dc = E.GOLPE - P(17, 1.1); musica.pon(env(S.hacer(dc, t => Math.sin(TAU * (1900 * t + 3200 * t * t / (2 * dc)))), (t, d) => (t / d) ** 2), P(17, 1.1), .008, .1);
  // 18 · El único golpe: flash y obturador al oído. El marco cae sobre la cómoda. Negro.
  const o3 = obturador(1), pop = S.hacer(.5, t => Math.sin(TAU * (60 * t + 2 * (1 - Math.exp(-t / .03)))) * Math.exp(-t / .12));
  seco.pon(o3, E.GOLPE, .95, 0).pon(pop, E.GOLPE, .7).pon(filtro(S.ruido(.08), 'hp', 3000), E.GOLPE, .12); eco.pon(o3, E.GOLPE, .45); eco.pon(pop, E.GOLPE, .3);
  seco.pon(golpeMadera(105, .09), E.CAE, .45, .05).pon(S.clic(3800, .002, 2100), E.CAE + .02, .08).pon(S.clic(5200, .0015, 2900), E.CAE + .06, .05); eco.pon(golpeMadera(105, .09), E.CAE, .16);
  seco.pon(filtro(env(filtro(S.ruido(.25), 'bp', 2400, 2), (t, d) => Math.sin(Math.PI * t / d) * (.6 + .4 * Math.sin(t * 190))), 'lp', 4000), E.NEGRO, .06, 0);
  return { t60: .6 };
}

// Un solo golpe fuerte (la caída, plano 16). Todo lo demás por debajo de la voz.
// El zumbido de los monitores baja con cada apagón; la base grave muere cuando la puerta se entreabre y no vuelve.
export default function ({ S, T, E, seco, eco, amb, musica }) {
  const { filtro, env, hacer, ruido } = S, TAU = Math.PI * 2, P = (n, d = 0) => T.p(n).desde + d, G = E.GOLPE, fin = T.fin;
  const k = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  const zumbido = d => hacer(d, t => .5 * Math.sin(TAU * 60 * t) + .3 * Math.sin(TAU * 120 * t + 1) + .14 * Math.sin(TAU * 180 * t + 2) + .06 * Math.sin(TAU * 300 * t));
  const rodar = d => env(filtro(ruido(d), 'bp', 700, 1.4), (t, D) => (1 - t / D) ** 1.3 * (.55 + .45 * Math.abs(Math.sin(t * 34 * (1 - t / D)))) * Math.min(1, t / .02));

  // Sala: zumbido eléctrico, ventiladores y un fondo de aire. Cada apagón quita una parte; muere con el golpe
  amb.pon(zumbido(G), 0, .035).pon(filtro(filtro(ruido(G), 'bp', 2600, .6), 'lp', 5000), 0, .02, -.2).pon(filtro(ruido(G), 'lp', 260), 0, .05, .2);
  amb.curva(t => t >= G ? 0 : Math.min(1, t / .03) * (1 - .17 * E.APAGON.reduce((s, g) => s + k(t, g, g + .3), 0)));
  // 1 · La imagen de la siete: siseo de señal y la linterna que rueda
  seco.pon(env(filtro(ruido(T.p(1).hasta), 'hp', 1800), (t, d) => Math.min(1, t / .02, (d - t) / .05)), 0, .016).pon(rodar(1.6), 0, .16, .35);
  // 3 · La radio y la linterna sobre el escritorio
  seco.pon(S.roce(.3, 1600), E.DEJA[0] - .12, .04, -.4).pon(filtro(S.clic(900, .01, 160), 'lp', 1200), E.DEJA[0], .16, -.4).pon(env(filtro(ruido(.5), 'bp', 2400, .8), t => Math.exp(-t / .12)), E.DEJA[0] + .05, .03, -.4);
  seco.pon(S.clic(2100, .006, 420), E.DEJA[1], .13, .3).pon(rodar(.35), E.DEJA[1] + .02, .05, .3);
  // Base grave, casi inaudible, del plano 3 hasta que la puerta se entreabre
  const B = P(3), Q = E.PUERTA;
  musica.pon(env(S.tension(Q - B, 36.7, [70, 240]), (t, d) => Math.min(1, t / 1.5) * (.6 + .4 * t / d) * Math.min(1, (d - t) / .3)), B, .1);
  // 4-5 · El papel y el dedo sobre la regla
  seco.pon(S.roce(.4, 3000), P(4, .15), .035, .1).pon(S.roce(1.8, 2300), E.DEDO + .1, .045, .1);
  // 7 · Un capuchón, lejos (la pista)
  seco.pon(filtro(S.capuchon(), 'lp', 3600), E.PLUMA_LEJOS, .28, -.75); eco.pon(S.capuchon(), E.PLUMA_LEJOS, .38, -.75);
  // 9 · Los monitores se apagan: golpe sordo, chasquido y el pitido que cae
  const apaga = () => S.sumar(env(hacer(.5, t => Math.sin(TAU * (90 - 40 * t) * t)), t => Math.exp(-t / .09)), env(hacer(.35, t => Math.sin(TAU * 4200 * Math.exp(-t / .08) * t)), t => .15 * Math.exp(-t / .07)), S.clic(1900, .004, 300));
  E.APAGON.forEach((g, i) => { const b = apaga(); seco.pon(b, g, .15, [.5, -.3, .1, -.5][i]); eco.pon(b, g, .1); });
  // 11 · El cerrojo
  seco.pon(S.roce(.25, 1500), E.CERROJO - .26, .05, -.3).pon(S.cerrojo(), E.CERROJO, .22, -.3); eco.pon(S.cerrojo(), E.CERROJO, .14, -.3);
  // 12 · Dejas la linterna; la puerta se entreabre en silencio: solo un poco de aire
  seco.pon(S.clic(2000, .006, 400), E.DEJA2, .11, .3).pon(S.soplo(1.6, 110, 420, .7), E.PUERTA, .06, -.6);
  // 13-16 · Tensión aguda (no grave): crece hasta la caída y se corta en seco
  const A0 = P(13);
  musica.pon(env(hacer(G - A0, t => Math.sin(TAU * 1244 * t) + Math.sin(TAU * 1318 * t)), (t, d) => (t / d) ** 2 * Math.min(1, (d - t) / .01)), A0, .006);
  musica.pon(env(filtro(ruido(G - A0), 'bp', t => 420 + 700 * t / (G - A0), 2), (t, d) => (t / d) ** 1.8 * Math.min(1, (d - t) / .01)), A0, .05);
  // 14 · La siete se acerca a tus manos
  seco.pon(env(filtro(hacer(.8, t => Math.sign(Math.sin(TAU * 180 * t))), 'lp', 900), (t, d) => Math.min(1, t / .05, (d - t) / .1)), E.ZOOM, .018, .1);
  // 15 · El capuchón, junto a tu oído
  seco.pon(S.capuchon(), E.PLUMA, .7, .5); eco.pon(S.capuchon(), E.PLUMA, .1, .5);
  // 16 · El golpe: tus manos y la linterna contra el suelo. Después, nada
  const pz = S.portazo(); seco.pon(pz, G, .95); eco.pon(pz, G, .45);
  seco.pon(S.clic(2600, .006, 520), G + .05, .42, .35).pon(S.clic(1800, .008, 400), G + .19, .2, .4).pon(rodar(E.NEGRO - G - .25), G + .2, .09, .4);
  // 17-18 · Solo la siete sigue encendida. El bolígrafo, y el capuchón al taparlo
  seco.pon(env(zumbido(fin - P(17)), (t, d) => Math.min(1, t / 1.2, (d - t) / .2)), P(17), .012);
  seco.pon(S.roce(.4, 3400), E.TOMA - .3, .025, .2).pon(S.clic(3000, .003, 800), E.TOMA, .05, .2);
  seco.pon(S.capuchon(), E.TAPA, .55, .25); eco.pon(S.capuchon(), E.TAPA, .15, .25);
}

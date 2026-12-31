// Un solo golpe fuerte: el tercero de la cabecera (plano 15), en el hueco de la voz. Los demás golpes, secos y suaves.
// La base grave sube con la revelación y desaparece antes del silencio; el capuchón suena en el plano 11.
export default function ({ S, T, E, seco, eco, amb, musica }) {
const { filtro, env, hacer, ruido, sumar } = S, TAU = Math.PI * 2, P = (n, d = 0) => T.p(n).desde + d, FIN = T.fin;
const k = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
// Nudillo contra madera: cuerpo grave, chasquido y la caja de la puerta
const nudillo = (f = 1, d = 1) => sumar(
  hacer(.4, t => Math.sin(TAU * (92 * f * t + 1.6 * (1 - Math.exp(-t / .016)))) * Math.exp(-t / (.075 * d))),
  env(filtro(ruido(.1), 'bp', 1050 * f, 1.2), t => 1.5 * Math.exp(-t / .01)),
  hacer(.3, t => (.35 * Math.sin(TAU * 236 * f * t) + .22 * Math.sin(TAU * 389 * f * t + 1)) * Math.exp(-t / .045)));

// Ambiente del cuarto: se apaga mientras tapas la cámara; silencio absoluto en 13 y 14
amb.pon(filtro(filtro(ruido(FIN), 'lp', 380), 'hp', 40), 0, .07).pon(filtro(filtro(ruido(FIN), 'bp', 2400, .6), 'lp', 4000), 0, .006, .3);
amb.curva(t => t < E.GOLPE ? k(t, 0, .25) * (1 - k(t, P(12, .3), P(12, 2.6))) : .55 * k(t, E.GOLPE + .3, E.GOLPE + 1.5));

// Golpes en la puerta (1 y 6): los mismos
const pta = filtro(nudillo(1), 'lp', 2400);
E.PUERTA.forEach((t, i) => { seco.pon(pta, t, .4 + .04 * i, .05); eco.pon(pta, t, .3, .05); });
seco.pon(filtro(S.chirrido(.3, 60, 40, 10), 'lp', 1800), E.MANILLA, .1, .1);
E.VUELVEN.forEach(t => { seco.pon(pta, t, .26, .05); eco.pon(pta, t, .24, .05); });
// La cabecera: cerca, seco, detrás de tu cabeza
const cab = filtro(nudillo(.85, 1.3), 'lp', 1600);
E.CABECERA.forEach((t, i) => { seco.pon(cab, t, .3 + .06 * i, 0); eco.pon(cab, t, .06); });
// El único golpe fuerte
const fuerte = sumar(env(nudillo(.7, 1.8), () => 1.4), S.portazo());
seco.pon(fuerte, E.GOLPE, .9, 0); eco.pon(fuerte, E.GOLPE, .32);
musica.pon(hacer(1.6, t => Math.sin(TAU * (34 * t + 1.2 * (1 - Math.exp(-t / .05)))) * Math.exp(-t / .45)), E.GOLPE, .3);
// 18 · Tres golpes detrás de ti: enlazan con el principio
E.DETRAS.forEach(t => { seco.pon(cab, t, .28, .08); eco.pon(cab, t, .08); });

// 2 · La puerta se abre
const bisagra = filtro(S.chirrido(1.0, 26, 52, 12), 'lp', 1500); seco.pon(bisagra, E.ABRE, .13, -.1); eco.pon(bisagra, E.ABRE, .08);
// 3 · Apoyas la cámara y se enciende
seco.pon(S.roce(.4, 1800), P(3, .05), .04, .3).pon(filtro(S.clic(800, .01, 180), 'lp', 1000), P(3, .74), .16, .3);
seco.pon(S.clic(2600, .003, 700), E.ENCIENDE, .13, .3).pon(S.aviso(2100), E.ENCIENDE + .06, .02, .3);
// 4 y 10 · Barridos
seco.pon(S.soplo(.38, 260, 1600), E.BARRIDO, .2).pon(S.soplo(.32, 300, 1800), E.BARRIDO2, .18);
// 5 · Las 3:00
seco.pon(S.clic(1800, .004, 400), E.MINUTO, .12, .35).pon(S.aviso(1500), E.MINUTO, .018, .35);
// 6 · El teléfono
seco.pon(S.roce(.5, 1500), P(6, .95), .045).pon(S.clic(3200, .002, 900), E.TEL, .06);
// 9 · Zumbido de la cámara y tu respiración
musica.pon(env(filtro(S.fluorescente(P(10) - P(9)), 'hp', 900), (t, d) => Math.min(1, t / .3, (d - t) / .2)), P(9), .014);
seco.pon(S.aliento(1.1, { sube: true, f: 520 }), P(9, .25), .08, -.1).pon(S.aliento(1.2, { f: 480 }), P(9, 1.35), .08, -.1);
// 11 · El capuchón, lejos: El Copista ronda la hoja
seco.pon(filtro(S.capuchon(), 'lp', 3000), E.PLUMA, .2, -.7); eco.pon(S.capuchon(), E.PLUMA, .28, -.7);
// 12 · El paño
seco.pon(S.roce(.7, 1300), E.TAPA - .6, .08, .2).pon(filtro(S.soplo(.25, 900, 300), 'lp', 1200), E.TAPA - .05, .1, .2);
// 13 · La sábana, apenas
seco.pon(S.roce(.9, 900), P(13, .3), .02);
// 16 · Arrancas el paño
seco.pon(S.soplo(.3, 400, 2600), E.DESTAPA, .26, .3).pon(S.roce(.3, 2200), E.DESTAPA, .12, .3);
// 17 · Respiración muy cerca, en los huecos de la voz
seco.pon(S.aliento(.7, { f: 430 }), T.palabra('grabando') + .36, .14, .7).pon(S.aliento(.6, { f: 460, sube: true }), T.palabra('vigilando') + .5, .1, .7);
// 18 · La pantalla se apaga
seco.pon(S.clic(2400, .003, 600), E.APAGA, .06);

// Tensión: un golpe grave con la revelación y una base que crece y se va antes del silencio
musica.pon(hacer(1.8, t => Math.sin(TAU * (38 * t + 1.4 * (1 - Math.exp(-t / .06)))) * Math.exp(-t / .5)), P(7, .1), .22);
const base = P(12, 2.2) - P(7); musica.pon(env(S.tension(base, 41, [80, 380]), (t, d) => k(t, 0, 2.5) * (1 - k(t, d - 1.8, d))), P(7), .13);
// Después del golpe: un agudo fino, sin grave
const alto = FIN - E.GOLPE; musica.pon(env(hacer(alto, t => Math.sin(TAU * 1244 * t) + Math.sin(TAU * 1318 * t)), (t, d) => (t / d) ** 1.6 * Math.min(1, (d - t) / .05)), E.GOLPE, .006);
}

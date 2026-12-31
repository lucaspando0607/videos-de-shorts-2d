// Un solo golpe fuerte: la puerta de tu casa al cerrarse. Todo lo demás, por debajo de la voz.
export default function ({ S, T, E, voz, extras, seco, eco, amb, musica }) {
const { filtro, env, hacer, sumar, SR } = S, k = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); }, P = (n, d = 0) => T.p(n).desde + d;
const telefono = b => { const q = filtro(filtro(filtro(b, 'hp', 650), 'hp', 650), 'lp', 3300); for (let i = 0; i < q.length; i++) q[i] = Math.tanh(q[i] * 2.4) / 1.6; return q; };
const sube = (b, a = .01, z = .08) => env(b, (t, d) => Math.min(1, t / a, (d - t) / z));

// Ambiente del hotel: tubo fluorescente y aire acondicionado. Baja en el plano 11 y muere con el portazo
amb.pon(env(S.fluorescente(E.PORTAZO), t => .8 + .2 * Math.sin(t * 1.1)), 0, .016, -.1);
amb.pon(filtro(filtro(S.ruido(E.PORTAZO), 'lp', 420), 'hp', 70), 0, .07, .25);
amb.curva(t => t >= E.PORTAZO ? 0 : Math.min(1, t / .04) * (1 - .7 * k(t, P(11) - .1, P(11, .2)) + .7 * k(t, P(12) - .15, P(12, .1))));
// El tubo cae cuando aparecen puertas
for (const g of E.POPS) { seco.pon(filtro(S.chirrido(.55, 18, 30), 'lp', 900), g - .05, .12, g === E.POPS[1] ? .5 : -.3); seco.pon(hacer(.6, t => Math.sin(6.283 * 44 * t) * Math.exp(-t / .16)), g, .16); eco.pon(filtro(S.clic(700, .01, 120), 'lp', 900), g, .12); }

// Base grave, casi inaudible: desaparece al empezar el plano 16, para que tu voz suene sin nada debajo
const B = P(16);
musica.pon(env(S.tension(B, 36, [70, 170]), (t, d) => Math.min(1, t / .02, (d - t) / .35)), 0, .07);
// Tensión: crece desde la mirilla y se corta con la base
musica.pon(env(S.tension(B - P(8), 41, [90, 520]), (t, d) => (.2 + .8 * (t / d) ** 1.4) * Math.min(1, (d - t) / .15)), P(8), .1).pon(env(S.tension(B - P(11), 61.5, [80, 380]), (t, d) => (t / d) ** 1.6 * Math.min(1, (d - t) / .15)), P(11), .06, .3);
// Después, solo un hilo agudo que sube hasta el portazo
musica.pon(env(hacer(E.PORTAZO - B, t => Math.sin(6.283 * 1244 * t) + Math.sin(6.283 * 1318 * t)), (t, d) => (.15 + .85 * (t / d) ** 2) * Math.min(1, t / .4, (d - t) / .01)), B, .005);

// 3 · El viaje por el pasillo y los tres golpes: nudillos suaves contra madera
seco.pon(S.soplo(E.CORTE3 - P(3), 110, 520, .92), P(3), .05);
const nudillo = () => sumar(env(filtro(S.clic(900, .006, 170), 'lp', 1300), () => 1.4), hacer(.3, t => Math.sin(6.283 * (118 + 40 * Math.exp(-t / .02)) * t) * Math.exp(-t / .05) * .7));
E.NUDILLOS.forEach((t, i) => { const n = nudillo(); seco.pon(n, t, .22 + .02 * i, .1); eco.pon(n, t, .3, .1); });
// 4 · La llave sobre el mostrador
seco.pon(sumar(S.clic(2600, .004, 700), hacer(.35, t => (Math.sin(6.283 * 3150 * t) + .6 * Math.sin(6.283 * 4420 * t + 1) + .4 * Math.sin(6.283 * 5230 * t)) * Math.exp(-t / .07) * .25)), E.LLAVE, .09, .35);
// 5 · El lápiz: diez rayas
for (let q = 0; q < 10; q++) seco.pon(S.roce(.13, 3300), E.RAYAS + q * .21, .03, .15);
// 6 · El dedo sobre el papel; la manilla baja sola, lejos
seco.pon(S.roce(.9, 2500), P(6, .15), .025, -.1);
seco.pon(filtro(S.chirrido(1.0, 22, 36), 'lp', 1400), E.MANILLA, .12, .3); eco.pon(filtro(S.chirrido(1.0, 22, 36), 'lp', 1400), E.MANILLA, .12, .3);
seco.pon(filtro(S.clic(1400, .006, 300), 'lp', 2000), P(7) - .22, .06, .3); eco.pon(S.clic(1400, .006, 300), P(7) - .22, .1, .3);
// 7 · La pista: un capuchón, lejos
seco.pon(filtro(S.capuchon(), 'lp', 3000), E.CAPUCHON_LEJOS, .2, -.7); eco.pon(S.capuchon(), E.CAPUCHON_LEJOS, .35, -.7);
// 8 · Tus pasos en la alfombra; la madera cede donde nace la mirilla
for (const [j, t] of [P(8, .15), P(8, .7), P(8, 1.25)].entries()) seco.pon(filtro(S.soplo(.18, 260, 160, .2), 'lp', 600), t, .07 + .01 * j, -.2 + .2 * j);
seco.pon(filtro(S.roce(.8, 700), 'lp', 1200), E.MIRILLA, .07, 0).pon(filtro(S.chirrido(.45, 16, 24), 'lp', 800), E.MIRILLA + .1, .06).pon(S.clic(4200, .002, 1500), E.MIRILLA + .95, .05);
// 9 · La voz conocida, detrás de la puerta: cálida, humana, sin efectos
const vc = extras['voz-conocida']; if (vc) { seco.pon(vc, E.VOZ_CONOCIDA, 1.0, -.05); eco.pon(vc, E.VOZ_CONOCIDA, .1, -.05); }
// 10 · Tu mano en la madera
const apoyo = filtro(S.palma(), 'lp', 420); seco.pon(apoyo, E.APOYO, .14, .2); eco.pon(apoyo, E.APOYO, .08, .2);
// 11 · Silencio: solo la tinta, muy cerca
seco.pon(filtro(S.roce(E.TINTA_FIN - E.TINTA, 1700), 'lp', 2600), E.TINTA, .022, 0);
// 12 · Levantas la llave
seco.pon(hacer(.4, t => (Math.sin(6.283 * 3300 * t) + .5 * Math.sin(6.283 * 4700 * t)) * Math.exp(-t / .06) * .3), E.LLAVE_SUBE + .2, .05, .4);
// 13-14 · El teléfono
seco.pon(S.vibracion(.42), E.VIBRA, .12, .1).pon(S.vibracion(.4), E.VIBRA + .6, .1, .1);
seco.pon(S.clic(3000, .002, 900), E.TOQUE, .05, .2).pon(sube(filtro(S.ruido(1.6), 'bp', 2800, .8)), E.TOQUE + .15, .012, .1);
// 15-18 · El audio en directo de la cámara: un soplido de altavoz
seco.pon(sube(telefono(S.ruido(E.PORTAZO - P(15))), .3, .02), P(15), .006, 0);
// 17 · Tu propia voz, por el altavoz: el mismo «Ya llegué» del plano 10
const a = T.palabra('ya') - .05, z = T.palabra('llegue') + .5, yl = sube(telefono(voz.slice(Math.round(a * SR), Math.round(z * SR))), .01, .1);
seco.pon(yl, E.ECO_VOZ, 1.35, 0);
// 18 · Desde dentro: la manilla y la puerta, por el teléfono
seco.pon(telefono(S.cerrojo()), E.MANILLA_CASA, .12, 0).pon(telefono(S.chirrido(1.6, 16, 30)), E.ABRE, .09, 0);
// 19 · El portazo (el único golpe fuerte). Después, el capuchón, claro y cerca
const pz = S.portazo(); seco.pon(pz, E.PORTAZO, .62); eco.pon(pz, E.PORTAZO, .25); seco.pon(S.cerrojo(), E.PORTAZO + .14, .1, .1);
seco.pon(S.capuchon(), E.CAPUCHON, .7, .35); seco.pon(S.roce(.45, 3400), E.CAPUCHON + .3, .025, .3);
}

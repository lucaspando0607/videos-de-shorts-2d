// Un solo golpe fuerte (el del gancho). Todo lo demás llega a través del vidrio, por debajo de la voz.
export default function ({ S, T, E, extras, seco, eco, amb, musica }) {
const { filtro, env, SR } = S, k = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); }, P = (n, d = 0) => T.p(n).desde + d;
// Ambiente de la farmacia: muere con el portazo
amb.pon(filtro(S.lluvia(E.PORTAZO), 'lp', 2100), 0, .085, -.15).pon(filtro(S.lluvia(E.PORTAZO), 'lp', 1500), 0, .06, .35);
amb.pon(env(S.fluorescente(E.LUZ_FUERA), t => .8 + .2 * Math.sin(t * 1.3)), 0, .017, .1);
amb.pon(env(filtro(S.hacer(E.PORTAZO, t => Math.sin(6.283 * 50 * t) + .4 * Math.sin(6.283 * 100 * t + .5) + .2 * Math.sin(6.283 * 149.3 * t)), 'lp', 240), t => k(t, P(2), P(4))), 0, .022, .5);
for (const q of [P(7, .42), P(7, .95)]) amb.pon(filtro(S.fluorescente(.09), 'hp', 500), q - .04, .16, -.2);
for (let s = 5; s < E.PORTAZO; s++) seco.pon(S.clic(2100, .002, 700), s + .2, .022 + .03 * k(s, P(10, 1), P(16, .4)), -.45);
amb.curva(t => k(t, .15, 1.1) * (t < E.PORTAZO ? 1 : 0));

// 1 · El golpe
const palma = S.palma(); seco.pon(palma, E.PALMA0, .95); eco.pon(palma, E.PALMA0, .5);
// Golpes tras el vidrio
const g1 = filtro(palma, 'lp', 1500), g2 = filtro(filtro(palma, 'lp', 520), 'lp', 900), g3 = filtro(filtro(palma, 'lp', 340), 'lp', 600);
E.SORDOS.forEach((t, i) => { const p = [.8, .1, -.1, .1][i]; seco.pon(g2, t, .26 + .05 * i, p); eco.pon(g2, t, .25, p); });
E.PALMAS.forEach(t => { seco.pon(g1, t, .34, .35); eco.pon(g1, t, .16, .35); });
E.LEJOS.forEach((t, i) => { const g = i < 3 ? .3 : t > E.LUZ_FUERA ? .3 : .24 + .03 * (i - 3); seco.pon(g3, t, g, .15); eco.pon(g3, t, g * 1.1, -.1); });
// Papel, tinta, dedo
seco.pon(S.roce(.35, 3100), P(2, .25), .035, -.2).pon(S.roce(1.5, 2300), P(4, .45), .05, .1).pon(S.roce(.3, 3300), P(6, .2), .035, .1).pon(S.roce(.35, 2900), P(12, .1), .04, -.1);
seco.pon(S.roce(.4, 1800), P(3, .35), .04, -.4).pon(filtro(S.clic(900, .01, 160), 'lp', 900), P(3, .72), .14, -.4).pon(filtro(S.clic(900, .01, 150), 'lp', 900), P(3, .78), .13, .4);
// 5 · Cerrojo y manija
E.CERROJO.forEach((t, i) => { seco.pon(S.cerrojo(), t, .17 + .03 * i, .2); eco.pon(S.cerrojo(), t, .12, .2); });
seco.pon(filtro(S.chirrido(.42, 48, 70), 'lp', 1500), E.MANIJA, .3, .2);
// 6 · Pasos descalzos sobre el agua
for (const [i, t] of [P(6, .32), P(6, .78), P(6, 1.28), P(6, 1.8), P(6, 2.32)].entries()) { const p = filtro(S.soplo(.17, 1400, 500, .12), 'lp', 1200); seco.pon(p, t, .15 + .015 * i, .85 - .17 * i); eco.pon(p, t, .07, .4); }
// 8 · La mano limpia el vaho
seco.pon(filtro(S.roce(.85, 1100), 'lp', 2200), E.PALMAS[0] + .18, .09, .3).pon(filtro(S.chirrido(.55, 260, 390, 22), 'lp', 2400), E.PALMAS[0] + .3, .085, .2);
// 9 · Barrido
seco.pon(S.soplo(.42, 260, 1500), P(9, .32), .3);
// La mujer, a través del vidrio: se entiende mejor la segunda vez que ves el vídeo
const cristal = (b, f) => filtro(filtro(b, 'lp', f, .9), 'hp', 220), m1 = extras['mujer-1'], m2 = extras['mujer-2'], m3 = extras['mujer-3'];
const corte = (b, a, z) => env(b.slice(a * SR, z * SR), (t, d) => Math.min(1, t / .03, (d - t) / .12));
for (const [b, t, f, g, p] of [[corte(m1, 0, 2.55), P(9, .78), 1050, .3, .15], [corte(m2, 0, 2.12), P(11, .12), 900, .15, .1], [corte(m1, 2.2, 4.15), P(14, .15), 480, .26, -.1], [m3, E.SAL, 1700, .42, -.35]]) { const q = cristal(b, f); seco.pon(q, t, g, p); eco.pon(q, t, g * .75, p); }
// 11 · Te señala
musica.pon(S.hacer(1.6, t => Math.sin(6.283 * (38 * t + 1.4 * (1 - Math.exp(-t / .06)))) * Math.exp(-t / .42)), P(11, .12), .3);
// 12 · Un capuchón, lejos (la pista)
seco.pon(filtro(S.capuchon(), 'lp', 3600), E.PLUMA_LEJOS, .3, -.75); eco.pon(S.capuchon(), E.PLUMA_LEJOS, .4, -.75);
// 13 · Las 3:00
seco.pon(S.clic(1700, .006, 330), E.MINUTO, .3, 0).pon(S.hacer(.9, t => Math.sin(6.283 * 60 * t) * Math.exp(-t / .25)), E.MINUTO, .22); eco.pon(S.clic(1700, .006, 330), E.MINUTO, .3);
// 15 · Interruptor
seco.pon(S.clic(1300, .007, 260), E.LUZ_FUERA, .36, .1).pon(S.hacer(.7, t => (Math.sin(6.283 * 3150 * t) + .5 * Math.sin(6.283 * 4210 * t)) * Math.exp(-t / .14)), E.LUZ_FUERA + .03, .012); eco.pon(S.clic(1300, .007, 260), E.LUZ_FUERA, .25);
// 16 · La puerta
seco.pon(S.chirrido(.9, 34, 88), P(16, .08), .3, -.2); eco.pon(S.chirrido(.9, 34, 88), P(16, .08), .1); const pz = S.portazo(); seco.pon(pz, E.PORTAZO, .5); eco.pon(pz, E.PORTAZO, .18); seco.pon(S.cerrojo(), E.PORTAZO + .13, .12, .1);
// Tensión: crece desde que ves la mano y se corta en seco con la puerta
musica.pon(env(S.tension(E.PORTAZO - P(8), 41, [95, 560]), (t, d) => .25 + .75 * (t / d) ** 1.4), P(8), .13).pon(env(S.tension(E.PORTAZO - P(11), 61.5, [80, 420]), (t, d) => (t / d) ** 1.6), P(11), .08, .3);
musica.pon(env(S.hacer(E.PORTAZO - P(13, .5), t => Math.sin(6.283 * 1244 * t) + Math.sin(6.283 * 1318 * t)), (t, d) => (t / d) ** 2), P(13, .5), .006);
musica.curva(t => k(t, P(8), P(8, 1.3)) * (t < E.PORTAZO ? 1 : 0));
// 17 · A salvo: casi nada. Un suspiro… y algo cruje a tu espalda
const tono = S.hacer(P(20, .2) - E.PORTAZO, t => Math.sin(6.283 * 48 * t)); musica.pon(env(filtro(S.ruido(P(20, .2) - E.PORTAZO), 'lp', 180), (t, d) => Math.min(1, t / .5, (d - t) / .5)), E.PORTAZO, .05).pon(env(tono, (t, d) => Math.min(1, t, (d - t) / .6)), E.PORTAZO, .012);
seco.pon(S.aliento(.85, { f: 560 }), P(17, 1.55), .13, 0).pon(filtro(S.chirrido(.3, 22, 30), 'lp', 1100), P(17, 1.96), .1, .8);
// 18-19 · El teléfono
seco.pon(S.vibracion(.5), E.MOVIL, .13, .1).pon(S.aviso(620), E.MSJ1, .05).pon(S.aviso(620), E.MSJ2, .05);
// 20 · Silencio. 21 · El recuerdo
musica.pon(S.soplo(.8, 180, 1900, .82), E.RECUERDO - .66, .24); musica.pon(S.hacer(1.8, t => Math.sin(6.283 * (36 * t + 1.6 * (1 - Math.exp(-t / .07)))) * Math.exp(-t / .5)), E.RECUERDO, .4);
musica.pon(env(filtro(S.lluvia(3.6), 'lp', 900), (t, d) => Math.min(1, t / .1, (d - t) / .4)), E.RECUERDO, .13);
for (const t of [P(21, .85), P(21, 1.52), P(22, .5)]) { seco.pon(g3, t, .2, -.2); eco.pon(g3, t, .5, -.2); }
musica.pon(env(S.tension(PASO(), 36.7, [70, 300]), (t, d) => (t / d) ** 1.5 * Math.min(1, (d - t) / .03)), P(22, .6), .14).pon(env(S.hacer(PASO(), t => Math.sin(6.283 * 1108 * t) + Math.sin(6.283 * 1174 * t)), (t, d) => (t / d) ** 2 * Math.min(1, (d - t) / .02)), P(22, .6), .006);
function PASO() { return E.PLUMA - P(22, .6); }
seco.pon(filtro(S.chirrido(.55, 26, 44), 'lp', 1300), P(22, 1.15), .14, .5);
// 23 · Alguien respira, y no eres tú
seco.pon(S.aliento(.95, { f: 430 }), E.ALIENTO, .3, .85).pon(S.aliento(.8, { f: 520, sube: true }), P(24, .9), .1, .9);
// 25 · El capuchón, seco, al oído. Después, la nada (y vuelve el golpe)
seco.pon(S.capuchon(), E.PLUMA, .75, .45); seco.pon(S.roce(.5, 3400), P(25, .42), .03, .4);


}

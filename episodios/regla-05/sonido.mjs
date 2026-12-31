// Sin golpe fuerte (lo pidió el usuario): lo que asusta es descubrir que estás dentro del espejo. Todo, por debajo de la voz.
// El zumbido de la bombilla abre y cierra el video (enlaza el bucle). La base grave nace en el plano 3 y se va con el ambiente antes del giro.
// No hay capuchón: en este episodio no ronda El Copista.
export default function ({ S, T, E, seco, eco, amb, musica }) {
const { filtro, env, hacer, ruido, sumar, SR } = S, TAU = Math.PI * 2, P = (n, d = 0) => T.p(n).desde + d, FIN = T.fin;
const k = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };

// Ambiente del baño: zumbido de la bombilla y aire de la sala. Se apaga entre los planos 10 y 11; vuelve igual en el 18
const zumbido = sumar(env(filtro(S.fluorescente(FIN), 'lp', 2200), () => .8), hacer(FIN, t => .35 * Math.sin(TAU * 60 * t) + .12 * Math.sin(TAU * 180 * t + .4)));
amb.pon(zumbido, 0, .03, .1).pon(filtro(filtro(ruido(FIN), 'lp', 420), 'hp', 50), 0, .05);
amb.curva(t => t < P(18) - .4 ? 1 - k(t, P(10, .5), P(11, 1.6)) : k(t, P(18) - .4, P(18, .3)));

// El grifo gotea, con el eco de los azulejos
const gota = hacer(.35, t => Math.sin(TAU * (700 + 1500 * Math.exp(-t / .012)) * t) * Math.exp(-t / .05) * Math.min(1, t / .002));
E.GOTAS.forEach((g, n) => { seco.pon(gota, g + .25, .07, -.1 + .05 * n); eco.pon(gota, g + .25, .16); });

// Base grave, casi imperceptible: crece desde el plano 3 y desaparece con el ambiente
const b0 = P(3), b1 = P(11, 1.6);
musica.pon(env(S.tension(b1 - b0, 36, [60, 240]), (t, d) => k(t, 0, 4) * (.35 + .65 * t / d) * (1 - k(t, d - 4.5, d))), b0, .1);
// Tensión que sube mientras pierdes el control (planos 7-10)
const t0 = P(7), t1 = P(11, 1.2);
musica.pon(env(S.tension(t1 - t0, 55, [90, 520]), (t, d) => (t / d) ** 1.3 * (1 - k(t, d - 3.2, d))), t0, .05, .2);

// Articulaciones: tu mano obedece (6) y su cuello cruje (9)
const cruje = (n, f) => { const o = new Float32Array(Math.round(.3 * SR)); for (let q = 0; q < n; q++) { const c = filtro(S.clic(900 * f + 300 * q, .003, 160 * f), 'lp', 2200), i0 = Math.round((.018 + q * .042 + .01 * Math.sin(q * 7)) * SR); for (let j = 0; j < c.length && i0 + j < o.length; j++) o[i0 + j] += c[j] * (1 - q * .15); } return o; };
seco.pon(cruje(3, 1), E.SIGUE, .2, .3).pon(cruje(5, .8), E.CRUJE, .16, 0);
// La mano que sube sola, la que agarra la muñeca, las que intentan taparte los ojos
seco.pon(S.roce(.9, 1500), E.SOLA, .025, .3).pon(S.roce(.4, 1300), E.AGARRA + .05, .05, -.2).pon(filtro(S.chirrido(.5, 22, 34, 8), 'lp', 1400), E.AGARRA + .4, .035, 0);
seco.pon(S.soplo(.5, 300, 1200), E.TAPA, .05).pon(S.soplo(.7, 900, 250), E.BAJA + .2, .04);
// Respiración que se acelera (planos 7-9)
for (let q = P(7, .05), n = 0; q < P(10, .1); n++) { const d = .55 - .2 * k(q, P(7), P(10)); seco.pon(S.aliento(d * .9, { sube: n % 2 === 0, f: 560 }), q, .04 + .02 * k(q, P(7), P(10)), 0); q += d + .07; }

// 12-14 · Silencio. Solo tus manos contra el cristal, cerca y secas, y la piel que resbala
const palma = S.palma(), contra = filtro(filtro(palma, 'lp', 900), 'hp', 90);
seco.pon(contra, E.CHOQUE, .26, -.25).pon(contra, E.CHOQUE + .045, .22, .25); eco.pon(contra, E.CHOQUE, .06);
seco.pon(filtro(S.chirrido(.45, 28, 46, 10), 'lp', 2200), E.TIRA + .1, .04, .1);

// 15-16 · Solo la voz.
// 17 · Golpeas el cristal desde dentro: amortiguado, casi no se oye. Y tu respiración, encerrada
const sordo = filtro(filtro(palma, 'lp', 380), 'lp', 520);
E.GOLPES.forEach((g, n) => { seco.pon(sordo, g, .28 + .03 * (n % 2), n % 2 ? .3 : -.3); eco.pon(sordo, g, .04); });
for (const [q, s] of [[P(17, .15), 1], [P(17, .75), 0], [P(17, 1.3), 1], [P(17, 1.85), 0], [P(17, 2.4), 1]]) seco.pon(filtro(S.aliento(.42, { sube: !!s, f: 640 }), 'lp', 2400), q, .05, 0);
return { t60: .9 };
}

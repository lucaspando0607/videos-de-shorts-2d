// Un solo golpe fuerte (el del gancho). Los sonidos del auto hacen de música; la base grave se apaga antes del giro.
export default function ({ S, T, E, voz, seco, eco, amb, musica }) {
const { filtro, env, hacer, ruido, SR } = S, fin = T.fin, P = (n, d = 0) => T.p(n).desde + d, F = s => T.frases.find(f => f.texto.startsWith(s));
const k = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };

// ---------- Las otras voces salen de la misma toma ----------
const tramo = (a, z) => voz.slice(Math.round(a * SR), Math.round(z * SR));
const cambia = (a, b) => { const i0 = Math.round(a * SR), n = Math.min(b.length, voz.length - i0), q = .03 * SR; for (let i = 0; i < n; i++) { const w = Math.min(1, i / q, (n - i) / q); voz[i0 + i] = voz[i0 + i] * (1 - w) + b[i] * w; } };
// 8-9 · La radio habla con tu voz: banda estrecha y un poco de saturación
for (const [a, z] of E.RADIO_VOZ) { const b = filtro(filtro(tramo(a - .08, z + .15), 'hp', 420, .8), 'lp', 3100, .9); for (let i = 0; i < b.length; i++) b[i] = Math.tanh(b[i] * 2.2) * .62; cambia(a - .08, b); }
// 10 · El susurro infantil, con eco de la cabina
{ const a = F('Papá').desde - .05, z = F('¿Por').hasta + .2; eco.pon(filtro(tramo(a, z), 'hp', 500), a, .42, -.35); }
// 15-16 · La copia, muy cerca
{ const a = F('Gracias').desde - .05, z = F('Ahora').hasta + .2; eco.pon(filtro(tramo(a, z), 'hp', 300), a, .1, .3); }
// 16 · Distorsión breve en cada apagón (sin golpe)
for (const b of E.PARPADEO) { const q = tramo(b, b + .14); for (let i = 0; i < q.length; i++) q[i] = Math.round(q[i] * 14) / 14; cambia(b, q); }

// ---------- Ambiente: motor y carretera. Callan en el plano 13 y vuelven cuando conduce la copia ----------
const corte = E.SILENCIO, vuelve = P(17);
const motor = n => hacer(n, t => Math.sin(6.283 * 41 * t + .6 * Math.sin(6.283 * .7 * t)) + .45 * Math.sin(6.283 * 82 * t + .3) + .2 * Math.sin(6.283 * 123 * t));
amb.pon(filtro(motor(corte + .1), 'lp', 260), 0, .1).pon(filtro(filtro(ruido(corte + .1), 'lp', 420), 'hp', 50), 0, .08);
amb.pon(env(filtro(ruido(corte + .1), 'bp', 900, .6), t => .6 + .4 * Math.sin(t * .8)), 0, .014, .1);
amb.pon(filtro(motor(fin - vuelve), 'lp', 240), vuelve, .08).pon(filtro(ruido(fin - vuelve), 'lp', 380), vuelve, .065);
amb.curva(t => t < corte ? Math.min(1, t / .03) * (1 - k(t, corte - .3, corte)) : t < vuelve ? 0 : 1);

// ---------- 1 y 18 · Los pitidos. El golpe grave, una sola vez ----------
const pit = () => S.aviso(1046);
const golpe = S.sumar(hacer(1.6, t => Math.sin(6.283 * (36 * t + 3.4 * (1 - Math.exp(-t / .045)))) * Math.exp(-t / .38)), env(filtro(ruido(.5), 'lp', 300), t => 2.2 * Math.exp(-t / .07)), env(filtro(ruido(.08), 'bp', 1800, 1), t => .6 * Math.exp(-t / .01)));
seco.pon(golpe, E.GOLPE, .95); eco.pon(golpe, E.GOLPE, .4);
for (const q of [...E.PITIDOS, ...E.PITIDOS_FIN]) { seco.pon(pit(), q, .15, .15); eco.pon(pit(), q, .05, .15); }
// 3 · El dedo en la pantalla; el aviso vuelve
seco.pon(S.clic(2600, .003, 520), E.PULSA, .1, .2).pon(S.aviso(1568), E.PULSA + .03, .03, .2);
for (const q of E.PITIDOS3) seco.pon(pit(), q, .13, .15);
// Respiración contenida
seco.pon(S.aliento(.9, { f: 520 }), P(3, .02), .05, -.1).pon(S.aliento(.8, { f: 560 }), P(4, 1.0), .035, -.1).pon(S.aliento(.55, { sube: true, f: 700 }), E.ALIENTO, .13, 0);
// 4 · El clic del cinturón, detrás de ti
seco.pon(S.clic(3400, .0025, 1500), E.CLIC, .3, -.35).pon(S.clic(1700, .006, 600), E.CLIC + .028, .26, -.35); eco.pon(S.clic(2400, .004, 900), E.CLIC, .35, -.35);
// 5 · La pantalla cambia
seco.pon(S.aviso(1318), E.CAMBIA, .05).pon(S.aviso(1760), E.CAMBIA + .14, .045);
// 6 · El volante tiembla
{ const d = P(7) - E.TIEMBLA; seco.pon(env(filtro(ruido(d), 'bp', 75, 1.2), (t, D) => (.55 + .45 * Math.sin(6.283 * 11 * t)) * Math.min(1, t / .3, (D - t) / .2)), E.TIEMBLA, .32).pon(env(filtro(ruido(d), 'bp', 1900, 3), (t, D) => Math.max(0, Math.sin(6.283 * 11 * t)) ** 6 * Math.min(1, t / .3, (D - t) / .2)), E.TIEMBLA, .02, .2); }
// 7-9 · La radio: se enciende, estática, sintonía
{ const r0 = E.RADIO, r1 = P(10, .25); seco.pon(S.clic(900, .01, 180), r0, .12, .2);
  seco.pon(env(filtro(filtro(ruido(r1 - r0), 'bp', 2300, .7), 'hp', 600), (t, d) => (.6 + .4 * Math.sin(t * 23) * Math.sin(t * 7.1)) * Math.min(1, t / .05, (d - t) / .25) * (1 - .5 * E.RADIO_VOZ.reduce((s, [a, b]) => Math.max(s, k(r0 + t, a - .1, a) * (1 - k(r0 + t, b, b + .1))), 0))), r0, .04, .2);
  seco.pon(env(hacer(.6, t => Math.sin(6.283 * (1400 - 900 * t) * t)), (t, d) => Math.min(1, t / .02, (d - t) / .2)), r0 + .05, .02, .2);
  for (let i = 0; i < 26; i++) seco.pon(S.clic(2800 + 1200 * ((i * .37) % 1), .002, 800), r0 + ((i * .618) % 1) * (r1 - r0), .025, .2); }
// 8 · Un capuchón, muy lejos (El Copista ronda)
seco.pon(filtro(S.capuchon(), 'lp', 2600), E.PLUMA_LEJOS, .13, -.8); eco.pon(S.capuchon(), E.PLUMA_LEJOS, .25, -.8);
// 9 · La perilla y el botón de apagado, que no responden
for (let j = 0; j < 7; j++) seco.pon(S.clic(3600, .0015, 1200), E.GIRA + j * .14, .03, .1);
for (const q of [E.APAGA, E.APAGA2]) seco.pon(S.clic(1500, .006, 260), q, .12, .1);
// 10 · La lágrima. 11 · El volante cruje. 12 · La mano en el hombro
seco.pon(env(hacer(.12, t => Math.sin(6.283 * (2600 - 9000 * t) * t)), t => Math.exp(-t / .02)), E.LAGRIMA, .03);
seco.pon(filtro(S.chirrido(.45, 26, 40), 'lp', 1400), E.APRIETA, .06, .1);
seco.pon(S.roce(.55, 1500), E.HOMBRO - .2, .07, .3);
// Tensión: crece desde el volante que tiembla y se corta en seco con el silencio del plano 13
musica.pon(env(S.tension(corte - P(6), 41, [80, 460]), (t, d) => (t / d) ** 1.3), P(6), .13).pon(env(S.tension(corte - P(10), 61.5, [70, 380]), (t, d) => (t / d) ** 1.6), P(10), .07, .3);
musica.pon(env(hacer(corte - P(10), t => Math.sin(6.283 * 1244 * t) + Math.sin(6.283 * 1318 * t)), (t, d) => (t / d) ** 2), P(10), .005);
musica.curva(t => t < corte ? 1 : 0);
// 14-16 · Casi nada: un pitido agudo que apenas se oye
musica.pon(env(hacer(P(17) - P(14, .3), t => Math.sin(6.283 * 1108 * t) + Math.sin(6.283 * 1174 * t)), (t, d) => Math.min(1, t / 1.5, (d - t) / .03)), P(14, .3), .004);
// 16 · Zumbido eléctrico en cada apagón
for (const b of E.PARPADEO) seco.pon(env(filtro(S.fluorescente(.18), 'bp', 900, .8), (t, d) => Math.min(1, t / .005, (d - t) / .03)), b, .07);
// 17 · Tirones del cinturón y respiración agitada
for (const q of E.TIRON) seco.pon(S.clic(2200, .004, 700), q, .14, .1).pon(S.clic(3100, .003, 1100), q + .035, .09, .1);
seco.pon(S.aliento(.4, { sube: true, f: 700 }), P(17, .25), .08).pon(S.aliento(.5, { f: 600 }), P(17, .8), .07).pon(S.aliento(.35, { sube: true, f: 720 }), P(17, 1.35), .08);
// 18 · La hebilla se suelta
seco.pon(S.clic(2800, .003, 900), E.SUELTA, .18, .1).pon(S.soplo(.35, 600, 2400), E.SUELTA + .03, .05, .1);
}

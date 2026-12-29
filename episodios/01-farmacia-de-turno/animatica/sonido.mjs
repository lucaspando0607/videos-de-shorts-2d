// Banda sonora de la animática. Uso: node episodios/01-farmacia-de-turno/animatica/sonido.mjs
// Un solo golpe fuerte (el del gancho). Todo lo demás llega a través del vidrio, por debajo de la voz.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as S from '../../../estilo/sonido.mjs';
import * as E from './eventos.mjs';
const aqui = dirname(fileURLToPath(import.meta.url)), cache = join(aqui, 'cache');
const { filtro, env, SR } = S, k = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
const voz = S.leer(join(aqui, '../voz-provisional.wav'), 'acompressor=threshold=-19dB:ratio=2:attack=12:release=140');
const seco = S.pista(E.FIN), eco = S.pista(E.FIN), amb = S.pista(E.FIN), musica = S.pista(E.FIN);
S.sembrar(11);

// Ambiente de la farmacia: muere con el portazo
amb.pon(filtro(S.lluvia(E.PORTAZO), 'lp', 2100), 0, .085, -.15).pon(filtro(S.lluvia(E.PORTAZO), 'lp', 1500), 0, .06, .35);
amb.pon(env(S.fluorescente(E.LUZ_FUERA), t => .8 + .2 * Math.sin(t * 1.3)), 0, .017, .1);
amb.pon(env(filtro(S.hacer(E.PORTAZO, t => Math.sin(6.283 * 50 * t) + .4 * Math.sin(6.283 * 100 * t + .5) + .2 * Math.sin(6.283 * 149.3 * t)), 'lp', 240), t => k(t, 2, 6)), 0, .022, .5);
for (const q of [13.22, 13.75]) amb.pon(filtro(S.fluorescente(.09), 'hp', 500), q - .04, .16, -.2);
for (let s = 5; s < E.PORTAZO; s++) seco.pon(S.clic(2100, .002, 700), s + .2, .022 + .03 * k(s, 19, 28), -.45);
amb.curva(t => k(t, .15, 1.1) * (t < E.PORTAZO ? 1 : 0));

// 1 · El golpe
const palma = S.palma(); seco.pon(palma, E.PALMA0, .95); eco.pon(palma, E.PALMA0, .5);
// Golpes tras el vidrio
const g1 = filtro(palma, 'lp', 1500), g2 = filtro(filtro(palma, 'lp', 520), 'lp', 900), g3 = filtro(filtro(palma, 'lp', 340), 'lp', 600);
E.SORDOS.forEach((t, i) => { const p = [.8, .1, -.1, .1][i]; seco.pon(g2, t, .26 + .05 * i, p); eco.pon(g2, t, .25, p); });
E.PALMAS.forEach(t => { seco.pon(g1, t, .34, .35); eco.pon(g1, t, .16, .35); });
E.LEJOS.forEach((t, i) => { const g = i < 3 ? .3 : t > E.LUZ_FUERA ? .3 : .24 + .03 * (i - 3); seco.pon(g3, t, g, .15); eco.pon(g3, t, g * 1.1, -.1); });
// Papel, tinta, dedo
seco.pon(S.roce(.35, 3100), 2.25, .035, -.2).pon(S.roce(1.5, 2300), 6.75, .05, .1).pon(S.roce(.3, 3300), 10.5, .035, .1).pon(S.roce(.35, 2900), 21.1, .04, -.1);
seco.pon(S.roce(.4, 1800), 4.55, .04, -.4).pon(filtro(S.clic(900, .01, 160), 'lp', 900), 4.92, .14, -.4).pon(filtro(S.clic(900, .01, 150), 'lp', 900), 4.98, .13, .4);
// 5 · Cerrojo y manija
E.CERROJO.forEach((t, i) => { seco.pon(S.cerrojo(), t, .17 + .03 * i, .2); eco.pon(S.cerrojo(), t, .12, .2); });
seco.pon(filtro(S.chirrido(.42, 48, 70), 'lp', 1500), E.MANIJA, .3, .2);
// 6 · Pasos descalzos sobre el agua
for (const [i, t] of [10.62, 11.08, 11.58, 12.1, 12.62].entries()) { const p = filtro(S.soplo(.17, 1400, 500, .12), 'lp', 1200); seco.pon(p, t, .15 + .015 * i, .85 - .17 * i); eco.pon(p, t, .07, .4); }
// 8 · La mano limpia el vaho
seco.pon(filtro(S.roce(.85, 1100), 'lp', 2200), E.PALMAS[0] + .18, .09, .3).pon(filtro(S.chirrido(.55, 260, 390, 22), 'lp', 2400), E.PALMAS[0] + .3, .085, .2);
// 9 · Barrido
seco.pon(S.soplo(.42, 260, 1500), 16.52, .3);
// La mujer, a través del vidrio: se entiende mejor la segunda vez que ves el vídeo
const cristal = (b, f) => filtro(filtro(b, 'lp', f, .9), 'hp', 220), m1 = S.leer(join(aqui, 'audio/mujer-1.wav')), m2 = S.leer(join(aqui, 'audio/mujer-2.wav')), m3 = S.leer(join(aqui, 'audio/mujer-3.wav'));
const corte = (b, a, z) => env(b.slice(a * SR, z * SR), (t, d) => Math.min(1, t / .03, (d - t) / .12));
for (const [b, t, f, g, p] of [[corte(m1, 0, 2.55), 16.98, 1050, .3, .15], [corte(m2, 0, 2.12), 19.62, 900, .15, .1], [corte(m1, 2.2, 4.15), 24.55, 480, .26, -.1], [m3, E.SAL, 1700, .42, -.35]]) { const q = cristal(b, f); seco.pon(q, t, g, p); eco.pon(q, t, g * .75, p); }
// 11 · Te señala
musica.pon(S.hacer(1.6, t => Math.sin(6.283 * (38 * t + 1.4 * (1 - Math.exp(-t / .06)))) * Math.exp(-t / .42)), 19.62, .3);
// 12 · Un capuchón, lejos (la pista)
seco.pon(filtro(S.capuchon(), 'lp', 3600), E.PLUMA_LEJOS, .3, -.75); eco.pon(S.capuchon(), E.PLUMA_LEJOS, .4, -.75);
// 13 · Las 3:00
seco.pon(S.clic(1700, .006, 330), E.MINUTO, .3, 0).pon(S.hacer(.9, t => Math.sin(6.283 * 60 * t) * Math.exp(-t / .25)), E.MINUTO, .22); eco.pon(S.clic(1700, .006, 330), E.MINUTO, .3);
// 15 · Interruptor
seco.pon(S.clic(1300, .007, 260), E.LUZ_FUERA, .36, .1).pon(S.hacer(.7, t => (Math.sin(6.283 * 3150 * t) + .5 * Math.sin(6.283 * 4210 * t)) * Math.exp(-t / .14)), E.LUZ_FUERA + .03, .012); eco.pon(S.clic(1300, .007, 260), E.LUZ_FUERA, .25);
// 16 · La puerta
seco.pon(S.chirrido(.9, 34, 88), 27.68, .3, -.2); eco.pon(S.chirrido(.9, 34, 88), 27.68, .1); const pz = S.portazo(); seco.pon(pz, E.PORTAZO, .5); eco.pon(pz, E.PORTAZO, .18); seco.pon(S.cerrojo(), E.PORTAZO + .13, .12, .1);
// Tensión: crece desde que ves la mano y se corta en seco con la puerta
musica.pon(env(S.tension(E.PORTAZO - 14.3, 41, [95, 560]), (t, d) => .25 + .75 * (t / d) ** 1.4), 14.3, .13).pon(env(S.tension(E.PORTAZO - 19.5, 61.5, [80, 420]), (t, d) => (t / d) ** 1.6), 19.5, .08, .3);
musica.pon(env(S.hacer(E.PORTAZO - 23.7, t => Math.sin(6.283 * 1244 * t) + Math.sin(6.283 * 1318 * t)), (t, d) => (t / d) ** 2), 23.7, .006);
musica.curva(t => k(t, 14.3, 15.6) * (t < E.PORTAZO ? 1 : 0));
// 17 · A salvo: casi nada. Un suspiro… y algo cruje a tu espalda
const tono = S.hacer(35.9 - E.PORTAZO, t => Math.sin(6.283 * 48 * t)); musica.pon(env(filtro(S.ruido(35.9 - E.PORTAZO), 'lp', 180), (t, d) => Math.min(1, t / .5, (d - t) / .5)), E.PORTAZO, .05).pon(env(tono, (t, d) => Math.min(1, t, (d - t) / .6)), E.PORTAZO, .012);
seco.pon(S.aliento(.85, { f: 560 }), 30.45, .13, 0).pon(filtro(S.chirrido(.3, 22, 30), 'lp', 1100), 30.86, .1, .8);
// 18-19 · El teléfono
seco.pon(S.vibracion(.5), E.MOVIL, .13, .1).pon(S.aviso(620), E.MSJ1, .05).pon(S.aviso(620), E.MSJ2, .05);
// 20 · Silencio. 21 · El recuerdo
musica.pon(S.soplo(.8, 180, 1900, .82), E.RECUERDO - .66, .24); musica.pon(S.hacer(1.8, t => Math.sin(6.283 * (36 * t + 1.6 * (1 - Math.exp(-t / .07)))) * Math.exp(-t / .5)), E.RECUERDO, .4);
musica.pon(env(filtro(S.lluvia(3.6), 'lp', 900), (t, d) => Math.min(1, t / .1, (d - t) / .4)), E.RECUERDO, .13);
for (const t of [37.95, 38.62, 39.3]) { seco.pon(g3, t, .2, -.2); eco.pon(g3, t, .5, -.2); }
musica.pon(env(S.tension(PASO(), 36.7, [70, 300]), (t, d) => (t / d) ** 1.5 * Math.min(1, (d - t) / .03)), 39.4, .14).pon(env(S.hacer(PASO(), t => Math.sin(6.283 * 1108 * t) + Math.sin(6.283 * 1174 * t)), (t, d) => (t / d) ** 2 * Math.min(1, (d - t) / .02)), 39.4, .006);
function PASO() { return E.PLUMA - 39.4; }
seco.pon(filtro(S.chirrido(.55, 26, 44), 'lp', 1300), 39.95, .14, .5);
// 23 · Alguien respira, y no eres tú
seco.pon(S.aliento(.95, { f: 430 }), E.ALIENTO, .3, .85).pon(S.aliento(.8, { f: 520, sube: true }), 43.2, .1, .9);
// 25 · El capuchón, seco, al oído. Después, la nada (y vuelve el golpe)
seco.pon(S.capuchon(), E.PLUMA, .75, .45); seco.pon(S.roce(.5, 3400), 44.42, .03, .4);

const sala = S.sala(eco, { t60: .75 }), pres = S.presencia(voz, E.FIN), mezcla = S.pista(E.FIN), fondo = S.pista(E.FIN);
fondo.mezcla(amb).mezcla(musica).mezcla(seco).mezcla(sala, .8);
fondo.curva(t => 1 - .55 * (pres[Math.floor(t * SR)] || 0) * (t > .9 ? 1 : 0));          // la voz manda
fondo.curva(t => t > E.FIN - .06 ? (E.FIN - t) / .06 : 1);
mezcla.mezcla(fondo).pon(voz, 0, 1.12);
const vs = S.pista(E.FIN).pon(voz, 0, 1.12); S.guardar(fondo, join(cache, 'fondo.wav')); S.guardar(vs, join(cache, 'voz.wav'));
const m = S.masterizar(mezcla, join(cache, 'sonido.wav')); console.log('mezcla', m);

// Comprobación: cuánto sobresale la voz en cada frase (banda 300-3400 Hz, la de las palabras)
const banda = p => filtro(filtro(p, 'hp', 300), 'lp', 3400), mono = p => S.hacer(E.FIN, (t, i) => (p.I[i] + p.D[i]) / 2), v = banda(mono(vs)), f = banda(mono(fondo)), rms = (b, a, z) => { let s = 0; for (let i = Math.floor(a * SR); i < z * SR; i++) s += b[i] ** 2; return 10 * Math.log10(s / ((z - a) * SR) + 1e-12); };
const FR = '0.00-1.58, 0.40-1.58, 2.13-3.35, 4.35-5.84, 6.49-6.91, 7.51-8.41, 8.91-9.69, 10.44-10.75, 11.35-12.34, 12.94-13.70, 14.48-15.38, 16.33-17.36, 18.06-19.04, 19.64-20.21, 21.11-21.66, 22.26-22.77, 23.32-23.99, 24.59-25.79, 26.59-27.32, 29.07-29.41, 29.96-30.42, 31.47-32.30, 32.90-33.23, 33.88-35.31, 37.21-38.06, 38.94-39.82, 40.87-41.54, 42.44-43.87'.split(', ').map(q => q.split('-').map(Number));
console.log('voz sobre fondo (dB):', FR.map(([a, z]) => `${a}:${(rms(v, a, z) - rms(f, a, z)).toFixed(0)}`).join('  '));
console.log('fondo por segundo (dB):', Array.from({ length: 46 }, (_, i) => rms(mono(fondo), i, i + 1).toFixed(0)).join(' '));

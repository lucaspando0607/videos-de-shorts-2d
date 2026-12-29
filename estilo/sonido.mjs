// Sonidos del canal, sintetizados sin dependencias (48 kHz). Cada función devuelve un Float32Array mono.
// Un episodio los coloca con pista() y los cierra con masterizar(). Ejemplo: episodios/01-…/animatica/sonido.mjs
import { spawnSync } from 'node:child_process';
export const SR = 48000;
const TAU = Math.PI * 2, n = s => Math.max(1, Math.round(s * SR));
let semilla = 7; export const sembrar = s => { semilla = s; };
export const azar = () => { semilla = (semilla + 0x6D2B79F5) | 0; let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const hacer = (seg, f) => { const b = new Float32Array(n(seg)); for (let i = 0; i < b.length; i++) b[i] = f(i / SR, i); return b; };
export const ruido = seg => hacer(seg, () => azar() * 2 - 1);
export const sumar = (...L) => { const b = new Float32Array(Math.max(...L.map(l => l.length))); for (const l of L) for (let i = 0; i < l.length; i++) b[i] += l[i]; return b; };
export const env = (b, f) => { const d = b.length / SR; for (let i = 0; i < b.length; i++) b[i] *= f(i / SR, d); return b; };
/** Filtro de segundo orden. tipo: lp, hp, bp. F puede ser una función del tiempo. */
export function filtro(b, tipo, F, Q = .707) {
  const o = new Float32Array(b.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0, c;
  const coef = f => { const w = TAU * Math.min(f, SR * .45) / SR, s = Math.sin(w), k = Math.cos(w), a = s / (2 * Q), A = 1 + a; const B = tipo === 'lp' ? [(1 - k) / 2, 1 - k, (1 - k) / 2] : tipo === 'hp' ? [(1 + k) / 2, -(1 + k), (1 + k) / 2] : [a, 0, -a]; return [B[0] / A, B[1] / A, B[2] / A, -2 * k / A, (1 - a) / A]; };
  const movil = typeof F === 'function'; c = coef(movil ? F(0) : F);
  for (let i = 0; i < b.length; i++) { if (movil && i % 32 === 0) c = coef(F(i / SR)); const x = b[i], y = c[0] * x + c[1] * x1 + c[2] * x2 - c[3] * y1 - c[4] * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; o[i] = y; }
  return o;
}
const modos = (seg, L) => hacer(seg, t => L.reduce((s, [f, a, d]) => s + a * Math.sin(TAU * f * t) * Math.exp(-t / d), 0));
const rafaga = (seg, f, q, d) => env(filtro(ruido(seg), 'bp', f, q), t => Math.exp(-t / d));

/** Palma contra un vidrio grande: cuerpo grave, carne, vibración del marco. */
export function palma() {
  const cuerpo = hacer(.6, t => Math.sin(TAU * (52 * t + 3.2 * (1 - Math.exp(-t / .03)))) * Math.exp(-t / .13)), carne = rafaga(.2, 750, .8, .022);
  const vidrio = modos(.9, [[287, .5, .16], [431, .35, .13], [1178, .16, .1], [1733, .12, .08], [2541, .08, .06], [3390, .05, .05]]), marco = new Float32Array(n(.5));
  for (const [t0, a] of [[.031, .5], [.058, .35], [.082, .24], [.103, .15], [.121, .09]]) { const g = rafaga(.05, 2300, 2.5, .006); for (let i = 0; i < g.length; i++) marco[n(t0) + i] += g[i] * a; }
  return sumar(env(cuerpo, () => 1), env(carne, () => 2.4), env(vidrio, () => .45), env(marco, () => 1.4));
}
export const clic = (f = 2600, d = .004, cuerpo = 420) => sumar(rafaga(.06, f, 1.6, d), env(modos(.08, [[cuerpo, .35, .012], [f * .8, .2, .006]]), () => 1));
export const cerrojo = () => sumar(env(clic(1500, .008, 210), () => 1.6), modos(.35, [[630, .2, .06], [1490, .12, .05], [2870, .06, .04]]));
export const portazo = () => sumar(hacer(1, t => Math.sin(TAU * (41 * t + 2.6 * (1 - Math.exp(-t / .035)))) * Math.exp(-t / .19)), env(rafaga(.3, 320, .7, .045), () => 2.2), env(rafaga(.1, 1700, 1, .008), () => .7));
/** Capuchón de bolígrafo: seco, pequeño, muy cerca. */
export function capuchon() { const a = clic(3300, .0025, 900), b = clic(4700, .0018, 1500), o = new Float32Array(n(.16)); for (let i = 0; i < a.length; i++) o[i] += a[i] * .45; for (let i = 0; i < b.length; i++) o[n(.055) + i] += b[i] * 1.2; return sumar(o, env(new Float32Array(n(.2)), () => 0), (() => { const p = hacer(.12, t => t < .055 ? 0 : Math.sin(TAU * (760 + 3800 * (t - .055)) * (t - .055)) * Math.exp(-(t - .055) / .009) * .5); return p; })()); }
/** Aliento: exhalación (o inhalación con sube=true) con resonancia de boca. */
export function aliento(seg = 1, { sube = false, f = 620 } = {}) { const r = ruido(seg), a = filtro(r, 'bp', t => f * (sube ? .8 + .7 * t / seg : 1.25 - .5 * t / seg), 1.6), b = filtro(r, 'bp', t => f * 2.6 * (sube ? .9 + .3 * t / seg : 1.1 - .25 * t / seg), 2.2), c = filtro(r, 'hp', 4200); const o = hacer(seg, (t, i) => a[i] * 1.3 + b[i] * .6 + c[i] * .06); return env(o, (t, d) => Math.sin(Math.PI * Math.min(1, t / d) ** (sube ? 1.5 : .6)) ** 1.3); }
export const soplo = (seg, f0, f1, pico = .6) => env(filtro(ruido(seg), 'bp', t => f0 * (f1 / f0) ** (t / seg), .9), (t, d) => t / d < pico ? (t / d / pico) ** 2.2 : (1 - (t / d - pico) / (1 - pico)) ** 1.6);
export const lluvia = seg => { const r = ruido(seg), a = filtro(filtro(r, 'lp', 2600), 'hp', 260), g = new Float32Array(a.length); for (let q = 0; q < seg * 26; q++) { const i0 = Math.floor(azar() * (g.length - 900)), f = 900 + azar() * 2600, A = azar() ** 2; for (let i = 0; i < 700; i++) g[i0 + i] += Math.sin(TAU * f * i / SR) * Math.exp(-i / 90) * A; } return hacer(seg, (t, i) => a[i] * (.5 + .08 * Math.sin(t * .9)) + g[i] * .2); };
export const fluorescente = seg => { const r = filtro(ruido(seg), 'bp', 5200, 3); return hacer(seg, (t, i) => .5 * Math.sin(TAU * 120 * t) + .28 * Math.sin(TAU * 240 * t + 1) + .16 * Math.sin(TAU * 360 * t) + .1 * Math.sin(TAU * 600 * t) + .05 * Math.sin(TAU * 1080 * t) + r[i] * .5 * Math.max(0, Math.sin(TAU * 120 * t)) ** 4); };
/** Tensión grave: dos cuerdas desafinadas que se abren. */
export const tension = (seg, f = 41, abre = [90, 520]) => { let a = 0, b = 0, c = 0; const o = hacer(seg, t => { const v = 1 + .004 * Math.sin(TAU * .23 * t); a = (a + f * v / SR) % 1; b = (b + f * 1.0125 / SR) % 1; c = (c + f * 1.5 * 1.06 * v / SR) % 1; return (a - .5) + (b - .5) + .55 * (c - .5); }); return filtro(filtro(o, 'lp', t => abre[0] * (abre[1] / abre[0]) ** (t / seg), 1.1), 'lp', 900); };
export const vibracion = (seg = .5) => { const s = hacer(seg, t => Math.tanh(3 * Math.sin(TAU * 158 * t)) * (.75 + .25 * Math.sin(TAU * 27 * t))); return env(filtro(s, 'lp', 1300), (t, d) => Math.min(1, t / .02, (d - t) / .04)); };
export const aviso = (f = 740) => hacer(.5, t => (Math.sin(TAU * f * t) + .25 * Math.sin(TAU * f * 2.01 * t)) * Math.min(1, t / .004) * Math.exp(-t / .09));
export const chirrido = (seg, f0, f1, q = 14) => { const r = ruido(seg); let fase = 0; const pulsos = hacer(seg, t => { fase += (f0 + (f1 - f0) * t / seg) * (1 + .05 * Math.sin(t * 37) + .03 * Math.sin(t * 91)) / SR; if (fase > 1) { fase -= 1; return 1; } return 0; }); return env(sumar(filtro(pulsos, 'bp', 780, q * .4), env(filtro(pulsos, 'bp', 1540, q * .5), () => .6), env(filtro(r, 'bp', 1200, 2), () => .04)), (t, d) => Math.min(1, t / .08, (d - t) / .06)); };
export const roce = (seg, f = 2600) => { const r = filtro(ruido(seg), 'bp', f, .9), m = filtro(ruido(seg), 'lp', 14); return env(hacer(seg, (t, i) => r[i] * (.35 + Math.min(1.5, Math.abs(m[i]) * 45))), (t, d) => Math.min(1, t / .05, (d - t) / .08)); };

export function leer(f, cadena = '') { const r = spawnSync('ffmpeg', ['-v', 'error', '-i', f, '-af', (cadena ? cadena + ',' : '') + `aresample=${SR}`, '-ac', '1', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }); if (r.status) throw new Error(String(r.stderr)); return new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length)); }
/** Pista estéreo. pon(buffer, segundo, ganancia, paneo -1..1) */
export function pista(seg) { const I = new Float32Array(n(seg)), D = new Float32Array(n(seg)); return { I, D, pon(b, t, g = 1, pan = 0) { const a = (pan + 1) * Math.PI / 4, gi = Math.cos(a) * Math.SQRT2 * g, gd = Math.sin(a) * Math.SQRT2 * g, i0 = Math.round(t * SR); for (let i = Math.max(0, -i0); i < b.length && i0 + i < I.length; i++) { I[i0 + i] += b[i] * gi; D[i0 + i] += b[i] * gd; } return this; }, curva(f) { for (let i = 0; i < I.length; i++) { const g = f(i / SR); I[i] *= g; D[i] *= g; } return this; }, mezcla(o, g = 1) { for (let i = 0; i < I.length; i++) { I[i] += o.I[i] * g; D[i] += o.D[i] * g; } return this; } }; }
/** Sala: reverberación corta. */
export function sala(p, { t60 = .7, hum = 3200 } = {}) { const o = pista(p.I.length / SR); for (const [e, s, des] of [[p.I, o.I, 0], [p.D, o.D, 23]]) { const ent = filtro(e, 'hp', 160); for (const d0 of [1423, 1777, 2017, 2393]) { const d = d0 + des, fb = 10 ** (-3 * d / SR / t60), l = new Float32Array(d); let lp = 0, k = 0; const a = Math.exp(-TAU * hum / SR); for (let i = 0; i < ent.length; i++) { const v = l[k]; lp = v * (1 - a) + lp * a; l[k] = ent[i] + lp * fb; s[i] += v * .25; k = (k + 1) % d; } } for (const d of [389 + des, 127 + des]) { const l = new Float32Array(d); let k = 0; for (let i = 0; i < s.length; i++) { const v = l[k], y = v - .6 * s[i]; l[k] = s[i] + .6 * y; s[i] = y; k = (k + 1) % d; } } } return o; }
/** Nivel de la voz (0..1) para bajar el fondo cuando habla. */
export const presencia = (v, seg) => { const o = new Float32Array(n(seg)); let e = 0; for (let i = 0; i < o.length; i++) { const a = Math.abs(v[i] || 0) > .02 ? 1 : 0; e += (a - e) * (a > e ? 1 / (.03 * SR) : 1 / (.28 * SR)); o[i] = e; } return o; };
export const medir = f => { const r = String(spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr); const R = r.slice(r.lastIndexOf('Summary')); return { lufs: +R.match(/I:\s+(-?[\d.]+)/)[1], lra: +R.match(/LRA:\s+(-?[\d.]+)/)[1], pico: +R.match(/Peak:\s+(-?[\d.]+)/)[1] }; };
const guardar = (p, f, cadena) => { const b = new Float32Array(p.I.length * 2); for (let i = 0; i < p.I.length; i++) { b[2 * i] = p.I[i]; b[2 * i + 1] = p.D[i]; } const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'f32le', '-ar', SR, '-ac', '2', '-i', '-', ...(cadena ? ['-af', cadena] : []), '-ar', SR, '-c:a', 'pcm_s24le', f].map(String), { input: Buffer.from(b.buffer), maxBuffer: 1 << 28 }); if (r.status) throw new Error(String(r.stderr)); };
export { guardar };
/** Lleva la mezcla al nivel pedido con un limitador suave. */
export function masterizar(p, f, { lufs = -14, techo = -1.5 } = {}) { let g = 0, m; for (let q = 0; q < 4; q++) { guardar(p, f, `volume=${g}dB,aresample=192000,alimiter=limit=${(10 ** (techo / 20)).toFixed(4)}:attack=4:release=90:level=disabled:latency=1,aresample=${SR}`); m = medir(f); if (Math.abs(m.lufs - lufs) < .25) break; g += lufs - m.lufs; } return { ...m, ganancia: g }; }

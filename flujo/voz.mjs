// Voz del episodio: una sola toma de Gemini con todo el guion, cortada por palabras y montada con las pausas pedidas.
// Las tomas se guardan por contenido en voz/: cambiar pausas, planos o subtítulos no vuelve a pedir nada a Gemini.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, rmSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { RAIZ, Decision, escribir, ff, huella, leerJSON, progreso, sinCambios } from './comun.mjs';
import * as S from '../estilo/sonido.mjs';
const MODELO = 'gemini-3.8-flash-tts', SR = 24000, FPS = 24, RITMO = 20.4;   // letras por segundo, medidas en la voz del episodio 1
const sinMarcas = s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const cuadro = t => Math.round(t * FPS) / FPS, dos = t => Math.round(t * 1000) / 1000;

// ---------- Texto ----------
const U = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve veinte veintiuno veintidos veintitres veinticuatro veinticinco veintiseis veintisiete veintiocho veintinueve'.split(' '), DEC = { 3: 'treinta', 4: 'cuarenta', 5: 'cincuenta', 6: 'sesenta', 7: 'setenta', 8: 'ochenta', 9: 'noventa' };
const letras = d => { const n = +d; return n < 30 ? U[n] : DEC[Math.floor(n / 10)] + (n % 10 ? ' y ' + U[n % 10] : ''); };
const palabras = s => sinMarcas(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\b\d{1,2}\b/g, letras).split(/\s+/).filter(Boolean);

/** Comprueba voz.json y estima la duración. Lanza un error con todo lo que hay que corregir. */
export function validar(R, objetivo) {
  const V = leerJSON(R.voz), err = [], avisos = [], tramos = [], planos = [];
  if (!Array.isArray(V.bloques) || !V.bloques.length) throw new Error('voz.json: falta la lista «bloques»');
  V.bloques.forEach((b, i) => {
    if (b.silencio !== undefined) { if (!(b.silencio >= .3 && b.silencio <= 4)) err.push(`bloque ${i + 1}: silencio entre 0.3 y 4 s`); if (!b.plano) err.push(`bloque ${i + 1}: un silencio necesita su plano`); if (!i) err.push('el primer bloque debe tener voz'); tramos.push({ silencio: b.silencio, plano: b.plano, subtitulo: b.subtitulo }); planos.push(b.plano); return; }
    if (!b.estilo || !b.tramos?.length) { err.push(`bloque ${i + 1}: necesita «estilo» y «tramos»`); return; }
    if (/fast|energ|youtube|excited|quick/i.test(b.estilo)) err.push(`bloque ${i + 1}: el estilo «${b.estilo}» devuelve voz de locutor; usar indicaciones como «low, quiet, conversational»`);
    b.tramos.forEach((q, j) => { if (!q.texto || !palabras(q.texto).length) err.push(`bloque ${i + 1}, tramo ${j + 1}: falta el texto`); if (q.pausa !== undefined && !(q.pausa >= 0 && q.pausa <= 3)) err.push(`bloque ${i + 1}, tramo ${j + 1}: pausa entre 0 y 3 s`); if (/\d{3,}/.test(q.texto || '')) err.push(`«${q.texto}»: escribe los números con letras`); tramos.push({ ...q, bloque: i }); if (q.plano) planos.push(q.plano); }); });
  planos.forEach((n, i) => { if (n !== i + 1) err.push(`los planos deben ir en orden 1, 2, 3…: en la posición ${i + 1} hay un ${n}`); });
  if (tramos[0] && tramos[0].plano !== 1) err.push('el primer tramo abre el plano 1');
  for (const x of tramos) if (Array.isArray(x.subtitulo) && (x.subtitulo.length > 2 || x.subtitulo.some(l => l.length > 24))) err.push(`subtítulo «${x.subtitulo.join(' / ')}»: máximo 2 líneas de 24 letras`);
  const ex = V.extras || []; if (ex.length > 3) err.push('máximo 3 voces extra'); for (const e of ex) if (!/^[a-z0-9-]+$/.test(e.id || '') || !e.voz || !e.texto || !e.estilo) err.push('cada extra necesita id (minúsculas), voz, texto y estilo');
  if (err.length) throw new Error('voz.json:\n- ' + err.slice(0, 20).join('\n- '));
  let t = 0; const ini = []; for (const x of tramos) { if (x.plano) ini.push(t); t += x.silencio ?? sinMarcas(x.texto).length / RITMO + (x.pausa ?? .25); }
  const dur = ini.map((a, i) => (ini[i + 1] ?? t) - a); dur.forEach((d, i) => { if (d > 3.6) avisos.push(`el plano ${i + 1} duraría unos ${d.toFixed(1)} s: pártelo (objetivo 2-3 s)`); });
  const [min, max] = rango(objetivo); if (t < min - 3 || t > max + 3) avisos.push(`duración estimada ${t.toFixed(0)} s, fuera de ${min}-${max} s: ajusta texto o pausas`);
  return { V, tramos, estimada: Math.round(t), planos: planos.length, avisos };
}
/** 40-55 s es la norma del canal; una duración objetivo fuera de ese margen manda (±15 %). */
export const rango = o => !o || (o >= 40 && o <= 55) ? [40, 55] : [Math.floor(o * .85), Math.ceil(o * 1.15)];

// ---------- Gemini ----------
function clave() {
  const f = join(RAIZ, '.env'), m = existsSync(f) && readFileSync(f, 'utf8').match(/^\s*GEMINI_API_KEY\s*=\s*(.*)$/m), v = m && m[1].replace(/["'\s]/g, '');
  if (!v) throw new Error('Falta GEMINI_API_KEY en el .env de videos-de-shorts-2d'); return v;
}
async function pedir(voz, items, destino) {
  const prueba = process.env.GEMINI_PRUEBA; if (prueba && !/^http:\/\/127\.0\.0\.1:\d+$/.test(prueba)) throw new Error('GEMINI_PRUEBA solo admite 127.0.0.1');
  const K = prueba ? 'prueba' : clave(), url = (prueba || 'https://generativelanguage.googleapis.com') + '/v1beta/interactions';
  const cuerpo = JSON.stringify({ model: MODELO, input: [{ type: 'user_input', content: items.map(([text, style]) => ({ type: 'text', text, annotations: [{ type: 'speech_metadata', style }] })) }], response_format: { type: 'audio' }, generation_config: { speech_config: [{ voice: voz }] } });
  for (let intento = 1; ; intento++) {
    let r, j; try { r = await fetch(url, { method: 'POST', headers: { 'x-goog-api-key': K, 'content-type': 'application/json' }, body: cuerpo, signal: AbortSignal.timeout(150000) }); j = await r.json().catch(() => ({})); } catch (e) { if (intento < 3) { await new Promise(k => setTimeout(k, 8000 * intento)); continue; } throw new Error(`Gemini no respondió: ${e.message}`); }
    if (r.status >= 500 && intento < 3) { await new Promise(k => setTimeout(k, 8000 * intento)); continue; }
    if (!r.ok) throw new Error(`Gemini TTS: HTTP ${r.status} ${JSON.stringify(j.error || j).replaceAll(K, '<clave>').slice(0, 700)}`);
    let d; (function f(o) { if (d || !o || typeof o !== 'object') return; if (typeof o.data === 'string' && o.data.length > 2000) { d = o.data; return; } Object.values(o).forEach(f); })(j);
    if (!d) throw new Error(`Gemini TTS respondió sin audio: ${JSON.stringify(j).slice(0, 400)}`);
    escribir(destino, Buffer.from(d, 'base64')); return;
  }
}

// ---------- Alineación ----------
const HF = process.env.TRANSCRIPTOR || join(RAIZ, '..', 'curso-animacion', 'node_modules', 'hyperframes', 'bin', 'hyperframes.mjs');
/** Transcripción local (Parakeet), sin gastar uso. El programa vive en curso-animacion: solo se ejecuta, no se escribe allí. */
function transcribir(wav) {
  const cache = wav.replace(/\.wav$/, '.palabras.json'); if (existsSync(cache)) return leerJSON(cache);
  if (!existsSync(HF)) throw new Error('No se encuentra el transcriptor local (HyperFrames, en curso-animacion/node_modules). Indica su ruta en TRANSCRIPTOR.');
  const dir = mkdtempSync(join(tmpdir(), 'regla-voz-'));
  try {
    writeFileSync(join(dir, 'toma.wav'), readFileSync(wav));
    const r = spawnSync(process.execPath, [HF, 'transcribe', 'toma.wav', '--language', 'es', '--engine', 'parakeet', '--json'], { cwd: dir, encoding: 'utf8', maxBuffer: 1 << 26, timeout: 240000, env: { ...process.env, HYPERFRAMES_NO_TELEMETRY: '1', DO_NOT_TRACK: '1' } });
    const l = (r.stdout + '\n' + r.stderr).split('\n').find(q => q.includes('"type":"words"')); if (!l) throw new Error(`La transcripción local falló: ${(r.stderr || '').slice(-300)}`);
    const w = JSON.parse(l).words; escribir(cache, w); return w;
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
function alinear(A, B) {
  const n = A.length, m = B.length, D = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => i ? j ? 0 : i : j)), mapa = Array(n).fill(-1);
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1));
  for (let i = n, j = m; i > 0 && j > 0;) { if (D[i][j] === D[i - 1][j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1)) { mapa[--i] = --j; } else if (D[i][j] === D[i - 1][j] + 1) i--; else j--; }
  return { mapa, errores: D[n][m] };
}
/** Localiza cada tramo en la toma: { ini, fin, palabras } en segundos, con los bordes en el silencio real. */
export function segmentar(wav, tramos) {
  // Se compara letra por letra: la transcripción a veces junta palabras («a salvo» → «asalvo»)
  const W = transcribir(wav), oidas = W.flatMap((p, n) => { const L = [...palabras(p.text).join('')], fin = Math.min(W[n + 1]?.start ?? p.end, p.start + .09 * L.length); return L.map((w, i) => ({ w, t: p.start + (fin - p.start) * i / L.length })); });
  const lista = tramos.flatMap((q, i) => palabras(q.texto).map(w => ({ w, i }))), esp = lista.flatMap((p, n) => [...p.w].map((w, d) => ({ w, n, i: p.i, d }))), { mapa, errores } = alinear(esp.map(e => e.w), oidas.map(o => o.w));
  const bien = j => mapa[j] >= 0 && oidas[mapa[j]].w === esp[j].w, acierto = tramos.map((q, i) => { const L = esp.map((e, j) => e.i === i ? j : -1).filter(j => j >= 0); return L.filter(bien).length / L.length; });
  // Tiempo de cada palabra; las que no se oyeron se reparten entre sus vecinas
  const t = lista.map(() => null); esp.forEach((e, j) => { if (t[e.n] === null && bien(j)) t[e.n] = Math.max(0, oidas[mapa[j]].t - .07 * e.d); });
  for (let j = 0; j < t.length; j++) if (t[j] === null) { let a = j - 1, b = j; while (b < t.length && t[b] === null) b++; const x = a >= 0 ? t[a] : 0, y = b < t.length ? t[b] : x + .3 * (b - a); t[j] = x + (y - x) / (b - a); }
  // Energía cada 10 ms y silencios de al menos 70 ms
  const x = new Float32Array(new Uint8Array(ff(['-i', wav, '-ac', 1, '-ar', SR, '-f', 'f32le', '-'])).buffer), v = SR / 100, e = []; for (let i = 0; i + v <= x.length; i += v) { let s = 0; for (let j = i; j < i + v; j++) s += x[j] * x[j]; e.push(10 * Math.log10(s / v + 1e-12)); }
  const alto = [...e].sort((a, b) => a - b)[Math.floor(e.length * .9)], um = alto - 30, sil = []; for (let i = 0, a = -1; i <= e.length; i++) { if (i < e.length && e[i] < um) { if (a < 0) a = i; } else { if (a >= 0 && i - a >= 7) sil.push([a / 100, i / 100]); a = -1; } }
  const fin = e.length / 100, r = []; let j0 = 0;
  for (let i = 0; i < tramos.length; i++) { const n = palabras(tramos[i].texto).length; r.push({ t0: t[j0], tz: t[j0 + n - 1], pal: lista.slice(j0, j0 + n).map((q, d) => ({ w: q.w, t: t[j0 + d] })) }); j0 += n; }
  r.forEach((q, i) => {
    const a = i ? r[i - 1].tz + .04 : 0, b = q.t0 + .16, C = sil.map(([p, z]) => [Math.max(p, a), z]).filter(([p, z]) => z > p + .05 && p < b && z > a);
    const g = C.sort((p, z) => (z[1] - z[0]) - (p[1] - p[0]))[0];
    if (g) { q.ini = g[1]; if (q.ini < q.t0 - .45) { /* un jadeo antes de hablar: se entra por el punto más callado junto a la palabra */ let m = Math.round((q.t0 - .3) * 100); for (let v = m; v < (q.t0 + .3) * 100; v++) if (e[v] < e[m]) m = v; q.ini = m / 100; } if (i) r[i - 1].fin = g[0]; } else { q.ini = q.t0; if (i) r[i - 1].fin = q.t0; } });
  const ult = r.at(-1), cola = sil.filter(([p, z]) => p > ult.tz + .04 && z - p > .2)[0]; ult.fin = cola ? cola[0] : fin;
  return { r: r.map(q => ({ ini: q.ini, fin: q.fin, palabras: q.pal.map(p => ({ w: p.w, t: Math.max(p.t, q.ini) })) })), errores, acierto, x, total: esp.length, oido: W.map(p => p.text).join(' ') };
}

// ---------- Subtítulos ----------
function subtitular(q, desde, hasta, pal) {
  if (q.subtitulo === false) return []; if (Array.isArray(q.subtitulo)) return [[desde, hasta, q.subtitulo]];
  const W = sinMarcas(q.texto).split(' '), G = []; for (const w of W) { const u = G.at(-1); if (u && (u.join(' ') + ' ' + w).length <= 36) u.push(w); else G.push([w]); }
  let n = 0; return G.map((g, i) => { const t = i ? pal[Math.min(n, pal.length - 1)].t : desde; n += palabras(g.join(' ')).length; const s = g.join(' '); let L = [s];
    if (s.length > 20 && g.length > 1) { let m = 1, best = 1e9; for (let c = 1; c < g.length; c++) { const d = Math.max(g.slice(0, c).join(' ').length, g.slice(c).join(' ').length); if (d < best) { best = d; m = c; } } L = [g.slice(0, m).join(' '), g.slice(m).join(' ')]; }
    return [t, hasta, L]; }).map((s, i, A) => [s[0], A[i + 1]?.[0] ?? s[1], s[2]]);
}

// ---------- Etapa completa ----------
export async function voz(R, objetivo) {
  const { V, tramos } = validar(R, objetivo), quien = V.voz || 'algenib', hablados = tramos.filter(q => q.silencio === undefined);
  const items = V.bloques.filter(b => b.tramos).map(b => [b.tramos.map(q => q.texto.trim()).join(' '), b.estilo]);
  const tomaDe = n => join(R.tomas, `toma-${huella(MODELO, quien, n, items)}.wav`); mkdirSync(R.tomas, { recursive: true });
  const h = huella(leerJSON(R.voz), rango(objetivo), texto0()), prev = leerJSON(R.tiempos, {}); const base = V.toma || 1;
  if (prev.huella === h && existsSync(R.wav)) { sinCambios('La voz ya está montada con este guion.'); return prev; }
  let nueva = 0, seg, archivo;
  for (let q = 0; q < 2; q++) {
    archivo = tomaDe(q ? `${base}-bis` : base); if (q && !existsSync(archivo) && !nueva) break;
    if (!existsSync(archivo)) { progreso(10 + 25 * q, q ? 'La toma no decía bien el texto: una segunda y última toma' : 'Pidiendo la narración a Gemini (una sola toma)'); await pedir(quien, items, archivo); nueva++; }
    progreso(45 + 15 * q, 'Localizando cada frase en la toma'); seg = segmentar(archivo, hablados);
    const malos = hablados.filter((_, i) => seg.acierto[i] < .6); if (!malos.length) break;
    if (q || !nueva) throw new Decision(`La voz no dice bien: ${malos.map(m => `«${sinMarcas(m.texto)}»`).join(', ')}. Escucha ${archivo.slice(RAIZ.length + 1)} y cambia ese texto (o sube «toma» en voz.json para pedir otra).`);
  }
  for (const e of V.extras || []) { const f = join(R.tomas, `extra-${e.id}-${huella(MODELO, e)}.wav`); if (!existsSync(f)) { progreso(70, `Voz extra: ${e.id}`); await pedir(e.voz, [[e.texto, e.estilo]], f); } }

  // Montaje: posiciones con las pausas pedidas; sin «pausa» se respeta la natural (y ahí no se corta)
  progreso(80, 'Montando la narración'); const r = seg.r, [min, max] = rango(objetivo);
  const montar = f => { let t = 0, i = -1; const S0 = [], L = tramos.map((q, n) => { if (q.silencio !== undefined) { const d = q.silencio * f, p = { q, desde: t, hasta: t + d }; t += d; return p; } i++; const d = r[i].fin - r[i].ini, sig = tramos[n + 1], nat = sig && sig.silencio === undefined ? Math.max(0, r[i + 1].ini - r[i].fin) : .3, fijo = q.pausa !== undefined, g = fijo ? q.pausa * f : Math.min(nat, .7); const p = { q, i, desde: t, hasta: t + d, g, corte: fijo || g < nat }; t += d + g; return p; }); return { L, fin: t }; };
  let f = 1, M = montar(1); for (let q = 0; q < 6 && (M.fin < min || M.fin > max); q++) { f = Math.max(.7, Math.min(1.3, f * (M.fin > max ? .94 : 1.06))); M = montar(f); }
  const fin = cuadro(M.fin); if (fin < min - .05 || fin > max + .05) throw new Decision(`La narración dura ${fin.toFixed(1)} s y debe estar entre ${min} y ${max} s. Pide que se ${fin > max ? 'recorte' : 'amplíe'} el guion, o cambia la duración objetivo.`);
  const N = Math.round(fin * SR), y = new Float32Array(N), con = M.L.filter(p => p.i !== undefined);
  for (let a = 0; a < con.length;) { let z = a; while (z < con.length - 1 && !con[z].corte && con[z + 1].i === con[z].i + 1) z++;
    const A = con[a], Z = con[z], pre = a ? Math.min(.2, Math.max(0, (r[A.i].ini - r[A.i - 1].fin) / 2), con[a - 1].g / 2) : Math.min(.05, r[0].ini), pos = z < con.length - 1 ? Math.min(.25, Math.max(0, (r[Z.i + 1].ini - r[Z.i].fin) / 2), Z.g / 2) : .25;
    const i0 = Math.round((r[A.i].ini - pre) * SR), i1 = Math.min(seg.x.length, Math.round((r[Z.i].fin + pos) * SR)), d0 = Math.round((A.desde - pre) * SR), fa = pre > .02 ? .02 * SR : .004 * SR, fz = pos > .03 ? .03 * SR : .004 * SR;
    for (let i = i0; i < i1; i++) { const d = d0 + i - i0; if (d >= 0 && d < N) y[d] += seg.x[i] * Math.min(1, (i - i0) / fa, (i1 - i) / fz); } a = z + 1; }
  const tmp = join(R.prod, 'voz-cruda.wav'); ff(['-f', 'f32le', '-ar', SR, '-ac', 1, '-i', '-', '-c:a', 'pcm_f32le', tmp], Buffer.from(y.buffer));
  const g = -18 - S.medir(tmp).lufs; ff(['-i', tmp, '-af', `volume=${g}dB:precision=float,aresample=96000,alimiter=limit=0.8:level=false:attack=3:release=60,aresample=${SR}`, '-c:a', 'pcm_s16le', R.wav]); rmSync(tmp);

  // Planos: cada uno abre 0,15 s antes de su frase; en los silencios, tras una pausa breve
  const ini = []; M.L.forEach((p, n) => { if (p.q.plano) { const ant = M.L[n - 1]; ini.push(cuadro(!n ? 0 : Math.max(ant.hasta + Math.min(.05, (p.desde - ant.hasta) / 2), p.desde - .15))); } });
  const planos = ini.map((a, i) => ({ n: i + 1, desde: a, hasta: ini[i + 1] ?? fin })), pals = [], subs = [];
  for (const p of M.L) { const P0 = p.i === undefined ? [] : r[p.i].palabras.map(w => ({ w: w.w, t: dos(p.desde + w.t - r[p.i].ini) })); pals.push(...P0); subs.push(...(p.i === undefined && !Array.isArray(p.q.subtitulo) ? [] : subtitular(p.q, Math.max(0, p.desde - .06), p.hasta + (p.i === undefined ? -.15 : .3), P0))); }
  for (let i = 0; i < subs.length; i++) { subs[i][1] = Math.min(subs[i][1], subs[i + 1]?.[0] ?? fin); subs[i][0] = dos(subs[i][0]); subs[i][1] = dos(subs[i][1]); }
  const T = { huella: h, fin, pausas: dos(f), toma: archivo.slice(R.dir.length + 1).replace(/\\/g, '/'), diferencias: seg.errores, revisarDeOido: hablados.filter((_, i) => seg.acierto[i] < 1).map(q => sinMarcas(q.texto)), planos, frases: con.map(p => ({ texto: sinMarcas(p.q.texto), desde: dos(p.desde), hasta: dos(p.hasta) })), palabras: pals, subs };
  escribir(R.tiempos, T); progreso(100, `Voz lista: ${fin.toFixed(1)} s, ${planos.length} planos, ${nueva} toma${nueva === 1 ? '' : 's'} nueva${nueva === 1 ? '' : 's'}`); return T;
}
const texto0 = () => 'montaje-1';   // subir si cambia la forma de montar

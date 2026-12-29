// Producción de un Short, paso a paso. Cada paso se salta solo si nada cambió, así que repetir una orden es barato.
// Uso (con PIEZA=regla-NN):
//   node flujo/producir.mjs validar                 comprueba voz.json y estima la duración
//   node flujo/producir.mjs voz                     narración: toma de Gemini, cortes, voz.wav y tiempos.json
//   node flujo/producir.mjs sonido                  efectos, ambiente y mezcla
//   node flujo/producir.mjs hoja [--planos 3,4 | --t 2.5,3.1]   fotogramas para revisar (rápido)
//   node flujo/producir.mjs render                  planos que cambiaron, unión y vista previa
//   node flujo/producir.mjs revisar                 revisión técnica y hojas de todos los planos
//   node flujo/producir.mjs final                   video final
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, rmSync, mkdirSync, renameSync, writeFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { RAIZ, rutas, leerJSON, escribir, huella, texto, ff, progreso, sinCambios, aislado, reemplazar, Decision } from './comun.mjs';
import { validar, voz, rango } from './voz.mjs';
import * as S from '../estilo/sonido.mjs';

const [orden, ...args] = process.argv.slice(2), objetivo = Number(process.env.DURACION) || 0;
const opcion = n => { const i = args.indexOf(n); return i < 0 ? null : args[i + 1]; };
const bytes = f => existsSync(f) ? readFileSync(f) : '';
const estado = R => join(R.prod, 'estado.json');
const hecho = (R, k, h, ...salidas) => leerJSON(estado(R), {})[k] === h && salidas.every(existsSync), anotar = (R, k, h) => escribir(estado(R), { ...leerJSON(estado(R), {}), [k]: h });

async function sonido(R) {
  const h = huella(...['sonido.mjs', 'eventos.mjs', 'tiempos.json', 'voz.wav'].map(f => bytes(join(R.dir, f))), ...['sonido.mjs', 'mezcla.mjs', 'tiempos.mjs'].map(f => texto(join(RAIZ, 'estilo', f))));
  if (hecho(R, 'sonido', h, R.sonido)) return sinCambios('La mezcla está al día.');
  const T = leerJSON(R.tiempos), crudo = (b, f) => writeFileSync(join(R.prod, f), new Uint8Array(b.buffer));
  progreso(10, 'Preparando la voz'); crudo(S.leer(R.wav, 'acompressor=threshold=-19dB:ratio=2:attack=12:release=140'), 'voz.f32');
  const V = leerJSON(R.voz), ex = V.extras || []; for (const e of ex) { const f = readdirSync(R.tomas).find(q => q.startsWith(`extra-${e.id}-`) && q.endsWith('.wav')); if (!f) throw new Error(`Falta la voz extra ${e.id}: ejecuta «voz»`); crudo(S.leer(join(R.tomas, f)), `extra-${e.id}.f32`); }
  escribir(join(R.prod, 'extras.json'), ex.map(e => e.id));
  progreso(25, 'Sintetizando efectos y ambiente'); await aislado(R, 'sonido');
  const lee = f => { const b = readFileSync(join(R.prod, f)); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
  progreso(70, 'Llevando la mezcla a -14 LUFS'); const m = S.masterizar({ I: lee('mezcla-I.f32'), D: lee('mezcla-D.f32') }, R.sonido), med = leerJSON(join(R.prod, 'mezcla.json'));
  escribir(join(R.prod, 'sonido.json'), { lufs: m.lufs, pico: m.pico, ...med }); for (const f of readdirSync(R.prod)) if (f.endsWith('.f32')) rmSync(join(R.prod, f));
  anotar(R, 'sonido', h); const flojas = med.vozSobreFondo.filter(q => q.dB < 6);
  progreso(100, `Sonido listo: ${m.lufs} LUFS, pico ${m.pico} dB, ${T.fin.toFixed(1)} s`); console.log(flojas.length ? `AVISO: la voz sobresale menos de 6 dB en ${flojas.map(q => `${q.desde.toFixed(1)} s (${q.dB} dB)`).join(', ')}: baja el fondo ahí` : 'La voz sobresale al menos 6 dB en todas las frases');
}

async function hoja(R, todos) {
  const { conMotor } = await import('./motor.mjs'), T = leerJSON(R.tiempos), v = t => `${t.toFixed(2)} s`;
  const de = n => { const p = T.planos[n - 1]; if (!p) throw new Error(`No existe el plano ${n}`); const d = p.hasta - p.desde; return [.12, d / 2, d - .1].map((q, i) => [p.desde + q, `Plano ${n} · ${v(p.desde + q)}`]); };
  const ts = opcion('--t'), pl = opcion('--planos'); let grupos;
  if (!todos && ts) grupos = [['fotos', ts.split(',').map(Number).slice(0, 12).map(t => [t, v(t)]), 3, 400]];
  else if (!todos && pl) grupos = [['fotos', pl.split(',').map(Number).slice(0, 4).flatMap(de), 3, 400]];
  else { grupos = []; for (let i = 0; i < T.planos.length; i += 8) grupos.push([`hoja-${i / 8 + 1}`, T.planos.slice(i, i + 8).flatMap(p => de(p.n)), 6, 250]); }
  if (grupos.some(g => g[1].some(([t]) => !(t >= 0 && t <= T.fin)))) throw new Error('Tiempo fuera del video');
  mkdirSync(R.hojas, { recursive: true }); if (!grupos.some(g => g[0] === 'fotos')) for (const f of readdirSync(R.hojas)) if (/^hoja-/.test(f)) rmSync(join(R.hojas, f));
  await conMotor(R, async m => { const cola = [...grupos]; await Promise.all(Array.from({ length: Math.min(4, cola.length) }, async () => { const s = await m.abrir(); for (let g; (g = cola.shift());) escribir(join(R.hojas, g[0] + '.jpg'), Buffer.from(await m.js(s, `hoja(${JSON.stringify(g[1])},${g[2]},${g[3]})`), 'base64')); })); });
  console.log('Hojas: ' + grupos.map(g => `episodios/${R.pieza}/produccion/hojas/${g[0]}.jpg`).join(' · '));
}

async function render(R) {
  const { conMotor, FPS } = await import('./motor.mjs'); mkdirSync(R.planos, { recursive: true });
  const fuente = texto(join(R.dir, 'planos.js')), T = leerJSON(R.tiempos), num = n => String(n).padStart(2, '0'), ficha = n => join(R.planos, `${num(n)}.json`);
  const base = huella(...['cine.js', 'tiempos.mjs'].map(f => texto(join(RAIZ, 'estilo', f))), texto(join(RAIZ, 'flujo', 'motor.mjs'))); let rehechos = 0;
  await conMotor(R, async m => {
    const s0 = await m.abrir(), F = await m.js(s0, 'C.fuentes()'); let comun = fuente; for (const q of F) comun = comun.replace(q, () => '·'); const entero = comun.split('·').length <= F.length || F.some(q => /\bPLANOS\b/.test(q));
    const N = T.planos.length, codigo = n => huella(base, entero ? fuente : comun + F[n - 1] + (n === N ? F[0] : ''), T.planos[n - 1], T.planos[n - 1].hasta > T.fin - 1 ? [T.fin, T.planos[0]] : 0, T.subs.filter(([a, b]) => b > T.planos[n - 1].desde && a < T.planos[n - 1].hasta));
    const vale = n => { const q = leerJSON(ficha(n), null); return q && q.codigo === codigo(n) && existsSync(join(R.planos, q.archivo)) && Object.entries(q.placas).every(([p, f]) => huella(m.indice[p]?.f || 0) === f) && Object.entries(q.eventos).every(([e, f]) => huella(m.eventos[e] ?? null) === f); };
    const faltan = T.planos.map(p => p.n).filter(n => !vale(n)); rehechos = faltan.length;
    console.log(`Planos a renderizar: ${faltan.length ? faltan.join(', ') : 'ninguno'} (${N - faltan.length} de ${N} se reutilizan)`);
    if (faltan.length) {
      const tabs = [s0, ...await Promise.all(Array.from({ length: 4 }, m.abrir))], total = faltan.reduce((s, n) => s + Math.round(T.planos[n - 1].hasta * FPS) - Math.round(T.planos[n - 1].desde * FPS), 0); let hechos = 0;
      for (const n of faltan) {
        const p = T.planos[n - 1], a = Math.round(p.desde * FPS), z = Math.round(p.hasta * FPS), archivo = `${num(n)}-${codigo(n)}-${Date.now().toString(36)}.mp4`, tmp = join(R.planos, 'parte.mp4'); await Promise.all(tabs.map(s => m.js(s, 'usados()')));
        const h = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '17', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709', tmp], { stdio: ['pipe', 'inherit', 'inherit'] }); h.stdin.on('error', () => {});
        const cerrado = new Promise(ok => h.on('close', ok)), listos = new Map(); let sig = a, prox = a;
        try { await Promise.all(tabs.map(async s => { while (sig < z) { const q = sig++; let b; try { b = Buffer.from(await m.js(s, `foto(${q / FPS},.95)`), 'base64'); } catch (e) { sig = z; throw new Error(`Plano ${n}, ${(q / FPS).toFixed(2)} s: ${e.message}`); } listos.set(q, b); while (listos.has(prox)) { const w = listos.get(prox); listos.delete(prox++); if (!h.stdin.write(w)) await Promise.race([new Promise(k => h.stdin.once('drain', k)), cerrado]); } } })); } finally { h.stdin.end(); }
        if (await cerrado) throw new Error(`ffmpeg falló en el plano ${n}`);
        const usos = await Promise.all(tabs.map(s => m.js(s, 'usados()'))), placas = {}, eventos = {}; for (const u of usos) { for (const q of u.placas) placas[q] = huella(m.indice[q].f); for (const q of u.eventos) eventos[q] = huella(m.eventos[q] ?? null); }
        renameSync(tmp, join(R.planos, archivo)); escribir(ficha(n), { codigo: codigo(n), archivo, placas, eventos }); hechos += z - a; progreso(8 + 82 * hechos / total, `Plano ${n} listo (${faltan.indexOf(n) + 1} de ${faltan.length})`);
      }
    }
  });
  const lista = T.planos.map(p => leerJSON(ficha(p.n)).archivo), vivos = new Set([...lista, ...T.planos.map(p => `${num(p.n)}.json`)]); for (const f of readdirSync(R.planos)) if (!vivos.has(f)) rmSync(join(R.planos, f));
  const h = huella(lista, bytes(R.sonido)); if (hecho(R, 'render', h, R.imagen, R.previa)) return sinCambios('Ningún plano ni sonido cambió: se conserva la vista previa.');
  progreso(92, 'Uniendo los planos y el sonido'); escribir(join(R.planos, 'lista.txt'), lista.map(f => `file '${f}'`).join('\n') + '\n');
  ff(['-f', 'concat', '-safe', 0, '-i', join(R.planos, 'lista.txt'), '-c', 'copy', R.imagen]); rmSync(join(R.planos, 'lista.txt'));
  codificar(R, R.previa, ['-vf', 'scale=720:1280', '-preset', 'veryfast', '-crf', '25']); anotar(R, 'render', h); progreso(100, `Vista previa lista: ${rehechos} planos nuevos de ${T.planos.length}`);
}
/** H.264 Main con AAC estéreo: la copia que se reproduce en cualquier equipo. */
const codificar = (R, destino, v) => { const tmp = destino.replace(/\.mp4$/, '.parte.mp4'); ff(['-i', R.imagen, '-i', R.sonido, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-profile:v', 'main', '-level', '4.2', '-pix_fmt', 'yuv420p', ...v, '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-c:a', 'aac', '-profile:a', 'aac_low', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-shortest', '-movflags', '+faststart', tmp]); reemplazar(tmp, destino); };
const sonda = f => JSON.parse(spawnSync('ffprobe', ['-v', 'error', '-count_packets', '-show_entries', 'stream=codec_type,codec_name,profile,width,height,nb_read_packets,channels,sample_rate:format=duration', '-of', 'json', f], { encoding: 'utf8' }).stdout);

/** Destellos por segundo en cada zona, tramos congelados y salto del bucle, sobre una copia de 54×96 en gris. */
export function movimiento(gris, fps = 24) {
  const w = 54, n = w * 96, N = Math.floor(gris.length / n), D = [0]; const dif = (a, b) => { let s = 0; for (let i = 0; i < n; i++) s += Math.abs(gris[a * n + i] - gris[b * n + i]); return s / n / 255; };
  for (let i = 1; i < N; i++) D.push(dif(i, i - 1)); let peor = 0, donde = 0;
  for (let z = 0; z < 12; z++) { const X0 = z % 3 * 18, Y0 = Math.floor(z / 3) * 24, s = []; for (let q = 0; q < N; q++) { let v = 0; for (let y = Y0; y < Y0 + 24; y++) for (let x = X0; x < X0 + 18; x++) v += gris[q * n + y * w + x]; s.push((v / 432 / 255) ** 2.2); }
    const ext = []; let lo = s[0], hi = s[0], dr = 0; s.forEach((v, i) => { if (dr <= 0) lo = Math.min(lo, v); if (dr >= 0) hi = Math.max(hi, v); if (dr <= 0 && v - lo >= .1) { ext.push(i); dr = 1; hi = v; } else if (dr >= 0 && hi - v >= .1) { ext.push(i); dr = -1; lo = v; } });
    for (const e of ext) { const c = ext.filter(q => q >= e && q < e + fps).length / 2; if (c > peor) { peor = c; donde = e / fps; } } }
  const quietos = []; let a = -1; for (let i = 1; i <= N; i++) { if (i < N && D[i] < .0004) { if (a < 0) a = i - 1; } else { if (a >= 0 && i - a > fps / 2) quietos.push({ desde: +(a / fps).toFixed(1), hasta: +(i / fps).toFixed(1) }); a = -1; } }
  return { cuadros: N, destellos: peor, destellosEn: +donde.toFixed(1), tramosQuietos: quietos, saltoBucle: +dif(N - 1, 0).toFixed(4) };
}
async function revisar(R) {
  const T = leerJSON(R.tiempos), h = huella(statSync(R.imagen).size, leerJSON(estado(R), {}).render || '', bytes(R.sonido), texto(join(RAIZ, 'flujo', 'producir.mjs')));
  if (hecho(R, 'revision', h, R.revision, join(R.hojas, 'hoja-1.jpg'))) return sinCambios('Revisión técnica al día.');
  progreso(10, 'Midiendo destellos, pausas, bucle y sonido'); const m = movimiento(ff(['-i', R.imagen, '-vf', 'scale=54:96:flags=area', '-pix_fmt', 'gray', '-f', 'rawvideo', '-']));
  const s = leerJSON(join(R.prod, 'sonido.json')), i = sonda(R.previa), au = i.streams.find(q => q.codec_type === 'audio'), esperados = Math.round(T.fin * 24), [min, max] = rango(objetivo), avisos = [];
  const largos = T.planos.filter(p => p.hasta - p.desde > 3.6), flojas = s.vozSobreFondo.filter(q => q.dB < 6);
  if (largos.length) avisos.push(`Planos de más de 3,6 s: ${largos.map(p => p.n).join(', ')}`); if (flojas.length) avisos.push(`Voz poco clara (menos de 6 dB sobre el fondo) en ${flojas.map(q => q.desde.toFixed(1) + ' s').join(', ')}`); if (T.revisarDeOido.length) avisos.push(`Escuchar estas frases, la transcripción no coincide del todo: ${T.revisarDeOido.map(q => `«${q}»`).join(', ')}`); if (m.saltoBucle > .02) avisos.push('El final no enlaza con el principio');
  const ok = { duracion: T.fin >= min - .05 && T.fin <= max + .05, cuadros: m.cuadros === esperados, sonido: !!au && Math.abs(s.lufs + 14) <= 1 && s.pico <= -.9, voz: s.vozSobreFondo.every(q => q.dB >= 0), destellos: m.destellos < 3 };
  progreso(45, 'Hojas de fotogramas'); await hoja(R, true);
  escribir(R.revision, { ok, duracion: T.fin, planos: T.planos.length, planoMedio: +(T.fin / T.planos.length).toFixed(2), cuadros: m.cuadros, cuadrosEsperados: esperados, lufs: s.lufs, pico: s.pico, destellosPorSegundo: m.destellos, destellosEn: m.destellosEn, saltoBucle: m.saltoBucle, tramosQuietos: m.tramosQuietos, vozMinimaSobreFondo: Math.min(...s.vozSobreFondo.map(q => q.dB)), revisarDeOido: T.revisarDeOido, avisos }); anotar(R, 'revision', h);
  progreso(100, `Revisión: ${Object.entries(ok).map(([k, v]) => `${k} ${v ? 'bien' : 'MAL'}`).join(', ')}`); for (const a of avisos) console.log('AVISO: ' + a);
}
async function final(R) {
  const h = huella(leerJSON(estado(R), {}).render || ''); if (!h || !existsSync(R.imagen)) throw new Error('Primero hace falta el render'); if (hecho(R, 'final', h, R.final)) return sinCambios('El video final está al día.');
  progreso(5, 'Codificando el video final'); codificar(R, R.final, ['-preset', 'medium', '-crf', '20']); const i = sonda(R.final), v = i.streams.find(q => q.codec_type === 'video'), a = i.streams.find(q => q.codec_type === 'audio'), T = leerJSON(R.tiempos), m = S.medir(R.final);
  const ok = { imagen: v?.width === 1080 && v?.height === 1920 && v?.codec_name === 'h264', cuadros: +v?.nb_read_packets === Math.round(T.fin * 24), sonido: a?.codec_name === 'aac' && a?.channels === 2 && Math.abs(m.lufs + 14) <= 1, pico: m.pico <= -.5 };
  escribir(join(R.prod, 'final.json'), { ok, duracion: +(+i.format.duration).toFixed(2), lufs: m.lufs, pico: m.pico, MB: +(statSync(R.final).size / 1048576).toFixed(1) }); if (Object.values(ok).includes(false)) throw new Error('El video final no pasa la comprobación: ' + JSON.stringify(ok)); anotar(R, 'final', h); progreso(100, 'Video final listo');
}

/** Carpetas temporales del navegador que dejó un corte: solo las propias («regla-…») y con más de 6 horas. */
function limpiarTemporales() { for (const f of readdirSync(tmpdir())) if (/^regla-(voz-)?\w{6}$/.test(f)) try { const d = join(tmpdir(), f); if (Date.now() - statSync(d).mtimeMs > 216e5) rmSync(d, { recursive: true, force: true }); } catch {} }

const ORDENES = { validar: R => { const v = validar(R, objetivo); console.log(`voz.json correcto: ${v.planos} planos, unos ${v.estimada} s`); for (const a of v.avisos) console.log('AVISO: ' + a); }, voz: R => voz(R, objetivo), sonido, hoja: R => hoja(R), render, revisar, final };
try { if (!ORDENES[orden]) throw new Error(`Orden desconocida: ${orden || '(ninguna)'}. Usa ${Object.keys(ORDENES).join(', ')}.`); limpiarTemporales(); await ORDENES[orden](rutas()); process.exit(0); } catch (e) { console.error(`${e instanceof Decision ? 'DECISION: ' : ''}${e.message}`); process.exit(1); }

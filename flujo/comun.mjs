// Rutas y utilidades de la producción de un episodio. La pieza llega por la variable PIEZA (o como argumento).
import { createHash } from 'node:crypto';
import { spawnSync, spawn } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdirSync, renameSync, rmSync, readdirSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export function rutas(pieza = process.env.PIEZA) {
  if (!/^regla-\d{2,3}$/.test(pieza || '')) throw new Error(`PIEZA inválida: «${pieza || ''}». Debe ser como regla-02 (el episodio 1 es la referencia y no se produce aquí).`);
  const dir = join(RAIZ, 'episodios', pieza), prod = join(dir, 'produccion'), web = `/episodios/${pieza}`;
  if (!existsSync(dir)) throw new Error(`No existe episodios/${pieza}`);
  mkdirSync(prod, { recursive: true });
  return { pieza, dir, prod, web, voz: join(dir, 'voz.json'), tomas: join(dir, 'voz'), wav: join(dir, 'voz.wav'), tiempos: join(dir, 'tiempos.json'),
    placas: join(prod, 'placas'), planos: join(prod, 'planos'), hojas: join(prod, 'hojas'), imagen: join(prod, 'imagen.mp4'), sonido: join(prod, 'sonido.wav'),
    previa: join(prod, 'vista-previa.mp4'), final: join(prod, `${pieza}.mp4`), revision: join(prod, 'revision.json') };
}
export const leerJSON = (f, def) => { if (!existsSync(f)) { if (def !== undefined) return def; throw new Error(`Falta ${f.slice(RAIZ.length + 1)}`); } try { return JSON.parse(readFileSync(f, 'utf8')); } catch (e) { throw new Error(`${f.slice(RAIZ.length + 1)} no es JSON válido: ${e.message}`); } };
/** Escribe entero o nada: un corte de luz no deja un archivo a medias. */
export const escribir = (f, d) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f + '.parte', typeof d === 'string' || Buffer.isBuffer(d) ? d : JSON.stringify(d, null, 1) + '\n'); reemplazar(f + '.parte', f); };
/** Pone un archivo en el lugar de otro aunque la interfaz lo tenga abierto: Windows no deja pisarlo, pero sí apartarlo. */
export function reemplazar(nuevo, destino) {
  const dir = dirname(destino), viejo = basename(destino) + '.viejo-';
  try { renameSync(nuevo, destino); } catch (e) {
    if (!['EPERM', 'EACCES', 'EBUSY'].includes(e.code)) throw e;
    try { renameSync(destino, join(dir, viejo + Date.now())); renameSync(nuevo, destino); } catch { throw new Decision(`No se puede reemplazar ${destino.slice(RAIZ.length + 1)}: otro programa lo tiene abierto. Cierra el reproductor y reanuda.`); }
  }
  for (const f of readdirSync(dir)) if (f.startsWith(viejo)) try { rmSync(join(dir, f), { force: true }); } catch {}
}
export const huella = (...L) => { const h = createHash('sha256'); for (const e of L) h.update(typeof e === 'string' || Buffer.isBuffer(e) ? e : JSON.stringify(e)).update('|'); return h.digest('hex').slice(0, 16); };
export const texto = f => readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
export function ff(args, input) { const r = spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...args.map(String)], { input, maxBuffer: 1 << 29 }); if (r.error) throw r.error; if (r.status) throw new Error('ffmpeg: ' + String(r.stderr).slice(-600)); return r.stdout; }
export const progreso = (p, m) => console.log(`PROGRESO ${Math.round(p)} ${m}`);
/** Avisa al estudio de que no hizo falta rehacer nada. */
export const sinCambios = m => console.log(`SIN CAMBIOS ${m}`);
/** Error que solo resuelve el usuario: el estudio pausa y lo muestra. */
export class Decision extends Error {}

/** El código del episodio lo escribe el agente: corre sin red, sin procesos y sin poder leer .env ni escribir fuera de produccion/. */
export function aislado(R, orden) {
  return new Promise((ok, no) => {
    const lee = [join(RAIZ, 'estilo'), join(RAIZ, 'flujo'), R.dir].map(d => `--allow-fs-read=${d}`);
    const h = spawn(process.execPath, ['--permission', ...lee, `--allow-fs-write=${R.prod}`, join(RAIZ, 'flujo', 'aislado.mjs'), orden, R.pieza], { cwd: RAIZ, stdio: ['ignore', 'inherit', 'pipe'], windowsHide: true, env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot } });
    let e = ''; h.stderr.on('data', d => { e += d; }); h.on('error', no); h.on('close', c => c ? no(new Error(e.trim().split('\n').slice(0, 14).join('\n') || `aislado ${orden}: código ${c}`)) : ok());
  });
}

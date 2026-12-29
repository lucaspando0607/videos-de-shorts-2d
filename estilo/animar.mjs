// Motor de animáticas: dibuja las placas del kit una vez y las compone fotograma a fotograma en un lienzo.
// Uso: node estilo/animar.mjs <carpeta de animática> [placas | fotos 1.2,3.4 | video [inicio fin]]
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { mkdtempSync, writeFileSync, readFileSync, rmSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve, extname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { T, svg } from './kit/nucleo.mjs';

const aqui = dirname(fileURLToPath(import.meta.url)), raiz = resolve(aqui, '..'), dir = resolve(process.argv[2]), modo = process.argv[3] || 'video';
const { placas } = await import(pathToFileURL(join(dir, 'placas.mjs')));
const cache = join(dir, 'cache'); mkdirSync(cache, { recursive: true });
const caras = Object.values(T.letras).map(l => `@font-face{font-family:"${l.familia}";src:url("/estilo/fuentes/${l.archivo}");font-weight:${l.peso || 400}}`).join('');
// Tiempos: la tabla del guion manda
const planos = [...readFileSync(join(dir, '..', 'guion.md'), 'utf8').matchAll(/^\| \d+ \| 0:(\d\d),(\d)-0:(\d\d),(\d)/gm)].map(m => [+`${m[1]}.${m[2]}`, +`${m[3]}.${m[4]}`]);
const FIN = planos.at(-1)[1], FPS = T.lienzo.fps;

const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.ttf': 'font/ttf', '.json': 'application/json' };
const virt = new Map();
const srv = createServer((q, a) => {
  const u = decodeURIComponent(q.url.split('?')[0]), f = join(raiz, u);
  if (virt.has(u)) { a.writeHead(200, { 'content-type': tipos['.html'] }); return a.end(virt.get(u)); }
  if (!f.startsWith(raiz) || !(extname(f) in tipos) || !existsSync(f)) { a.writeHead(404); return a.end(); }
  a.writeHead(200, { 'content-type': tipos[extname(f)] }); a.end(readFileSync(f));
});
await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const base = `http://127.0.0.1:${srv.address().port}`;

const exe = [process.env.NAVEGADOR, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(f => f && existsSync(f));
if (!exe) throw new Error('No se encontró Chrome ni Edge. Indica la ruta en NAVEGADOR.');
const tmp = mkdtempSync(join(tmpdir(), 'regla-'));
const nav = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${join(tmp, 'p')}`, '--hide-scrollbars', '--no-first-run', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const url = await new Promise((ok, no) => { let b = ''; nav.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); setTimeout(() => no(new Error('El navegador no arrancó')), 20000); });
const ws = new WebSocket(url); await new Promise(ok => ws.onopen = ok);
let id = 0; const esp = new Map(), ev = new Map();
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { const [ok, no] = esp.get(d.id); esp.delete(d.id); d.error ? no(new Error(d.error.message)) : ok(d.result); } else ev.get(d.sessionId + d.method)?.(); };
const cmd = (method, params = {}, sessionId) => new Promise((ok, no) => { esp.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const pestana = async () => { const { targetId } = await cmd('Target.createTarget', { url: 'about:blank' }); const { sessionId } = await cmd('Target.attachToTarget', { targetId, flatten: true }); await cmd('Page.enable', {}, sessionId); return sessionId; };
const ir = async (s, u) => { const l = new Promise(ok => ev.set(s + 'Page.loadEventFired', ok)); await cmd('Page.navigate', { url: base + u }, s); await l; };
const js = async (s, expression) => { const x = await cmd('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, s); if (x.exceptionDetails) throw new Error(x.exceptionDetails.exception?.description || x.exceptionDetails.text); return x.result.value; };
const salir = async c => { await cmd('Browser.close').catch(() => {}); await new Promise(ok => { nav.on('exit', ok); setTimeout(ok, 2500); }); try { rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} process.exit(c); };

try {
  // 1. Placas: { n, w, h, x, y (origen), d (densidad), b (dibujos para el hervor), c }
  const lista = placas(), indice = {}, pend = [];
  for (const o of lista) {
    const d = o.d || 1; indice[o.n] = { w: o.w, h: o.h, x: o.x || 0, y: o.y || 0, d, f: [] };
    for (let i = 0; i < (o.b || 1); i++) {
      let s = svg(o.w, o.h, o.c, { hervor: i }).replace(/viewBox="[^"]*" width="[^"]*" height="[^"]*"/, `viewBox="${o.vx || 0} ${o.vy || 0} ${o.w} ${o.h}" width="${o.w * d}" height="${o.h * d}"`);
      const f = `${o.n}-${i}-${createHash('md5').update(s).digest('hex').slice(0, 8)}.png`; indice[o.n].f.push(f);
      if (!existsSync(join(cache, f))) pend.push({ f, s, w: Math.ceil(o.w * d), h: Math.ceil(o.h * d) });
    }
  }
  const total = pend.length;
  await Promise.all(Array.from({ length: Math.min(5, total) }, async () => {
    const s = await pestana();
    for (let o; (o = pend.shift());) {
      virt.set('/v/' + o.f, `<!doctype html><meta charset=utf-8><style>${caras}*{margin:0}svg{display:block}body{background:transparent}</style>${o.s}`);
      await cmd('Emulation.setDeviceMetricsOverride', { width: o.w, height: o.h, deviceScaleFactor: 1, mobile: false }, s);
      await cmd('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } }, s);
      await ir(s, '/v/' + o.f);
      if (await js(s, 'Promise.all([...document.fonts].map(f=>f.load())).then(()=>[...document.fonts].filter(f=>f.status!="loaded").length)')) throw new Error('fuentes sin cargar');
      const { data } = await cmd('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: o.w, height: o.h, scale: 1 } }, s);
      writeFileSync(join(cache, o.f), Buffer.from(data, 'base64'));
    }
  }));
  console.log(`placas: ${total} nuevas, ${lista.length} en uso`);
  if (modo === 'placas') await salir(0);

  // 2. Fotogramas
  const rel = dir.slice(raiz.length).replace(/\\/g, '/');
  virt.set('/lienzo', `<!doctype html><meta charset=utf-8><style>${caras}*{margin:0}</style><canvas id=c width=1080 height=1920></canvas><script type=module>
import { preparar, dibujar } from '${rel}/planos.js';
window.listo = Promise.all([...document.fonts].map(f => f.load())).then(() => preparar(document.getElementById('c'), ${JSON.stringify(indice)}, '${rel}/cache/', ${JSON.stringify(planos)}));
window.foto = async (t, q) => { dibujar(t); const b = await new Promise(ok => document.getElementById('c').toBlob(ok, 'image/jpeg', q)); return await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result.slice(23)); r.readAsDataURL(b); }); };
</script>`);
  const abrir = async () => { const s = await pestana(); await ir(s, '/lienzo'); for (let i = 0; i < 50 && !(await js(s, '!!window.listo')); i++) await new Promise(k => setTimeout(k, 100)); if (!(await js(s, '!!window.listo'))) throw new Error('planos.js no carga: ' + await js(s, `import('${rel}/planos.js').then(()=>'sin error', e=>e.message)`)); await js(s, 'window.listo'); return s; };
  if (modo === 'fotos') {
    const ts = process.argv[4].split(',').map(Number), out = process.argv[5] || cache; mkdirSync(out, { recursive: true });
    const cola = [...ts.entries()];
    await Promise.all(Array.from({ length: Math.min(4, ts.length) }, async () => { const s = await abrir(); for (let e; (e = cola.shift());) writeFileSync(join(out, `f${String(e[0]).padStart(3, '0')}.jpg`), Buffer.from(await js(s, `foto(${e[1]},.9)`), 'base64')); }));
    console.log(ts.length + ' fotos');
  } else {
    const a = Math.round((+process.argv[4] || 0) * FPS), z = Math.round((+process.argv[5] || FIN) * FPS), out = process.argv[6] || join(dir, 'cache', 'imagen.mp4');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '16', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const hechos = new Map(); let sig = a, prox = a; const t0 = Date.now();
    await Promise.all(Array.from({ length: 5 }, async () => {
      const s = await abrir();
      while (sig < z) { const n = sig++; const b = Buffer.from(await js(s, `foto(${n / FPS},.95)`), 'base64'); hechos.set(n, b); while (hechos.has(prox)) { const q = hechos.get(prox); hechos.delete(prox++); if (!ff.stdin.write(q)) await new Promise(k => ff.stdin.once('drain', k)); } }
    }));
    ff.stdin.end(); await new Promise(ok => ff.on('close', ok)); console.log(`${z - a} fotogramas en ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  await salir(0);
} catch (e) { console.error(e.message); await salir(1); }

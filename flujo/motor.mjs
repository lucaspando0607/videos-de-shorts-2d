// Motor de imagen: dibuja las placas una vez (caché por contenido) y compone fotogramas en Chrome o Edge sin ventana.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, writeFileSync, readFileSync, rmSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, extname, sep } from 'node:path';
import { RAIZ, aislado, huella, leerJSON, progreso, texto } from './comun.mjs';
import { T as TOK } from '../estilo/kit/nucleo.mjs';
export const FPS = TOK.lienzo.fps;
const TIPOS = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.ttf': 'font/ttf' };
const CARAS = Object.values(TOK.letras).map(l => `@font-face{font-family:"${l.familia}";src:url("/estilo/fuentes/${l.archivo}");font-weight:${l.peso || 400}}`).join('');

export async function conMotor(R, usar) {
  // El dibujo debe depender solo del segundo: si no, cada render saldría distinto
  const prohibido = texto(join(R.dir, 'planos.js')).match(/Math\.random|Date\.now|performance\.now|new Date|\bfetch\(|XMLHttpRequest|WebSocket/);
  if (prohibido) throw new Error(`planos.js usa ${prohibido[0]}: el mismo segundo debe dar siempre la misma imagen (usa azar(semilla) y t)`);
  await aislado(R, 'placas'); await aislado(R, 'eventos');
  const virt = new Map(), srv = createServer((q, a) => {
    const u = decodeURIComponent(q.url.split('?')[0]), f = join(RAIZ, u);
    if (virt.has(u)) { a.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); return a.end(virt.get(u)); }
    if (!f.startsWith(RAIZ + sep) || !(extname(f) in TIPOS) || !existsSync(f)) { a.writeHead(404); return a.end(); }
    a.writeHead(200, { 'content-type': TIPOS[extname(f)] }); a.end(readFileSync(f));
  });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const base = `http://127.0.0.1:${srv.address().port}`;
  const exe = [process.env.NAVEGADOR, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(f => f && existsSync(f));
  if (!exe) throw new Error('No se encontró Chrome ni Edge. Indica la ruta en NAVEGADOR.');
  const tmp = mkdtempSync(join(tmpdir(), 'regla-'));
  const nav = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${join(tmp, 'p')}`, '--hide-scrollbars', '--no-first-run', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  try {
    const url = await new Promise((ok, no) => { let b = ''; nav.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); setTimeout(() => no(new Error('El navegador no arrancó')), 20000).unref(); });
    const ws = new WebSocket(url); await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('No se pudo conectar con el navegador')); });
    let id = 0; const esp = new Map(), ev = new Map();
    ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { const [ok, no] = esp.get(d.id); esp.delete(d.id); d.error ? no(new Error(d.error.message)) : ok(d.result); } else ev.get(d.sessionId + d.method)?.(); };
    ws.onclose = () => { for (const [, no] of esp.values()) no(new Error('El navegador se cerró')); esp.clear(); };
    const cmd = (method, params = {}, sessionId) => new Promise((ok, no) => { esp.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
    const pestana = async () => { const { targetId } = await cmd('Target.createTarget', { url: 'about:blank' }); const { sessionId } = await cmd('Target.attachToTarget', { targetId, flatten: true }); await cmd('Page.enable', {}, sessionId); return sessionId; };
    const ir = async (s, u) => { const l = new Promise(ok => ev.set(s + 'Page.loadEventFired', ok)); await cmd('Page.navigate', { url: base + u }, s); await l; };
    const js = async (s, expression) => { const r = await cmd('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, s); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text).replaceAll(base, '').split('\n').slice(0, 5).join('\n')); return r.result.value; };

    // 1. Placas
    mkdirSync(R.placas, { recursive: true }); const indice = {}, pend = [];
    for (const o of leerJSON(join(R.prod, 'placas.json'))) { indice[o.n] = { w: o.w, h: o.h, x: o.x, y: o.y, f: o.svg.map((s, i) => `${o.n.replace(/[^\w-]/g, '_')}-${i}-${huella(s, CARAS)}.png`) }; o.svg.forEach((s, i) => { const f = indice[o.n].f[i]; if (!existsSync(join(R.placas, f))) pend.push({ f, s, w: Math.ceil(o.w * o.d), h: Math.ceil(o.h * o.d) }); }); }
    const nuevas = pend.length; let hechas = 0;
    await Promise.all(Array.from({ length: Math.min(5, nuevas) }, async () => { const s = await pestana(); for (let o; (o = pend.shift());) {
      virt.set('/v/' + o.f, `<!doctype html><meta charset=utf-8><style>${CARAS}*{margin:0}svg{display:block}body{background:transparent}</style>${o.s}`);
      await cmd('Emulation.setDeviceMetricsOverride', { width: o.w, height: o.h, deviceScaleFactor: 1, mobile: false }, s); await cmd('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } }, s); await ir(s, '/v/' + o.f);
      if (await js(s, 'Promise.all([...document.fonts].map(f=>f.load())).then(()=>[...document.fonts].filter(f=>f.status!="loaded").length)')) throw new Error('Hay fuentes sin cargar');
      const { data } = await cmd('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: o.w, height: o.h, scale: 1 } }, s); writeFileSync(join(R.placas, o.f), Buffer.from(data, 'base64')); virt.delete('/v/' + o.f); hechas++;
    } }));
    if (hechas !== nuevas) throw new Error('No se dibujaron todas las placas');
    const vivas = new Set(Object.values(indice).flatMap(o => o.f)); for (const f of readdirSync(R.placas)) if (!vivas.has(f)) rmSync(join(R.placas, f));
    progreso(5, `Placas: ${nuevas} nuevas, ${Object.keys(indice).length} en uso`);

    // 2. Lienzo
    const T = leerJSON(R.tiempos), eventos = leerJSON(join(R.prod, 'eventos.json'));
    virt.set('/lienzo', `<!doctype html><meta charset=utf-8><style>${CARAS}*{margin:0}</style><canvas id=c width=1080 height=1920></canvas><script type=module>
import * as C from '/estilo/cine.js'; window.C = C; const cv = document.getElementById('c');
window.listo = (async () => { const planos = await import('${R.web}/planos.js'); await Promise.all([...document.fonts].map(f => f.load())); await C.preparar({ canvas: cv, indice: ${JSON.stringify(indice)}, ruta: '${R.web}/produccion/placas/', T: ${JSON.stringify(T)}, eventos: ${JSON.stringify(eventos)}, planos }); })();
const b64 = async (q, cal) => { const b = q.convertToBlob ? await q.convertToBlob({ type: 'image/jpeg', quality: cal }) : await new Promise(ok => q.toBlob(ok, 'image/jpeg', cal)); return await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result.slice(23)); r.readAsDataURL(b); }); };
window.foto = async (t, q) => { C.dibujar(t); return b64(cv, q); };
window.usados = () => { const r = { placas: [...C.usado.placas], eventos: [...C.usado.eventos] }; C.usado.placas.clear(); C.usado.eventos.clear(); return r; };
window.hoja = async (L, cols, w) => { const h = w * 16 / 9, filas = Math.ceil(L.length / cols), q = new OffscreenCanvas(cols * (w + 8) + 8, filas * (h + 38) + 8), y = q.getContext('2d'); y.fillStyle = '#20262B'; y.fillRect(0, 0, q.width, q.height); y.imageSmoothingQuality = 'high';
  L.forEach(([t, r], i) => { try { C.dibujar(t); } catch (e) { throw new Error(r + ': ' + e.message); } const X = 8 + (i % cols) * (w + 8), Y = 8 + Math.floor(i / cols) * (h + 38); y.drawImage(cv, X, Y + 28, w, h); y.fillStyle = '#F2EEE3'; y.font = '700 22px "Barlow Condensed"'; y.fillText(r, X + 2, Y + 21); }); return b64(q, .86); };
</script>`);
    const abrir = async () => { const s = await pestana(); await ir(s, '/lienzo'); for (let i = 0; i < 100 && !(await js(s, '!!window.listo')); i++) await new Promise(r => setTimeout(r, 100)); if (!(await js(s, '!!window.listo'))) throw new Error('La página no cargó: revisa la sintaxis de planos.js'); await js(s, 'listo'); return s; };
    return await usar({ js, abrir, indice, eventos, T });
  } finally {
    try { nav.kill(); } catch {} srv.closeAllConnections?.(); srv.close();
    await new Promise(ok => { if (nav.exitCode !== null) return ok(); nav.on('exit', ok); setTimeout(ok, 2500); });
    try { rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
  }
}

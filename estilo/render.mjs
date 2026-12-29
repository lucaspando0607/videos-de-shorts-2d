// Convierte los dibujos del kit en PNG con Chrome o Edge. Uso: node estilo/render.mjs [filtro]
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { T } from './kit/nucleo.mjs';
import { salidas } from './salidas.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const filtro = process.argv[2] ? new RegExp(process.argv[2]) : /./;
const lista = salidas().filter(s => filtro.test(s.ruta) && (process.argv[2] || !s.soloPedido));
const exe = [process.env.NAVEGADOR, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(f => f && existsSync(f));
if (!exe) throw new Error('No se encontró Chrome ni Edge. Indica la ruta en NAVEGADOR.');
const tmp = mkdtempSync(join(tmpdir(), 'regla-'));
const caras = Object.values(T.letras).map(l => `@font-face{font-family:"${l.familia}";src:url("${pathToFileURL(join(aqui, 'fuentes', l.archivo))}");font-weight:${l.peso || 400}}`).join('');
const nav = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${join(tmp, 'perfil')}`, '--allow-file-access-from-files', '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const url = await new Promise((ok, no) => { let b = ''; nav.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); setTimeout(() => no(new Error('El navegador no arrancó')), 20000); });
const ws = new WebSocket(url); await new Promise(ok => ws.onopen = ok);
let id = 0; const esp = new Map(), ev = new Map();
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { const [ok, no] = esp.get(d.id); esp.delete(d.id); d.error ? no(new Error(d.error.message)) : ok(d.result); } else ev.get(d.sessionId + d.method)?.(); };
const cmd = (method, params = {}, sessionId) => new Promise((ok, no) => { esp.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
let fallos = 0; const cola = [...lista];
const obrero = async () => {
  const { targetId } = await cmd('Target.createTarget', { url: 'about:blank' });
  const { sessionId: s } = await cmd('Target.attachToTarget', { targetId, flatten: true });
  await cmd('Page.enable', {}, s);
  for (let o; (o = cola.shift());) {
    try {
      const f = join(tmp, o.ruta.replace(/\W/g, '_') + '.html');
      writeFileSync(f, `<!doctype html><meta charset=utf-8><style>${caras}*{margin:0}svg{display:block}body{background:transparent}</style>${o.svg}`);
      await cmd('Emulation.setDeviceMetricsOverride', { width: o.w, height: o.h, deviceScaleFactor: 1, mobile: false }, s);
      await cmd('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } }, s);
      const lista = new Promise(ok => ev.set(s + 'Page.loadEventFired', ok));
      await cmd('Page.navigate', { url: pathToFileURL(f).href }, s); await lista;
      const fr = await cmd('Runtime.evaluate', { expression: 'Promise.all([...document.fonts].map(f=>f.load())).then(()=>[...document.fonts].filter(f=>f.status!="loaded").length)', awaitPromise: true, returnByValue: true }, s);
      if (fr.result.value !== 0) throw new Error('fuentes sin cargar');
      const { data } = await cmd('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: o.w, height: o.h, scale: 1 } }, s);
      const dest = join(aqui, o.ruta); mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest + '.png', Buffer.from(data, 'base64'));
      if (o.guardarSvg) writeFileSync(dest + '.svg', o.svg);
    } catch (e) { fallos++; console.error('FALLO', o.ruta, e.message); }
  }
};
await Promise.all(Array.from({ length: Math.min(4, lista.length) }, obrero));
await cmd('Browser.close').catch(() => {}); await new Promise(ok => { nav.on('exit', ok); setTimeout(ok, 3000); });
try { rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
console.log(`${lista.length - fallos} de ${lista.length} imágenes generadas`); process.exit(fallos ? 1 : 0);

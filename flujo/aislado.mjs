// Ejecuta el código del episodio (placas.mjs, eventos.mjs, sonido.mjs) con permisos mínimos. Lo lanza comun.mjs → aislado().
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tiempos } from '../estilo/tiempos.mjs';
const [orden, pieza] = process.argv.slice(2), dir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'episodios', pieza), prod = join(dir, 'produccion');
const mod = f => import(pathToFileURL(join(dir, f))), cargarT = () => tiempos(JSON.parse(readFileSync(join(dir, 'tiempos.json'), 'utf8')));
try {
  if (orden === 'placas') {
    const { svg } = await import('../estilo/kit/nucleo.mjs'), { placas } = await mod('placas.mjs');
    const L = placas(), nombres = new Set();
    // Papel y grano, iguales en todos los episodios
    for (const [n, f, e] of [['manchas', 'manchas', {}], ['grano', 'ruido', { b: 4 }]]) if (!L.some(o => o.n === n)) L.push({ n, w: 1080, h: 1920, c: `<rect width="1080" height="1920" filter="url(#${f})"/>`, ...e });
    writeFileSync(join(prod, 'placas.json'), JSON.stringify(L.map(o => {
      if (!o.n || !(o.w > 0) || !(o.h > 0) || typeof o.c !== 'string') throw new Error(`placas.mjs: la placa «${o.n}» necesita n, w, h y c`);
      if (nombres.has(o.n)) throw new Error(`placas.mjs: «${o.n}» está repetida`); nombres.add(o.n);
      const d = o.d || 1; if (o.w * d > 6000 || o.h * d > 6000) throw new Error(`placas.mjs: «${o.n}» mide ${o.w * d}×${o.h * d} px; máximo 6000. Baja d o usa vx, vy para recortar`);
      return { n: o.n, w: o.w, h: o.h, x: o.x || 0, y: o.y || 0, d, svg: Array.from({ length: o.b || 1 }, (_, i) => svg(o.w, o.h, o.c, { hervor: i }).replace(/viewBox="[^"]*" width="[^"]*" height="[^"]*"/, `viewBox="${o.vx || 0} ${o.vy || 0} ${o.w} ${o.h}" width="${o.w * d}" height="${o.h * d}"`)) };
    })));
  } else if (orden === 'eventos') {
    const { eventos } = await mod('eventos.mjs'); writeFileSync(join(prod, 'eventos.json'), JSON.stringify(eventos(cargarT())));
  } else if (orden === 'sonido') {
    const S = await import('../estilo/sonido.mjs'), { cerrar } = await import('../estilo/mezcla.mjs'), { eventos } = await mod('eventos.mjs'), T = cargarT(), E = eventos(T);
    const crudo = f => { const b = readFileSync(f); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
    const extras = Object.fromEntries(JSON.parse(readFileSync(join(prod, 'extras.json'), 'utf8')).map(n => [n, crudo(join(prod, `extra-${n}.f32`))]));
    const voz = crudo(join(prod, 'voz.f32')), pistas = { seco: S.pista(T.fin), eco: S.pista(T.fin), amb: S.pista(T.fin), musica: S.pista(T.fin) }; S.sembrar(11);
    const op = (await (await mod('sonido.mjs')).default({ S, T, E, voz, extras, ...pistas })) || {};
    const { mezcla, medidas } = cerrar(pistas, voz, T, op);
    for (const p of [mezcla.I, mezcla.D]) for (let i = 0; i < p.length; i += 997) if (!Number.isFinite(p[i])) throw new Error('sonido.mjs produce valores no válidos (NaN): revisa las duraciones negativas o los filtros');
    writeFileSync(join(prod, 'mezcla-I.f32'), new Uint8Array(mezcla.I.buffer)); writeFileSync(join(prod, 'mezcla-D.f32'), new Uint8Array(mezcla.D.buffer)); writeFileSync(join(prod, 'mezcla.json'), JSON.stringify(medidas));
  } else throw new Error('Orden desconocida');
} catch (e) { console.error(e.code === 'ERR_ACCESS_DENIED' ? `El código del episodio intentó algo no permitido (${e.permission} ${e.resource || ''}). Solo puede calcular dibujos y sonidos.` : (e.stack || String(e)).split('\n').slice(0, 5).join('\n')); process.exit(1); }

// Tiempos reales de un episodio (tiempos.json, que escribe la etapa de voz). Se usa igual en Node y en el navegador.
// eventos.mjs recibe este objeto y ancla cada golpe o gesto a un plano o a una palabra: si la voz cambia, todo se mueve con ella.
const limpia = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
export function tiempos(j) {
  return {
    fin: j.fin, planos: j.planos, subs: j.subs, frases: j.frases,
    /** Plano n (desde 1): { desde, hasta }. */
    p(n) { const q = j.planos[n - 1]; if (!q) throw new Error(`No existe el plano ${n}`); return q; },
    /** Segundo en que empieza una palabra. n: cuál de sus apariciones (desde 1). */
    palabra(w, n = 1) { const q = j.palabras.filter(p => limpia(p.w) === limpia(w))[n - 1]; if (!q) throw new Error(`La voz no dice «${w}» (aparición ${n})`); return q.t; },
    /** Tramos con voz [desde, hasta]. */
    voz: j.frases.map(f => [f.desde, f.hasta]),
  };
}

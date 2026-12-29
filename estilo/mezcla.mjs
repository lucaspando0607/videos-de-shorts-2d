// Cierre de la mezcla de un episodio: sala, el fondo se aparta de la voz y se mide cuánto sobresale cada frase.
import * as S from './sonido.mjs';
const { filtro, SR } = S;
/** pistas: { seco, eco, amb, musica } de S.pista(fin). voz: buffer mono. Devuelve { mezcla, medidas }. */
export function cerrar({ seco, eco, amb, musica }, voz, T, { t60 = .75, gananciaVoz = 1.12 } = {}) {
  const fin = T.fin, sala = S.sala(eco, { t60 }), pres = S.presencia(voz, fin), mezcla = S.pista(fin), fondo = S.pista(fin);
  fondo.mezcla(amb).mezcla(musica).mezcla(seco).mezcla(sala, .8);
  fondo.curva(t => 1 - .55 * (pres[Math.floor(t * SR)] || 0) * (t > .9 ? 1 : 0));
  fondo.curva(t => t > fin - .06 ? (fin - t) / .06 : 1);
  mezcla.mezcla(fondo).pon(voz, 0, gananciaVoz);
  const banda = b => filtro(filtro(b, 'hp', 300), 'lp', 3400), v = banda(voz), f = banda(S.hacer(fin, (t, i) => (fondo.I[i] + fondo.D[i]) / 2));
  const db = (b, a, z) => { let s = 0, n = 0; for (let i = Math.floor(a * SR); i < Math.min(z * SR, b.length); i++, n++) s += b[i] ** 2; return 10 * Math.log10(s / Math.max(n, 1) + 1e-12); };
  return { mezcla, medidas: { vozSobreFondo: T.voz.map(([a, z]) => ({ desde: a, dB: Math.round(db(v, a, z) + 1 - db(f, a, z)) })) } };
}

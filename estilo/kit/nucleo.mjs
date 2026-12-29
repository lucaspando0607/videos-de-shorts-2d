// Núcleo del estilo: color, tinta, grano y letra. Sin dependencias.
import { readFileSync } from 'node:fs';
export const T = JSON.parse(readFileSync(new URL('../tokens.json', import.meta.url), 'utf8'));

export const ambiente = k => T.ambientes[k] || T.neutro;   // sin ambiente: luz neutra, para piezas sueltas
export const azar = (semilla = 1) => () => {            // mulberry32: mismo número, mismo dibujo
  semilla = (semilla + 0x6D2B79F5) | 0;
  let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mezcla = (a, b, t) => '#' + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const g = (x, y, s, c, extra = '') => `<g transform="translate(${x} ${y}) scale(${Array.isArray(s) ? s.join(' ') : s})" ${extra}>${c}</g>`;
export const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
export const linea = (d, color, w = 6, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const r = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;

// hervor 0..n: cambia la irregularidad del trazo; alternar 3 valores a 12 fps da línea viva.
export const defs = (hervor = 0) => `<defs>
<filter id="tinta" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="3" seed="${4 + hervor}"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="pluma" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="${9 + hervor}"/><feDisplacementMap in="SourceGraphic" scale="3.5" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="crayon" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 5.1" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="c"/><feDisplacementMap in="c" in2="n" scale="5"/></filter>
<filter id="borroso" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26"/></filter>
<filter id="desenfoque" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="grano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 1"/></filter>
<filter id="ruido" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="${7 + hervor * 5}"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="2.4" intercept="-.7"/><feFuncG type="linear" slope="2.4" intercept="-.7"/><feFuncB type="linear" slope="2.4" intercept="-.7"/><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter>
<filter id="manchas" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006 .009" numOctaves="4" seed="21"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="2" intercept="-.5"/><feFuncG type="linear" slope="2" intercept="-.5"/><feFuncB type="linear" slope="2" intercept="-.5"/><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter>
<radialGradient id="vineta" cx=".5" cy=".45" r=".78"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
</defs>`;

// Acabado de papel impreso: va encima de todo, igual en todos los episodios.
export const acabado = (w, h, { grano = .22, manchas = .2, vineta = .8 } = {}) =>
  `<g style="pointer-events:none"><rect width="${w}" height="${h}" filter="url(#manchas)" opacity="${manchas}" style="mix-blend-mode:soft-light"/><rect width="${w}" height="${h}" filter="url(#ruido)" opacity="${grano}" style="mix-blend-mode:overlay"/><rect width="${w}" height="${h}" fill="url(#vineta)" opacity="${vineta}"/></g>`;

export const svg = (w, h, c, { hervor = 0 } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${defs(hervor)}${c}</svg>`;

/** Letra. pulso 0 = perfecta (la del Copista); 1 = humana. */
export function letra(str, { x = 0, y = 0, tam = 60, mano = 'jefe', color = '#0B1014', pulso = 1, semilla = 3, ancla = 'start', extra = '' } = {}) {
  const m = T.letras[mano], a = azar(semilla), n = [...String(str)].length;
  let rot = '', dy = '', prev = 0;
  if (pulso && m.pulso) {
    const R = [], D = [];
    for (let i = 0; i < n; i++) { const o = (a() - .5) * tam * .07 * pulso * m.pulso; R.push(((a() - .5) * 9 * pulso * m.pulso).toFixed(1)); D.push((o - prev).toFixed(1)); prev = o; }
    rot = `rotate="${R.join(' ')}"`; dy = `dy="${D.join(' ')}"`;
  }
  return `<text x="${x}" y="${y}" ${rot} ${dy} text-anchor="${ancla}" font-family="${m.familia}" font-size="${tam * m.escala}" font-weight="${m.peso || 400}" fill="${color}" xml:space="preserve" ${extra}>${esc(str)}</text>`;
}
export const bloque = (lineas, o) => lineas.map((l, i) => letra(l, { ...o, y: o.y + i * o.tam * (o.inter || 1.05), semilla: (o.semilla || 3) + i * 17 })).join('');

// Tinta fresca del Copista: misma letra, sin temblor, con brillo, cuerpo y una gota.
export function tintaFresca(lineas, o) {
  const op = { ...o, pulso: 0 };
  const base = bloque(lineas, { ...op, color: '#05070A', extra: 'stroke="#05070A" stroke-width="2.6" stroke-linejoin="round"' });
  const brillo = bloque(lineas, { ...op, x: (o.x || 0) - 1.4, y: o.y - 2.4, color: '#8FA9B5', extra: 'opacity=".75"' });
  const nucleo = bloque(lineas, { ...op, x: (o.x || 0) + .8, y: o.y + 1.2, color: '#05070A' });
  return base + brillo + nucleo;
}
export const punto = (x, y, R = 9, gota = 0) => `${gota ? p(`M${x - R * .55} ${y} L${x - R * .28} ${y + gota} A${R * .34} ${R * .34} 0 0 0 ${x + R * .28} ${y + gota} L${x + R * .55} ${y}Z`, '#05070A') : ''}<circle cx="${x}" cy="${y}" r="${R}" fill="#05070A"/><ellipse cx="${x - R * .3}" cy="${y - R * .35}" rx="${R * .32}" ry="${R * .2}" fill="#DCE8EC"/>`;

export const subtitulo = (txt, { w = 1080, y = 1325, tam = 78, claro = 0 } = {}) => {
  const L = [].concat(txt);
  const t = extra => L.map((l, i) => `<text x="${w * .46}" y="${y + i * tam * 1.04}" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="${tam}" ${extra}>${esc(l)}</text>`).join('');
  return t(`fill="none" stroke="${claro ? T.marca.hueso : T.marca.tinta}" stroke-width="17" stroke-linejoin="round"`) + t(`fill="${claro ? T.marca.tinta : T.marca.hueso}"`);
};
export const halo = (cx, cy, rx, ry, color, op = .6) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}" opacity="${op}" filter="url(#borroso)"/>`;
export const lluvia = (w, h, n, color, semilla = 5, op = .35) => { const a = azar(semilla); let s = ''; for (let i = 0; i < n; i++) { const x = a() * w, y = a() * h, l = 40 + a() * 90; s += `M${x.toFixed(0)} ${y.toFixed(0)}l${(-l * .14).toFixed(0)} ${l.toFixed(0)}`; } return linea(s, color, 2.5, `opacity="${op}"`); };
export const rayado = (x, y, w, h, paso, color, ancho = 3, ang = 35, id = 'ry' + Math.abs(x * 7 + y * 3 + w | 0)) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${linea(Array.from({ length: Math.ceil((w + h) / paso) + 2 }, (_, i) => `M${x + i * paso - h} ${y + h}l${h * Math.tan(ang * Math.PI / 180) + h * .3} ${-h}`).join(''), color, ancho)}</g>`;

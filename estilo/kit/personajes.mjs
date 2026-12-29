// Personajes por piezas. Cabeza centrada en (0,0): mide unos 220 x 330. La luz entra por la izquierda.
import { T, ambiente, mezcla, p, linea, g } from './nucleo.mjs';
const K = T.marca.tinta;
export const PIELES = { clara: '#E3B898', trigena: '#C99068', morena: '#9A6243', oscura: '#5F3B2B' };
export const OJOS = ['abiertos', 'cansados', 'cerrados', 'alerta', 'copia'];
export const BOCAS = ['neutra', 'habla', 'grito', 'apretada', 'triste', 'copia'];
export const CEJAS = ['neutras', 'miedo', 'enojo'];
export const PELOS = ['corto', 'largo', 'mojado', 'rulos', 'recogido', 'canas', 'calvo', 'flequillo', 'gorro'];
export const ROPAS = ['uniforme', 'capucha', 'camisa', 'abrigo', 'chaleco', 'vestido'];

const CARA = 'M-96 -62C-100 -150 -52 -178 0 -178C52 -178 100 -150 96 -62C96 -10 92 42 70 88C50 126 24 148 0 148C-24 148 -50 126 -70 88C-92 42 -96 -10 -96 -62Z';
let uid = 0;

function ojo(tipo, lado, [mx, my], c) {
  const x = lado * 42, y = -22, L = `${x - 25 * lado} ${y + 3}`, R = `${x + 25 * lado} ${y - 1}`;
  if (tipo === 'cerrados') return linea(`M${L}Q${x} ${y + 13} ${R}`, K, 7) + linea(`M${x - 14} ${y + 22}Q${x} ${y + 27} ${x + 14} ${y + 21}`, c.ojera, 4);
  if (tipo === 'copia') // Redondo, sin párpado ni brillo: lo que imita no parpadea.
    return `<circle cx="${x}" cy="${y}" r="21" fill="${c.blanco}" stroke="${K}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="6.5" fill="${K}"/>`;
  const a = { abiertos: 15, cansados: 9, alerta: 22 }[tipo] ?? 15, b = tipo === 'alerta' ? 15 : 11, id = 'oj' + (++uid);
  const d = `M${L}Q${x} ${y - a * 1.5} ${R}Q${x} ${y + b * 1.6} ${L}Z`, ir = tipo === 'alerta' ? 8.5 : 11;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>` + p(d, c.blanco) + `<g clip-path="url(#${id})"><circle cx="${x + mx}" cy="${y + my}" r="${ir}" fill="${K}"/><circle cx="${x + mx - 4}" cy="${y + my - 4}" r="2.8" fill="#fff"/></g>`
    + linea(`M${L}Q${x} ${y - a * 1.5} ${R}`, K, tipo === 'cansados' ? 10 : 7.5) + linea(`M${L}Q${x} ${y + b * 1.6} ${R}`, K, 2.5, 'opacity=".6"')
    + linea(`M${x - 17} ${y + 22}Q${x} ${y + 31} ${x + 18} ${y + 20}`, c.ojera, tipo === 'cansados' ? 7 : 4);
}
function boca(t) {
  const o = '#2A0F12', d = '#D9CDB8';
  return ({
    neutra: linea('M-25 88Q0 91 26 87', K, 6) + linea('M-9 102Q0 105 10 102', K, 3, 'opacity=".5"'),
    apretada: linea('M-22 90Q-6 85 2 90T24 88', K, 7) + linea('M-30 84l-5 8M31 82l6 8', K, 3.5),
    triste: linea('M-24 95Q0 80 25 94', K, 6.5) + linea('M-10 107Q0 103 10 106', K, 3, 'opacity=".5"'),
    habla: p('M-22 84Q0 76 23 83Q18 107 0 108Q-17 107 -22 84Z', o, `stroke="${K}" stroke-width="5"`) + p('M-15 85Q0 80 16 84L13 90Q0 88 -13 91Z', d),
    grito: p('M-27 78Q0 62 28 77Q33 124 1 128Q-32 124 -27 78Z', o, `stroke="${K}" stroke-width="6"`) + p('M-20 79Q0 69 21 78L18 88Q0 82 -18 89Z', d) + p('M-15 118Q0 104 16 117Q0 128 -15 118Z', '#6B2B2B'),
    copia: p('M-46 78Q0 104 46 76Q34 112 0 113Q-36 112 -46 78Z', d, `stroke="${K}" stroke-width="5"`) + linea('M-34 88V104M-22 92V110M-11 94V112M0 95V112M11 94V112M22 91V109M34 87V103M-42 84Q0 110 42 82', K, 2.6)
  })[t] || '';
}
const cejas = t => ({ neutras: linea('M-68 -56Q-46 -67 -20 -57', K, 10) + linea('M20 -57Q46 -67 68 -56', K, 10), miedo: linea('M-68 -52Q-44 -62 -20 -76', K, 9) + linea('M20 -76Q44 -62 68 -52', K, 9), enojo: linea('M-68 -68Q-44 -64 -18 -46', K, 11) + linea('M18 -46Q44 -64 68 -68', K, 11) })[t] || '';

// Cada peinado: [detrás de la cabeza, delante]
function pelo(t, c, b) {
  const o = `stroke="${K}" stroke-width="6" stroke-linejoin="round"`, m = (d) => linea(d, b, 4, 'opacity=".75"');
  return ({
    corto: ['', p('M-104 -48C-122 -150 -66 -208 10 -204C82 -204 122 -140 103 -46L90 -84C80 -110 62 -122 40 -128C0 -112 -48 -118 -70 -132C-86 -112 -92 -84 -104 -48Z', c, o) + m('M-88 -128C-70 -170 -30 -186 6 -184M-60 -146C-40 -166 -14 -170 6 -168')],
    canas: ['', p('M-103 -30C-122 -140 -70 -206 6 -200C80 -204 120 -140 103 -30L92 -84C70 -140 30 -146 6 -142C-36 -146 -78 -132 -92 -84Z', c, o) + m('M-92 -112C-80 -160 -30 -182 4 -178M60 -168C82 -150 92 -128 96 -104')],
    largo: [p('M-108 -60C-126 -230 126 -230 108 -60C116 60 140 170 128 260L-128 260C-140 170 -116 60 -108 -60Z', c, o), p('M-104 40C-124 -130 -84 -206 -6 -204C84 -206 124 -130 104 40C96 -20 92 -70 62 -112C34 -136 8 -146 -8 -160C-30 -128 -72 -104 -84 -64C-94 -30 -96 0 -104 40Z', c, o) + m('M-90 -110C-74 -160 -40 -182 -10 -182M-100 -50C-98 -80 -90 -100 -78 -120')],
    mojado: [p('M-104 -60C-120 -226 120 -226 106 -60C104 40 126 120 104 236L74 190L62 262L26 200L-20 268L-48 196L-86 250C-124 130 -108 40 -104 -60Z', c, o), p('M-102 70C-122 -110 -82 -200 0 -200C82 -200 122 -110 104 84L86 30C92 -40 76 -100 30 -140L14 -66L4 -146C-40 -120 -70 -70 -74 -4L-84 52Z', c, o) + p('M-66 -96L-46 -6L-52 -108Z', c) + m('M-88 -90C-76 -150 -40 -178 -8 -180M-92 -20C-90 -50 -84 -76 -74 -98M94 -20C92 -60 82 -100 62 -130')],
    rulos: [p('M-96 60C-160 40 -160 -30 -132 -54C-166 -110 -120 -170 -88 -166C-84 -226 -10 -238 14 -212C60 -240 112 -204 104 -160C156 -146 158 -84 134 -58C164 -20 150 46 98 60Z', c, o), p('M-104 -10C-134 -60 -110 -100 -92 -108C-104 -156 -60 -190 -26 -176C0 -206 52 -196 58 -170C98 -170 112 -130 98 -106C122 -84 122 -40 104 -10C104 -50 88 -66 78 -92C54 -84 44 -100 38 -116C20 -98 -8 -100 -18 -118C-34 -96 -58 -92 -72 -98C-90 -70 -96 -50 -104 -10Z', c, o) + m('M-84 -120C-86 -146 -60 -164 -40 -160M-20 -158C-4 -180 28 -180 40 -164M64 -148C82 -144 88 -128 84 -116')],
    recogido: [`<ellipse cx="8" cy="-214" rx="54" ry="46" fill="${c}" ${o}/>` + m('M-28 -224C-14 -246 18 -248 34 -236'), p('M-102 -30C-118 -140 -70 -200 2 -198C74 -200 118 -140 102 -30C98 -78 74 -126 4 -134C-66 -126 -96 -78 -102 -30Z', c, o) + m('M-86 -90C-70 -140 -30 -166 0 -186M-60 -108C-44 -142 -20 -164 2 -184M66 -110C50 -144 26 -166 6 -184')],
    calvo: ['', p('M-104 -4C-114 -50 -108 -90 -92 -112C-88 -80 -92 -40 -94 -8ZM104 -4C114 -50 108 -90 92 -112C88 -80 92 -40 94 -8Z', c, `stroke="${K}" stroke-width="5"`) + linea('M-46 -160C-30 -170 -10 -172 4 -171', b, 5, 'opacity=".5"')],
    flequillo: [p('M-112 -60C-128 -226 128 -226 112 -60L118 104C100 122 70 122 60 110L-60 110C-70 122 -100 122 -118 104Z', c, o), p('M-104 60C-124 -120 -90 -204 0 -204C90 -204 124 -120 104 60L92 -56L62 -66L54 -92L36 -70L18 -96L-2 -70L-22 -96L-40 -70L-60 -92L-70 -64L-92 -56Z', c, o) + m('M-86 -110C-72 -162 -30 -184 0 -184')],
    gorro: ['', p('M-108 -66C-116 -190 -52 -222 0 -222C52 -222 116 -190 108 -66C60 -92 -60 -92 -108 -66Z', c, o) + p('M-114 -64C-118 -90 -112 -112 -104 -118C-50 -138 50 -138 104 -118C112 -112 118 -90 114 -64C60 -92 -60 -92 -114 -64Z', mezcla(c, K, .25), o) + linea('M-70 -122V-86M-36 -130V-94M0 -132V-96M36 -130V-94M70 -122V-86', K, 3, 'opacity=".6"')]
  })[t] || ['', ''];
}
function ropa(t, c, s, b, amb) {
  const o = `stroke="${K}" stroke-width="7" stroke-linejoin="round"`, base = 'M-62 168C-120 196 -210 206 -238 262C-262 330 -268 460 -270 640L270 640C268 460 262 330 238 262C210 206 120 196 62 168C40 214 -40 214 -62 168Z';
  const sombra = p('M36 206L62 168C120 196 210 206 238 262C262 330 268 460 270 640L64 640C96 520 60 420 74 330C56 290 40 250 36 206Z', s);
  const luz = linea('M-232 268C-252 330 -260 440 -262 600M-226 252C-200 218 -130 204 -80 184', b, 5, 'opacity=".55"');
  const cuerpo = ({
    uniforme: p(base, c, o) + sombra + p('M-62 168L-2 300L60 168L84 186L8 356L-10 356L-88 188Z', mezcla(c, '#FFFFFF', .16), o) + linea('M0 356V640', K, 5) + p('M-176 380H-84V470H-176Z', mezcla(c, '#FFFFFF', .08), `stroke="${K}" stroke-width="5"`) + p('M-164 330H-92V362H-164Z', T.marca.hueso, `stroke="${K}" stroke-width="4"`) + luz,
    capucha: p('M-96 120C-170 170 -150 240 -60 270C-20 284 20 284 60 270C150 240 170 170 96 120C70 210 -70 210 -96 120Z', s, o) + p(base, c, o) + sombra + p('M-84 150C-150 190 -110 262 0 268C110 262 150 190 84 150C60 226 -60 226 -84 150Z', mezcla(c, K, .22), o) + linea('M-34 250C-40 300 -34 330 -38 370M34 250C42 300 34 340 40 382', T.marca.hueso, 6) + luz,
    camisa: p(base, c, o) + sombra + p('M-64 164L-6 214L-52 276L-104 194ZM64 164L6 214L52 276L104 194Z', mezcla(c, '#FFFFFF', .22), o) + linea('M0 220V640', K, 5) + [290, 390, 490, 590].map(y => `<circle cx="12" cy="${y}" r="6" fill="${K}"/>`).join('') + luz,
    abrigo: p(base, c, o) + p('M-40 196L0 460L42 196Z', mezcla(c, '#FFFFFF', .5)) + sombra + p('M-66 160L-124 190L-150 300L-96 306L-108 340L0 640L0 470L-46 212ZM66 160L124 190L150 300L96 306L108 340L0 640L0 470L46 212Z', mezcla(c, K, .18), o) + luz,
    chaleco: p(base, mezcla(c, K, .45), o) + sombra + p('M-96 182C-120 280 -128 460 -130 640H-14V330L-62 176ZM96 182C120 280 128 460 130 640H14V330L62 176Z', c, o) + p('M-129 470H-14V516H-131ZM129 470H14V516H131Z', '#E9E2C8') + luz,
    vestido: p('M-84 176C-150 200 -204 220 -222 280C-236 400 -200 520 -210 640H210C200 520 236 400 222 280C204 220 150 200 84 176C60 262 -60 262 -84 176Z', c, o) + p('M60 230C100 210 110 190 84 176C150 200 204 220 222 280C236 400 200 520 210 640H70C90 520 50 420 74 330Z', s) + linea('M-84 176C-60 262 60 262 84 176', mezcla(c, '#FFFFFF', .4), 9) + linea('M-214 296C-224 400 -194 500 -202 600M-204 262C-180 230 -140 208 -96 190', b, 5, 'opacity=".55"')
  })[t] || '';
  return cuerpo + (t === 'vestido' ? p('M-84 176C-150 200 -204 220 -222 280C-236 400 -200 520 -210 640H210C200 520 236 400 222 280C204 220 150 200 84 176', 'none', o) : p('M-62 168C-120 196 -210 206 -238 262C-262 330 -268 460 -270 640L270 640C268 460 262 330 238 262C210 206 120 196 62 168', 'none', o));
}
/** Devuelve las capas por separado: { detras, cuello, cuerpo, cabeza, ojos, cejas, nariz, barba, boca, gafas, pelo } */
export function piezas(o = {}) {
  const A = ambiente(o.amb), piel0 = PIELES[o.piel] || o.piel || PIELES.trigena, claro = o.amb === 'mente';
  const piel = mezcla(piel0, claro ? '#F6F3EC' : A.luz, claro ? .3 : .16), som = mezcla(mezcla(piel0, claro ? A.medio : A.sombra, claro ? .55 : .74), A.luz, .05);
  const cp = o.colorPelo || '#1A1413', cr = o.colorRopa || A.medio, id = 'ca' + (++uid), c = { blanco: '#EFE8D8', ojera: mezcla(piel0, K, .55) };
  const [pd, pf] = pelo(o.pelo || 'corto', cp, mezcla(cp, A.luz, .55));
  const sombraCara = 'M14 -190L22 -78L6 -58C10 -30 14 -8 24 22C22 38 8 44 -6 42L4 56L10 70L4 82L14 104L4 118L10 160L140 160L140 -190Z';
  const triangulo = p('M36 14C52 4 72 2 80 6C76 34 64 54 50 62C44 46 40 30 36 14Z', piel, 'opacity=".9"');
  const nariz = linea('M6 -56C2 -30 -6 0 -14 26C-14 40 0 44 10 42', K, 5) + linea('M-13 28C-20 32 -20 40 -12 42', K, 4);
  const arrugas = o.edad === 'mayor' ? linea('M-56 34C-48 50 -46 66 -50 82M48 36C44 52 44 68 48 84M-46 -96Q0 -104 46 -96M-34 -112Q0 -118 36 -112M-78 -20l-10 -6M-78 -12l-11 2', K, 3.2, 'opacity=".7"') : '';
  const barba = o.barba ? p('M-90 20C-88 60 -80 130 0 164C80 130 88 60 90 20C80 52 60 62 34 66C14 58 -14 58 -34 66C-60 62 -80 52 -90 20ZM-26 84Q0 78 26 84Q20 98 0 98Q-20 98 -26 84Z', o.colorBarba || cp, `fill-rule="evenodd" stroke="${K}" stroke-width="5"`) : '';
  const gafas = o.gafas ? `<g fill="${A.luz}" fill-opacity=".14" stroke="${K}" stroke-width="6"><rect x="-74" y="-46" width="62" height="50" rx="16"/><rect x="12" y="-46" width="62" height="50" rx="16"/></g>` + linea('M-12 -28Q0 -36 12 -28M-74 -30L-96 -38M74 -30L96 -38', K, 6) + linea('M-62 -8L-44 -38M26 -8L44 -38', '#fff', 4, 'opacity=".45"') : '';
  const oreja = p('M-94 -34C-116 -46 -120 -8 -106 14C-100 24 -94 24 -90 18Z', piel, `stroke="${K}" stroke-width="6"`) + p('M94 -34C116 -46 120 -8 106 14C100 24 94 24 90 18Z', som, `stroke="${K}" stroke-width="6"`);
  return {
    detras: pd,
    cuello: p('M-52 96L-60 190C-40 224 40 224 60 190L52 96Z', som, `stroke="${K}" stroke-width="6"`) + p('M-54 130L-60 190C-52 204 -40 210 -30 212L-34 146Z', piel),
    cuerpo: ropa(o.ropa || 'uniforme', cr, mezcla(cr, K, .55), mezcla(cr, A.luz, .75)),
    cabeza: oreja + p(CARA, piel) + `<clipPath id="${id}"><path d="${CARA}"/></clipPath><g clip-path="url(#${id})">${p(sombraCara, som)}${triangulo}${p('M-70 88C-50 126 -24 148 0 148L0 134C-30 132 -52 112 -70 88Z', som)}</g>` + p(CARA, 'none', `stroke="${K}" stroke-width="7"`),
    ojos: ojo(o.ojos || 'abiertos', -1, o.mirada || [0, 0], c) + ojo(o.ojos || 'abiertos', 1, o.mirada || [0, 0], { ...c, blanco: mezcla(c.blanco, A.sombra, .25) }),
    cejas: cejas(o.cejas || 'neutras'), nariz: nariz + arrugas, barba, boca: boca(o.boca || 'neutra'), gafas,
    pelo: pf
  };
}
export function persona(o = {}) {
  const z = piezas(o), giro = o.giro || 0;
  return g(o.x || 0, o.y || 0, o.voltear ? [-(o.s || 1), o.s || 1] : (o.s || 1),
    `<g filter="url(#pluma)"><g transform="rotate(${giro} 0 170)">${z.detras}</g>${o.soloCabeza ? '' : z.cuello + z.cuerpo}<g transform="rotate(${giro} 0 170)">${z.cabeza}${z.ojos}${z.cejas}${z.nariz}${z.barba}${z.boca}${z.gafas}${z.pelo}</g></g>`);
}
/** Figura lejana, casi silueta. pose: quieta | camina | senala | farol | nino */
export function figura({ x, y, s = 1, color = '#05070A', borde, pose = 'quieta', ojos } = {}) {
  const P = { quieta: 'M-30 -190C-46 -110 -44 -60 -40 0M30 -190C46 -110 44 -60 40 0', camina: 'M-30 -190C-60 -130 -64 -90 -40 -40M30 -190C56 -140 70 -110 82 -60', senala: 'M-30 -190C-46 -110 -44 -60 -40 0M30 -196C90 -204 130 -210 176 -214', farol: 'M-30 -190C-46 -110 -44 -60 -40 0M30 -190C70 -150 96 -150 110 -190', nino: 'M-28 -170C-46 -110 -44 -80 -42 -40M28 -170C46 -110 44 -80 42 -40' }[pose];
  const piernas = pose === 'camina' ? 'M-14 0L-52 170M14 0L50 166' : 'M-18 0L-20 172M18 0L20 172', cab = pose === 'nino' ? `<circle cx="0" cy="-236" r="50"/>` : `<ellipse cx="0" cy="-246" rx="33" ry="42"/>`;
  const cuerpo = `<path d="M-40 -196Q0 -216 40 -196L46 20H-46Z"/>${cab}<path d="M-12 -210h24v24h-24z"/>`;
  return g(x, y, s, `<g filter="url(#pluma)">${borde ? `<g fill="${borde}" stroke="${borde}" transform="translate(-6 -3)"><g stroke="none">${cuerpo}</g><path d="${P}" fill="none" stroke-width="22" stroke-linecap="round"/><path d="${piernas}" fill="none" stroke-width="30" stroke-linecap="round"/></g>` : ''}<g fill="${color}" stroke="${color}"><g stroke="none">${cuerpo}</g><path d="${P}" fill="none" stroke-width="22" stroke-linecap="round"/><path d="${piernas}" fill="none" stroke-width="30" stroke-linecap="round"/></g>${ojos ? `<circle cx="-13" cy="-246" r="5.5" fill="${ojos}"/><circle cx="13" cy="-246" r="5.5" fill="${ojos}"/>` : ''}</g>`);
}

/** Reparto fijo: para que un personaje sea idéntico en todos sus planos y episodios. */
export const REPARTO = {
  'mujer-farmacia': { pelo: 'mojado', ropa: 'uniforme', colorRopa: '#1F4A3A', ojos: 'cansados', boca: 'triste', cejas: 'miedo', piel: 'trigena' },
  'joven': { colorRopa: '#6B3B2A', pelo: 'corto', ropa: 'capucha', piel: 'morena' },
  'anciano': { colorRopa: '#5C6670', pelo: 'canas', colorPelo: '#A9A59A', ropa: 'camisa', edad: 'mayor', piel: 'clara', gafas: 1, boca: 'apretada' },
  'vecina': { colorRopa: '#6E3F52', pelo: 'rulos', ropa: 'vestido', piel: 'oscura', ojos: 'alerta', cejas: 'miedo' },
  'jefa': { colorRopa: '#3A3650', pelo: 'recogido', ropa: 'abrigo', cejas: 'enojo', piel: 'clara' },
  'conductor': { colorRopa: '#B5742E', pelo: 'calvo', barba: 1, ropa: 'chaleco', piel: 'trigena' },
  'oficinista': { colorRopa: '#4E6A94', pelo: 'flequillo', ropa: 'camisa', piel: 'clara' },
  'vigilante': { colorRopa: '#2E3F47', pelo: 'gorro', colorPelo: '#4C4840', ropa: 'capucha', ojos: 'cansados', piel: 'morena' },
  'madre': { colorRopa: '#7A5236', pelo: 'largo', ropa: 'vestido', piel: 'morena' },
  'imitacion': { colorRopa: '#4E6A94', pelo: 'flequillo', ropa: 'camisa', piel: 'clara', ojos: 'copia', boca: 'copia' }
};

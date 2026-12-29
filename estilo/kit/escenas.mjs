// Una escena de muestra por ambiente. Sirven de modelo para componer planos nuevos.
import { T, mezcla, p, linea, g, r, letra, acabado, halo, lluvia, subtitulo, azar, rayado, punto } from './nucleo.mjs';
import { persona, figura } from './personajes.mjs'; import { mano } from './manos.mjs';
import * as O from './objetos.mjs';
const W = 1080, H = 1920, K = T.marca.tinta, o = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`;
const tin = c => `<g filter="url(#tinta)">${c}</g>`;

export function neon({ sub = ['Te suplica', 'que abras.'], ojos = 'cansados', gotas = 5 } = {}) {
  const A = T.ambientes.neon, vx = 170, vy = 400, vw = 740, vh = 780;
  let calle = r(vx, vy, vw, vh, '#0F2A26') + halo(300, 500, 380, 330, A.luz, .5) + tin(Array.from({ length: 17 }, (_, i) => r(vx, 440 + i * 34, vw, 26, i % 2 ? '#1A4038' : '#16362F')).join('') + r(vx, 1010, vw, 200, '#0C1F1D') + p('M170 1100L420 1040L910 1120V1180H170Z', A.luz, 'opacity=".22"'));
  calle += lluvia(W, 1250, 110, A.luz, gotas, .4) + persona({ x: 520, y: 740, s: 1.12, amb: 'neon', giro: -3, pelo: 'mojado', ropa: 'uniforme', colorRopa: '#1F4A3A', ojos, mirada: [9, -4], cejas: 'miedo', boca: 'grito', piel: 'trigena' }) + mano('palma', { x: 800, y: 1010, s: 1.02, amb: 'neon', giro: 8, piel: 'trigena', manga: '#1F4A3A', franja: T.marca.hueso, largo: 260 });
  calle += lluvia(W, 1250, 40, '#CFF5E0', gotas + 4, .35) + p(`M${vx} ${vy}H${vx + 280}L${vx + 40} ${vy + vh}H${vx}Z`, '#FFFFFF', 'opacity=".06"') + p(`M${vx + 360} ${vy}H${vx + 430}L${vx + 190} ${vy + vh}H${vx + 120}Z`, '#FFFFFF', 'opacity=".05"') + halo(230, 1120, 160, 120, '#CFE9DC', .25) + halo(850, 1130, 150, 100, '#CFE9DC', .22);
  let c = r(0, 0, W, H, A.fondo) + tin(r(-20, -20, W + 40, 1260, A.sombra) + r(vx - 60, vy - 60, vw + 120, vh + 130, '#22383B', o(9)));
  c += O.cajas(-10, 420, 110, 150, A, 3) + O.cajas(-10, 640, 110, 150, A, 7) + O.cajas(-10, 860, 110, 150, A, 5) + O.cajas(980, 420, 120, 150, A, 9) + O.cajas(980, 640, 120, 150, A, 2) + O.cajas(980, 860, 120, 150, A, 13);
  c += `<clipPath id="vn"><rect x="${vx}" y="${vy}" width="${vw}" height="${vh}"/></clipPath><g clip-path="url(#vn)">${calle}</g>` + r(vx, vy, vw, vh, 'none', o(12)) + tin(r(vx - 6, vy + vh - 82, vw + 12, 88, '#0B1416', o(8)) + linea(Array.from({ length: 13 }, (_, i) => `M${vx + 34 + i * 56} ${vy + vh - 74}v72`).join(''), '#4C6A68', 9));
  c += O.reloj({ x: 432, y: 318, s: .72, hora: '2:58' }) + tin(p('M-20 1250H1100V1960H-20Z', '#12201F', o(10)) + p('M-20 1250H1100V1290H-20Z', '#2F5650') + p('M170 1290H900L1010 1960H60Z', A.luz, 'opacity=".07"'));
  c += O.lista({ x: 40, y: 1530, w: 560, tam: 50, giro: -5, s: .82, reglas: [['Después de las 12,', 'no abras la puerta.'], ['Si golpean el vidrio,', 'no respondas.']] }) + mano('relajada', { x: 830, y: 1800, s: 1.15, amb: 'neon', giro: -16, manga: '#1F4A3A', franja: T.marca.hueso, largo: 400 });
  return c + acabado(W, H) + subtitulo(sub);
}
export function hogar({ sub = ['La otra lista', 'está en crayón.'] } = {}) {
  const A = T.ambientes.hogar;
  let c = r(0, 0, W, H, A.fondo) + tin(r(-20, -20, W + 40, 1500, '#2A1A15') + Array.from({ length: 9 }, (_, i) => r(-20 + i * 130, -20, 62, 1500, '#301E18')).join('') + p('M-20 1480H1100V1960H-20Z', '#1D120E', o(8)));
  let suelo = ''; for (let i = -4; i < 14; i++) suelo += `M${540 + (i - 5) * 92} 1480L${540 + (i - 5) * 210} 1960`; for (const y of [1530, 1600, 1700, 1840]) suelo += `M0 ${y}H1080`; c += linea(suelo, '#3A251C', 5);
  c += tin(r(736, 520, 300, 962, '#120B09', o(10)) + r(760, 545, 252, 937, A.luz) + r(760, 545, 252, 937, '#7A3E1E', 'opacity=".35"')) + p('M760 1482H1012L1080 1960H520Z', A.luz, 'opacity=".3"') + halo(886, 1000, 190, 460, A.luz, .35) + figura({ x: 888, y: 1310, s: .98, pose: 'nino', color: '#140B08' });
  c += tin(r(56, 330, 600, 1260, '#6D4B38', 'rx="46" ' + o(11)) + r(56, 330, 600, 1260, 'none') + p('M520 330H610Q656 330 656 376V1544Q656 1590 610 1590H480Z', '#3D271D') + r(56, 1230, 600, 14, K) + r(596, 640, 30, 330, '#C09A74', `rx="12" ${o(5)}`) + r(596, 1290, 30, 170, '#C09A74', `rx="12" ${o(5)}`) + r(96, 1586, 90, 34, K) + r(520, 1586, 90, 34, K) + linea('M84 420V1180', '#A8754C', 6, 'opacity=".7"'));
  c += O.lista({ amb: 'expediente', soporte: 'neon', mano: 'ordenada', x: 110, y: 410, w: 440, tam: 38, giro: -2, titulo: 'Para la niñera', reglas: [['Que duerma a las 9.'], ['No le crea todo', 'lo que cuenta.']] }) + O.lista({ amb: 'hogar', x: 118, y: 775, w: 440, tam: 46, giro: 3, reglas: [['no abras cuando', 'ellos vuelban'], ['ellos ya', 'estan arriba']] });
  c += tin(r(0, 236, 380, 32, '#5A3A2A', o(6))) + O.taza({ x: 110, y: 134, s: .85, color: '#A8754C' }) + O.lampara({ x: 886, y: 330, s: .7, luz: A.luz, cono: 0 });
  return c + acabado(W, H, { grano: .26, manchas: .3 }) + subtitulo(sub);
}
export function pantalla({ sub = ['Somos 12 pisos.', 'Hay 13 en el chat.'] } = {}) {
  const A = T.ambientes.pantalla; let c = r(0, 0, W, H, A.fondo);
  c += tin(p('M0 0H1080L700 520H380Z', '#0C1322') + p('M0 0L380 520V960L0 1920Z', '#141E33') + p('M1080 0L700 520V960L1080 1920Z', '#0F1728') + p('M0 1920L380 960H700L1080 1920Z', '#0A101D') + r(380, 520, 320, 440, '#060910', o(6)));
  const pt = (a, b, lado) => { const f = t => lado < 0 ? 380 * t : 1080 - 380 * t, y1 = t => 520 * t + (1 - t) * -40 + 190 * (1 - t) + 40 * t, y2 = t => 1920 - 960 * t; return p(`M${f(a)} ${y1(a)}L${f(b)} ${y1(b)}V${y2(b)}L${f(a)} ${y2(a)}Z`, '#22304F', o(7)) + p(`M${f(a + .05)} ${y1(a) + 70}L${f(b - .04)} ${y1(b) + 40}V${y2(b) - 50}L${f(a + .05)} ${y2(a) - 90}Z`, '#1A2540', o(4)) + `<circle cx="${f(b - .06)}" cy="${(y1(b) + y2(b)) / 2 + 40}" r="8" fill="#8FB0E0"/>`; };
  c += tin([[.12, .42], [.56, .74], [.82, .92]].map(([a, b]) => pt(a, b, -1) + pt(a, b, 1)).join('')) + figura({ x: 545, y: 800, s: .72, color: '#020307', borde: '#26375A', ojos: '#CFE0FF' });
  c += halo(540, 900, 420, 420, A.luz, .28);
  c += tin(p('M560 1300C700 1290 900 1270 930 1370C950 1480 900 1580 884 1680H560C540 1560 520 1400 560 1300Z', '#8A8FA8', o(8)) + p('M900 1330C950 1400 930 1500 884 1680H770C830 1560 860 1440 850 1340Z', '#3E4A6C') + p('M520 1640C640 1600 800 1600 920 1640L1000 1960H440Z', '#2A3A58', o(8)) + p('M800 1612C850 1614 890 1626 920 1640L1000 1960H800C830 1840 830 1720 800 1612Z', '#151F35') + p('M514 1668C640 1626 800 1626 926 1668L936 1704C800 1662 640 1662 506 1704Z', '#5F7FB8', o(4)));
  c += O.telefono({ x: 262, y: 520, w: 556, h: 800, titulo: 'Vecinos Torre B', sub: '13 participantes', hora: '3:07', msgs: [{ de: 'Marta 4A', texto: ['¿Se fue la luz en todos?'] }, { de: 'Luis 9B', texto: ['Sí. Cierren con llave.'] }, { de: 'Piso 13', intruso: 1, texto: ['Regla 1: no miren', 'por la mirilla.'] }, { texto: ['¿Quién agregó al 13?'], mio: 1 }] });
  const pl = { piel: '#8A8FA8', som: '#3E4A6C' };
  c += `<g filter="url(#pluma)">${[[232, 880], [225, 986], [232, 1090]].map(([x, y]) => linea(`M${x - 40} ${y + 26}L${x + 40} ${y}`, K, 74) + linea(`M${x - 40} ${y + 26}L${x + 40} ${y}`, pl.piel, 60) + linea(`M${x - 34} ${y + 44}L${x + 36} ${y + 18}`, pl.som, 16)).join('')}${linea('M868 1430C892 1310 860 1200 792 1130', K, 92)}${linea('M868 1430C892 1310 860 1200 792 1130', pl.piel, 78)}${linea('M892 1430C914 1318 880 1212 820 1150', pl.som, 20)}<ellipse cx="796" cy="1128" rx="20" ry="26" transform="rotate(-40 796 1128)" fill="#B9C2DA" stroke="${K}" stroke-width="4"/></g>`;
  return c + acabado(W, H, { grano: .2, manchas: .15, vineta: 1 }) + subtitulo(sub);
}
export function ruta({ sub = ['El mismo auto.', 'Cada hora.'] } = {}) {
  const A = T.ambientes.ruta, a = azar(3); let c = r(0, 0, W, H, '#1A1529') + `<linearGradient id="cr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E0B17"/><stop offset=".6" stop-color="#3A2F52"/><stop offset="1" stop-color="#8A6A4A"/></linearGradient>` + r(0, 0, W, 860, 'url(#cr)');
  c += tin(p('M0 800C140 740 220 790 340 756C460 722 560 800 700 760C840 720 940 780 1080 740V900H0Z', '#1C162A') + r(-20, 850, W + 40, 1100, '#17121F') + p('M470 856H610L1000 1920H80Z', '#2A2338') + p('M534 880H546L552 960H528ZM526 1000H554L562 1110H518ZM514 1160H566L580 1330H500Z', A.luz, 'opacity=".75"'));
  c += linea('M120 1100V330Q120 270 180 270H300', '#0C0913', 18) + p('M270 252H380L392 296H258Z', '#0C0913') + p('M262 296H388L690 1600H-60Z', A.luz, 'opacity=".13"') + halo(325, 310, 90, 60, A.luz, .9) + linea('M900 930V560Q900 520 860 520H800', '#0C0913', 10) + halo(790, 530, 50, 34, A.luz, .8);
  c += halo(560, 960, 420, 150, '#F6E3A6', .38) + tin(p('M420 930C424 860 470 842 500 838H640C680 842 716 866 722 930L748 960V1056H394V960Z', '#0D0A14', o(8)) + p('M448 922C456 880 476 866 504 862H636C664 866 686 884 694 922Z', '#2B2440') + p('M548 922C548 892 560 880 574 880C588 880 600 892 600 922Z', '#05040A') + r(500, 1000, 142, 32, '#D9CDB0') + letra('KM-041', { x: 571, y: 1028, tam: 34, mano: 'titulo', color: K, ancla: 'middle' })) + [438, 704].map(x => `<ellipse cx="${x}" cy="978" rx="32" ry="26" fill="#FFF6D8" ${o(5)}/>` + halo(x, 978, 120, 90, '#FFE9A8', .75) + p(`M${x - 26} 992L${x - 230} 1600H${x + 230}L${x + 26} 992Z`, '#FFE9A8', 'opacity=".1"')).join('');
  c += tin(r(880, 1010, 120, 330, '#3A3052', o(8)) + r(900, 1040, 80, 46, A.luz)) + `<g transform="rotate(-3 940 1140)" filter="url(#pluma)">${r(40, 1118, 900, 46, '#E9E2CC', o(7))}${Array.from({ length: 6 }, (_, i) => p(`M${90 + i * 150} 1120H${160 + i * 150}L${130 + i * 150} 1162H${60 + i * 150}Z`, '#B4482F')).join('')}</g>`;
  for (let i = 0; i < 5; i++) c += halo(a() * 1080, 880 + a() * 240, 340, 46, '#A08BB5', .17);
  c += tin(p('M0 0H1080V120H0ZM0 0H46V1920H0ZM1034 0H1080V1920H1034Z', '#09070F') + p('M-10 1600H1090V1940H-10Z', '#120E1B', o(9)) + p('M-10 1600H1090V1632H-10Z', '#43385F'));
  c += O.lista({ amb: 'ruta', x: 440, y: 236, w: 520, tam: 46, giro: 2, reglas: [['Cobra siempre.'], ['No mires quién', 'maneja.']] }) + mano('relajada', { x: 270, y: 1850, s: 1.1, giro: 14, voltear: 1, amb: 'ruta', piel: 'morena', manga: '#43385F', largo: 400 }) + O.taza({ x: 800, y: 1680, s: 1.1, color: '#85719E' });
  return c + acabado(W, H, { grano: .3, manchas: .22 }) + subtitulo(sub);
}
export function expediente({ sub = ['Testigo 14.', 'Aún no parpadea.'] } = {}) {
  const A = T.ambientes.expediente; let c = r(0, 0, W, H, A.fondo) + tin(r(-20, -20, W + 40, 1300, '#1B1916') + linea(Array.from({ length: 9 }, (_, i) => `M0 ${120 + i * 150}H1080`).join(''), '#25221D', 5));
  c += r(60, 420, 300, 420, '#2C2924', o(8)) + linea(Array.from({ length: 14 }, (_, i) => `M74 ${448 + i * 28}H346`).join(''), '#4C4840', 10) + O.lampara({ x: 540, y: 330, s: 1.12, luz: A.luz }) + halo(540, 860, 330, 380, A.luz, .16);
  c += persona({ x: 540, y: 800, s: 1.12, amb: 'expediente', piel: '#B9AE98', pelo: 'canas', colorPelo: '#8F897B', edad: 'mayor', ropa: 'abrigo', colorRopa: '#3B3730', ojos: 'copia', boca: 'apretada' });
  c += tin(p('M-20 1330H1100V1960H-20Z', '#2E2A23', o(10)) + p('M-20 1330H1100V1366H-20Z', '#5F594C') + p('M200 1366H880L1040 1960H40Z', A.luz, 'opacity=".13"'));
  c += tin(r(720, 1200, 270, 150, '#4C4840', `rx="14" ${o(7)}`) + `<circle cx="790" cy="1262" r="36" fill="#1B1916" ${o(5)}/><circle cx="916" cy="1262" r="36" fill="#1B1916" ${o(5)}/>` + linea('M790 1262l22 -20M790 1262l-28 -8M790 1262l4 30M916 1262l22 -20M916 1262l-28 -8M916 1262l4 30', '#8F897B', 6) + r(740, 1318, 230, 16, '#1B1916') + `<circle cx="968" cy="1220" r="8" fill="#9B3A2C"/>`);
  c += O.lista({ amb: 'expediente', x: 40, y: 1040, s: .8, w: 640, tam: 46, giro: -3, titulo: 'EXPEDIENTE 014', reglas: [['No le ofrezca papel.'], ['No le preste un lápiz.']] });
  return `<g style="filter:grayscale(.55) contrast(1.12)">${c}</g>` + rayado(0, 0, W, H, 7, '#000', 1.6, 0, 'lin') .replace('<g ', '<g opacity=".12" ') + acabado(W, H, { grano: .5, manchas: .35 }) + subtitulo(sub);
}
export function mente({ sub = ['Ayer, en la foto,', 'no sonreías.'] } = {}) {
  const A = T.ambientes.mente; let c = r(0, 0, W, H, A.fondo), a = azar(12);
  let ondas = ''; for (let i = 0; i < 26; i++) { const R = 120 + i * 58; ondas += `M${540 - R} ${800 + Math.sin(i) * 20}C${540 - R} ${800 - R * 1.25} ${540 + R + a() * 40} ${800 - R * 1.3} ${540 + R} ${800}C${540 + R} ${800 + R * 1.3} ${540 - R - a() * 40} ${800 + R * 1.25} ${540 - R} ${800 + Math.sin(i) * 20}Z`; }
  c += `<g filter="url(#pluma)">${linea(ondas, '#7D7488', 4, 'opacity=".42"')}</g>`;
  const cara = (ox, op, ojos, boca) => `<g opacity="${op}">${persona({ x: -220 + ox, y: 54, s: .74, amb: 'mente', piel: 'clara', pelo: 'flequillo', colorPelo: '#2B2538', ropa: 'camisa', colorRopa: '#7D7488', ojos, boca })}</g>`;
  c += O.lista({ amb: 'mente', x: 90, y: 250, w: 400, tam: 50, giro: -6, reglas: [['No es', 'tu cara.'], ['No la', 'saludes.']] }) + `<g transform="translate(560 330) rotate(5)">${O.lista({ amb: 'mente', w: 380, tam: 50, reglas: [['Sonríe.']], intrusa: 1 })}</g>`;
  c += `<g opacity=".22">${O.carnet({ x: 580, y: 950, s: 1.02, giro: 5, foto: '' })}</g>` + O.carnet({ x: 535, y: 960, s: 1.04, giro: -3, foto: cara(26, .35, 'abiertos', 'neutra') + cara(0, 1, 'copia', 'copia') });
  const pulgar = `<g filter="url(#pluma)">${p('M-40 1560C-30 1360 -20 1250 60 1170C110 1120 190 1070 222 1100C250 1132 216 1172 176 1206C140 1240 138 1290 160 1360C180 1430 190 1490 190 1560Z', '#D9BBA6', o(8))}${p('M222 1100C250 1132 216 1172 176 1206C140 1240 138 1290 160 1360C180 1430 190 1490 190 1560H130C130 1450 70 1330 100 1240C120 1180 190 1160 222 1100Z', '#A98F92')}<ellipse cx="186" cy="1112" rx="20" ry="31" transform="rotate(58 186 1112)" fill="#F1E3D8" stroke="${K}" stroke-width="4"/>${p('M-40 1480C40 1440 140 1440 226 1490L270 1960H-40Z', '#4F4760', o(8))}${p('M150 1454C180 1462 204 1474 226 1490L270 1960H150C190 1800 180 1600 150 1454Z', '#2F2940')}</g>`;
  c += pulgar + `<g transform="translate(1080 -20) scale(-1 1)">${pulgar}</g>`;
  return c + acabado(W, H, { grano: .28, manchas: .35, vineta: .35 }) + subtitulo(sub, { claro: 1 });
}
export function monte({ sub = ['Si te llama,', 'no es tu abuela.'] } = {}) {
  const A = T.ambientes.monte, a = azar(6); let c = r(0, 0, W, H, '#0B2320'), cielo = '';
  for (let i = 0; i < 46; i++) { const y = 20 + i * 24, d = Math.max(0, 1 - Math.abs(y - 470) / 300) * 40; let x = -10; while (x < 1080) { const l = 60 + a() * 200; if (Math.hypot(x + l / 2 - 690, y - 470) > 270) cielo += `M${x | 0} ${y}q${(l / 2) | 0} ${(-d * .4) | 0} ${l | 0} 0`; x += l + 16 + a() * 40; } }
  c += tin(linea(cielo, '#2E6A60', 6, 'opacity=".75"')) + halo(690, 470, 330, 330, A.luz, .35) + tin(`<circle cx="690" cy="470" r="208" fill="#D9EFE6"/><path d="M690 262A208 208 0 0 1 690 678A250 250 0 0 0 690 262Z" fill="#9ED9DB"/><circle cx="620" cy="420" r="28" fill="#B9DDD6"/><circle cx="680" cy="560" r="18" fill="#B9DDD6"/>`);
  c += tin(p('M0 950C200 860 380 900 560 850C760 800 940 870 1080 830V1300H0Z', '#143B34') + p('M0 1080C240 1010 420 1080 640 1010C840 950 960 1010 1080 980V1960H0Z', '#0C2722'));
  c += tin(p('M640 1010V830L590 836L770 712L960 822L912 820V990Z', '#081613', o(6)) + p('M770 712L960 822L912 820V990L800 1000V760Z', '#040B0A') + r(690, 880, 62, 70, '#F2C66B', o(6)) + linea('M721 880V950M690 914H752', '#081613', 7)) + halo(721, 914, 80, 70, '#F2C66B', .5);
  c += tin(linea('M210 1320C220 1100 150 960 190 760M186 900C110 820 90 720 40 640M192 800C250 700 330 680 370 560M188 760C170 640 210 540 170 420M300 700C360 690 400 650 450 640M66 690C30 690 10 660 -20 650M178 560C130 500 130 440 90 390M200 600C240 540 250 470 280 440M340 620C340 560 360 520 390 480', '#040B0A', 20) + p('M160 1330C190 1180 160 1000 178 760H210C200 1000 250 1180 290 1330Z', '#040B0A') + linea('M176 1280C196 1160 176 1000 184 860', A.luz, 5, 'opacity=".5"'));
  c += tin(p('M600 1960C560 1560 700 1300 730 1010H760C780 1300 960 1560 1000 1960Z', '#1E4D44')) + figura({ x: 650, y: 1130, s: .62, color: '#040B0A', borde: '#5C8A7C', pose: 'farol' }) + O.farol({ x: 722, y: 1036, s: .34 });
  c += tin(linea(Array.from({ length: 70 }, () => { const x = a() * 1080, y = 1500 + a() * 420, l = 50 + a() * 90; return `M${x | 0} ${y | 0}q${(a() * 20 - 10) | 0} ${(-l / 2) | 0} ${(a() * 44 - 22) | 0} ${-l | 0}`; }).join(''), '#2E6A60', 7, 'opacity=".8"'));
  c += O.lista({ amb: 'monte', x: 40, y: 1000, s: .88, w: 620, tam: 50, giro: -2, reglas: [['Después de la oración,', 'nadie afuera.'], ['No contestes al monte.']] });
  return c + acabado(W, H, { grano: .26, manchas: .28 }) + subtitulo(sub);
}
export const ESCENAS = { neon, hogar, pantalla, ruta, expediente, mente, monte };

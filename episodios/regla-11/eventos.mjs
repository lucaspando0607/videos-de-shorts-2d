// Momentos que comparten imagen y sonido, anclados a los planos y a las palabras de la voz.
export const eventos = T => {
  const P = (n, d = 0) => T.p(n).desde + d, F = (s, n = 1) => T.frases.filter(f => f.texto.startsWith(s))[n - 1];
  const g1 = F('¡Ayúdame!'), g2 = F('¡Hay algo'), c1 = F('Cada vez', 2), c2 = F('esa cosa', 2), mu = F('Apago todas las luces..'), g3 = F('¡Ayúdame!', 2);
  const PALANCA = P(6, .18), REPITE = P(28) - .07;                                   // el grito repetido cae con su subtítulo
  return {
    GOLPE: T.palabra('luz'), LUZ1: T.palabra('luz') - .03,                          // 1 · enciendes y aparece (único golpe fuerte)
    APAGA2: P(2, .4), ENCIENDE2: T.palabra('cerca') - .15,                          // 2 · apagas y enciendes: está más cerca
    APAGA4: T.palabra('pasillo') + .2,                                              // 4 · apagas el pasillo
    ENC5: P(5, .3), APAG5: T.palabra('luz', 2) + .05,                               // 5 · un solo encendido: los dedos
    PALANCA, APAGAN: [0, 1, 2, 3, 4, 5].map(j => PALANCA + .08 + j * .42),           // 6 · las seis imágenes se oscurecen
    ONDA7: P(7, .55),                                                               // 7 · la línea de audio despierta
    GRAB: [[g1.desde, g1.hasta], [g2.desde, g2.hasta], [c1.desde, c2.hasta], [mu.desde, mu.hasta], [g3.desde, g3.hasta], [REPITE, REPITE + g3.hasta - g3.desde]],
    GRITO1: g1.desde, GRITO2: g2.desde, GRITO3: g3.desde, GRITO3_FIN: g3.hasta, REPITE,
    TITULO: T.palabra('harias') - .12, OPCIONES: P(13),                             // 12-13 · la decisión
    LATIDOS: [.15, .42, 1.0, 1.27, 1.85, 2.12].map(d => P(13, d)),
    NV: T.palabra('nocturna'),                                                      // 16 · visión nocturna
    BASE_FUERA: P(22),                                                              // la base grave se va antes del giro
    MANOS23: P(23, .12), ALIENTO: [P(23, .3), P(23, 1.25)],                         // 23 · las manos en el respaldo
    SALTO: P(24, .05), TIRON: P(24, .68), CORTE24: P(24, .9), RESBALA: P(24, 1.4), LAMP_OFF: P(24, 2.15), PITIDO: P(24, 2.15) + .28,
    PASOS: [.12, .62, 1.12, 1.6].map(d => P(26, d)), PARPADEO: P(26, 1.35),        // 26 · el guardia nuevo
    LAMP_ON: P(27, .9),                                                             // 27 · la lámpara se enciende sola
  };
};

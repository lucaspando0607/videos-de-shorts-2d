// Momentos que comparten imagen y sonido, anclados a los planos y a las palabras de la voz.
export const eventos = T => {
  const P = (n, d = 0) => T.p(n).desde + d;
  const F = ini => { const q = T.frases.find(f => f.texto.startsWith(ini)); if (!q) throw new Error(`La voz no tiene la frase «${ini}…»`); return [q.desde, q.hasta]; };
  return {
    TARAREO: [0, F('Ven')[0] - .25],              // el monitor tararea con la voz de ella
    VEN: F('Ven'),                                // «Ven a buscarme»: suena y la boca no se mueve
    PUERTA: P(4, .08),
    LLANTO: [P(5, .02), T.palabra('dejo') + .12],  // el llanto se corta en seco
    COGE: P(6, .45),                              // una pausa breve con las manos quietas antes de levantarlo
    CANTO: [P(8, .2), P(9, .12)],                 // el bebé canta hasta que retrocedes
    LABIOS: T.palabra('voz', 2) - .12,            // corte a los labios
    MIRE: T.palabra('mire'),
    GOLPE: F('Mi hijo seg')[1] + .03,             // el único golpe fuerte, al cerrar «seguía en la cuna»
    AMOR: F('Amor'),
    LUZ: F('Amor')[1] + .3,                       // se enciende la luz del pasillo
    GRITO: F('Intenté')[1] + .03,                // abre la boca al terminar la frase: el grito no suena
    SILENCIO: [F('Intenté')[1] + .03, F('Me había')[0] - .08],   // silencio absoluto: ha perdido la voz
    PASOS: [P(13, 1.5), P(13, 2.05), P(14, .12)],
    PASA: F('¿Qué'),
    PARPADEO: P(14, 1.1),
    NADA: F('Nada'),
    SONRISA: [F('Nada')[1] + .04, F('Nada')[1] + .84],   // al callar, la sonrisa crece en cuatro dibujos
    SONRIE: F('Nada')[1] + .84,                   // sonrisa completa
    MANOS: P(16, .04),
    MIRA: P(17, .95),                             // la criatura gira hacia la cámara
  };
};

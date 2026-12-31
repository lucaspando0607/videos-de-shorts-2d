// Momentos que comparten imagen y sonido, anclados a los planos y a las palabras de la voz.
export const eventos = T => {
  const P = (n, d = 0) => T.p(n).desde + d;
  return {
    TU1: P(1, .26), REF1: P(1, .84),                                      // parpadeas tú; medio segundo después, el reflejo
    SUBE: P(2, .06), PUNO: P(3, .14), DEDOS: [P(4, .08), P(4, .66), P(4, 1.24)],   // el retraso se acorta: .5 · .22 · .14 → 0
    BAJAS: P(5, .04), SOLA: T.palabra('imposible') - .1,                  // una mano del reflejo sube sola
    INDICE: P(6, .2), CORTE6: T.palabra('mueve') - .1, SIGUE: T.palabra('primero') + .05,   // tu mano lo sigue (crujido)
    AGARRA: P(7, .1), SONRIE: P(8, .2), INCLINA: P(9, .12), CRUJE: P(9, 1.0),
    TAPA: P(10, .04), BAJA: P(10, 1.3), RETROCEDE: P(12, .1),
    CHOQUE: P(13, .28), TIRA: P(13, .95),                                 // tus manos contra el cristal; intentas retroceder
    PARPADEA14: P(14, 1.9), PARPADEA15: P(15, 1.15), CORTE15: P(15, 1.95),
    LEVANTA: P(16, .15), CORTE16: P(16, 1.9), TUYA: P(16, 2.3),
    GIRA: P(17, .08), MIRA: P(17, 2.0), GOLPES: [P(17, .45), P(17, .82), P(17, 1.2), P(17, 1.62), P(17, 2.12), P(17, 2.52)],
    DOBLE18: P(18, .3), TU18: P(18, .82),                                 // ahora parpadea él primero; tú, medio segundo después
    GOTAS: [P(1, 1.3), P(2, .9), P(5, .5), P(5, 1.95)],                   // el grifo gotea (sueltan; el agua suena .25 s después)
  };
};

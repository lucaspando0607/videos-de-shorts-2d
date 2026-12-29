// Momentos que comparten imagen y sonido, anclados a los planos y a las palabras de la voz.
export const eventos = T => {
  const P = (n, d = 0) => T.p(n).desde + d;
  return {
    PALMA0: .12,                                                          // golpe del gancho
    SORDOS: [P(6, .65), P(6, 1.3), P(7, .35), P(7, .95)],                 // llegan de lejos
    PALMAS: [P(8, .32), P(9, .82), P(9, 1.14), P(9, 1.46), P(10, .52), P(10, 1.22)],   // contra el vidrio
    LEJOS: [P(12, .62), P(12, 1.15), P(12, 1.98), P(14, .22), P(14, .6), P(14, .94), P(14, 1.22), P(14, 1.46), P(14, 1.68), P(15, .98)],
    CERROJO: [P(5, .35), P(5, .7)], MANIJA: P(5, .98),
    PLUMA_LEJOS: P(12, .95), MINUTO: P(13, .52), LUZ_FUERA: P(15, .55), PORTAZO: P(16, 1.02),
    MOVIL: P(18, .03), MSJ1: T.palabra('todo') - .15, MSJ2: T.palabra('acuérdate') - .1,
    RECUERDO: P(21), SAL: P(22, 1.25), ALIENTO: P(23, .92), PLUMA: P(25, .02),
  };
};

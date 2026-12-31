// Momentos que comparten imagen y sonido, anclados a los planos y a las palabras de la voz.
export const eventos = T => {
  const P = (n, d = 0) => T.p(n).desde + d;
  return {
    POPS: [P(2, .25), P(2, .85), P(2, 1.45)],                              // el pasillo crece: 7-8, 9 y la décima
    CORTE3: T.palabra('tres') - .25,                                        // del pasillo a la puerta
    NUDILLOS: [T.palabra('tres') + .06, T.palabra('golpes') + .04, T.palabra('golpes') + .46],
    LLAVE: P(4, .95),                                                       // la llave toca el mostrador
    RAYAS: P(5, .22),                                                       // primera de las diez rayas
    CORTE6: T.palabra('no') - .12, MANILLA: T.palabra('no') + .1,           // la manilla baja sola
    CAPUCHON_LEJOS: T.palabra('si') - .42,                                  // la pista, lejos
    CORTE7: T.palabra('respondele') - .15,
    CORTE8: T.palabra('una', 2) - .1, MIRILLA: T.palabra('una', 2) + .05,   // aparece la mirilla
    VOZ_CONOCIDA: P(9, .05),
    APOYO: P(10, .42),                                                      // tu mano en la madera
    TINTA: P(11, .2), TINTA_FIN: P(11, 1.25),                               // se escribe «4B»
    LLAVE_SUBE: P(12, .1),
    VIBRA: P(13, .06),
    TOQUE: P(14, .4),
    ECO_VOZ: P(17, .2),                                                     // tu voz, por el altavoz
    MANILLA_CASA: P(18, .3), ABRE: P(18, .95),
    PORTAZO: P(19, .62),                                                    // el único golpe fuerte
    CAPUCHON: P(19, 1.25),
  };
};

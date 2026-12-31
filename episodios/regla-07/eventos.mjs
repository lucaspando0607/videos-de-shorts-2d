// Momentos que comparten imagen y sonido, anclados a los planos y a las palabras de la voz.
export const eventos = T => {
  const P = (n, d = 0) => T.p(n).desde + d, ap = [P(9, .3), P(9, 1.0), P(9, 1.7), P(9, 2.4)];
  return {
    DEJA: [P(3, .7), P(3, .95)],                                          // la radio y la linterna sobre el escritorio
    DEDO: P(5, .15),                                                      // el dedo recorre la regla 1
    PLUMA_LEJOS: T.palabra('tres', 2) + .42,                              // capuchón lejano, entre «Tres.» y «Si las cámaras»
    APAGON: ap,                                                           // los monitores se apagan de dos en dos
    APAGA: { 3: ap[0], 6: ap[0], 1: ap[1], 9: ap[1], 2: ap[2], 5: ap[2], 4: ap[3], 8: ap[3] },
    CERROJO: P(11, .55),                                                  // desbloqueas la puerta
    DEJA2: P(12, .42),                                                    // vuelves y dejas la linterna
    PUERTA: P(12, .6), PUERTA_FIN: P(12, 2.1),                            // la puerta se entreabre sola
    MIRA: P(13, .08),                                                     // levantas la mirada
    ZOOM: P(14, .05),                                                     // la siete se acerca a tus manos
    PLUMA: T.palabra('demasiado') - .32,                                  // capuchón junto a tu oído
    GOLPE: P(16, .42), NEGRO: P(16, 1.2),                                 // el único golpe y el corte a negro
    TOMA: P(17, 2.2),                                                     // El Copista levanta el bolígrafo
    TAPA: T.palabra('era', 2) - .07,                                      // y lo tapa
  };
};

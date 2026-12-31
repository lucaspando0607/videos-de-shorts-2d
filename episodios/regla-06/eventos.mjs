// Momentos que comparten imagen y sonido, anclados a los planos y a las palabras de la voz.
export const eventos = T => {
  const P = (n, d = 0) => T.p(n).desde + d, F = (n, d = 0) => T.p(n).hasta + d;
  return {
    PUERTA: T.palabra('puerta') - .2,   // 2 · la cámara va hacia la puerta de la foto
    CAJON: P(5, 1.45),                  // 5 · el cajón se cierra
    OBT1: F(6, -.55),                   // 6 · primer obturador, lejos (después de la frase)
    LUZ: P(7, .62),                     // 7 · la lámpara se enciende
    GIRO: P(11, .02),                   // 11 · te das la vuelta
    OBT2: P(12, .8),                    // 12 · segundo obturador, mucho más cerca
    SOMBRA: P(16, .12),                 // 16 · la sombra empieza a subir
    SONRIE: P(17, .22),                 // 17 · «Ahora sonríe»
    GOLPE: P(18, .12),                  // 18 · el único golpe: flash y obturador
    CAE: P(18, .46),                    // 18 · el marco toca la cómoda
    NEGRO: F(18, -.5),                  // 18 · corte a negro
  };
};

// Momentos que comparten imagen y sonido, anclados a los planos y a las palabras de la voz.
export const eventos = T => {
  const P = (n, d = 0) => T.p(n).desde + d;
  return {
    PUERTA: [P(1, .06), P(1, .4), P(1, .74)],                 // 1 · tres golpes en la puerta (el tercero baja la manilla)
    MANILLA: P(1, .78),
    ABRE: P(2, .12),                                            // 2 · abres la puerta
    ENCIENDE: T.palabra('cámara') + .25,                        // 3 · el piloto rojo
    BARRIDO: P(4, .28),                                         // 4 · la vista gira hacia el armario
    MINUTO: T.palabra('respondas') - .3,                        // 5 · 2:59 → 3:00
    VUELVEN: [P(6, .14), P(6, .46), P(6, .78)],                 // 6 · los mismos tres golpes
    TEL: P(6, 1.55),                                            // 6 · se abre la transmisión
    BARRIDO2: P(10, .02),                                       // 10 · giro rápido a la hoja
    PLUMA: T.palabra('tapa') - .42,                             // 11 · el capuchón, lejos (El Copista)
    TAPA: T.palabra('tapas') + .3,                              // 12 · el paño cae sobre la cámara
    CABECERA: [P(14, .55), P(14, 1.3)],                         // 14 · dos golpes suaves detrás de tu cabeza
    GOLPE: P(15) - .1,                                          // 15 · el tercero: el único golpe fuerte (en el silencio, antes de la voz)
    DESTAPA: P(16, .12),                                        // 16 · arrancas el paño
    APAGA: P(18, .22),                                          // 18 · la pantalla se apaga
    DETRAS: [P(18, .95), P(18, 1.28), P(18, 1.61)],             // 18 · tres golpes detrás de ti (enlazan con el principio)
  };
};

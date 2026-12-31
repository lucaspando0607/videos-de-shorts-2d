// Momentos que comparten imagen y sonido, anclados a los planos y a las palabras de la voz.
export const eventos = T => {
  const P = (n, d = 0) => T.p(n).desde + d, frase = q => T.frases.find(f => f.texto.startsWith(q)), pasos = [];
  for (let t = P(16, .35); t < P(19) - .4; t += 1.05) pasos.push(+t.toFixed(3));   // la sombra camina despacio
  return {
    GRAVE: .02,                                                   // golpe grave contenido del gancho (no es el golpe fuerte)
    P5: P(5),                                                     // desde aquí el reloj de la cabina va con la taza real
    TAZA1: T.palabra('cae') + .05, TAZA2: T.palabra('cae', 2) + .05,   // la taza de la película y la tuya: misma caída
    PLUMA_LEJOS: frase('Si apareces').hasta + .14,                // capuchón lejano, al terminar la regla 2
    CAES: T.palabra('caes'),
    PULSA: T.palabra('pausa', 2) + .08,                           // el dedo hunde el botón
    CONGELA: T.palabra('detiene') + .1,                           // la realidad se detiene; la película no
    GIRA: T.palabra('gira'),
    GOLPE: frase('Sale').hasta + .06,                             // el único golpe fuerte: la mano rompe la pantalla
    PAUSASTE2: T.palabra('pausaste', 2) - .1,
    MANO: P(19, .2), POSA: P(19, 1.6), CLIC: P(19, 2.1), CORTE: P(19, 2.55),
    PASOS: pasos,
  };
};

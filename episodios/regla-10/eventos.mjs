// Momentos que comparten imagen y sonido, anclados a los planos y a las palabras de la voz.
// Las voces extra (la madre y la grabación) se colocan aquí y sonido.mjs las sigue: así la boca y la voz van juntas.
export const eventos = T => {
  const P = (n, d = 0) => T.p(n).desde + d, F = n => T.p(n).hasta;
  const BARRA = P(9, .5);
  // Madre impostora: tres trozos (pregunta · «Ven,» · «mírame.»). Termina justo antes de «Observa sus ojos».
  const MADRE = F(7) - 4.85, HABLA = [[MADRE, MADRE + 3.05], [MADRE + 3.25, MADRE + 3.96], [MADRE + 4.16, MADRE + 4.79]];
  // Madre verdadera: «Mateo,» suena al encenderse la pantalla; «si estás viendo esto…» con el plano 17; «No abras la puerta.» en el 18.
  const GRABA = P(17, .05), MVOZ = GRABA - 1.01, GRABA2 = Math.max(GRABA + 3.54, P(18, .3));
  const HABLA_MV = [[MVOZ, MVOZ + .81], [GRABA, GRABA + 1.67], [GRABA + 1.87, GRABA + 3.34], [GRABA2, GRABA2 + 1.15]];
  const PICAPORTE = P(23, .35);
  return {
    GOLPE: .12,                                   // el único golpe fuerte: el gancho
    TAZA: P(5, .5),                               // la madre deja la taza
    MADRE, HABLA,
    RECUERDO: F(7) - .8,                          // la caricia de verdad (los últimos 0,8 s del plano 7)
    BARRA: [BARRA, BARRA + 3],                    // barra de tiempo y latidos (3 s)
    FOTO: T.palabra('faltaba'),                   // se ve el hueco: el ambiente se apaga
    YO: T.palabra('yo'),                          // el reflejo de ella en el cristal
    LLAVE: F(14) - .3,                            // cierra con llave
    COGE: T.palabra('camara'),                    // los dedos rodean la cámara
    ENCIENDE: P(16, .45),                         // la pantalla se enciende sola (y el capuchón, lejos)
    MVOZ, GRABA, GRABA2, HABLA_MV,
    PARPADEO_MV: [P(17, .55), P(17, 1.95), P(18, .3)],   // la madre verdadera parpadea
    LIMPIA: P(18, .02), SALTO: P(18, .62), MIRA_FUERA: P(18, 1.3),
    PERSIANA: P(20, .3),                          // dos dedos apartan la persiana
    SENALA: P(21, .85),                           // el padre del jardín señala la puerta
    PICAPORTE, GIRA: [PICAPORTE, PICAPORTE + 7],  // el picaporte gira despacio, sin ruido, hasta el final
    CORTE: T.frases[T.frases.length - 1].hasta + .1,   // corte sonoro tras «alguien murió»
    ABRE: F(26) - 1.25,                            // la puerta empieza a abrirse
  };
};

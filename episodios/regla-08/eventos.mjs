// Momentos que comparten imagen y sonido, anclados a los planos y a las palabras de la voz.
export const eventos = T => {
  const P = (n, d = 0) => T.p(n).desde + d, F = s => T.frases.find(f => f.texto.startsWith(s)), cada = (a, z, paso) => { const L = []; for (let q = a; q < z; q += paso) L.push(q); return L; };
  return {
    GOLPE: .1, PITIDOS: [.1, .55, 1.0],                                   // el único golpe fuerte, con el primer pitido
    PULSA: P(3, 1.0), VUELVE: P(3, 1.6), PITIDOS3: cada(P(3, 1.6), P(4, .2), .45), CALLA: P(4, .25),
    CLIC: T.palabra('ahi') + .22,                                         // el cinturón de atrás, con la voz ya terminada
    CAMBIA: P(5, .3), ALIENTO: P(5, 1.45), TIEMBLA: P(6, .2),
    RADIO: P(7, .2), RADIO_VOZ: [F('No mires'), F('Aunque')].map(f => [f.desde, f.hasta]),
    PLUMA_LEJOS: P(9) - .22, GIRA: P(9, .15), APAGA: P(9, 1.55), APAGA2: P(9, 2.15),
    LAGRIMA: (F('Papá').hasta + F('¿Por').desde) / 2, APRIETA: P(11, .15), HOMBRO: T.palabra('muerto') + .4,
    SILENCIO: P(13), FOCO: T.palabra('detras'),
    HABLA: [F('Gracias'), F('Ahora')].map(f => [f.desde, f.hasta]),       // la copia mueve la boca
    PARPADEO: [P(16, .3), P(16, .9)],                                     // dos destellos, a 0,6 s
    TIRON: [P(17, .1), P(17, .55), P(17, 1.0), P(17, 1.5)],
    SUELTA: P(18, .4), TABLERO: P(18, .7), PITIDOS_FIN: [P(18, .75), P(18, 1.2), P(18, 1.65)],
  };
};

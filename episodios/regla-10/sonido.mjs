// Un solo golpe fuerte: el gancho. La casa por la mañana suena baja; la base grave muere antes de «Yo.» y no vuelve.
// Las voces extra se parten en sus pausas naturales y se colocan donde dice eventos.mjs: si falta sitio se recortan silencios, nunca se acelera.
// Tras «alguien murió», silencio total hasta el final (el bucle vuelve a empezar con el golpe).
export default function ({ S, T, E, extras, seco, eco, amb, musica }) {
  const { filtro, env, hacer, SR } = S, fin = T.fin, P = (n, d = 0) => T.p(n).desde + d, F = n => T.p(n).hasta, TAU = Math.PI * 2;
  const k = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  const bordes = (a, z) => (t, d) => Math.max(0, Math.min(1, t / a, (d - t) / z));
  const C = E.CORTE;

  // ---------- Voces extra ----------
  /** Tramos con voz de una toma, separados por pausas de al menos «hueco» segundos. */
  function trozos(b, hueco = .4) {
    const w = Math.round(.02 * SR), e = []; for (let i = 0; i < b.length; i += w) { let s = 0; const z = Math.min(b.length, i + w); for (let j = i; j < z; j++) s += b[j] * b[j]; e.push(Math.sqrt(s / (z - i))); }
    let mx = 0; for (const v of e) mx = Math.max(mx, v); const L = []; let a = -1, ult = -1;
    e.forEach((v, i) => { if (v > mx * .06) { if (a < 0) a = i; else if ((i - ult) * .02 >= hueco) { L.push([a, ult]); a = i; } ult = i; } }); if (a >= 0) L.push([a, ult]);
    return L.map(([p, q]) => [Math.max(0, p * .02 - .03), Math.min(b.length / SR, (q + 1) * .02 + .06)]);
  }
  /** Coloca cada tramo en su ancla (o tras el anterior, con «sep» de pausa). Si pisa la narración siguiente, todo se adelanta. */
  function colocar(b, anclas, sep, limite, proc, g, pan, ge) {
    const L = trozos(b), pos = []; let cur = -Infinity;
    L.forEach(([a, z], i) => { const t0 = Math.max(cur, anclas[i] ?? cur); pos.push(t0); cur = t0 + (z - a) + sep; });
    const corr = Math.min(0, limite - (cur - sep));
    L.forEach(([a, z], i) => { const q = proc(env(b.slice(Math.round(a * SR), Math.round(z * SR)), bordes(.012, .05))); seco.pon(q, pos[i] + corr, g, pan); if (ge) eco.pon(q, pos[i] + corr, ge, pan); });
  }
  const sigue = t0 => (T.frases.find(f => f.desde > t0 + .5) || { desde: fin }).desde - .08;
  // La madre impostora: cerca, en la cocina, un poco de sala
  colocar(extras.madre, [E.MADRE], .2, sigue(E.MADRE), b => filtro(b, 'hp', 90), .95, -.05, .14);
  // La madre verdadera: por el altavoz pequeño de la cámara
  const altavoz = b => { const q = filtro(filtro(filtro(b, 'hp', 420), 'lp', 3300), 'bp', 1500, .4); const r = filtro(filtro(b, 'hp', 420), 'lp', 3300); for (let i = 0; i < r.length; i++) r[i] = Math.tanh((r[i] + q[i] * .3) * 1.8) * .8; return r; };
  colocar(extras['madre-verdadera'], [E.MVOZ, E.GRABA, undefined, E.GRABA2], .2, sigue(E.GRABA2), altavoz, 1.15, .1, 0);

  // ---------- Ambiente: la casa por la mañana ----------
  amb.pon(filtro(filtro(S.ruido(fin), 'lp', 360), 'hp', 40), 0, .1);
  amb.pon(filtro(hacer(fin, t => Math.sin(TAU * 50 * t) + .5 * Math.sin(TAU * 100 * t + .4) + .2 * Math.sin(TAU * 150 * t)), 'lp', 420), 0, .012, .4);   // nevera
  const pajaro = () => hacer(.14, t => Math.sin(TAU * (3100 + 2200 * t / .14) * t) * Math.sin(Math.PI * t / .14) ** 2);
  for (const [t0, pan] of [[.9, -.7], [1.05, -.7], [3.6, -.6], [6.8, -.75], [6.95, -.75], [9.5, -.6], [13.2, -.7], [13.32, -.7], [16.8, -.65], [24.5, -.7], [29.6, .7], [29.75, .7]]) amb.pon(pajaro(), t0, .012, pan);
  for (let t0 = P(3, .2); t0 < E.FOTO - .3; t0 += 1) amb.pon(S.clic(2600, .002, 900), t0, .02, .45);   // un reloj de cocina
  // Ventana abierta en el jardín (planos 20-21): fuera, más aire y pájaros
  amb.pon(env(filtro(S.ruido(F(21) - E.PERSIANA), 'bp', 700, .5), bordes(.4, .4)), E.PERSIANA, .05, -.2);
  for (const q of [.3, .45, 1.4, 2.1, 2.25, 3.2]) amb.pon(pajaro(), E.PERSIANA + q, .02, q > 2 ? .5 : -.4);
  // Se apaga del todo al ver el hueco de la foto; vuelve, más bajo, en la habitación; muere con el corte
  amb.curva(t => Math.min(1, t / .03) * (t < E.FOTO ? 1 : t < P(14) ? 0 : t < C ? .7 : 0) * (1 - .4 * k(t, P(9), P(9, .3)) * (1 - k(t, E.BARRA[1], E.BARRA[1] + .4))));

  // ---------- El golpe (el único fuerte) ----------
  const golpe = S.sumar(hacer(1.6, t => Math.sin(TAU * (36 * t + 3 * (1 - Math.exp(-t / .04)))) * Math.exp(-t / .38)), env(filtro(S.ruido(.5), 'lp', 900), t => Math.exp(-t / .06) * 1.4), env(filtro(S.ruido(.3), 'bp', 2400, 1.2), t => Math.exp(-t / .02) * .5));
  seco.pon(golpe, E.GOLPE, .7); eco.pon(golpe, E.GOLPE, .3);

  // ---------- Cocina ----------
  for (let t0 = P(2, .1); t0 < F(2) - .1; t0 += .35) seco.pon(filtro(S.roce(.16, 2600), 'hp', 900), t0, .03, .25);   // la varilla en el bol
  seco.pon(S.clic(3400, .003, 1500), P(3, .7), .04, -.2).pon(S.clic(3000, .003, 1300), P(3, 2.3), .035, .3);         // cubiertos
  const taza = S.sumar(S.clic(2300, .006, 880), hacer(.2, t => Math.sin(TAU * 140 * t) * Math.exp(-t / .03)));
  seco.pon(taza, E.TAZA, .16, .15); eco.pon(taza, E.TAZA, .07, .15);
  const paso = (f0 = 260) => S.sumar(env(filtro(S.ruido(.2), 'lp', f0), t => Math.exp(-t / .04) * 1.6), hacer(.25, t => Math.sin(TAU * 62 * t) * Math.exp(-t / .05)));
  seco.pon(paso(), P(6, .1), .07, .1).pon(paso(), P(6, .85), .08, .05);                                            // se acerca
  seco.pon(S.roce(.5, 1300), P(7, .1), .05, .1);                                                                    // la manga
  musica.pon(env(S.soplo(.7, 200, 1500, .75), (t, d) => 1), E.RECUERDO - .3, .1);                                  // el recuerdo
  musica.pon(env(hacer(F(7) - E.RECUERDO + .2, t => Math.sin(TAU * 196 * t) + .5 * Math.sin(TAU * 293.7 * t)), bordes(.15, .25)), E.RECUERDO, .012);

  // ---------- Base grave: de la cocina hasta el hueco de la foto. Desaparece antes del giro ----------
  const g0 = P(3), g1 = E.FOTO - .1;
  musica.pon(env(S.tension(g1 - g0, 41, [70, 360]), (t, d) => (.25 + .75 * (t / d)) * Math.min(1, t / .8, (d - t) / .25) * (1 - .6 * k(t + g0, P(9), P(9, .3)) * (1 - k(t + g0, E.BARRA[1], E.BARRA[1] + .5)))), g0, .11);

  // ---------- Primera decisión: latidos con la barra ----------
  const latido = hacer(.5, t => { const l = q => q < 0 ? 0 : Math.sin(TAU * (54 * q + 1.5 * (1 - Math.exp(-q / .02)))) * Math.exp(-q / .065) * (1 - Math.exp(-q / .004)); return l(t) + .6 * l(t - .19); });
  for (let t0 = E.BARRA[0]; t0 < E.BARRA[1] - .15; t0 += .83) seco.pon(latido, t0, .42);
  seco.pon(S.clic(1800, .004, 620), E.BARRA[1], .07, -.1);                                                        // se ilumina la B
  seco.pon(S.soplo(.45, 300, 1300), E.BARRA[1] + .5, .07, -.3);                                                   // se da la vuelta

  // ---------- La foto ----------
  [0, 1, 2, 3].forEach(n => seco.pon(paso(), P(11, .15 + n * .5), .1, n % 2 ? .15 : -.15));
  seco.pon(S.roce(.35, 2200), P(12, .05), .04);
  const vidrio = hacer(1.4, t => (Math.sin(TAU * 2350 * t) + .6 * Math.sin(TAU * 3517 * t)) * Math.exp(-t / .5) * Math.min(1, t / .02));
  eco.pon(vidrio, E.YO - .3, .012, .2);                                                                           // el cristal, apenas

  // ---------- Corre, cierra con llave ----------
  for (let t0 = P(14, .05), n = 0; t0 < E.LLAVE - .35; t0 += 1 / 3.4, n++) seco.pon(paso(420), t0, .1 + .01 * n, n % 2 ? .2 : -.2);
  const puerta = S.sumar(hacer(.6, t => Math.sin(TAU * (60 * t + 2 * (1 - Math.exp(-t / .03)))) * Math.exp(-t / .12)), env(filtro(S.ruido(.2), 'lp', 700), t => Math.exp(-t / .04)));
  seco.pon(puerta, E.LLAVE - .22, .14); eco.pon(puerta, E.LLAVE - .22, .06); seco.pon(S.cerrojo(), E.LLAVE, .12, .1);
  // Silencio que sube: un tono fino, sin graves, hasta el corte
  musica.pon(env(hacer(C - P(14), t => Math.sin(TAU * 1108 * t) + Math.sin(TAU * 1174 * t)), (t, d) => (t / d) ** 2 * Math.min(1, (d - t) / .01)), P(14), .007);
  musica.pon(env(filtro(S.ruido(C - P(20)), 'bp', 900, .7), (t, d) => (t / d) ** 2.2 * Math.min(1, (d - t) / .01)), P(20), .045);

  // ---------- Bajo la cama ----------
  seco.pon(S.roce(.6, 1400), P(15, .05), .07, -.2).pon(filtro(S.roce(.9, 900), 'lp', 1800), P(15, .8), .05, .3);
  seco.pon(S.clic(1100, .008, 300), E.COGE, .09, .1).pon(S.roce(.6, 1100), E.COGE + .45, .05, .3);

  // ---------- La cámara se enciende sola. El capuchón, muy lejos, una sola vez ----------
  seco.pon(S.aviso(1320), E.ENCIENDE, .025, .05);
  seco.pon(filtro(S.capuchon(), 'lp', 2400), E.ENCIENDE + .5, .14, -.75); eco.pon(S.capuchon(), E.ENCIENDE + .5, .22, -.75);
  const zumbido = env(filtro(S.ruido(P(20) - E.ENCIENDE), 'bp', 3200, .8), (t, d) => Math.min(1, t / .15, (d - t) / .2) * (.7 + .3 * Math.sin(t * 7)));
  seco.pon(zumbido, E.ENCIENDE, .012, .1);
  for (let t0 = Math.ceil(P(17) * 2.3) / 2.3; t0 < P(20); t0 += 1 / 2.3) seco.pon(env(filtro(S.ruido(.07), 'bp', 2800, .7), bordes(.005, .05)), t0, .012, .1);   // interferencias, al ritmo de las de la imagen
  seco.pon(env(filtro(S.ruido(.2), 'bp', 2200, .5), (t, d) => (1 - t / d) ** 1.5), E.SALTO, .06, .1);

  // ---------- Ventana, jardín, puerta ----------
  for (const q of [0, .07, .16, .28]) seco.pon(S.clic(2400 + q * 2000, .003, 1100), E.PERSIANA + q, .045, -.1);
  seco.pon(S.aliento(.5, { sube: true, f: 600 }), P(24, .15), .06, 0).pon(S.aliento(.45, { sube: true, f: 640 }), P(24, .75), .06, 0);   // respira rápido

  // ---------- Corte sonoro repentino tras «alguien murió» ----------
  for (const p of [seco, eco, amb, musica]) p.curva(t => t < C ? 1 : t < C + .006 ? 1 - (t - C) / .006 : 0);
  return { t60: .7 };
}

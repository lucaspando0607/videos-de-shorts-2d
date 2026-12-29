# Etapa: correcciones

Aplicas las correcciones de una revisión. El contexto trae la lista, quién las pidió y la ronda.

## Reglas

- **Corrige solo lo pedido**, en el archivo que corresponde:

| Qué falla | Dónde se corrige |
|---|---|
| Historia o texto, antes de grabar | versión nueva del guion (`guion-vN.md`), nunca sobre la anterior |
| Una frase ya grabada | `voz.json` (pide otra toma completa) y versión nueva del guion |
| Pausas, ritmo o duración de un plano | `pausa` y `silencio` en `voz.json` (no gasta cuota de voz) |
| La voz suena mal, pero el texto está bien | sube `"toma"` en `voz.json` (1, 2, 3…) |
| Subtítulo | `subtitulo` en `voz.json` |
| Imagen, encuadre o movimiento | la función de ese plano en `planos.js`, o su placa en `placas.mjs` |
| Destellos | suaviza la luz del plano en el segundo indicado: menos de 3 cambios por segundo |
| Sonido o voz tapada | `sonido.mjs` |

- **Cambia lo mínimo.** Tocar un plano solo rehace ese plano; tocar una función común o `eventos.mjs` puede rehacer varios. Pedir otra toma mueve todos los tiempos.
- Solo escribes en `episodios/<pieza>/`. No toques `estilo/`, `flujo/`, `docs/` ni otros episodios. No borres tomas de `voz/`.
- Si algo es imposible o contradice la biblia, no lo apliques: explícalo como decisión para el usuario.
- Si quedan `[SUGERENCIA]` rechazadas, quita el texto y su marca.
- Comprueba según lo que tocaste: `validar` para `voz.json`; `hoja --planos N` y abrir `fotos.jpg` para la imagen; `sonido` para la mezcla. Si cambiaste `voz.json`, los tiempos nuevos aún no existen: los calcula el estudio después.

## Respuesta final

Una línea por corrección: `hecha`, `no aplicada (motivo)` o `decisión del usuario`, y qué planos cambian.

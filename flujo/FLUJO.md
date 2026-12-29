# Cómo se produce un Short

Los Shorts se producen desde el estudio, el mismo programa del curso 3D: `http://127.0.0.1:4747`. Al elegir el proyecto **Videos 2D** en «Nueva entrada», todo lo del episodio se escribe en este repositorio. En `curso-animacion` solo queda su fila en la cola (`estudio/datos/estudio.db`).

El funcionamiento general (pausas, reanudación, límites, inicio con Windows) está explicado en `curso-animacion/produccion/flujo/FLUJO.md`.

## Etapas

| # | Etapa | Quién | Qué deja en `episodios/<pieza>/` |
|---|---|---|---|
| 1 | Entrada | tú | `entrada.md` |
| 2 | Desarrollo del guion | agente | `guion.md` (después `guion-v2.md`…) |
| 3 | Revisión del guion | tú o subagente | |
| 4 | Dirección de la voz | agente | `voz.json` |
| 5 | Voz | `producir.mjs voz` | `voz/` (tomas), `voz.wav`, `tiempos.json` |
| 6 | Dibujo y animación | agente | `eventos.mjs`, `placas.mjs`, `planos.js`, `sonido.mjs` |
| 7 | Sonido y mezcla | `producir.mjs sonido` | `produccion/sonido.wav` |
| 8 | Vista previa | `producir.mjs render` | `produccion/vista-previa.mp4` |
| 9 | Revisión técnica | `producir.mjs revisar` | `produccion/revision.json` y `produccion/hojas/` |
| 10 | Revisión de la vista previa | tú o subagente | |
| 11 | Render final | `producir.mjs final` | `produccion/<pieza>.mp4` |
| 12 | Título, descripción y etiquetas | agente | |
| 13 | Revisión de metadatos | tú o subagente | |
| 14 | Entrega | estudio | `entregas/<pieza>/`: video, `metadatos.txt`, `verificacion.json` y `resumen.md` |

La aprobación final y la publicación son siempre tuyas. El estudio no publica, no hace commits y no sube nada.

Las piezas se llaman `regla-02`, `regla-03`… Los registros de cada etapa quedan en `episodios/<pieza>/produccion/registros/`.

## Qué se rehace al corregir

| Cambio | Se rehace |
|---|---|
| Una pausa, un silencio o un subtítulo | montaje de la voz, mezcla y los planos afectados. No se pide nada a Gemini |
| Una frase | una toma nueva completa, para que suene a una sola persona, y todos los planos que se muevan |
| El dibujo o el movimiento de un plano | ese plano |
| La mezcla | sonido y unión; ningún plano |
| Título o descripción | solo los textos |

Si la producción se corta a mitad del render, los planos terminados se conservan.

## Errores que se arreglan solos y errores que te esperan

- Un fallo en el dibujo o el sonido del episodio, o una revisión técnica que no pasa, vuelve al agente de correcciones: hasta 2 rondas. Después decides tú.
- Si la voz no dice bien una frase, se pide una segunda toma y ninguna más. Si sigue mal, el estudio se detiene y te dice cuál escuchar.
- Si la narración queda fuera de duración, primero se ajustan las pausas hasta un 30 %. Si no alcanza, decides tú.
- En esas pausas puedes escribir el cambio y pulsar **Pedir correcciones y seguir**.

## A mano, sin el estudio

Desde la raíz, con Node, ffmpeg y Chrome o Edge:

```
PIEZA=regla-02 node flujo/producir.mjs validar
PIEZA=regla-02 node flujo/producir.mjs hoja --planos 3,8
```

Las demás órdenes están al principio de [producir.mjs](producir.mjs). No las uses mientras el estudio produce esa misma pieza.

La alineación de la voz usa el transcriptor local de `curso-animacion/node_modules`: lo ejecuta, no escribe allí. Si esa carpeta se mueve, indica su ruta en `TRANSCRIPTOR`.

## Permisos del agente

- Lee este repositorio, menos `.env`. Solo escribe en `episodios/<pieza>/`, sin tocar `voz/` ni `produccion/`.
- Ejecuta solo `validar`, `hoja` y `sonido`. Las voces y los renders los lanza el estudio.
- No tiene acceso a la web ni a Git.
- El código que escribe para `placas.mjs`, `eventos.mjs` y `sonido.mjs` corre sin red, sin abrir programas y sin poder leer `.env`.

## Carpetas de este flujo

- `etapas/`: instrucciones del agente en cada etapa.
- `criterios-revision.md`: qué mide cada revisión.
- `ejemplo/`: el episodio 1 en este formato. Los textos de las voces extra (la mujer) son orientativos: no son una copia de los originales.

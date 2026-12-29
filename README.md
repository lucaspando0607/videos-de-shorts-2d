# videos-de-shorts-2d

Shorts verticales de terror ficticio en animación 2D, en español. Nombre de trabajo del canal: **La Regla Intrusa**.

- [Biblia del canal](docs/biblia-del-canal.md): concepto, alcance, identidad visual, monetización y producción.
- [Guía de estilo](estilo/guia-de-estilo.md): dibujo, letras, ambientes, personajes y piezas reutilizables.
- [Cómo se produce un Short](flujo/FLUJO.md): etapas en el estudio, qué se rehace y permisos.
- Episodio 1, Farmacia de turno: [guion](episodios/01-farmacia-de-turno/guion.md), [briefing de producción](episodios/01-farmacia-de-turno/briefing.md) y [animática](episodios/01-farmacia-de-turno/animatica/animatica.mp4).

## Producir un episodio nuevo

En el estudio (`http://127.0.0.1:4747`), «Nueva entrada» con el proyecto **Videos 2D**. Todo queda en `episodios/regla-NN/` y `entregas/regla-NN/`.

## Rehacer la animática del episodio 1

Necesita Node, ffmpeg y Chrome o Edge. Desde la raíz del proyecto:

```
node estilo/animar.mjs episodios/01-farmacia-de-turno/animatica
node episodios/01-farmacia-de-turno/animatica/sonido.mjs
bash estilo/unir.sh episodios/01-farmacia-de-turno/animatica
```

Los tiempos de los planos salen de la tabla del guion. En la carpeta `animatica/`: `placas.mjs` (dibujos), `planos.js` (movimiento), `eventos.mjs` (golpes, clics y subtítulos, compartidos por imagen y sonido) y `sonido.mjs` (mezcla).

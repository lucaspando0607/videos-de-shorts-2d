# videos-de-shorts-2d

Shorts verticales de terror ficticio en animación 2D, en español. Nombre de trabajo del canal: **La Regla Intrusa**.

- [Biblia del canal](docs/biblia-del-canal.md): concepto, alcance, identidad visual, monetización y producción.
- [Guía de estilo](estilo/guia-de-estilo.md): dibujo, letras, ambientes, personajes y piezas reutilizables.
- Episodio 1, Farmacia de turno: [guion](episodios/01-farmacia-de-turno/guion.md), [briefing de producción](episodios/01-farmacia-de-turno/briefing.md) y [animática](episodios/01-farmacia-de-turno/animatica/animatica.mp4).

## Rehacer una animática

Necesita Node, ffmpeg y Chrome o Edge. Desde la raíz del proyecto:

```
node estilo/animar.mjs episodios/01-farmacia-de-turno/animatica
node episodios/01-farmacia-de-turno/animatica/sonido.mjs
bash estilo/unir.sh episodios/01-farmacia-de-turno/animatica
```

Los tiempos de los planos salen de la tabla del guion. En la carpeta `animatica/`: `placas.mjs` (dibujos), `planos.js` (movimiento), `eventos.mjs` (golpes, clics y subtítulos, compartidos por imagen y sonido) y `sonido.mjs` (mezcla).

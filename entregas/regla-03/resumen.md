# Entrega: La película te muestra 10 segundos antes

- Pieza: regla-03 (short)
- Fecha prevista de publicación: 2026-12-31
- Entregado: 2026-12-29 16:51

## Aprobaciones

| Revisión | Ronda | Quién | Veredicto | Nota | Comentario |
|---|---|---|---|---|---|
| guion | 1 | **humano** | aprobado | — |  |
| vista | 1 | **humano** | aprobado | — |  |
| metadatos | 1 | subagente | aprobado | 7.8 | Los metadatos cumplen los cinco bloqueantes. Prometen lo que el guion cumple (la película va 10 s adelantada, hay tres reglas) y no cuentan el giro de la pausa. |
| entrega_video | 1 | **humano** | corregir | — | quita los corchetes del final la frase que dice [click de boligrafo] |
| vista | 1 | **humano** | corregir | — | quita el texto que dice "click de boligrafo" en el final del video |
| vista | 2 | **humano** | aprobado | — |  |

La aprobación del **subagente** es automática; la **humana** es tuya. La publicación la haces tú.

## Para revisar antes de publicar

- (metadatos) Elegir entre el título principal (cuenta una regla de la película) y «En este cine, la taza cae dos veces» (más visual y sin revelar nada). Es cuestión de gusto.
- (metadatos) Confirmar si la miniatura puede mostrar la silueta detrás de ti, que insinúa el plano 1. No cuenta el giro, pero adelanta la amenaza.

## Verificación técnica

```json
{
 "ok": {
  "imagen": true,
  "cuadros": true,
  "sonido": true,
  "pico": true
 },
 "duracion": 52.25,
 "lufs": -14.3,
 "pico_dBTP": -1.4
}
```

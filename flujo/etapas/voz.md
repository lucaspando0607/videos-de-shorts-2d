# Etapa: dirección de la voz

Escribes `episodios/<pieza>/voz.json` a partir del guion aprobado. De este archivo salen la narración, la duración de cada plano y los subtítulos.

## Antes de escribir

Lee `CLAUDE.md`, el guion vigente y `flujo/ejemplo/voz.json` (la voz aprobada del episodio 1).

## Formato

```json
{
  "voz": "algenib",
  "bloques": [
    { "estilo": "low, intimate, ominous, restrained", "tramos": [
      { "texto": "Una de estas tres reglas...", "plano": 1, "pausa": 0.55 },
      { "texto": "no la escribió un humano.", "plano": 2, "pausa": 1.0 } ] },
    { "silencio": 1.3, "plano": 16 },
    { "silencio": 2, "plano": 25, "subtitulo": ["[clic de bolígrafo]"] }
  ],
  "extras": [ { "id": "vecina-1", "voz": "kore", "texto": "¡No abras!", "estilo": "terrified, shouting through a door" } ]
}
```

- **Bloque:** frases seguidas con la misma intención. Todos se graban en una sola toma, para que suene a una sola persona.
- **Tramo:** el trozo que se dice sin cortar. `plano` es el plano que empieza con él; si sigue el mismo plano, no lo pongas. Los planos van en orden 1, 2, 3…, uno por fila del guion.
- **`pausa`:** segundos de silencio después del tramo. Entre 0,4 y 0,8 dentro de una escena; hasta 1,1 antes de una revelación. Sin `pausa` se conserva la natural y no se corta: úsalo cuando el plano cambia a mitad de una frase.
- **`silencio`:** plano sin voz.
- **`subtitulo`:** salen solos del texto. Ponlo solo para cambiarlo (máximo 2 líneas de 24 letras) o `false` cuando la regla ya se lee en pantalla.
- **`extras`:** gritos o voces que no son del narrador. Máximo 3; normalmente ninguna.

## Dirección

| Momento | `estilo` |
|---|---|
| Gancho | `low, intimate, ominous, restrained` |
| Situación | `low, quiet, conversational` |
| Reglas (todas iguales) | `low, flat, matter-of-fact` |
| La otra persona | `hushed, tense, uneasy` |
| Orden cumplida | `low, grave, brief` |
| Alivio | `quiet relief, exhaling` |
| Mensaje ajeno | `quiet, neutral, understated` |
| Comprensión | `low, grave, sinking realization` |
| Cierre | `almost whispered, unnervingly calm` |

- Respeta el texto del guion palabra por palabra. Números con letras.
- Antes de una pausa larga, `...` o `<short pause>` al final del texto.
- Nunca «fast», «energetic» ni «YouTube»: devuelve voz de locutor.

## Comprobación obligatoria

`node flujo/producir.mjs validar`. Corrige los errores y atiende los avisos hasta que no quede ninguno. No ejecutes `voz`: la lanza el estudio.

## Respuesta final

Número de planos, duración estimada y cualquier decisión para el usuario.

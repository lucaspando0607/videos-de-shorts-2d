# Criterios de revisión

Los aplica el subagente revisor y sirven de guía para la revisión humana. Se aprueba si cumplen **todos** los bloqueantes y el promedio de las notas es de 7 o más. Un 7 es correcto y publicable; un 9 está a la altura del episodio 1 y hay que justificarlo.

## 1. Guion

**Bloqueantes**

| id | Criterio |
|---|---|
| `entrada` | Respeta la idea del usuario. Todo añadido que cambie la historia lleva `[SUGERENCIA]` y está en la tabla final |
| `leyes` | Cumple las leyes del mundo de la biblia (sección 1) |
| `sin_sonido` | La situación se entiende sin audio |
| `reglas` | Cada regla cabe en una frase con un objeto, una hora o un lugar, y una persona sensata obedecería la intrusa |
| `pista` | La pista está en pantalla antes del giro, con su plano indicado |
| `giro` | Se explica en menos de diez palabras y cambia el sentido de algo ya visto |
| `distinto` | Mecanismo y desenlace difieren de los tres episodios anteriores |
| `seguro` | Sin sangre, violencia gráfica, menores en peligro ni casos reales |
| `duracion` | 40-55 s (o la duración pedida) y planos de 2-3 s |

Si la historia no usa lista de reglas (líneas *Fenómeno cotidiano*, *Mente* o *Expediente*), `reglas` se evalúa como «la premisa cabe en una frase concreta».

**Con nota**

| id | Qué mira |
|---|---|
| `gancho` | Los 3 primeros segundos plantean una anomalía concreta, sin saludo ni contexto |
| `tension` | La presión sube y cada plano aporta algo nuevo |
| `naturalidad` | Suena a persona contando algo al oído: frases cortas, orales, sin adornos |
| `imagen` | Cada plano es dibujable con el kit y muestra una acción, no una idea |
| `repeticion` | Se disfruta más la segunda vez; el final enlaza con el inicio |
| `originalidad` | No es una plantilla: lugar, reglas y miedo propios de esta historia |

## 2. Vista previa

**Bloqueantes**

| id | Criterio |
|---|---|
| `tecnica` | `revision.json`: todos los `ok` en verdadero |
| `guion` | Cada plano muestra lo que pide el guion aprobado |
| `pista_visible` | La pista se distingue en la hoja, a tamaño pequeño, antes del giro |
| `leyes_en_imagen` | Humanos con brillo en la pupila; imitaciones con ojos `copia`; «tú» solo manos; tinta intrusa con brillo |
| `encuadre` | Nada importante cortado, tapado ni fuera de la zona segura (15 % arriba, 25 % abajo, 15 % derecha) |
| `texto` | Reglas y subtítulos legibles, sin faltas y sin pisarse |

**Con nota**

| id | Qué mira |
|---|---|
| `gancho` | El primer fotograma ya inquieta y se lee en un instante |
| `variedad` | Tamaños de plano, ángulos y composición distintos entre planos seguidos |
| `atmosfera` | Una sola luz de color, sombras duras, profundidad en capas |
| `acabado` | A la altura del episodio 1: sin huecos vacíos, figuras flotando ni piezas pegadas |
| `movimiento` | Entre los 3 fotogramas de cada plano cambia algo importante |
| `final` | La última imagen se lee sin sonido y enlaza con la primera |

**No evaluable por el subagente** (siempre pasa al usuario): interpretación de la voz, mezcla, fluidez en movimiento y si da miedo.

## 3. Título, descripción y etiquetas

**Bloqueantes**

| id | Criterio |
|---|---|
| `fiel` | Promete lo que el video cumple y no cuenta el giro |
| `ficcion` | La descripción dice que es ficción original; nada sugiere un caso real |
| `limites` | Título ≤ 100 caracteres (ideal ≤ 45, para que se lea entero en el teléfono); descripción ≤ 5000; etiquetas ≤ 500 en total; hashtags ≤ 3 |
| `idioma` | Español neutro sin faltas |
| `no_repite` | Título distinto en estructura a los de los episodios anteriores |

**Con nota**

| id | Qué mira |
|---|---|
| `titulo` | Curiosidad concreta: un número, un objeto o una regla |
| `descripcion` | Dos líneas que intrigan y una pregunta que sale de la historia |
| `etiquetas` | Términos amplios (terror, reglas) y propios del episodio |

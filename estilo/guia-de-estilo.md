# Guía de estilo

Todo lo que se reutiliza en los episodios: dibujo, letras, colores, personajes, manos, objetos y soportes para las reglas.

**La idea:** el trazo es siempre el mismo y el ambiente cambia con la historia. Así caben relatos muy distintos sin que el canal pierda su cara.

| Lámina | Contenido |
|---|---|
| [1. Marca](laminas/1-marca.png) | Logo, avatar y paleta base |
| [2. Ambientes](laminas/2-ambientes.png) | Los siete mundos visuales |
| [3. Letras](laminas/3-letras.png) | Letra humana y letra del Copista |
| [4. Personajes](laminas/4-personajes.png) | Reparto y expresiones |
| [5. Manos y objetos](laminas/5-manos-y-objetos.png) | Biblioteca de utilería |
| [Prueba de movimiento](laminas/demo-movimiento.mp4) | 3 s: línea viva, lluvia y parpadeo |

## 1. Lo que nunca cambia

1. Contorno de tinta grueso e irregular, formas planas y **una sombra dura**. Sin degradados en piel ni ropa.
2. La luz entra por un lado y parte la cara en dos.
3. Una sola luz de color por historia.
4. Grano de papel sobre toda la imagen.
5. «Tú» eres solo unas manos.
6. Las personas parpadean. La imitación, nunca: ojos redondos y pupila sin brillo.
7. Las reglas están escritas sobre un objeto del lugar.
8. Subtítulos siempre con la misma letra, tamaño y posición.

## 2. Lo que cambia: los ambientes

| Ambiente | Para historias de | Reglas en | Letra | Episodios previstos |
|---|---|---|---|---|
| [Neón](laminas/escena-neon.png) | Trabajos nocturnos, ciudad | Papel con cinta | `jefe` | 1 y 8 |
| [Hogar](laminas/escena-hogar.png) | Casas, familia | Hoja escolar con imanes | `crayon` | 4 |
| [Pantalla](laminas/escena-pantalla.png) | Chats, llamadas, apagones | Mensajes | `chat` | 2 y 7 |
| [Ruta](laminas/escena-ruta.png) | Carreteras, buses, moteles | Cartel de cartón | `rotulador` | 3 y 5 |
| [Expediente](laminas/escena-expediente.png) | Época, casos, testimonios | Ficha mecanografiada | `maquina` | 10 |
| [Mente](laminas/escena-mente.png) | Psicológico, identidad. Es el único claro | Nota adhesiva | `nerviosa` | 6 |
| [Monte](laminas/escena-monte.png) | Campo, leyendas, pueblos | Tabla de madera | `ordenada` | 9 |

**Cómo elegir:** por el lugar donde ocurre el miedo, no por el tema. Un fantasma en un chat es *Pantalla*; el mismo fantasma en una casa vieja es *Hogar*.

**Mezclas permitidas:** un objeto de otro ambiente, por ejemplo un teléfono en *Monte*. No mezclar dos luces de color en un plano, salvo una llama o ventana pequeña.

**Ambiente nuevo:** solo cuando ninguno sirva y haya al menos dos historias para él. Se añade en [tokens.json](tokens.json).

## 3. Letras

- **Regla humana:** cada letra se inclina y sube o baja un poco; tinta mate.
- **Regla del Copista:** la misma letra, sin una sola irregularidad, más oscura y con brillo húmedo. Es la pista del canal y se aplica sola con `intrusa`.
- **Subtítulos:** Barlow Condensed Bold, 78 px, máximo dos líneas. Hueso con borde de tinta; en *Mente*, al revés.
- **Títulos y portadas:** League Gothic, en mayúsculas, 2 o 3 palabras. [Ejemplo de portada](laminas/portada-ejemplo.png).
- La letra infantil puede tener faltas de ortografía si la historia lo pide. Las demás, no.

Las fuentes están en [fuentes/](fuentes/), con licencias OFL o Apache 2.0, que permiten uso comercial. Se comprobó que todas tienen ñ, tildes, ¿ y ¡.

## 4. Piezas para animar

Carpeta [piezas/](piezas/), en PNG con fondo transparente. Marca, personajes y manos están también en SVG; el logo en SVG necesita League Gothic instalada.

- **Marioneta:** en [marioneta-mujer-farmacia](piezas/marioneta-mujer-farmacia/) todas las capas comparten lienzo. Se apilan por número, sin moverlas, y se cambian ojos, cejas y boca.
- **Soportes vacíos:** para escribir reglas en el editor. *Pantalla* no tiene: el chat se genera con sus mensajes.
- **Zona segura:** superponer [zona-segura.png](piezas/zona-segura.png). Reglas, pistas y subtítulos van dentro del recuadro. Son márgenes prudentes: falta comprobarlos en un teléfono con la app de YouTube.

## 5. Movimiento

| Elemento | Norma |
|---|---|
| Línea viva | Alternar 3 versiones del dibujo, 6 cambios por segundo |
| Parpadeo humano | 3 fotogramas, cada 2-4 s. Con miedo, cada 1-2 s |
| Imitación | Totalmente quieta. Solo se mueve la boca |
| Boca | `neutra`, `habla` y `grito` bastan para hablar |
| Cámara | Una sola intención por plano: acercarse, girar o quedarse |
| Luz | Menos de 3 destellos por segundo |

**Motor:** [animar.mjs](animar.mjs) compone los dibujos con cámara, profundidad y luz; [sonido.mjs](sonido.mjs) sintetiza golpes, lluvia, puertas, alientos y el capuchón. Sirven para cualquier episodio; el uso está en el [README](../README.md).

## 6. Generar imágenes nuevas

Requiere Node 22 o superior y Chrome o Edge. No instala nada.

```powershell
node estilo/render.mjs            # todo
node estilo/render.mjs escena-    # solo lo que contenga ese texto
```

Una lista de reglas para cualquier historia:

```js
lista({
  amb: 'ruta',
  reglas: [['Cobra siempre.'], ['No mires quién', 'maneja.'], ['Sube si te invitan.']],
  intrusa: 3            // la escribe El Copista
})
```

Un personaje nuevo:

```js
persona({ amb: 'monte', piel: 'morena', pelo: 'canas', edad: 'mayor', ropa: 'vestido', ojos: 'cansados', boca: 'habla' })
```

| Archivo | Para qué |
|---|---|
| [tokens.json](tokens.json) | Colores, letras y ambientes |
| [kit/personajes.mjs](kit/personajes.mjs) | Rostros, ropa y reparto fijo |
| [kit/manos.mjs](kit/manos.mjs) | Manos, El Copista y bolígrafo |
| [kit/objetos.mjs](kit/objetos.mjs) | Listas, teléfono, reloj, puerta y utilería |
| [kit/escenas.mjs](kit/escenas.mjs) | Siete planos modelo para copiar y adaptar |
| [salidas.mjs](salidas.mjs) | Qué imágenes se generan |

## 7. Límites actuales

- Los rostros están solo de frente. Faltan perfil y tres cuartos.
- Las figuras de cuerpo entero son siluetas lejanas.
- Solo la mujer de la farmacia está separada por capas. Las demás marionetas se generan igual, cuando su episodio entre en producción.

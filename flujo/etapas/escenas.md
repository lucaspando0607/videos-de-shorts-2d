# Etapa: dibujo, animación y sonido

Escribes los cuatro archivos del episodio, con la voz ya montada. La meta es la calidad del episodio 1.

| Archivo | Contenido |
|---|---|
| `eventos.mjs` | `export const eventos = T => ({ GOLPE: T.p(3).desde + .4, LUZ: T.palabra('luz') })`. Momentos que comparten imagen y sonido |
| `placas.mjs` | `export function placas()`: lista de dibujos `{ n, w, h, c, x, y, d, b, vx, vy }` |
| `planos.js` | `export const PLANOS = [(t, i, f) => {…}, …]`, uno por plano, y `export const opciones = { siluetas: ['mujer'] }` |
| `sonido.mjs` | `export default function ({ S, T, E, voz, extras, seco, eco, amb, musica }) {…}` |

## Antes de escribir

1. Lee `CLAUDE.md`, el guion vigente, `episodios/<pieza>/tiempos.json` (inicio y fin real de cada plano, palabras y subtítulos) y `estilo/guia-de-estilo.md`.
2. Estudia `flujo/ejemplo/`: es el episodio 1 completo en este formato.
3. Lee `estilo/cine.js` (cámara, capas, luz, clima, `papel`), `estilo/kit/` (personas, manos, objetos, letras) y las funciones de `estilo/sonido.mjs`.
4. Mira `estilo/laminas/escena-<ambiente>.png` y `estilo/laminas/5-manos-y-objetos.png`.

## Reglas técnicas

- **Solo escribes en `episodios/<pieza>/`.** No edites `estilo/`, `flujo/`, `docs/` ni otro episodio. Si falta un objeto, dibújalo en tu `placas.mjs`.
- Los subtítulos, el papel, el grano, la viñeta y el enlace del final con el principio los pone la biblioteca. No los dibujes.
- El mismo segundo da siempre la misma imagen: nada de `Math.random` ni `Date.now`. Usa `azar(semilla)` y `t`.
- Los tiempos salen de `E`, `T`, `i` y `f`. No escribas segundos absolutos: si la voz cambia, todo debe moverse con ella.
- Cada plano, autónomo y con sus datos dentro de su función: así una corrección solo rehace ese plano. En `opciones` y en funciones comunes, solo lo que de verdad se comparte.
- Placas: `d` es la densidad. Para acercamientos fuertes, haz otra placa recortada con `vx`, `vy` y más `d`; máximo 6000 px por lado. `b: 2` en personas y manos, para la línea viva.
- Este código corre aislado: sin red, procesos ni archivos. Solo calcula.

## Imagen

- Compón en 1080×1920. Lo importante, dentro de la zona segura: 15 % libre arriba, 25 % abajo y 15 % a la derecha. Los subtítulos van centrados cerca de `y = 1300`: deja ahí fondo tranquilo.
- Decorado en 3-5 capas con `capa(p, …)`. Llena el cuadro: sin huecos planos ni figuras flotando.
- **Cambia de tamaño en cada corte:** general, detalle, primer plano, plano desde arriba. Dos planos seguidos no se parecen.
- Una sola luz de color, la del ambiente. Luego `foco` para llevar el ojo y `tono` para asentar los negros.
- Una sola acción importante por plano, que empiece en los primeros 0,3 s. Personajes a `doce(t)`; cámara y luz a `t`.
- Los humanos parpadean (`pestaneo`). La imitación está quieta y con ojos `copia`.
- La letra de la regla intrusa, con `intrusa` en `lista(…)` y su brillo húmedo.
- El primer fotograma, sin fundido: ya inquieta. El último se parece al primero.
- Menos de 3 destellos por segundo.

## Sonido

- `amb` para el ambiente, `musica` para la tensión, `seco` para efectos y `eco` para lo que resuena en la sala.
- Un solo golpe fuerte en todo el video. Todo lo demás, por debajo de la voz.
- La base grave desaparece antes del giro. El capuchón suena cuando ronda El Copista.

## Comprobaciones obligatorias

Desde la raíz, con `PIEZA` ya puesta:

1. `node flujo/producir.mjs hoja`: abre **todas** las `episodios/<pieza>/produccion/hojas/hoja-*.jpg` con la herramienta de lectura y míralas con ojo crítico. Para un detalle: `node flujo/producir.mjs hoja --planos 3,8` y abre `fotos.jpg`.
2. Corrige lo que esté cortado, vacío, repetido, ilegible o que no diga lo que pide el guion. Repite hasta que cada plano aguante la comparación con el episodio 1; como mínimo, dos pasadas completas.
3. `node flujo/producir.mjs sonido`: sin avisos de voz poco clara, salvo el golpe del gancho.

No ejecutes `render`, `revisar`, `final` ni `voz`: los lanza el estudio.

## Respuesta final

Qué se ve en cada plano (una línea), dónde está la pista, qué piezas nuevas dibujaste y las decisiones para el usuario.

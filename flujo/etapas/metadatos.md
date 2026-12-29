# Etapa: título, descripción y etiquetas

Preparas la ficha de publicación de un YouTube Short a partir del guion aprobado. No publicas nada.

Lee el guion vigente, la sección 3 de `flujo/criterios-revision.md` y los títulos de los episodios anteriores (sección «Publicación» de `episodios/01-farmacia-de-turno/guion.md` y `entregas/*/metadatos.json`, si existen).

Devuelve solo el JSON del esquema:

- `titulo`: hasta 100 caracteres, ideal hasta 45. Una curiosidad concreta. No cuenta el giro.
- `titulos_alternativos`: 2, con otro enfoque.
- `descripcion`: dos líneas que intriguen; «Historia de ficción original.»; una pregunta que salga de la historia; la línea «Voz sintética (Gemini TTS).».
- `etiquetas`: 8-15, hasta 500 caracteres en total.
- `hashtags`: hasta 3.
- `idea_miniatura`: el fotograma que mejor resume el miedo, con su plano.

Español neutro, sin mayúsculas sostenidas y sin sugerir que ocurrió de verdad.

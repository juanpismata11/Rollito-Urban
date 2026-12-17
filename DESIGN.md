# Rollito Urban — Sistema de diseño

**El alma:** Rollito Urban es sushi de barrio leonés que no pide permiso: makis envueltos en Takis y Ruffles, un gato de la suerte en neón rosa, una carta impresa como fanzine con la "R" cambiada por "L" ("aloz flito", "Feli 2026") y un lema que lo dice todo — *#másrollomenosdrama*.

Fuentes de la investigación: 24 capturas en `_instagram/` (perfil, carta impresa de Google Maps, historias de comida, interiores, posts) + ficha de Google Maps (4.2★, 24 reseñas, $100–200 por persona, C. Progreso 106, Centro). En la web no hay más información pública indexada sobre el negocio; todo lo no confirmado vive en `src/data/` marcado con `// EJEMPLO — confirmar con el negocio`.

---

## Pilar 1 — «Fanzine rosa»
La carta impresa del restaurante (papel rosa chicle, puntos de semitono, títulos rojos condensados terminados en punto, número de página enorme, papel roto) **es** el sitio. No inventamos una estética: la sacamos de su propia carta.

- **Paleta (muestreada de la carta y el logo):**
  - `--pink-paper #F9C9DC` (fondo de la carta) · `--pink-soft #FCE3EC` (papel claro)
  - `--rollito-red #E3262E` (logo, ondas seigaiha) · `--red-ink #B3122B` (texto rojo chico, AA sobre rosa: 5.6:1)
  - `--ink #18131A` (precios, texto) · `--concrete #CFCBC7` (páginas de concreto de la carta)
- **Retícula:** 12 columnas en desktop, 4 en móvil, márgenes de 20px → 56px. Composiciones asimétricas: texto en 5–6 columnas, foto que se sale del grid y se rota 1–3°.
- **Reglas:** títulos de sección siempre en mayúsculas condensadas **con punto final** ("YAKIMESHI.") como en la carta. Número de página gigante (01, 02…) en cada sección, como el folio de la carta. Bordes de papel roto (SVG propio `TornEdge`) entre secciones, nunca líneas rectas ni degradados.
- **Textura:** semitono de puntos con `radial-gradient` en el fondo rosa (sutil, 6% de opacidad).

## Pilar 2 — «Neón de barrio»
De noche Rollito es un maneki-neko rosa encendido sobre madera y concreto. Las secciones oscuras usan ese neón.

- **Color:** `--night #141016`, `--neon #FF3FD8` con `text-shadow`/`drop-shadow` en capas (glow), `--neon-soft #FF9BEA`.
- **Firma:** un maneki-neko dibujado a mano en SVG de un solo trazo (`NeonCat`). Su pata saluda en hover/al cargar y el neón "parpadea" una sola vez al entrar a la vista, como un letrero que prende. Aparece en Inicio, en el éxito del pedido y en 404.
- **Movimiento:** parpadeo único (no en loop), glow que respira lento (6s) solo en el gato. Todo se apaga con `prefers-reduced-motion`.
- **Fotografía nocturna:** fotos de neón sin filtro; se enmarcan en negro con esquinas rectas.

## Pilar 3 — «Fusión sin permiso»
México y Japón mezclados sin ceremonia: Takis Fuego en el maki, pastor con piña en el sushi, katakana junto a palabras en español.

- **Tipografía:**
  - Display: **Anton** — el condensado gordo de la carta ("YAKIMESHI.", "$145").
  - Marca / UI: **Archivo** con eje de ancho (125 = expandido, 900) para el wordmark tipo logo "ROLLITO URBAN"; Archivo normal 400–700 para texto corrido.
  - Acentos japoneses: **Dela Gothic One** solo para katakana (スシ, メキシコ, ラーメン).
  - Garabato: **Permanent Marker** para notas a mano estilo grafiti ("entladas, pues").
- **Peculiaridad tipográfica:** cada categoría lleva su nombre en katakana en vertical junto al título, y una nota en marcador con su ortografía de la casa (la "L" de la carta). Es un guiño, no un sistema: el texto principal se lee en español correcto para que sea accesible.
- **Imágenes:** platillos como "stickers": recorte con borde de papel roto o rotados ligeramente, sombra dura (`6px 6px 0 var(--ink)`), nunca sombras difusas.
- **Etiquetas:** globo de diálogo amarillo `--sticker #FFD400` con texto negro (sale de sus historias: "MAKI").

## Pilar 4 — «Más rollo, menos drama»
La voz y la UX: directo, con barrio, sin protocolo. Pedir debe ser tan fácil como gritar tu orden en la barra.

- **Voz:** segunda persona, frases cortas, humor leonés/mexicano. Sí: "¿Antojo a las 11 de la noche? Ya sabes dónde." No: "Bienvenidos a nuestro sitio web".
- **UX:** desde cualquier platillo de la carta se agrega al pedido con un botón "+"; la bolsa vive en el header y en la barra fija móvil. El pedido para llevar tiene 3 pasos visibles en una sola pantalla. Errores amables ("Sin tu nombre no sabemos a quién gritarle cuando esté listo").
- **Movimiento:** rápido y con rebote corto (spring stiffness 380 / damping 26). Transiciones entre páginas: la página entra como hoja de fanzine que se desliza 24px y se endereza de 1° a 0°. Revelados al scroll una sola vez.
- **Microinteracción:** al agregar un platillo, el contador de la bolsa salta y el botón dice "¡Va!" por un segundo.

---

## Páginas y por qué
1. **Inicio** — la presentación: el lema, los makis estrella (Munich, Ruffles, Avocatun), el neón, el grafiti "todas las noches pienso en Rollito Urban" y la prueba social.
2. **Carta** (`/carta`) — la carta completa transcrita de su menú impreso, con barra de categorías fija y "+" para pedir. La pieza más útil para un cliente.
3. **Pide** (`/pide`) — conversión: pedido para llevar (tienen "Pedir en línea" en Google Maps; esto lo hace propio). Front-end únicamente; éxito como comanda impresa.
4. **La casa** (`/la-casa`) — historia, el espacio (faroles rojos, gato mural, neón), galería.
5. **Visítanos** (`/visitanos`) — mapa, horario, WhatsApp, Instagram.

## Accesibilidad
Contraste AA verificado: tinta sobre rosa 14:1, `--red-ink` sobre rosa 5.6:1, blanco sobre `--rollito-red` 4.6:1 (solo textos ≥ 16px bold), neón rosa sobre noche 6.4:1. Foco visible: contorno amarillo `--sticker` 3px con offset. Una sola `h1` por página.

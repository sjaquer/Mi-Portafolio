# 14 · Piezas gráficas con Flow y Nano Banana 3

> **Para qué:** producir el logo, el banner y las piezas de LinkedIn con **Google Flow** o la **app de Gemini** (modelo Nano Banana 3, desde el 8 dic 2026), no dibujadas en código.
> **Fuente de verdad:** `03-DESIGN.md` (colores, tipografía, reglas). Si un prompt contradice el manual, gana el manual.
> **Estado (9 dic 2026):** piezas generadas en Google Flow (proyecto «dic 09 - 21:48»), descargadas e integradas (§7).

---

## 1. Concepto: «Convergencia»

**Idea:** muchas entradas, una salida clara. Tres líneas (tres plataformas, tres pasos manuales, tres hojas de Excel) se juntan en una sola línea cobalto que sigue adelante. Es lo que haces: tomas un proceso enredado y lo dejas en uno solo.

**Cómo se ve:** editorial y técnico, como una lámina de ingeniería bien impresa. Mucho espacio vacío, trazos precisos y un único acento de color. Nada de brillos.

| Elemento | Valor | Regla |
|---|---|---|
| Tinta | `#0B0D12` | Fondo de piezas oscuras, texto y entradas del símbolo |
| Papel | `#FAFAFB` | Fondo de piezas claras |
| Cobalto | `#2563EB` (sobre papel) · `#3B82F6` (sobre tinta) | **Solo** la línea de salida y un acento por pieza |
| Esmeralda | `#047857` (sobre papel) · `#34D399` (sobre tinta) | **Solo** cifras medidas, con su contexto al lado |
| Gris | `#6B7280` (sobre papel) · `#94A3B8` (sobre tinta) | Etiquetas y textos de apoyo |
| Titulares | **Plus Jakarta Sans** SemiBold | Tracking ligeramente cerrado |
| Texto | **DM Sans** Regular | Párrafos y apoyo |
| Etiquetas | **IBM Plex Mono** Medium, MAYÚSCULAS | Antetítulos, URL, numeración |

**Motivos permitidos:** las tres líneas que convergen · nodos rectangulares unidos por conectores (el «plano») · una regla de medición con marcas finas · retícula de puntos muy tenue.

**Nunca:** neón, brillos, degradados arcoíris, 3D, vidrio, robots, cerebros, circuitos, hologramas, caras genéricas, logos reales (Wiener, Big Jack, Google…), datos que parezcan reales, texto inventado.

---

## 2. Cómo usar Nano Banana 3 para esto

1. **Dónde:** usa **Flow** (labs.google/flow) para el logo, porque es el único lugar que **exporta SVG**. Para el resto sirven Flow o la app de Gemini.
2. **Pega primero el bloque de estilo (§3)** y después el prompt de la pieza.
3. **Pide 4 variantes** y quédate con la mejor. No corrijas regenerando todo: usa la edición.
4. **Edita en vez de regenerar:**
   - *Separar en capas:* fondo, gráfico y texto quedan en capas aparte. Así cambias el texto sin rehacer la imagen.
   - *Recolorear por hex:* «recolor the single accent line to #2563EB».
   - *Fuente por nombre:* «set the headline in Plus Jakarta Sans SemiBold».
   - *Fondo transparente:* para el ícono y para usar piezas sobre otros fondos.
5. **Tamaño final:** genera en 2K y amplía a 4K (banner y portadas) u 8K (si se imprime).
6. **Revisa con la lista de §5 antes de publicar.** El texto pequeño todavía puede salir con errores.
7. **Pásame los archivos** (PNG y, en el logo, el SVG). Yo los integro en el sitio, el favicon y el kit de Figma.

---

## 3. Bloque de estilo (pegar al inicio de cada prompt)

```text
Brand style "Convergencia" for Sebastián Jaque, a product engineer who simplifies processes.
Editorial, technical and calm, like a precisely printed engineering sheet. Flat vector look,
crisp geometry, generous negative space, perfect alignment to an 8 px grid.
Exact colors only: ink #0B0D12, paper #FAFAFB, cobalt #2563EB (use #3B82F6 when on ink),
grey #6B7280 for secondary text. Cobalt appears once per image, as the single accent.
Typography: headlines in Plus Jakarta Sans SemiBold with slightly tight tracking; body in DM Sans
Regular; small labels in IBM Plex Mono Medium uppercase with wide tracking.
Signature motif: three thin parallel lines that curve and merge into one single cobalt line.
Render all text exactly as written, in Spanish, with accents. Do not add any other text.
Avoid: neon, glow, gradients, 3D, glass, shadows, robots, brains, circuit boards, holograms,
stock people, real company logos, fake dashboards, watermarks.
```

---

## 4. Prompts por pieza

### P1 · Ícono de marca (logo B «Convergencia») — en Flow, con salida SVG

```text
[bloque de estilo]
A minimal app icon, 1:1. A rounded square plate in ink #0B0D12 with corner radius about 23 % of
its width. Inside, centered: three horizontal strokes in paper #FAFAFB enter from the left; the
middle one stays straight, the top and bottom ones bend in smooth S-curves and all three merge at
one point slightly right of center, then continue as one single stroke in cobalt #3B82F6 to the
right. All strokes same thickness (about 8 % of the plate), round caps, equal spacing between the
three inputs. Perfect symmetry top to bottom. Nothing else: no letters, no shadow, no texture.
Output as a clean SVG with flat fills.
```
**Variantes (misma conversación, edición):**
- «Make a negative version: plate #FAFAFB, input strokes #0B0D12, output stroke #2563EB.»
- «Make a one-color version: plate #0B0D12, all strokes #FFFFFF.»
- «Remove the plate and make the background transparent» (símbolo suelto).
- **Prueba de tamaño:** reduce el PNG a 16 y 32 px. Si las líneas se empastan, pide «thicker strokes, about 10 % of the plate».

### P2 · Banner de LinkedIn (1584 × 396)

```text
[bloque de estilo]
LinkedIn cover banner, exactly 4:1 (1584 × 396 px). Background ink #0B0D12 with a very faint
dot grid. Keep the LEFT 28 % of the width and the bottom half of that area completely empty
(the profile photo covers it). From the left edge, three thin grey lines run right and merge
into one cobalt #3B82F6 line that underlines the text block.
Text block aligned left, starting at 34 % of the width, vertically centered:
small label in IBM Plex Mono, uppercase, grey #94A3B8: "PRODUCT ENGINEER · AUTOMATIZACIÓN DE PROCESOS · LIMA"
headline in Plus Jakarta Sans SemiBold, paper #FAFAFB, two lines:
"Construyo apps y automatizaciones que le quitan trabajo manual a los equipos."
bottom right, small IBM Plex Mono, grey #94A3B8: "sjaquer.is-a.dev"
```
Después: **amplía a 4K** y comprueba en el celular que la foto de perfil no tape el texto.


### P3 · Foto de perfil (con tu foto real) — en Gemini

Sube una foto tuya con buena luz, de frente o a ¾, del pecho hacia arriba.

```text
Edit this photo only in the background and light. Keep my face, expression, hair, skin and
clothes exactly as they are: no beautifying, no reshaping, no new details.
Replace the background with a smooth, plain studio backdrop in light grey #E5E7EB fading very
slightly to #FAFAFB, with no objects or texture. Soft, even daylight from the front-left,
natural skin tones, realistic photographic look. Square 1:1, head and shoulders centered with
space above the head so a circular crop does not cut it.
```
Si se ve artificial, usa la foto original con solo el fondo cambiado. **La cara no se retoca:** reclutadores y entrevistadores te van a comparar con ella.

### P4 · Portadas de «Destacados» de LinkedIn (1200 × 627)

Una por proyecto, con el mismo esquema. Pide **capas separadas** para corregir el texto sin regenerar.

```text
[bloque de estilo]
Cover image 1200 × 627 for a portfolio case study. Background paper #FAFAFB.
Left half: text block aligned left with generous margins:
small label in IBM Plex Mono uppercase grey #6B7280: "{ETIQUETA}"
headline in Plus Jakarta Sans SemiBold ink #0B0D12, max 3 lines: "{TITULAR}"
a large figure in IBM Plex Mono, emerald #047857: "{CIFRA}"
under it, DM Sans grey #6B7280: "{CONTEXTO}"
Right half: an abstract flat diagram of the process: {DIAGRAMA}. Thin ink lines, small
rectangular nodes with tiny mono labels, and exactly one cobalt #2563EB line marking the part
that was built. No screenshots, no logos, no real data.
Deliver background, diagram and text as separate layers.
```

| Proyecto | {ETIQUETA} | {TITULAR} | {CIFRA} | {CONTEXTO} | {DIAGRAMA} |
|---|---|---|---|---|---|
| Portal de empleabilidad | `PLATAFORMA WEB · EN PRODUCCIÓN` | Tres plataformas de terceros reemplazadas por una propia | `+600` | estudiantes y egresados registrados en sus primeras 8 semanas | three separate boxes on the left merging into one larger box with five small role nodes |
| Bot de convocatorias | `AUTOMATIZACIÓN · IA LOCAL` | Ofertas que llegan por correo, publicadas sin digitarlas | `+70` | ofertas verificadas publicadas por el bot en 8 semanas | mail and browser nodes flowing into a filter node, then one cobalt line into a job board node |
| Pedidos de una hamburguesería | `PRODUCTO · PEDIDOS Y CAJA` | Tres canales de pedido, un solo sistema que calcula el precio | `−35 %` | tiempo por pedido · **Estimado**, 4 semanas antes vs. después | web, WhatsApp and counter nodes converging into one order node, then kitchen |
| Este portafolio | `NEXT.JS · MEDICIÓN` | Un portafolio que carga menos de la mitad de JavaScript | `−59 %` | JavaScript inicial: de ~344 KB a ~140 KB comprimidos | a tall stack of blocks shrinking to a short stack, with a measuring ruler beside it |

> Las cifras son las del sitio (`content/casos/index.ts`). En Big Jack la palabra **Estimado** es obligatoria. Sin logos de la universidad ni de los clientes.

### P5 · Plantilla de post 4:5 (1080 × 1350) — cifra o idea

```text
[bloque de estilo]
Social post 1080 × 1350 (4:5). Background ink #0B0D12, very faint dot grid.
Top left: label IBM Plex Mono uppercase grey #94A3B8: "{PILAR}". Top right: the brand icon
(rounded plate in paper #FAFAFB with three ink lines merging into one cobalt line), small.
Middle left: headline in Plus Jakarta Sans SemiBold, paper #FAFAFB, max 3 lines: "{IDEA}".
Bottom: a thin measuring ruler across the width in grey; under it, left "Sebastián Jaque" in
Plus Jakarta Sans SemiBold, right "sjaquer.is-a.dev" in IBM Plex Mono grey.
Leave a clear area in the middle for one large number or a small flat diagram.
```
Para un post con cifra, añade: «Large figure in IBM Plex Mono emerald #34D399: "{CIFRA}" with its context in DM Sans grey under it.»

### P6 · Portada de carrusel (lámina 1 de 5–9)

Igual que P5, con dos cambios: «Add page number "1/{N}" top right instead of the icon» y «Add a cobalt arrow at the bottom right inviting to swipe».

---

## 5. Revisión antes de publicar

- [ ] Texto **idéntico** al del prompt, con tildes (Sebastián, Automatización, más). Nada de texto extra.
- [ ] Colores: tinta, papel, un solo acento cobalto; esmeralda solo en cifras con contexto.
- [ ] Sin brillos, degradados, 3D, sombras ni logos reales.
- [ ] Zonas seguras: la foto no tapa el texto del banner (revísalo en el celular).
- [ ] Ícono legible a 16 y 32 px.
- [ ] Peso: PNG/WebP ≤ 500 KB para LinkedIn y ≤ 200 KB para la web.
- [ ] Guardar los originales en `design/flow/<pieza>/` (PNG + SVG si existe).

## 6. Después de generar

1. El SVG del ícono (P1) reemplaza los archivos de `public/brand/logo/`, el favicon y los íconos de app. Los que hay hoy son temporales, hechos en código.
2. El banner y la foto van a LinkedIn. Las portadas P4 van a «Destacados», cada una con el enlace del caso y `?utm_source=linkedin&utm_medium=profile&utm_campaign=featured` (`04` §4.5).
3. Cada pieza aprobada se registra en `03-DESIGN.md` §24 (inventario).

---

## 7. Generado el 9 dic 2026

| Pieza | Formato | Nota |
|---|---|---|
| Ícono original, transparente, negativo y símbolo suelto | 1:1 | El original lo generó Sebastián; las variantes usan ese como referencia |
| Banner de LinkedIn | 4:1, 4K | Se elige la versión editada: las 3 líneas terminan subrayando el titular y el texto es 20 % mayor |
| Portadas de Destacados (portal, bot, pedidos, portafolio) | 16:9, 4K | Versiones editadas (trazos y texto pequeño más grandes) |
| Post «Empiezo por entender…» y portada de carrusel «3 tareas…» | 4:5, 4K | El carrusel solo tiene la lámina 1 de 5 |

**Lo que funcionó (repetir en piezas nuevas):**
- Añadir al estilo «Do not add any other text, letters, numbers or dates. Never print color codes or font names». Sin eso el modelo inventa rótulos y fechas.
- Escribir el prompt en un solo párrafo (en Flow, Enter envía).
- 4K con razonamiento alto: 0 créditos.
- El texto pequeño y los trazos salen finos para el celular: corregir con **Editar** («about twice as large… keep everything else unchanged»), no regenerar.
- Para el ícono en otras piezas, adjuntarlo como referencia («+» → Añadir a petición).

**Dónde quedó cada cosa:**

| Carpeta | Contenido |
|---|---|
| `design/flow/marca/` | Ícono, negativo, símbolo y versión a sangre (PNG 1024) |
| `design/flow/linkedin/` | `banner-1584x396.jpg` y `destacado-1…4.jpg` (1200 × 627) |
| `design/flow/redes/` | `post-producto.jpg` y el carrusel (`1…5.jpg` y `.pdf` para subir como documento) |
| `public/brand/og/` | Vista previa del portafolio y de 4 casos (1200 × 630), ya conectadas en el sitio |
| `design/flow/originales/` | Los 19 archivos de Flow en 2K (solo en local, fuera de git) |

**Reconstruir los íconos:** `node scripts/brand/trace-flow-icon.mjs && pnpm brand && pnpm brand:figma`.
**Ojo:** las vistas previas llevan cifras dibujadas. Si cambia un resultado en `content/casos`, hay que regenerar su portada.

**Pendiente:** publicar las piezas en redes.

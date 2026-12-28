# 03 · DESIGN — Marca personal y sistema de diseño

> Fuente de verdad visual y verbal de la marca Sebastián Jaque. Si una decisión no está aquí, se agrega antes de implementarla o publicarla.
> Los valores de color, tipografía y espaciado viven en `app/tokens.css`; las piezas gráficas se hacen en Google Flow (`05-PIEZAS-FLOW.md`).
>
> **Versión 12.2 · 27 dic 2026**

**Orden de precedencia:** `CLAUDE.md` → este documento → `06-CONTENIDO.md`.
**Regla de oro:** todo lo que publico debo poder defenderlo en una entrevista.

---

# I · Marca

## 1. Esencia

| Elemento | Definición |
|---|---|
| **Propósito** | Que los equipos hagan menos trabajo manual: entender el proceso, simplificarlo y comprobar que ahorra tiempo. |
| **Rol y frase** | Los de `content/profile.ts` (`role`, `tagline`), escritos igual en web, CV, redes y correo. |
| **Diferencial** | Formación en negocios y ejecución técnica completa. |
| **Idea visual** | **Convergencia:** muchas entradas, una salida clara. Es el motivo gráfico de las piezas; el logo es la «Ruta» (§3). |

### 1.1 Personalidad
| Rasgo | Se nota en | No es |
|---|---|---|
| Concreto | Verbos de acción, herramientas con su nombre, casos | «Soluciones integrales» |
| Medido | Cifras con base y periodo | Cifras infladas |
| Ordenado | Aire, retícula, jerarquía evidente | Frío o recargado |
| Cercano | Primera persona, «lo que salió mal» | Jerga o memes |

### 1.3 Lo que la marca nunca hace
- Inflar cargos, certificaciones o métricas.
- Hablar como agencia o como gurú.
- Mostrar datos reales de la universidad, clientes o personas.
- Opinar sobre empleadores o compañeros.
- Estética de «IA»: neón, 3D, brillos, degradados arcoíris, vidrio decorativo, robots, cerebros, circuitos, hologramas.

## 2. Voz

### 2.1 Constante
Concreta, en primera persona, con números que tienen contexto y honesta sobre lo que falta.

### 2.2 Tono por canal
| Contexto | Tono |
|---|---|
| Web, casos | Claro, seguro, sobrio |
| CV | Factual, verbos en pasado |
| LinkedIn | Conversacional, reflexivo |
| Correo | Corto y directo: qué pasó, qué sigue |
| GitHub | Técnico e instructivo |

### 2.3 Mecánica
- Una idea por párrafo (2–4 líneas); frases de ≤ 25 palabras. Primero el resultado, luego el contexto.
- Verbos de acción: *construí, implementé, diseñé, medí, automaticé*. Voz activa.

| Elemento | Correcto | Incorrecto |
|---|---|---|
| Porcentajes | 35 % | 35% |
| Menos en métricas (U+2212) | −35 % | -35 % |
| Decimales y miles | 2,5 s · 1 200 · 12 000 | 2.5 s · 1,200 |
| Moneda | S/ 1200 | S/.1200 |
| Fechas | 11 oct 2026 (texto) · 2026-10-11 (datos) | Oct. 11 |
| Títulos | Tipo oración | Tipo Título |
| Rangos / inciso | 2024–2026 · web — y mido | 2024 - 2026 |
| Acción | Ver el caso → | Ver el caso >> |

**Regla de las métricas:** qué cambió + cuánto + frente a qué + en qué periodo + cómo se midió. Si falta algo se dice («estimado») o se usa un resultado cualitativo.

### 2.4 Vocabulario
Usar: construir, medir, automatizar, integrar, probar, aprender, proceso, flujo, resultado.
Evitar: revolucionar, potenciar, disruptivo, sinergia, ecosistema, end-to-end, 360°, experto, «impulsado por IA».

### 2.5 Nombres
- Público: **Sebastián Jaque** (con tilde). Completo solo en CV y documentos formales. Handle: `sjaquer`.
- Herramientas con su grafía: Next.js, PostgreSQL, TypeScript, GA4, GTM, WhatsApp.

### 2.6 Signos
Máximo un emoji por post y ninguno en la web, el CV o el correo. Preferir `→ · — ✓`.

---

# II · Identidad visual

## 3. Logotipo

**Ícono «Ruta» + nombre.** Una **S** que recorre los pasos de un proceso y termina en el resultado, en cobalto. Se construye en SVG con arcos exactos (`scripts/brand/build-assets.mjs`); no se calca ni se redibuja a mano.

El símbolo identifica, no explica: donde me ven por primera vez (firma, portada, redes) va con el nombre y la frase «Simplifico procesos con software».

### 3.1 Versiones
| Versión | Dónde está | Uso |
|---|---|---|
| Ícono con placa | `public/brand/icono.svg` · `Monogram` | Vistas previas, piezas |
| Ícono pequeño | `public/favicon.svg` · `Monogram small` | Header, favicon |
| Ícono a sangre | `public/icon-512.png` | Íconos de app, avatares |
| Nombre | `Wordmark` (Plus Jakarta Sans 600, −0,02 em) | Header, documentos |
| Horizontal con frase, negativo y símbolo suelto | `privado/marca/logo-v2/final-*` (local) | Piezas fuera del sitio |

### 3.2 Construcción
Retícula de 64 u, placa con radio 13,5 u. La S ocupa de 12 a 52 u de ancho, con radio exterior 12 u. Trazo de 9 u y hueco de 6 u. El cobalto empieza en el centro exacto de la fila superior.

### 3.3 Tamaños y protección
Mínimo 16 px. A 32 px o menos se usa `small`: trazo y hueco de 8 u, que a 16 px son 2 px exactos. Alrededor, ¼ del ancho libre. En recortes circulares, el ícono a sangre.

### 3.4 Color
| Placa | Recorrido | Resultado |
|---|---|---|
| Tinta `#0B0D12` | `#FAFAFB` | `#3B82F6` |
| Papel `#FAFAFB` | `#0B0D12` | `#2563EB` |

### 3.5 Usos incorrectos
Estirar, rotar, cambiar grosores, pintar el recorrido de cobalto, sombras o degradados, ponerlo sobre fotos cargadas.

## 4. Color

### 4.1 Principales
| Nombre | Claro / oscuro | Rol |
|---|---|---|
| Papel / Noche | `#FAFAFB` / `#0A0C10` | Fondo |
| Tinta | `#0B0D12` / `#F8FAFC` | Texto, ícono, piezas oscuras |
| Cobalto | `#2563EB` / `#3B82F6` | Acción, foco y la salida del ícono |
| Gris | `#6B7280` / `#94A3B8` | Etiquetas y apoyo |
| Esmeralda | `#047857` / `#34D399` | Solo cifras medidas |

### 4.2 Apoyo
Superficie `#FFFFFF` / `#11141B` · bloque secundario `#F3F4F6` / `#181C26` · borde `#E5E7EB` / `#232836` · párrafo `#374151` / `#CBD5E1`. Gráficos y tipos de caso: cian `#0284C7` y verde `#059669` (§15.3).

### 4.3 Proporciones
Web: casi todo neutro, cobalto ≈ 8 %, esmeralda ≈ 2 %. Piezas de redes: una tinta o papel dominante y **un solo acento cobalto**.

### 4.4 Contraste verificado
| Texto sobre fondo | Contraste |
|---|---|
| Tinta sobre papel | 18,6:1 |
| `#374151` sobre papel | 9,9:1 |
| `#6B7280` sobre papel | 4,6:1 |
| Cobalto `#2563EB` sobre papel | 5,0:1 |
| Blanco sobre cobalto `#2563EB` (botones, en ambos temas: `action-600`) | 5,2:1 |
| `#3B82F6` sobre tinta | 5,3:1 |
| `#94A3B8` sobre `#11141B` | 7,2:1 |

### 4.5 Reglas
El cobalto es para lo clicable y para la salida del ícono. El esmeralda, solo para resultados medidos. Máximo tres colores no neutros por pieza.

## 5. Tipografía

### 5.1 Familias
| Familia | Rol | Pesos |
|---|---|---|
| Plus Jakarta Sans | Titulares y nombre | 600 · 700 |
| DM Sans | Texto, interfaz, etiquetas | 400 · 600 |
| IBM Plex Mono | **Fuera de la web:** CV y piezas | 500 · 600 |

**En la web no hay monoespaciada ni etiquetas en mayúsculas:** cifras en Plus Jakarta, etiquetas en DM Sans con tipo oración. Solo los fragmentos de código usan la monoespaciada del sistema.

Autoalojadas (`app/fonts/`). En Word sin fuentes: Calibri + Consolas. En correo: §13.4.

### 5.2 Escala fuera de la web
| Rol | Redes (1080 px) | Slides (1920 × 1080) | A4 |
|---|---|---|---|
| Titular | 72–96 px | 64–80 px | 20–24 pt |
| Texto | 32–36 px | 28–32 px | 10–11 pt |
| Cifra | 120–160 px | 96–120 px | 18–24 pt |
| Etiqueta | 24–28 px | 20–24 px | 8–9 pt |

### 5.3 Reglas
Dos pesos visibles por pieza. Tipo oración. Alineado a la izquierda. Línea de 45–75 caracteres. Cifras con `tabular-nums` y su contexto debajo.

## 6. Elementos gráficos

### 6.1 Cota
Línea con topes que muestra «de X a Y». En la web, toda métrica con `before` muestra de dónde partió (cota en el diagrama del caso o «antes, X» en texto).

### 6.2 Retícula de puntos
Puntos tenues cada 24 u en portadas, banners y vistas previas. Nunca detrás de párrafos.

### 6.3 Etiquetas y ficha de métrica
Cifra en Plus Jakarta (esmeralda si es medida) + línea de contexto en gris. El stack es texto separado por «·», nunca píldoras (el selector «Stack en uso» del hero es texto con subrayado). Los diagramas no llevan adornos que parezcan datos.

### 6.4 Flecha
`→` es el único signo direccional.

### 6.5 Marcos de captura
Fondo `surface-muted`, radio 16, padding 24, borde 1 px. Sin mockups fotorrealistas.

### 6.6 Prohibido
Todo lo de §1.3, además de partículas, mallas 3D, renders isométricos y texturas de ruido.

### 6.7 Profundidad
Borde de 1 px antes que sombra. La cabecera es una barra fija de vidrio (`.header-glass`) con la línea de progreso. Escribir solo `backdrop-filter`: con el prefijo `-webkit-` a mano, el compilador borra la propiedad estándar y Chrome no desenfoca. `.hero-ambient`: un halo cobalto muy tenue arriba del hero. `.glass-surface` solo en lo que flota (header, menú móvil, banner de consentimiento), con respaldo opaco. La segunda línea del H1 va en cobalto sólido, sin degradado.

### 6.8 Portadas e imágenes
| Espacio | Qué lleva |
|---|---|
| Listado de casos | Captura con datos simulados si existe; si no, el plano SVG |
| Caso en la web | Captura del `showcase` o plano SVG de su flujo real (`CaseCover`, datos en `content/casos/index.ts`) |
| Vista previa de un caso | Portada de Flow en `public/brand/og/caso-<slug>.png`, si existe |
| Nota | `public/img/notas/<slug>.webp`; si no hay, `PillarMotif` |
| Dentro de casos y notas | Capturas con datos simulados (`<Figure simulated />`) |
| Hero y Sobre mí | `public/img/retrato.webp` |

### 6.9 Firma
Una pieza se reconoce por al menos dos de: las líneas que convergen, el ícono, la etiqueta en mayúsculas, la cota y el plano de nodos.

## 7. Iconografía
Solo Tabler Icons en contorno, trazo 1,5, tamaños 16 / 20 / 24, color `currentColor`. Un ícono acompaña al texto; no lo reemplaza salvo cerrar, menú y tema (con `aria-label`).

## 8. Diagramas

### 8.1 Estilo
Nodos rectangulares de radio 8 y borde fino; conectores rectos u ortogonales; **un** nodo destacado (lo que construí). Máximo 7–9 nodos, de izquierda a derecha o de arriba abajo.

### 8.2 SVG
`viewBox` sin tamaño fijo, clases de tokens (funcionan en oscuro), texto vivo, `aria-hidden` si el texto de al lado ya lo dice.

### 8.3 Plantillas en código
`ui/case-cover.tsx` (plano del caso) · `brand/mini-flow.tsx` (3 pasos) · `brand/pillar-motif.tsx` (pilares) · `brand/figure.tsx` (primitivas) · `ui/flow-diagram.tsx` (MDX).

## 9. Gráficos de datos

### 9.1 Paleta
Preferir **gris + un acento**. Si hay series: 1 cobalto `#2563EB`, 2 cian `#0284C7`, 3 verde `#059669`; «Otros» en gris. Máximo tres.

### 9.2 Anatomía
Un solo número es una ficha, no un gráfico. Barras desde cero; nunca 3D ni doble eje. El título es la conclusión; debajo, base y periodo; al pie, la fuente.

## 10. Fotografía
Persona real en un lugar real, luz natural. En Flow o Gemini solo se cambia el fondo o la luz: **la cara no se retoca ni se genera**. Sin terceros sin permiso ni pantallas con datos reales.

## 11. Movimiento

### 11.1 Reglas
El movimiento explica, no decora. Solo CSS (`transform`, `opacity` en gráficos, `stroke-dashoffset`, `clip-path`); curva `--ease-standard`; el texto nunca se desvanece (única excepción: el foco por atenuación de las listas, solo con cursor real). Con `prefers-reduced-motion` no hay animación y no falta nada.

### 11.2 Catálogo
| Movimiento | Dónde | Implementación |
|---|---|---|
| Entrada escalonada | Hero | `.hero-in` |
| Revelado por máscara, una vez | Titular, cifras y títulos de proyecto | `editorial/reveal-mask.tsx` |
| Captura que sube | Proyectos de la home | `.capture-in` |
| Ruta que se dibuja y termina en cobalto | Arquitectura de cada proyecto | `.route` |
| Año sincronizado | Trayectoria (escritorio) | `editorial/sticky-trajectory.tsx` |
| Foco por atenuación | Índice de proyectos y notas | `.editorial-focus-list` |
| Progreso de lectura | Cabecera | `.scroll-progress-bar` |
| Trazado, aparición y pulso | Planos de los casos | `.fig-draw` · `.fig-fade` · `.fig-pulse` |
| Conteo de una cifra, una vez | Cifras dentro de un caso | `ui/count-up.tsx` |

---

# III · Aplicaciones

## 12. Redes y contenido

### 12.1 Canales
Web (Notas) es la versión canónica; LinkedIn distribuye; GitHub es la prueba técnica. Sin otros canales hasta que haya un objetivo medible.

### 12.2 Pilares
| Pilar | Motivo (`PillarMotif`) |
|---|---|
| Construyendo | Arquitectura de tres capas |
| Automatización para PYMES | Disparador → pasos → resultado |
| Aprendiendo medición | Barras sobre una regla |
| Herramientas e IA | Texto suelto → datos en filas |

Proporción y cadencia: `06-CONTENIDO.md` §5.

### 12.3 Formatos
| Pieza | Medida |
|---|---|
| Banner de LinkedIn | 1584 × 396 (libre la zona inferior izquierda) |
| Portada de Destacado | 1200 × 627 |
| Post y carrusel | 1080 × 1350 (carrusel de 5–9 láminas, en PDF) |
| Vista previa de enlace | 1200 × 630 |
| Cabecera de correo | 1200 × 300 (se muestra a 600 × 150) |

### 12.4 Producción
Prompts, estilo y revisión en `05-PIEZAS-FLOW.md`. Los originales se guardan en `privado/marca/` (fuera de git).

## 13. Aplicaciones de marca

### 13.1 CV
`pnpm cv` lo genera desde `profile.ts` (PDF apto para ATS y Word). Una columna, sin foto ni barras de nivel. El objetivo laboral solo sale con `openToWork` o con `pnpm cv:privado`.

### 13.2 Vistas previas de enlace
La home y cuatro casos usan imágenes completas de Flow. El resto, `lib/og.tsx`: el fondo de Flow (`public/brand/og/fondo.jpg`) con etiqueta, título y descripción en vivo.

### 13.3 Favicon e íconos
`pnpm brand` genera `favicon.svg` (con variante oscura), `favicon.ico`, `apple-touch-icon.png`, `icon-192.png` e `icon-512.png`.

### 13.4 Correos
Dos correos del formulario (`lib/email/templates.ts`): confirmación a quien escribe y aviso para mí.
- Una columna de 600 px sobre papel; tarjeta blanca con borde y radio 12.
- Cabecera de Flow **sin texto dentro** (`public/brand/email/`), con `alt`.
- Etiqueta 12 px · título 26/32 Plus Jakarta · texto 16/26 DM Sans · mensaje citado con una línea a la izquierda.
- Espacios en múltiplos de 8. **Un botón**; lo demás, enlaces.
- Fuentes de marca donde el cliente las soporta; si no, las del sistema. Solo modo claro.
- En el celular, botón a todo el ancho.
- Vista previa: `pnpm dev` → `/dev/correos?tipo=confirmacion` o `?tipo=notificacion`.

**Firma:** nombre, rol, web y LinkedIn. Sin banners ni citas.

### 13.5 Presentaciones
16:9, portada en tinta, una idea por slide, el titular es la conclusión.

### 13.6 GitHub
Avatar: el retrato. README: rol, frase, tres proyectos con resultado y enlaces. Sin contadores ni insignias decorativas.

---

# IV · Sistema web

## 14. Principios
1. El contenido es el diseño; nada decorativo compite con texto, cifras o botones.
2. Una acción principal por pantalla.
3. Evidencia antes que adjetivos.
4. Rápido y accesible por defecto.
5. Densidad: un dato una vez por pantalla, sin píldoras de información, y ante la duda, quitar.
6. Lectura de reclutador: en la portada, rol → resultados → proyectos → experiencia → contacto.

### 14.1 Portada editorial (v11)
Estas piezas son la dirección de arte: se pulen, **no se quitan** sin pedirlo.
Hero con fractura de escala, retrato con enlace a Sobre mí y «Stack en uso» · tira de impacto con fuente · índice de proyectos · tres capítulos con las mismas piezas y distinta composición (captura a todo el ancho, celulares a tamaño real sobre una franja, columna fija), con la arquitectura siempre visible; en celular, las capturas de escritorio muestran una zona ampliada (`figure.crop`); en modo oscuro, las capturas de proyectos bajan a 88 % de brillo · trayectoria con año monumental · notas en filas · cierre sobre tinta (`.on-ink`): contacto con formulario y contraportada con la firma «sjaquer».

## 15. Color en código

### 15.1 Tokens
Solo clases semánticas de `app/tokens.css` (`bg-surface`, `text-ink-900`, `bg-accent-600`…). Nunca hex en componentes.

### 15.2 Tema oscuro
Mismos nombres con otros valores (`:root[data-theme="dark"]`). Claro por defecto.

### 15.3 Orientación por color
Casos web → cobalto; automatización → cian; datos → verde (`content/casos/index.ts`). Una sección lleva etiqueta solo si agrega algo que el título no dice; el esmeralda queda para resultados.

## 16. Tipografía web
Escala fluida en `tokens.css`: `text-hero`, `display`, `h1`–`h3`, `lead`, `body`, `small`, `label`, `metric`. No se usan tamaños fuera de ella.

## 17. Espaciado y layout

### 17.1 Escala
Base 4: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (`p-1`…`p-10`). Dentro de un grupo, menos espacio que entre grupos. Secciones: 64 px en móvil, 96 en escritorio.

### 17.2 Retícula
Contenedor de 1360 px en todo el sitio, margen 24 / 32 / 48, texto largo a 68 caracteres. Diseño desde 360 px.

### 17.3 Radios y sombras
Radio 8 / 12 / 16. Sombra solo en lo que flota o responde al cursor.

## 18. Jerarquía
Título → resultado o entradilla → acción → detalle. Con los ojos entrecerrados deben destacar el título y un botón.

## 19. Componentes

### 19.1 Botón
`primary` (uno por pantalla), `secondary`, `ghost`, `link`. Alturas 36 / 44 / 52; área táctil ≥ 44. Texto verbo + objeto. Foco visible, `data-cta` siempre.

### 19.2 Inventario
`components/`: `layout` (header, footer, menú, tema) · `editorial` (secciones de la portada) · `sections` (casos, notas, contacto, impacto) · `ui` (botón, métrica, figura, línea de tiempo, artículo) · `brand` (ícono, diagramas) · `analytics` · `devtools`. El código es el inventario.

### 19.3 Formularios
Un solo componente (`ContactForm`) en la portada y en `/contacto`. Se dice «Correo», no «Email». Alto 44, etiqueta siempre visible, error bajo el campo con `aria-describedby` y `aria-live`.

## 20. Imágenes en la web
`next/image` con `alt`; `priority` solo arriba del pliegue; WebP ≤ 200 KB cuando se pueda. Capturas con datos simulados.

## 21. Accesibilidad
- [ ] Contraste AA (4,5:1 texto, 3:1 interfaz)
- [ ] Todo con teclado y foco visible
- [ ] Área táctil ≥ 44 px
- [ ] Un `h1` por página y `alt` en imágenes
- [ ] `lang="es-PE"` y movimiento desactivable

---

# Anexos

## 23. Antes de publicar
- [ ] ¿Cada cifra tiene base, periodo y método?
- [ ] ¿Texto con tildes y sin inventos (si salió de Flow)?
- [ ] ¿Un solo acento y una sola acción?
- [ ] ¿Sin datos reales de personas, clientes o la universidad más allá de lo autorizado (`08-CIFRAS.md`)?
- [ ] ¿Se lee en un celular?

## 25. Historial
| Versión | Fecha | Cambio |
|---|---|---|
| 12.2 | 27 dic 2026 | Cierre sobre tinta, «Ruta» del logo en los planos de arquitectura, un solo formulario de contacto y una composición por capítulo de proyecto. |
| 12.1 | 27 dic 2026 | Retrato en el hero, capturas en el listado de proyectos, un solo ancho de página, botón AA en oscuro, menos etiquetas y aviso de medición compacto. |
| 12.0 | 27 dic 2026 | Logo «Ruta»: una S construida en SVG reemplaza al ícono «Convergencia», que queda como motivo gráfico. |
| 11.0 | 10 dic 2026 | Portada editorial: capítulos de proyecto, año sticky, índice y contraportada. Sin monoespaciada ni píldoras; vidrio corregido en Chrome. |
| 10.0 | 9 dic 2026 | Manual reescrito y corto, alineado con el código: paleta cobalto, logo «Convergencia», piezas en Flow, correos nuevos. Se retiran Figma, la banda índigo y los efectos sin uso. |
| 9.0 | 9 dic 2026 | Logo «Convergencia» y piezas generadas en Flow. |
| 1.0–8.0 | oct – dic 2026 | Historial completo en git. |

# 13 · Auditoría visual del CV y del sitio

Fecha: 7 dic 2026. Revisé el CV anterior, el CV nuevo y capturas de página completa de la home, /proyectos, un caso, /sobre-mi, /cv, /notas, una nota y /contacto, en escritorio (1440 px) y en celular (390 px).
Estado: **✓ hecho** · **→ pendiente**.

---

## 1. CV

### Lo que fallaba en el CV anterior
| Problema | Por qué importa | Estado |
|---|---|---|
| Formato tipo Harvard: un solo color, todo en Calibri gris, nombre en mayúsculas, sin jerarquía | Un reclutador lo lee en 6 a 8 segundos; sin jerarquía no encuentra tus logros | ✓ Formato híbrido: perfil, proyectos con cifras, experiencia |
| Rol «Analista de Producto» y «Dirección de Empleabilidad y Alumni» | Contradecía el sitio y el nombre real del área | ✓ |
| LogINV descrito como «plataforma agroindustrial multialmacén con ROP» | Era otro proyecto: LogINV es el inventario de una iglesia. En una entrevista te habría dejado mal | ✓ |
| −35 % y −30 % sin decir que eran estimados | Una cifra estimada que se presenta como medida se cae con una sola pregunta | ✓ Ahora dice «estimado» |
| Habilidades que no practicas (User Stories, prototipos en Figma, GA4, pruebas de usuario) | Te harían preguntas que no podrías respaldar | ✓ Reemplazadas por tu forma real de trabajar |
| Logros enterrados en párrafos largos | Las cifras no se ven al primer vistazo | ✓ Cifras en negrita, una idea por viñeta |

### El CV nuevo
- **Generado desde `content/profile.ts`** con `pnpm cv`: sale el PDF con diseño (`public/cv/`) y el Word (`content/cv/`). Ya no hay que editar el Word a mano ni mantener dos versiones.
- **Apto para ATS:** una sola columna, texto real, títulos de sección estándar, sin tablas ni íconos y fuentes TrueType incrustadas. Se descartaron las fuentes variables porque Chrome las incrusta como «Type 3», que algunos ATS no leen. Comprobado con `pdftotext`: el texto sale en orden.
- **Marca:** el nombre en Plus Jakarta Sans y el rol, los títulos de sección y los enlaces en cobalto. El resto va en tinta, cerca del 85 % neutro que pide §4.3.
- **Contacto:** solo correo, teléfono, portafolio y LinkedIn. Sin GitHub, sin edad, DNI, foto ni estado civil.

### Pendiente
- → **Ocupa 2 páginas y la segunda va a la mitad.** Para dejarlo en 1 página: quitar Zeus Maritime (5 semanas, poco relacionado con el rol) y acortar el perfil a 3 líneas.
- → **En el Word, los títulos quedan con una sangría leve** (LibreOffice). No afecta a los ATS.

---

## 2. Sitio

| # | Hallazgo | Dónde | Propuesta | Estado |
|---|---|---|---|---|
| 1 | Las tarjetas de resultados empezaban por el −35 % estimado y dejaban el +600 verificable al final | Home · Impacto | Ordenarlas por fuerza de la evidencia: verificable → medido → estimado | ✓ |
| 2 | Títulos de tarjetas con mayúsculas a la inglesa («Sistema de Pedidos con Bot IA…») | Home · Proyectos | Mayúscula solo al inicio, como corresponde en español | ✓ |
| 3 | El banner de cookies tapa los botones del hero en el celular y la fila de stack en escritorio | Todas las páginas, primera visita | Versión compacta: una línea de texto con dos botones, pegada abajo, de altura máxima de unos 72 px en móvil | → |
| 4 | El monograma del header usa el cobalto de acción, que §3.5 prohíbe en el logo, y se ve genérico | Header, favicon | Rediseño del logo (ver §3) | → |
| 5 | El manual (§3–§4, §13.1) describe Índigo #312E81, Inter y JetBrains Mono, pero el sitio usa Cobalto v10, Plus Jakarta Sans y DM Sans | `docs/03-DESIGN.md` | Actualizar el manual al cerrar el logo | → |
| 6 | Hay una franja vacía de unos 250 px sobre el H1 en escritorio, que empuja el resumen y los botones hacia abajo | Home · hero | Reducir el padding superior para que la línea de disponibilidad y los botones quepan holgados en una pantalla de 1440 × 900 | → |
| 7 | La tarjeta de Empleabilidad muestra el dibujo «3 → 1 Portal único», pero la cifra ahora es de adopción (+600) | Home · Impacto | Aceptable porque explica qué es el portal. Si se quiere coherencia total: un mini gráfico de usuarios acumulados por semana | → opcional |
| 8 | El rol dice «Experiencia de usuario». Un reclutador puede esperar diseño UX formal (Figma, research), que no es tu forma de trabajar | Hero, CV, LinkedIn | Evaluar «Product Engineer · Automatización de procesos · Desarrollo full stack». Cambia la decisión de hoy, así que la tomas tú | → decisión |
| 9 | «Duración: 2026» en el caso del portal es vago | Caso Empleabilidad | Poner el rango real, p. ej. «jun – oct 2026 (lanzamiento) · en evolución» | → falta el dato |

Bien resuelto, sin cambios: jerarquía tipográfica del hero, legibilidad de las cifras en mono, ritmo de las secciones, índice lateral de los casos, capturas difuminadas y contraste del tema claro.

---

## 3. Logo

Lámina con tres direcciones: `docs/brand/logo-propuestas.png`.

- **A · Tilde que mide:** la tilde de la «á» y el punto de la «j» se vuelven una marca de medición en cobalto. Es tipográfica y sobria.
- **B · Convergencia:** tres líneas que se juntan en una (3 → 1, procesos que se simplifican). Es un símbolo y funciona solo como ícono.
- **C · Cota:** «SJ» sobre una línea de cota de plano, el mismo motivo de las cifras «antes → después». Es la más formal.

Elegida una dirección, se entrega el sistema completo:
- Construcción en retícula.
- Versiones: símbolo, logotipo y firma horizontal y vertical.
- Área de protección y tamaños mínimos (pantalla e impresión).
- Combinaciones de color con contraste verificado y versiones monocromas.
- Usos incorrectos.
- Favicon, ícono de app, OG y avatar.
- Componente `Monogram` y actualización de §3 del manual.

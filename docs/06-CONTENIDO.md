# 06 · Contenido: textos, casos y Notas

Voz y mecánica: `03-DESIGN.md` §2. Los textos del sitio viven en `content/profile.ts` y en las páginas: este documento no los duplica.

---

## 1. Voz en una línea
Concreta y en primera persona. Cada cifra con qué cambió, cuánto, frente a qué y en qué periodo; si falta algo, se dice («estimado»).

| En vez de | Escribe |
|---|---|
| «Soluciones escalables impulsadas por IA» | «Un bot que lee las convocatorias y las publica con enlace verificado» |
| «Experto en automatización» | «Automaticé el envío de campañas por lotes con baja automática» |
| «Lideré» (en prácticas) | «Construí», «Implementé», «Diseñé» |

## 2. Glosario

| Término | Uso |
|---|---|
| **Rol y frase** | `profile.role` y `profile.tagline`, sin variantes |
| **Cargos** | Exactamente como en el CV |
| **Sección de artículos** | «Notas» |
| **Proyectos de práctica** | «Laboratorio» |

---

## 4. Cómo escribir un caso de estudio (Estructura de Producto)

- **Título = resultado para el usuario/negocio**, no nombre en clave del proyecto ("Pedidos 35 % más rápidos en una hamburguesería" en vez de "ERP Big Jack").
- **Estructura en 5 pasos:**
  1. *Contexto de negocio:* qué operación o servicio estaba en juego.
  2. *Descubrimiento y dolor:* qué pasos manuales, errores o demoras sufrían los usuarios.
  3. *Decisiones y descartes:* qué alternativas se probaron, qué se descartó por complejo y qué flujo final se adoptó.
  4. *Solución técnica:* arquitectura modular explicada con diagrama limpio, nunca código crudo sin explicar.
  5. *Resultado e impacto:* métrica con periodo y base comparativa (o conclusión cualitativa honesta).
- Incluye siempre un antes/después del flujo de usuario (reducción de pantallas, clics o minutos).
- Termina con 3 o 4 aprendizajes que salgan de un episodio real del proyecto (plazo, error, cambio de rumbo, trabajo con el equipo). Si la frase serviría para cualquier proyecto, no va.

---

## 5. Notas: blog + espacio LinkedIn

### 5.1 Propósito
Mostrar cómo piensas y que estás aprendiendo en público, construir red en LinkedIn y generar búsquedas de nicho hacia la web. La web es la **versión canónica**; LinkedIn, la **distribución**.

### 5.2 Pilares

| Pilar | Qué cuenta | Ejemplo de título |
|---|---|---|
| **Construyendo** | Notas de proyectos reales (sin datos privados) | "Migré una base de datos de SQLite a PostgreSQL sin detener el sistema: lo que salió mal" |
| **Aprendiendo medición** | Qué mido y qué decidí con eso | "Mis primeros 9 eventos en GA4 y por qué los nombré así" |
| **Automatización para PYMES** | Problemas cotidianos de negocios y cómo se resuelven | "3 tareas que una tienda pequeña puede automatizar este mes" |
| **Herramientas e IA** | Qué hace un modelo dentro de un proceso real | "Leer el monto de un voucher sin digitarlo" |

Proporción sugerida: 40 % Construyendo · 20 % Medición · 20 % PYMES · 20 % Herramientas e IA.

### 5.3 Cadencia
- **Una nota por semana** como máximo; el inglés y la tesis van primero.
- Día fijo: martes o miércoles, entre 8:00 y 10:00 (Lima). Ajustar con tus propios datos de LinkedIn tras 6 publicaciones.

### 5.4 Flujo por nota (≈90 min)

1. **Idea** (10 min): de `/docs/decisiones.md`, del trabajo de la semana o de una pregunta que te hicieron.
2. **Borrador en la web** (40 min): MDX, 500–900 palabras, estructura problema → qué hice → resultado → aprendizaje.
3. **Versión LinkedIn** (20 min): no copiar el artículo. Texto nativo de 150–250 palabras con la idea central (plantilla abajo).
4. **Publicar** (10 min): web primero; luego LinkedIn. El enlace con UTM va en el **primer comentario**: es una práctica habitual porque se suele observar que los enlaces en el cuerpo reducen el alcance (comprobarlo con tus propios datos).
5. **Cerrar el ciclo** (10 min): pegar la URL del post de LinkedIn en el frontmatter (`linkedinUrl`) para que la nota muestre "Comentar en LinkedIn".

### 5.5 Plantilla de publicación en LinkedIn

```
[Gancho: un problema concreto o un resultado en una línea]

[Contexto en 2 líneas: dónde, qué pasaba]

Lo que hice:
→ [paso 1]
→ [paso 2]
→ [paso 3]

Resultado: [cifra con contexto, o resultado cualitativo honesto]

Lo que aprendí: [1 línea]

[Pregunta abierta para comentarios]

(Escribí el detalle técnico en mi web, enlace en el primer comentario.)
```

### 5.6 Frontmatter e imágenes de una nota

Las fichas viven en `content/notas/index.ts` (con `cover` y `coverAlt` opcionales apuntando a `public/img/notas/`) y el cuerpo se escribe en `content/notas/<slug>.mdx`, permitiendo imágenes inline vía Markdown `![alt](/img/notas/archivo.webp "leyenda")` o `<Figure src="..." alt="..." caption="..." simulated />`.

```yaml
---
title: "Mis primeros 6 eventos en GA4 y por qué los nombré así"
description: "Cómo diseñé el plan de medición de mi portafolio: eventos, conversiones y errores que evité."
date: 2026-11-24
pillar: medicion
cover: "/img/notas/eventos-ga4-portafolio.webp"
coverAlt: "Esquema de eventos con chips conectados a un gráfico de barras y control de consentimiento."
readingTime: auto
linkedinUrl: ""        # se completa después de publicar en LinkedIn
draft: false
---
```

### 5.7 Qué no publicar
- Datos, capturas o nombres de la Universidad Norbert Wiener o de clientes sin autorización.
- Opiniones sobre empleadores o compañeros.
- Resultados de la tesis antes de la sustentación, salvo datos agregados que tu asesor apruebe.

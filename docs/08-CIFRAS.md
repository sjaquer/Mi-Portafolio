# 08 · Cifras: de dónde sale cada número y cómo medir el resto

Fecha: 7 dic 2026. Contexto: casi ningún resultado está medido. Este plan dice **qué contar en cada proyecto, cómo sacarlo y cómo mostrarlo** sin inflar nada.
Las consultas se escribieron leyendo los esquemas de los repos locales (`Empleakit-Wiener`, `difusion`, `big-jack-rp`). Las corres tú, en modo solo lectura. Revisa los nombres de columna antes de ejecutar.

---

## 0. Cifras cargadas (7 dic 2026)

Datos que dio Sebastián, redondeados hacia abajo y publicados con autorización de la jefatura para mostrar órdenes de magnitud. Periodo del portal: 13 oct – 7 dic 2026 (8 semanas).

| Proyecto | Dato | Se publica como | Nivel |
|---|---|---|---|
| Portal | 624 estudiantes y egresados | +600 | Verificable |
| Portal | ~160 empresas registradas, 146 aprobadas | más de 140 aprobadas, de unas 160 | Verificable |
| Portal | 129 ofertas de empresas + 74 del bot (supuesto: se suman) | más de 200 ofertas; más de 120 + más de 70 | Verificable |
| Portal | 268 postulaciones | más de 250 | Verificable |
| Portal | 461 CV, 121 importados con IA | más de 450 (el dato de IA ya no se publica: función retirada en dic 2026) | Verificable |
| Feria oct. 2026 | 200+ inscripciones, ~60 espontáneas | más de 200; unas 60 | Verificable |
| Asesorías | 1 (recién lanzadas) | no se publica | — |
| Difusión (piloto) | ~50 campañas, 23 087 correos | unas 50; más de 20 000 | Verificable |
| Bot de convocatorias | 74 ofertas | +70; más de un tercio del periodo | Verificable |
| Big Jack | +25 % ventas, mes previo vs. posterior a la carta | +25 % · Estimado | Estimado |
| Big Jack | +15 % margen | sale de hoja de costos real (confirmado) | Verificable |
| LogINV | ~400 artículos | ~400 | Verificable |
| PrestaFacilito | ~40 préstamos | unos 40 | Verificable |

**Por confirmar:**
- Visitas al sitio (4 322, −16,6 %): falta el periodo. No se publica la variación negativa.
- Ritmo del bot: «unas 3 por semana» no cuadra con 74 ofertas en 8 semanas (~9 por semana).
- Difusión: confirmar si 23 087 es el total enviado o la campaña más grande.

---

## 1. Tres niveles de evidencia (y cómo se ve cada uno en el sitio)

| Nivel | Qué es | Cómo se escribe en `context` | Color |
|---|---|---|---|
| **Verificable** | Un conteo que sale del sistema en producción: usuarios, ofertas, pedidos | `Conteo del sistema · 1 oct – 15 dic 2026` | Acento (azul) |
| **Medido** | Antes y después con el mismo método y un periodo definido | `Medido · 30 pedidos antes vs. 30 después · marcas de tiempo` | Verde (`measured: true`) |
| **Estimado** | Lo que reporta el equipo, sin cronometraje formal | `Estimado · percepción del equipo, 4 semanas` | Acento, con la palabra «Estimado» visible |

Regla práctica: **los volúmenes verificables convencen más que un porcentaje estimado.** «1 240 estudiantes registrados en 10 semanas» pesa más que «−35 % estimado».

> **Antes de publicar cualquier cifra de la U. Norbert Wiener:** la regla 7 de CLAUDE.md prohíbe datos reales de la universidad. Los agregados de uso (conteos totales, sin personas) suelen aprobarse, pero **pide autorización por escrito a tu jefatura**. Si no la dan, usa órdenes de magnitud («más de mil estudiantes») o muéstralos solo en entrevista.

---

## 2. Empleabilidad Wiener (PostgreSQL, esquema `app`) · prioridad 1

Es tu caso estrella y hoy termina sin un número. Con estas consultas sale el bloque de resultados completo.

```sql
-- Adopción desde el lanzamiento, por rol
SELECT role, count(*) AS usuarios
FROM app.users
WHERE created_at >= '2026-10-01' AND status = 'active'
GROUP BY role ORDER BY usuarios DESC;

-- Empresas: cuántas se registraron y cuántas se aprobaron
SELECT status, count(*) FROM app.companies GROUP BY status;

-- Ofertas publicadas, separando las que entraron por el bot (source = 'api')
SELECT source, count(*) AS ofertas
FROM app.job_listings
WHERE published_at IS NOT NULL AND deleted_at IS NULL
GROUP BY source;

-- Postulaciones y postulantes únicos
SELECT count(*) AS postulaciones, count(DISTINCT applicant_id) AS postulantes
FROM app.applications;

-- Embudo de postulación (evidencia de análisis de producto)
SELECT status, count(*) FROM app.applications GROUP BY status ORDER BY count(*) DESC;

-- CVs: cuántos se crearon y qué parte usó la importación con IA
SELECT source, count(*) FROM app.cvs GROUP BY source;

-- Feria: inscritos y postulaciones espontáneas
SELECT count(*) AS inscripciones, count(DISTINCT user_id) AS personas FROM app.feria_registrations;
SELECT count(*) FROM app.spontaneous_applications;

-- Asesorías 1 a 1 por tema y estado
SELECT topic, status, count(*) FROM app.advisory_appointments GROUP BY 1, 2 ORDER BY 1;

-- Uso diario del sitio (tablas agregadas propias)
SELECT page, sum(views) FROM app.page_views WHERE day >= '2026-10-01' GROUP BY page ORDER BY 2 DESC LIMIT 10;
```

**Indicadores derivados que convierten un caso técnico en uno de producto:**
- **Tasa de respuesta de empresas** = postulaciones con estado distinto de `submitted` ÷ total. Es justo el problema que el portal debía resolver.
- **Tiempo hasta la primera respuesta** (mediana): con `app.application_status_history`, primer cambio de estado menos fecha de postulación.
- **Uso del CV con IA** = `pdf_import` ÷ total de CVs.
- **Búsquedas sin resultado** (si las registras en `analytics_events`): qué piden los estudiantes y no encuentran.

**Cómo mostrarlo:** en la tarjeta de la home, cambia «3 → 1» por la cifra de adopción más fuerte (verificable); el «3 → 1» pasa a ser el subtítulo. En el caso, un bloque de 3 o 4 cifras: usuarios, empresas aprobadas, ofertas y postulaciones, con «Conteo del sistema · periodo».

---

## 3. Motor de difusión (PostgreSQL) · prioridad 2

```sql
-- Duración real y volumen por campaña del piloto
SELECT c.name,
       sum(l.conteo_enviados) AS enviados,
       sum(l.conteo_errores)  AS errores,
       round(100.0 * sum(l.conteo_errores) / nullif(sum(l.conteo_enviados) + sum(l.conteo_errores), 0), 1) AS pct_error,
       max(l.completado_en) - min(l.iniciado_en) AS duracion
FROM lotes_envio l
JOIN campanas c ON c.id = l.id_campana
WHERE NOT l.eliminado
GROUP BY c.name
ORDER BY min(l.iniciado_en);

-- Bajas que el motor respetó automáticamente
SELECT count(*) FROM lista_bloqueados;
```

**La línea base (las «1–2 horas» manuales) hoy es un recuerdo.** Para que pase a «Medido»: cronometra una tanda real en Outlook (por ejemplo, 300 correos) y anota tiempo y errores. Así la comparación queda «mismo volumen, dos métodos».

**Cómo mostrarlo:** mantener «Piloto interno» visible hasta la salida de 2027. La cifra fuerte es la duración mediana por cada 1 000 destinatarios, más la tasa de error y las bajas respetadas.

---

## 4. Bot de convocatorias · prioridad 2

- **Publicadas por el bot:** la consulta de `source = 'api'` de §2, agrupada por semana (`date_trunc('week', published_at)`).
- **Procesadas vs. rechazadas:** cuenta en el SQLite del bot los `raw_scrape` procesados frente a los publicados. Los rechazados (sin enlace real, sin sueldo) muestran el control de calidad.
- **Tiempo ahorrado (para pasarlo a «Medido»):** cronometra cuánto tarda alguien en publicar 5 ofertas a mano. Ese promedio por oferta × ofertas del bot = horas de digitación evitadas.

**Cómo mostrarlo:** «[N] ofertas publicadas sin digitar en [periodo] · [X] % rechazadas por falta de datos verificables». Reemplaza el «24/7», que no es un resultado.

---

## 5. Formularios / NPS (Neon) · prioridad 3

Conteos por módulo: respuestas NPS, asistencias registradas con QR, inscripciones con lista de espera y cartas verificadas públicamente. **Un indicador fuerte de diseño:** % de registros rechazados en la entrada por DNI inválido o duplicado. Muestra la limpieza en origen que defiende el caso.

---

## 6. Big Jack (Firestore `online_orders` y `sales`) · prioridad 3

El −35 % **no se puede verificar hacia atrás**: antes no había sistema que registrara tiempos. Tienes dos caminos:

1. **Medición actual (verificable):** mediana de `completedAt − createdAt` por `source` (`web`, `pos`, `delivery`, `pedidosya`) y % de pedidos que entraron ya estructurados (web) frente a los digitados.
2. **Línea base retroactiva (para pasar a «Medido»):** si conservas el chat de WhatsApp del local, toma 30 pedidos anteriores a la carta (hora del mensaje → hora del «listo» o del despacho) y compáralos con 30 posteriores medidos en el ERP. Es una muestra pequeña, pero real y con método.

Esqueleto con `firebase-admin` (correr local con credenciales de solo lectura):

```js
const snap = await db.collection("online_orders").where("status", "==", "completed").get();
const mins = {};
snap.forEach((d) => {
  const o = d.data();
  if (!o.createdAt || !o.completedAt) return;
  (mins[o.source] ??= []).push((o.completedAt.toMillis() - o.createdAt.toMillis()) / 60000);
});
const median = (a) => a.sort((x, y) => x - y)[Math.floor(a.length / 2)];
for (const [k, a] of Object.entries(mins)) console.log(k, a.length, "pedidos · mediana", median(a).toFixed(1), "min");
```

**Y el +15 % de margen:** si tienes la hoja de costos unitarios y ventas, esa es tu mejor historia de análisis de negocio. Junta los precios y costos antes y después y el margen mensual de 2 o 3 meses de cada lado.

---

## 7. LogINV y PrestaFacilito · prioridad 4

- **LogINV:** productos registrados, conteos completados por salón, préstamos devueltos a tiempo y voluntarios activos.
- **PrestaFacilito:** pagos registrados con OCR y, sobre todo, **% de lecturas aceptadas sin corrección**. Esa cifra prueba que el OCR sirve y que la confirmación humana atrapa lo demás.

---

## 8. Orden sugerido

1. Pedir autorización para publicar agregados de UWiener (esta semana).
2. Correr las consultas de §2 y llenar el TODO del caso principal.
3. Cronometrar una tanda manual de Outlook y 5 publicaciones manuales de ofertas (30 minutos en total): convierte dos estimados en mediciones.
4. Big Jack: mediana actual por canal y, si existe el chat, la muestra retroactiva.
5. Escribir el caso o nota del +15 % de margen.

Cuando tengas los números, pásamelos con su periodo y fuente y los cargo en `content/casos/index.ts` y en los MDX con el nivel de evidencia correcto.

## Publicación (10 dic 2026)

| Dato | Fuente |
|---|---|
| «Adoption of generative artificial intelligence by university marketing students», *Frontiers in Education*, 28 oct 2026, coautor entre seis | [doi.org/10.3389/feduc.2026.1892057](https://doi.org/10.3389/feduc.2026.1892057) |
| 310 estudiantes de Perú y Costa Rica; el hábito es el factor principal | Resumen del artículo |
| Aporte: conceptualización, datos, análisis formal, investigación, validación y redacción | Sección *Author contributions* (SJ-R) |
| Indexado en Scopus (autor 61057519000) | Ficha de autor en Scopus |

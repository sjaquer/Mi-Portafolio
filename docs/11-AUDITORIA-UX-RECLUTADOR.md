# 11 · Auditoría de diseño, UX y contenido (mirada de reclutador)

Fecha: 7 dic 2026 · Revisado en local (`pnpm dev`, escritorio 1440 px y móvil 390 px) más lectura de `content/profile.ts`, 10 casos y 13 notas.
No incluye: Lighthouse, modo oscuro a fondo, prueba completa con teclado ni un celular real.

---

## 0. Veredicto en 30 segundos

**Lo que ve un reclutador hoy:** alguien técnicamente sólido que construye sistemas completos y tiene criterio (seguridad, privacidad, pruebas, documentación). El oficio visual es alto, por encima de casi cualquier portafolio junior en Lima.

**El problema:** la web dice «Analista de Producto», pero la evidencia dice **Product Engineer / desarrollador full-stack con base de negocio**. Los casos cuentan *cómo lo construiste* con mucho detalle y *qué cambió para el usuario o el negocio* con poco. Además, la primera pantalla no dice quién eres, en qué etapa estás ni desde cuándo estás disponible.

**Las tres cosas que más mueven la aguja:**
1. Que la primera pantalla diga nombre, rol, etapa (egreso dic. 2026), logro principal y disponibilidad, con foto.
2. Corregir las incoherencias que un reclutador detecta en 2 minutos («Impacto medido» junto a «Estimado», el −30 % de un caso en borrador, nombres de cargo y de la dirección que no coinciden).
3. Sumar evidencia de **producto** (descubrimiento, métricas de adopción, priorización) o, si no la hay, liderar con «Product Engineer».

---

## 1. Qué comunica la web y qué quieres que comunique

| | Hoy | Lo que buscas |
|---|---|---|
| Quién | El nombre solo aparece en el header. El H1 es un eslogan. | «Sebastián Jaque, Product Engineer junior, Lima» |
| Nivel | No se ve que eres estudiante de último ciclo ni practicante | Junior con experiencia real en producción |
| Rol | La etiqueta dice «Producto digital · Desarrollo web · Automatización»: tres cosas, ninguna principal | Un rol principal, uno secundario |
| Prueba | Proyectos muy técnicos (Safe Links, HMAC, ISR, idempotencia) | Problema → decisión → resultado para el negocio |
| Llamado a la acción | «Ver proyectos» / «Descargar CV» | Lo mismo, más «disponible desde enero 2027» |

`profile.availability` («Disponible para roles junior en Lima o remoto») y `profile.summaryShort` **existen, pero ninguna página los muestra** (solo `llms.txt`). `public/img/retrato.webp` **existe, pero no se usa** en ninguna página.

---

## 2. Para qué puestos te sirve hoy

| Puesto | Encaje | Lo que lo respalda | Lo que falta |
|---|---|---|---|
| **Product Engineer / desarrollador full-stack jr (Next.js)** | **Alto** | Portal en producción con 5 roles, Docker, más de 950 pruebas, Playwright E2E, Big Jack en producción | Nada crítico: es tu mejor carta |
| **Analista de automatización / RPA / desarrollador de soluciones de negocio** | **Alto** | Bot de convocatorias, robot SUNAT, Excel que no se rompe, Shopify + CRM, Power Automate | Una métrica de horas ahorradas que se pueda defender |
| **Analista de transformación digital / mejora de procesos** (banca, retail, consumo masivo, programas trainee) | **Alto: es tu punto fuerte** | Administración y Negocios + automatización + datos: el perfil que buscan esos programas | Contarlo en lenguaje de proceso (antes/después, costo, riesgo), no de stack |
| **Analista de Producto / Product Analyst jr** | **Medio** | Plan de eventos GA4, tablero NPS de ~3 000 respuestas, embudo de feria, decisiones de producto (apagar la IA de puntaje) | Entrevistas o pruebas con usuarios, métricas de adopción, SQL de análisis, experimentos, priorización con datos |
| **Analista de datos / BI jr** | **Medio** | Clasificador OCDE en Python, tableros NPS, certificados de Power BI y SQL Server | Esa evidencia está escondida en notas; no aparece en la home |
| **Product Owner / analista funcional jr** | **Medio-bajo** | Requerimientos complejos, coordinación con TI/QA/legal | Historias de usuario, backlog, trabajo con stakeholders documentado |
| **Desarrollador web jr / frontend** | Alto, pero te queda chico | Todo lo anterior | Úsalo solo como respaldo |

**Sectores donde tu historia encaja natural:** EdTech y universidades (portal de empleabilidad), foodtech y restaurantes (Big Jack), pymes y retail (Dearel, SUNAT, Excel), fintech de pequeña escala (PrestaFacilito, OCR de Yape).

**Recomendación:** para lo que muestras hoy, lidera con **«Product Engineer junior · Automatización de procesos»** y deja «Analista de Producto» como dirección (en «Sobre mí»), hasta tener 1 o 2 casos con evidencia de producto (ver §8). La alternativa es mantener «Analista de Producto» y escribir esa evidencia ya. Lo que no conviene es prometer un rol y probar otro.

---

## 3. Hallazgos críticos (P0): incoherencias que un reclutador detecta

1. **El hero no dice quién eres.** El H1 «Entiendo el problema. Construyo el producto.» funciona como eslogan, pero en la primera pantalla faltan nombre, rol principal, etapa, logro y disponibilidad. Un reclutador decide en unos 6 segundos.
2. **«Impacto medido» encabeza una tarjeta que dice «Estimado».** De las 3 tarjetas, una es estimada (Big Jack −35 %) y otra es un piloto en desarrollo (5–10 min). El título contradice la nota al pie. Cámbialo por «Resultados» o «Impacto» y que cada tarjeta diga su método. En el caso Big Jack, el texto afirma que «el tiempo promedio… cayó en 35 %», pero la ficha dice «Estimado». Explica cómo se midió (¿marcas de tiempo del ERP? ¿cronometraje manual?), porque en una entrevista te lo van a preguntar.
3. **El −30 % de Dearel está publicado sin respaldo.** El caso es un borrador (5 TODO, 132 palabras, no se publica), pero el −30 % sale en la experiencia, en el CV y en la FAQ como «resultado medido» (`profile.ts` → `llms.txt`). Eso choca con tu propia regla 2 de CLAUDE.md. Completa el caso o saca el −30 % de «resultados medidos».
4. **El nombre de la dependencia no coincide.** `profile.ts` y el CV dicen «Dirección de **Empleabilidad** y Alumni». Los casos y «Sobre mí» dicen 9 veces «Dirección de **Desarrollo Profesional** y Alumni» (que es también el título del sitio institucional). Usa el oficial en todas partes.
5. **El rol en Big Jack no coincide.** En la experiencia dice «Operaciones y **Sistemas**»; en la ficha del caso, «Operaciones y **Marketing** · único programador». La tarjeta dice «2025», pero el periodo fue nov 2025 – sep 2026.
6. **«Practicante» junto a «Lideré el producto, arquitectura y desarrollo completo».** Es cierto, pero se lee como inflado si no explicas el contexto. Dilo así: «practicante, único desarrollador del área, con revisión de TI y QA». Con ese contexto pasa de sospechoso a impresionante.
7. **Detalle de seguridad de sistemas institucionales en público.** Los casos de UWiener nombran funciones internas (`getSessionUser`, `companyAccessDenial`), banderas (`LOGIN_CONTRASENA`), rutas, el cifrado de credenciales emisoras y la cadena de contingencia para validar DNI. Para un reclutador técnico es impresionante. Para el equipo de TI de la universidad, o de tu próximo empleador, puede leerse como imprudencia. Confirma que la universidad aprobó publicar ese nivel de detalle. Si no, subirlo un nivel («la identidad se valida en el servidor en cada acción») y guardar el detalle para la entrevista.
8. **Un dato que parece error:** «asesorías 1 a 1… reservar cupos de 5 minutos» (`bolsa-de-trabajo-wiener.mdx`). ¿No serán 45 o 50?

---

## 4. Diseño visual y UX

### Lo que está muy bien (no lo toques)
- Sistema coherente: tipografía display fuerte, un solo acento cobalto, verde solo para resultados, mucho aire. Se ve profesional y nada «plantilla IA».
- **La cabecera de cada caso** («Antes / Qué construí / Resultado» con la cifra y su contexto, más la ficha con rol, duración, estado y enlace) es lo mejor del sitio. Es exactamente lo que un reclutador quiere leer.
- Métricas con contexto, «Proyecto privado · disponible en entrevista», datos simulados marcados, banner de consentimiento claro, WhatsApp marcado como «respuesta más rápida».
- Móvil: los botones ocupan todo el ancho y la jerarquía se mantiene.

### Problemas, de mayor a menor
| # | Dónde | Problema | Propuesta |
|---|---|---|---|
| 1 | Hero | Sin nombre, foto, etapa ni disponibilidad (ver §3.1). En escritorio sobra espacio a la derecha | Columna derecha con retrato y una línea de disponibilidad; bajo el H1, una frase con el logro principal |
| 2 | Navegación | El header no tiene «Sobre mí» ni «CV» (solo están en el footer). «Impacto» y «Trayectoria» son anclas de la home: desde otra página te devuelven a la home. En `/cv` se marca «Trayectoria» | Header: **Proyectos · Notas · Sobre mí · CV** + botón Contacto |
| 3 | Tarjetas de impacto | El prefijo `- * ` (`impact-cards.tsx:56`) parece un error de markdown que se coló | Quitarlo o cambiarlo por «Fuente:» visible |
| 4 | Tarjetas de impacto | La animación de conteo muestra cifras falsas mientras corre (vi «−19 %» y «−20 %» en capturas) | Empezar desde el valor final o animar solo la entrada, no el número |
| 5 | Encabezados | Etiqueta y título repiten la misma idea: «Impacto / Impacto medido», «Proyectos destacados / Proyectos con resultado». El menú dice «Trayectoria» y la sección «Experiencia». La etiqueta de Trayectoria es gris y las demás azules | Usar la etiqueta para numerar o contextualizar («01 · Resultados»), o quitarla. Un solo nombre por sección |
| 6 | Nombres de proyecto | Cada proyecto tiene dos nombres: tarjeta «Portal de Empleabilidad Todo-en-Uno» y caso «Una plataforma de empleabilidad propia para reemplazar tres de terceros»; tarjeta «Motor de Campañas Masivas con Baja Automática» y caso «Motor de difusión interna y campañas de 8 000 correos…» | Un nombre corto y fijo («Empleabilidad Wiener», «Big Jack RP», «LogINV») más una línea descriptiva |
| 7 | Tarjetas de proyectos (home) | 3 botones iguales «Leer artículo completo». En otras partes dice «Leer el caso» | «Ver caso →» y mismo verbo en todo el sitio. El enlace accesible debería incluir el nombre del proyecto |
| 8 | Riel de capítulos (derecha) | Solo se ve la etiqueta activa; las demás son rayas mudas. Choca con el borde a 1440 px y aporta poco | Quitarlo, o mostrar todas las etiquetas en pantallas ≥ 1280 px |
| 9 | Áreas táctiles | Íconos del header, «Contacto», «Arquitectura», el riel y los chips del footer miden 36 px (tu regla es ≥ 44 px) | Subir a 44 px el área clicable (el ícono puede seguir igual) |
| 10 | Footer | La marca dice «sjaquer» y el header «Sebastián Jaque» | Usar el nombre; dejar el handle como dato secundario |
| 11 | Sobre mí | Sin foto, mitad derecha vacía en escritorio. «Hoy… **lideré**» mezcla tiempos verbales | Retrato y un bloque «En pocas palabras» (rol, etapa, disponibilidad, idiomas). «Hoy lidero…» |
| 12 | /proyectos | «10 casos con resultado» incluye resultados cualitativos («Automática», «24/7»). El filtro «Datos / Medición 1» delata poca analítica si apuntas a Producto | «10 casos de estudio». Reclasificar NPS, OCDE y GA4 como Datos |

---

## 5. Redacción (mirada de reclutador)

### Diagnóstico con números
- **Frases largas:** los casos promedian **32 a 40 palabras por oración** (las notas, 27 a 34). En el caso principal, 18 de 53 oraciones pasan de 35 palabras. Para lectura en pantalla el objetivo es **≤ 20–22**.
- **358 fragmentos en negrita** entre casos y notas: cuando todo está en negrita, nada destaca.
- **La misma plantilla en 22 de 23 textos** («Qué podía salir mal después», «Qué aprendí»), más 10 construcciones «no es X, sino Y» y 62 rayas (—). Leído en serie suena uniforme y, en 2026, un reclutador lo asocia con texto generado por IA. Tu voz real aparece en los arranques de las notas (*«una doble sin cebolla…»*, «el Excel que manda») y ahí es donde mejor funcionas.
- **La aclaración «No cronometré…» aparece en unos 6 textos.** Es honesta, pero repetida suena a disculpa. Reemplázala por indicadores que sí tienes: volumen (1 200 correos, más de 300 ofertas, 119 productos, ~3 000 respuestas), errores evitados, adopción (usuarios, voluntarios, empresas).
- **Formato de cifras mezclado:** «8,000», «2,000», «1,200», «3,000» conviven con «8 000». Tu guía usa espacio fino: unifica.
- **Mucha jerga para el lector de Producto o RR. HH.:** Safe Links, HMAC-SHA256, ISR, CID, idempotente, staging. Está bien para el líder técnico, pero colócala en un bloque «Detalle técnico» o después del resultado, no antes.
- **Afirmaciones sin prueba en el resumen:** «Especializado en análisis de producto, descubrimiento y diseño de flujos de usuario». Hoy no hay ningún caso que muestre descubrimiento. Escribe ese caso o baja el tono («con foco en…»).

### Reescrituras de ejemplo

**Hero (debajo del H1):**
> Antes: «Diseño plataformas web y automatizaciones pensadas para usarse sin fricción — desde definir el flujo operativo hasta medir el resultado en producción.»
>
> Después: «Soy Sebastián Jaque, Product Engineer junior en Lima. Como practicante, construí el portal de empleabilidad de la U. Norbert Wiener, que reemplazó tres plataformas y está en producción desde octubre. Egreso en dic. 2026 · disponible desde enero, en Lima o remoto.»

**Experiencia (primer punto):**
> Antes: «Lideré el producto, arquitectura y desarrollo completo de Empleabilidad Wiener (bolsa laboral, creador de CV con IA, feria virtual, asesorías 1 a 1 y panel admin en Next.js, PostgreSQL, Supabase Auth con Entra ID, Docker y Playwright), unificando tres plataformas de terceros en una propia. En producción desde oct. 2026.»
>
> Después: «Único desarrollador del área: diseñé y construí Empleabilidad Wiener, que reemplazó 3 plataformas de terceros por una propia (bolsa laboral, CV con IA, feria virtual y asesorías). En producción desde oct. 2026 con [N] usuarios y [N] empresas. Stack: Next.js, PostgreSQL, Docker.»

**Resultado del caso principal:**
> Antes: «Hoy la Universidad Norbert Wiener opera sobre una única plataforma institucional propia en producción…, estrenada en vivo… Más allá de unificar tres herramientas dispersas… dejó resueltas la seguridad de datos sensibles…»
>
> Después: «Desde el 22 de octubre la universidad usa una plataforma en lugar de tres. En su primera feria: [N] estudiantes, [N] empresas, [N] postulaciones. TI la opera sin depender de mí: recibió el contenedor, las migraciones automáticas y más de 950 pruebas.»

---

## 6. Casos uno por uno

| Caso | Fuerza | Qué falta / cambiar |
|---|---|---|
| **Empleabilidad Wiener** | El mejor: escala, criterio legal (IA de riesgo alto apagada), operación por TI | **Ninguna métrica de uso** (está el TODO). Es el caso estrella y termina sin un número. Bajar el detalle de seguridad (§3.7). Revisar «cupos de 5 minutos». Cortarlo a unas 1 200 palabras |
| **Difusión / campañas** | Muy buen razonamiento de producto: plan inmutable, retiro de WhatsApp masivo, bajas recalculadas al enviar | Va en la home como «impacto» siendo piloto. Oraciones de unas 39 palabras en promedio. Quitar `LOGIN_CONTRASENA` y el detalle de cifrado |
| **Big Jack** | Historia clara y visual, decisiones bien explicadas (el precio lo calcula el ERP, no la carta) | Método del −35 %. Coherencia de rol y año. **Falta la historia del +15 % de margen por precios**: es tu mejor historia de negocio y no está contada en ningún lado |
| **Formularios / NPS** | ~3 000 respuestas y un tablero que se actualiza solo: evidencia de datos | Decir qué decisión tomó el área con esos datos |
| **Feria virtual** | Buena lección de producto (integrar en lugar de mantener dos sitios) | Resultado sin cifras: inscritos, empresas, asistentes |
| **Bot de convocatorias** | Muestra evolución de arquitectura | «24/7» no es un resultado: ofertas publicadas por semana, horas de digitación evitadas, tasa de rechazo |
| **Este portafolio** | Credibilidad: medido y auditado | El −59 % compara un build de Vite con Lighthouse (métodos distintos) y ~140 KB supera tu propio presupuesto de 100 KB. Aclararlo |
| **PrestaFacilito** | Buen criterio en la confirmación humana del OCR | Aclarar quién es el usuario (negocio familiar, cliente…). «Cartera personal de préstamos con interés» puede generar preguntas incómodas si no se enmarca |
| **LogINV** | Diseño para voluntarios: empatía de usuario real | Indicadores de adopción: conteos hechos, voluntarios activos |
| **Dearel** | — | Borrador: completarlo o retirar el −30 % (§3.3) |

---

## 7. Notas

**Fortalezas:** títulos concretos y con gancho («De "una doble sin cebolla" a un pedido que entra solo a cocina», «Un Excel que no se rompe…»). Arranques con escena real. La nota de GA4 (el bug de parámetros que se arrastran en el `dataLayer`) es oro para un rol de Producto o Analítica.

**Problemas:**
- **Reparto por pilar:** 7 «Construyendo», 3 «Pymes», 2 «Herramientas», **1 «Medición»**. Si apuntas a Producto, el pilar de medición y producto es el más flaco.
- **9 notas fechadas el 12 y 13 de oct. de 2026** (5 el mismo día): se lee como una carga en bloque. Mostrar solo mes y año, o espaciar las publicaciones futuras.
- **Datos enterrados:** en «Validé 1 200 correos», solo **530 eran válidos**: más de la mitad de la base estaba rota. Ese es el titular y hoy aparece al final.
- **Joyas escondidas que pesan más que lo que muestra la home:** ORDEV (optimización con solver CP-SAT: ¿para quién?), el clasificador OCDE (análisis de datos para acreditación) y la validación con V de Aiken (método de investigación). Para roles de análisis valen más que otro caso de Next.js.

**Notas que faltan para sostener el rol de Producto:**
1. «Cómo definí las métricas de éxito del portal antes de lanzarlo» (y qué mostraron en la feria).
2. «Subí el margen 15 % revisando costos unitarios en una hamburguesería».
3. «Dónde abandonan los estudiantes una postulación: lectura del embudo».
4. «Qué aprendí hablando con [N] egresados / empresas antes de diseñar».
5. «Un PRD de una página: así bajé un requerimiento de TI a tareas».

---

## 8. Qué faltó decir

- **Métricas de adopción del portal** (usuarios, empresas aprobadas, ofertas, postulaciones, feria). Es el dato que más falta en todo el sitio.
- **Proceso de producto:** con quién hablaste, cómo priorizaste, qué descartaste y por qué, con quién negociaste (TI, legal, QA). Es la evidencia que separa a un analista de producto de un desarrollador.
- **El +15 % de margen** en Big Jack y el **+40 % de leads** en Neon Led: dos resultados de negocio que solo viven como una línea del CV.
- **Una voz externa:** una cita de tu jefa o jefe en UWiener o del dueño de Big Jack («Sin Sebastián…»). Una sola referencia pesa más que tres párrafos.
- **Foto y disponibilidad concreta:** fecha de inicio, modalidad, jornada.
- **Versión en inglés** (al menos CV en PDF y un resumen), si apuntas a remoto.
- **Para qué no eres el indicado** (opcional, pero da credibilidad): «No busco roles de solo frontend visual».

---

## 9. Plan priorizado

**Semana 1 (incoherencias y primera pantalla, poco esfuerzo):**
- [ ] Hero: nombre, rol principal, frase de logro, disponibilidad y retrato.
- [ ] Decidir el rol principal (Product Engineer vs Analista de Producto) y alinear `profile.role`, título SEO, hero y CV.
- [ ] «Impacto medido» → «Resultados»; quitar `- * `; arreglar el conteo animado.
- [ ] Retirar el −30 % de Dearel de la FAQ de «resultados medidos» (o completar el caso).
- [ ] Unificar el nombre de la Dirección, el rol en Big Jack y el año de la tarjeta.
- [ ] Header: Proyectos · Notas · Sobre mí · CV · Contacto. Footer con tu nombre.
- [ ] Revisar «cupos de 5 minutos». Unificar el formato de cifras.

**Semana 2 (contenido que convierte):**
- [ ] Métricas de uso del portal en el caso principal y en la home.
- [ ] Reescribir los resultados de los 3 casos destacados con el patrón «cifra → base → qué decisión permitió».
- [ ] Bajar el detalle de seguridad institucional de los casos de UWiener.
- [ ] Recortar oraciones a ≤ 22 palabras y la negrita a 1 o 2 por sección en los 3 casos destacados.

**Semana 3 (evidencia de producto):**
- [ ] Caso o nota del +15 % de margen (análisis de costos).
- [ ] Nota sobre métricas de éxito o embudo del portal.
- [ ] Llevar a la home una pieza de datos (OCDE o NPS) en lugar de un tercer caso de ingeniería.
- [ ] Testimonio de una persona con quien trabajaste.

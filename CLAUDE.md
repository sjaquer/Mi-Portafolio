# CLAUDE.md — sjaquer-web

Portafolio de Sebastián Jaque (Product Engineer · Automatización de procesos · Experiencia de usuario). Next.js App Router + TypeScript + Tailwind v4 + MDX. Despliegue en Netlify / Vercel.

## Lee antes de trabajar
- `docs/02-PRD.md` — qué se construye y criterios de aceptación.
- `docs/03-DESIGN.md` — tokens, componentes, reglas visuales. **Fuente de verdad visual.**
- `docs/04-TECH-SEO-MEDICION.md` — arquitectura, SEO, presupuesto de rendimiento, eventos de medición.
- `docs/05-PLAN-IMPLEMENTACION.md` — fase actual y tareas.
- `docs/06-CONTENIDO.md` — voz y textos.
- `docs/07-PROYECTOS.md` — qué proyectos se publican, cómo y con qué reglas de privacidad.

## Reglas
1. **Fuente única:** todo dato del perfil (cargos, fechas, certificaciones, métricas) vive en `content/profile.ts` o en los MDX de `content/`. Nunca escribirlo a mano en componentes.
2. **Honestidad y rol de Producto:** Posicionamiento principal: **Product Engineer (Junior)** que simplifica procesos y crea apps de productividad, con foco en la experiencia de usuario; **Analista de Producto** y automatización/transformación digital como encaje secundario (decisión del 7 dic 2026, ver `docs/11-AUDITORIA-UX-RECLUTADOR.md`). Cargos tal como en el CV; certificaciones con nombre y emisor reales; ninguna métrica sin contexto (qué, cuánto, base, periodo). Cero jerga inflada de marketing.
3. **Diseño:** solo tokens de `tokens.css` / `@theme`. Nada de colores, tamaños o espacios fuera de la escala. Un solo botón `primary` visible por pantalla. Vidrio técnico controlado (`.glass-surface`) permitido exclusivamente en superficies flotantes de navegación/chrome (header flotante, menú móvil, banner de consentimiento) con contraste AA y respaldo opaco; halos radiales suaves de luz ambiental en `oklab` permitidos en Hero/bandas clave junto a flujo cromático lento en el acento del H1 del Hero (respetando `prefers-reduced-motion` y `forced-colors`); sin neón ni WebGL.
4. **Rendimiento:** Server Components por defecto; `"use client"` solo para interacción. Respetar el presupuesto (LCP < 2 s, JS home < 100 KB, CLS < 0,05).
5. **Accesibilidad:** WCAG 2.2 AA; un `h1` por página; foco visible; área táctil ≥ 44 px; `alt` en imágenes.
6. **Medición:** todo botón lleva `data-cta`; los eventos se envían solo con `track()` de `lib/analytics.ts` (tipado). Nunca datos personales a GA4.
7. **Privacidad:** capturas y ejemplos con datos simulados. Nada de datos reales de Norbert Wiener ni de clientes.
8. **Idioma:** interfaz y contenido en español (es-PE). Nombres de eventos GA4 en inglés, `snake_case`.

## Comandos
- `pnpm dev` · `pnpm build` · `pnpm lint` · `pnpm lhci` (Lighthouse CI)

## Antes de dar algo por terminado
Build sin errores, lint limpio, Lighthouse ≥ 95 en la página tocada, revisión con teclado, y si hay eventos nuevos: verificados en GTM Preview.

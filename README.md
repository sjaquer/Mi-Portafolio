# sjaquer-web

Portafolio de **Sebastián Jaque**, en `sjaquer.is-a.dev`. Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + MDX, desplegado en Vercel.

## Empezar

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `pnpm build` · `pnpm start` | Build de producción y servidor |
| `pnpm check` | Lint + TypeScript + formato |
| `pnpm lhci` | Lighthouse CI con los umbrales de `docs/04` |
| `pnpm cv` | CV público (PDF y Word) desde `content/profile.ts` |
| `pnpm cv:privado` | Copia con objetivo laboral en `privado/cv/` (fuera de git) |
| `pnpm brand` | Favicon e íconos desde `scripts/brand/fuentes/` |

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Datos del perfil (fuente única) | `content/profile.ts` → web, `/cv`, `/llms.txt`, `/resume.txt`, JSON-LD |
| ¿Mostrar que busco empleo? | `openToWork` en `content/profile.ts` |
| Casos y notas | `content/casos/` · `content/notas/` (formato: `docs/06`) |
| Diseño | `app/tokens.css` · `docs/03-DESIGN.md` · `components/` |
| Correos del formulario | `lib/email/templates.ts` · vista previa: `/dev/correos?tipo=confirmacion` o `notificacion` |
| Imágenes de marca | `public/brand/` (íconos, vistas previas, cabeceras de correo) |
| Medición | `lib/analytics.ts` · `components/analytics/` · `docs/gtm/` |
| Legales | `content/legal/` |
| Variables de entorno | `.env.example` |

## Documentación

| Archivo | Responde a |
|---|---|
| `CLAUDE.md` | Reglas del repo |
| `docs/02-PRD.md` | Qué se construye y para quién |
| `docs/03-DESIGN.md` | Marca y sistema de diseño |
| `docs/04-TECH-SEO-MEDICION.md` | Stack, SEO, rendimiento y medición |
| `docs/05-PIEZAS-FLOW.md` | Cómo se producen las piezas en Google Flow |
| `docs/06-CONTENIDO.md` | Formato de casos y notas |
| `docs/07-PROYECTOS.md` | Qué proyectos se publican y con qué reglas |
| `docs/08-CIFRAS.md` | Origen de cada cifra publicada |
| `docs/decisiones.md` | Decisiones con dato y fecha de revisión |

## Pendiente

- Verificar `RESEND_API_KEY` y `CONTACT_FROM_EMAIL` en producción y enviar un correo de prueba (`/dev/correos?enviar=1`).
- Pedir indexación en Search Console de `/`, `/sobre-mi`, `/cv` y `/contacto` tras desplegar.
- Probar en un celular real (Android o iOS).

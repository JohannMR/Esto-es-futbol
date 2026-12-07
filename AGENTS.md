<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Normas Inquebrantables — Esto es fútbol

- **Identidad:** **"Esto es fútbol"** con el isotipo geométrico **"M"** (`<BrandLogo />` y `app/icon.svg`). Prohibido usar nombres heredados (`ESTADIO XI`, `El fútbol del futuro`, `ÓRBITA`, `NEXUS ARENA`).
- **Paleta oficial:**
  - Negro carbón: `#050811`
  - Azul eléctrico: `#0047FF`
  - Celeste neón: `#00D4FF`
  - Blanco puro: `#FFFFFF`
  - Verde césped de estadio: `#0B3B24` / `#136137` / `#16A34A`
- **Arquitectura técnica:**
  - Next.js con `output: 'export'` e `images: { unoptimized: true }` (100% compatible con Capacitor APK).
  - Puerto de desarrollo: `6001` (`next dev -p 6001`).
  - **CSS Modules / CSS puro** con variables CSS (prohibido Tailwind CSS).
- **Estándar visual:** Cero siluetas genéricas ni imágenes rotas; toda foto debe tener degradado de contraste inferior (`linear-gradient(to top, rgba(5,8,17,0.95) 0%, rgba(5,8,17,0.55) 45%, transparent 100%)`) y verificación real.

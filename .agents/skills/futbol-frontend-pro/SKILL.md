---
name: futbol-frontend-pro
description: Guía especializada para diseñar componentes deportivos interactivos en 3D, microinteracciones a 60fps con GSAP y CSS Modules, y verificación automática con npm run build para "Esto es fútbol".
---

# Futbol Frontend Pro

Skill de diseño e ingeniería para **Esto es fútbol**.

## Principios Visuales
- **Paleta oficial:** Negro carbón (`#050811`), Azul eléctrico (`#0047FF`), Celeste neón (`#00D4FF`), Blanco puro (`#FFFFFF`) y Verde césped de estadio (`#0B3B24` / `#136137` / `#16A34A`).
- **Tipografía:** `Oxanium` para títulos y dorsales broadcast, `Inter` para lectura, `JetBrains Mono` para telemetría y estadísticas.
- **Movimiento a 60fps:** Animar únicamente propiedades compuestas (`transform`, `opacity`, `clip-path`). Usar `perspective: 1200px` y `transform-style: preserve-3d` para tarjetas giratorias 3D (`rotateY(180deg)`).
- **Legibilidad sobre fotografía:** Toda foto de jugador debe usar `object-fit: cover`, `object-position: top center` y un degradado oscuro inferior (`linear-gradient(to top, rgba(5,8,17,0.95) 0%, rgba(5,8,17,0.55) 45%, transparent 100%)`).

## Arquitectura y Verificación
- **CSS Modules / CSS puro:** Prohibido Tailwind CSS. Usar variables CSS globales en `app/globals.css`.
- **Exportación estática (Capacitor APK-Ready):** Mantener `output: 'export'` e `images: { unoptimized: true }` en `next.config.mjs`.
- **Verificación obligatoria:** Ejecutar `npm run build` tras cada cambio estructural para confirmar 0 errores de TypeScript, CSS y prerenderizado estático.

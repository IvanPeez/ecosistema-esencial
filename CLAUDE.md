# Ecosistema Esencial — Landing (Distribuciones Timaran)

Lineamientos completos en **PROJECT_BRIEF.md**. Los recursos fuente están en `_recursos/` (no se publican tal cual; se copian y procesan a `src/assets`).

## Stack
Astro 7 (estático) · GSAP + ScrollTrigger · Lenis · CSS con custom properties (`src/styles/tokens.css`) · TypeScript · astro:assets.

## Comandos
- `npm run dev`: servidor local
- `npm run build`: build estático en `dist/`
- `npm run preview`: previsualizar el build

## Setup inicial (fase 1)
```bash
npm create astro@latest . -- --template minimal --typescript strict --no-git
npm i gsap lenis
npx skills add emilkowalski/skills
npx skills add pbakaus/impeccable
npx skills add Leonxlnx/taste-skill --skill "design-taste-frontend"
npx skills add blader/humanizer
npx modern-web-guidance@latest install
npx -y skills add guillaumemeyer/watermarks-remover --skill remove-ai-marks --agent claude-code
```
remove-ai-marks requiere que el servicio de watermarks-remover esté corriendo (`docker compose up -d` o `make serve` en su repo) antes de usarlo.

## Reglas
- Usar **solo los tokens** del brief (color, tipografía, espaciado). Nada de colores ni tamaños hardcodeados.
- **Mobile-first:** la mayoría del tráfico llega desde el celular. Usar `100svh` en las portadas y nunca tablas anchas en móvil.
- Animar solo `transform`, `opacity` y `clip-path`. En móvil, el blur del velo se hace con crossfade de una imagen ya desenfocada.
- Respetar `prefers-reduced-motion`: sin pin ni scrub y sin Lenis.
- **Imágenes en alta calidad:** partir de los originales de `_recursos`, nunca del PDF optimizado. Usar AVIF/WebP con calidad 90 (productos con alpha a 92) y responsive hasta 3200px.
- Contenido fijo en `src/data/lineas.ts`, tomado de `_recursos/contenido/textos-cartilla.md`. No inventar precios ni porcentajes.
- Acento dorado `--color-accent` en menos del 5% de la pantalla: CTA, cifras clave y contador.
- CTA: WhatsApp `https://wa.me/573021174571` con `text` prellenado según la línea.
- Antes de cerrar cada sección:
  - Emil (motion).
  - Impeccable (jerarquía y layout).
  - Taste (dirección visual).
- Todo copy visible pasa por **Humanizer**.
- Consultar **Modern Web Guidance** antes de usar APIs CSS/JS modernas (scroll-driven animations, View Transitions, etc.).
- Correr **remove-ai-marks** sobre copy e imágenes antes del deploy.
- Tipografía única: **Clash Grotesk** (`_recursos/fuentes`, convertir a WOFF2 y servirla local con `font-display: swap`). No tiene itálicas: el énfasis se hace por peso.

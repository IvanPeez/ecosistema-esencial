# Ecosistema Esencial — Brief del proyecto

## 1. Resumen
- **Qué es:** una landing de una sola página que presenta la cartilla *Ecosistema Esencial* de Distribuciones Timaran. Muestra las 6 líneas de producto con su colección, referencias, fórmula, envases y costos de producción.
- **Objetivo:** que el visitante **pida una cotización por WhatsApp**.
- **Público:** emprendedores y marcas que fabrican productos aromáticos (hogar, textil, mascotas, cuidado corporal) y buscan insumos rentables. **Entran principalmente desde el celular** (diseño mobile-first).
- **CTA principal:** "Cotizar" → `https://wa.me/573021174571?text=…`. El mensaje llega prellenado con la línea que el visitante está viendo.

## 2. Alcance y funcionalidades
- Contenido **fijo**: sin CMS, formularios, catálogo ni login.
- **Una sola página** que se recorre con scroll. Está dividida en 6 capítulos, uno por línea:
  - Cada capítulo **empieza con una portada (hero)**.
  - Al hacer scroll, **la portada se vuelve opaca** con desenfoque, velo oscuro y grano. Así se ve en el moodboard `_recursos/referencias/moodboard-portada-velo-*.png`.
  - El contenido de la línea **se revela encima** de la portada ya opaca.
- **Cambio entre líneas:** una animación de transición a pantalla completa (ver §7).
- **Navegación por capítulos:** índice fijo con miniaturas y contador `01 / 06`, al estilo de Ray-Ban, con anclas a cada línea.
- **Integraciones:**
  - WhatsApp con un enlace por línea.
  - Instagram.
  - Correo con `mailto`.
  - Analítica ligera [supuesto: Vercel Analytics o Plausible].
- **Hosting y dominio:** se define al final [supuesto: Vercel; build estático].

### Datos de contacto (fuente: timaran.co)
- WhatsApp principal: **+57 302 117 4571** (`wa.me/573021174571`)
- Teléfonos: (+57) 302 1174571 · 300 7625437 · 300 6585835
- Correo: distribucionestimaran7@gmail.com
- Dirección: Cra. 5 # 36A-36 B/ Las Delicias — Cali, Colombia
- Instagram: https://www.instagram.com/distribuciones_timaran
- Firma: "Distribuciones Timaran · Insumos para perfumería fina"

### Recursos copiados (`_recursos/`, fuente; NO se publica tal cual)
| Carpeta | Contenido |
|---|---|
| `portada/` | `ECOSISTEMA ESENCIAL PORTADA.psd` y `.jpg` (3483×1960). `capas/` trae cada capa del PSD en PNG: fondo con la cala, los textos "Ecosistema" y "Esencial", la descripción, el logo y "CONSUME MÁS ESENCIA" |
| `logo/` | `logo-timaran-blanco.png` |
| `fuentes/` | Clash Grotesk en 6 pesos (la del PSD de portada), tipografía única de la landing |
| `cartilla/` | PDF optimizado de 32 páginas. `imagenes-originales/` trae las imágenes de las págs. 1–20 extraídas **a resolución completa** (PNG con transparencia donde la había). `paginas-referencia/` trae renders de cada página para ubicar la composición; ojo: p01–p20 salen con una tipografía serif de reemplazo (la cartilla usa otra sans); la landing usa Clash Grotesk |
| `contenido/textos-cartilla.md` | Todo el texto de las 32 páginas, por página |
| `linea-1-difusores/` | Renders de los difusores rattan (bamboo, manzanela, sexy christmas, spelove, ultraman) |
| `linea-2-humidificador/` | Escenarios y renders de esencias para humidificador |
| `linea-3-textil/` | `LINEA TEXTIL.png` y las imágenes de las págs. 13–17 en `cartilla/imagenes-originales/` |
| `linea-4-mascotas/` | 5 renders de perfumes para mascotas |
| `linea-5-splash/` | Fotos cálidas (portada, colección, gamas, envases, fondos) y el HTML de las diapositivas como referencia de contenido |
| `linea-6-crema/` | Fotos (portada, colección, mantequilla, mimosa, fondos, catálogo) y el HTML de las diapositivas |
| `referencias/` | Moodboard del velo con grano (2 imágenes del usuario) |

**Mapa de páginas de la cartilla por línea:**

| Págs. | Línea |
|---|---|
| 1 | Portada |
| 2–5 | Difusores |
| 6–12 | Humidificador |
| 13–17 | Textil |
| 18–21 | Mascotas |
| 22–27 | Splash |
| 28–32 | Crema |

## 3. Stack técnico
| Tecnología | Uso | Por qué |
|---|---|---|
| **Astro 7** (estático) | Base del sitio | Landing de una página, cero JS por defecto y buen LCP en móvil |
| **GSAP + ScrollTrigger** | Pin de portadas, scrub del velo, reveals y transiciones entre líneas | Control fino del scroll inmersivo |
| **Lenis** | Smooth scroll sincronizado con ScrollTrigger | Scroll premium y consistente en todos los dispositivos |
| **CSS con custom properties** (sin Tailwind) | Tokens de diseño | Pocos componentes muy art-directed; los tokens van en un solo `tokens.css` |
| **TypeScript** | Scripts de animación y datos | Seguridad en `lineas.ts` (contenido) |
| **astro:assets `<Picture>`** | AVIF + WebP responsivos | Alta calidad con peso controlado (ver §8) |
| **Vercel** [supuesto] | Hosting | Deploy estático gratuito; se decide al final |

## 4. Lineamientos visuales
Concepto: **"la esencia detrás del velo"**. Se basa en la portada de la cala con grano y en el moodboard: un sujeto luminoso desenfocado sobre negro, grano de película, retícula de líneas finas y metadatos pequeños en las esquinas. Es premium y moderno, en la misma línea gráfica de la cartilla, con **acento dorado**.

### Paleta
| Token | Hex | Uso |
|---|---|---|
| `--color-bg` | `#0A0A0A` | Fondo general (negro de la cartilla) |
| `--color-bg-2` | `#141414` | Paneles, tarjetas de contenido |
| `--color-fg` | `#F2F0EB` | Texto principal (blanco cálido, no puro) |
| `--color-muted` | `#8C8A85` | Texto secundario, metadatos |
| `--color-line` | `rgba(242,240,235,.16)` | Retícula y separadores de 1px |
| `--color-accent` | `#C9A961` | **Dorado**: CTA, cifras clave (%, precios), contador de capítulo, subrayado activo |
| `--color-accent-2` | `#E6D3A3` | Dorado claro para hover y brillos |
| `--gradient-gold` | `linear-gradient(90deg, transparent, #C9A961 40%, #E6D3A3)` | Filetes bajo títulos. Replica la línea degradada del PSD, ahora en dorado |
| `--veil` | `rgba(10,10,10,.72)` | Velo de opacidad sobre las portadas |

Reglas de color:
- El color de cada línea **lo ponen solo sus fotos**: cálido en Splash y Crema, verdes y arena en Difusores, etc.
- La interfaz siempre es negra, blanca cálida y dorada.
- El dorado se usa en menos del 5% de la pantalla.

### Tipografía (archivos en `_recursos/fuentes`, servir como WOFF2 locales)
**Familia única: Clash Grotesk** (la del PSD de portada). Pesos disponibles: Extralight 200, Light 300, Regular 400, Medium 500, Semibold 600 y Bold 700. No tiene itálicas.

| Rol | Fuente | Detalle |
|---|---|---|
| Hero "Ecosistema Esencial" | **Clash Grotesk** Regular 400 | Igual que el PSD, tracking -0.04em |
| Display de títulos de línea | **Clash Grotesk** Light 300 / Regular 400 | Tracking -0.03em, interlineado 0.9 |
| Cuerpo | Clash Grotesk Regular 400 | 16–18px en móvil, interlineado 1.5 |
| Metadatos y etiquetas | Clash Grotesk Medium 500 en mayúsculas | Tracking 0.24em y 11–12px (como "CONSUME MÁS ESENCIA"). [supuesto] Opcional para datos técnicos: IBM Plex Mono para los corchetes `[01]`, `[FÓRMULA]`, como en el moodboard 2 |
| Cifras doradas (%, precios) | Clash Grotesk Extralight 200 / Light 300 | `font-variant-numeric: tabular-nums` |

- El énfasis se hace por peso (Light ↔ Semibold), no con itálicas, porque la familia no las tiene.
- **Licencia:** Clash Grotesk es gratuita para uso comercial y web (Fontshare, Free Font License).
- Escala fluida:
  - `--fs-hero: clamp(3.5rem, 14vw, 13rem)`
  - `--fs-h1: clamp(3rem, 11vw, 10rem)`
  - `--fs-h2: clamp(2rem, 6vw, 4.5rem)`
  - `--fs-h3: clamp(1.25rem, 2.6vw, 2rem)`
  - `--fs-body: clamp(1rem, 1.1vw, 1.125rem)`
  - `--fs-meta: .75rem`
  - `--fs-num: clamp(4rem, 12vw, 9rem)` para porcentajes y precios en dorado

### Espaciado y grid
- Escala de espaciado: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 y 192 px (`--space-1…11`).
- Columnas:
  - Móvil: 4 columnas, margen de 20px.
  - Tablet: 8 columnas, margen de 32px.
  - Desktop: 12 columnas, margen de 48px, `max-width` de 1680px para el contenido. Las portadas siempre ocupan todo el ancho.
- Breakpoints: 640, 1024 y 1440.
- **Retícula visible:** líneas de 1px (`--color-line`), una vertical y una horizontal en la portada, con una cruz en la intersección como en el moodboard 1. Metadatos en las 4 esquinas de cada portada:
  - Arriba a la izquierda: logo.
  - Arriba a la derecha: `©2026`.
  - Abajo: `LÍNEA 02 — HUMIDIFICADOR` · `CONSUME MÁS ESENCIA` · `COTIZAR ↗`.
- Usar `100svh` en las portadas para que la barra del navegador móvil no las corte.

### Tono visual
- **Sí:** premium, moderno, silencioso, editorial, mucho negro, fotografía protagonista, grano sutil (`opacity: .08`, SVG feTurbulence o PNG en mosaico).
- **No:** colores planos saturados en la interfaz, glassmorphism recargado, emojis, gradientes de colores, sombras duras, íconos de stock, más de un acento, textos genéricos de "IA".

## 5. Referencias
| URL | Qué se toma |
|---|---|
| ray-ban.com / discover-meta-ray-ban-display | Cada sección se trata como un **hero a pantalla completa** con el medio fijo (sticky) mientras los bloques de texto suben por encima, abajo a la izquierda, con un fundido. Hero de unos 150vh con video. **Índice de capítulos fijo con miniatura + nombre** (In-lens display / Capabilities…). Cierre con galería de usos y una **ficha técnica en grid** (etiqueta en mayúsculas + valor) |
| doemedia.com/cymbiotika | Secciones numeradas (`01 Brand … 06 Next`) y contadores `01 / 06`. **Cifras grandes con pie pequeño**. Titulares que mezclan romana e *itálica* en la palabra clave. Marquee de cifras y carrusel horizontal arrastrable |
| vonder.ai | **Hero con el texto detrás del sujeto:** fondo + sujeto recortado (PNG o WebP transparente) en una capa superior, y el titular gigante en medio. Usa secuencias de frames en scroll |
| Moodboard 1 (`referencias/moodboard-portada-velo-1.png`) | Sujeto desenfocado y luminoso, retícula con cruz, metadatos en las esquinas, titular en mayúsculas sans grande abajo a la derecha |
| Moodboard 2 (`referencias/moodboard-portada-velo-2.webp`) | Velo con grano fuerte, luz lateral desenfocada, etiquetas entre corchetes, tabla clave → valor alineada |

No se copian textos, assets ni marcas de las referencias: solo patrones.

## 6. Estructura del sitio (una página)
0. **Intro — Ecosistema Esencial** (hero estilo Vonder)
   - Capas: fondo negro → "Ecosistema" → **cala recortada** → "Esencial". El texto queda detrás y delante de la flor.
   - Descripción del PSD, "CONSUME MÁS ESENCIA", logo y CTA "Cotizar".
   - El scroll abre el índice de las 6 líneas: tarjetas con miniatura, número y nombre.
1. **Línea 01 · Difusores (Diffuser)**: págs. 2–5.
2. **Línea 02 · Humidificador**: págs. 6–12.
3. **Línea 03 · Textil**: págs. 13–17.
4. **Línea 04 · Mascotas (Pets)**: págs. 18–21.
5. **Línea 05 · Splash corporal**: págs. 22–27.
6. **Línea 06 · Crema corporal (Body Butter)**: págs. 28–32.
7. **Cierre / Contacto**: titular "Consume más esencia", gran CTA dorado a WhatsApp, datos de contacto, Instagram, dirección y pie legal.

**Plantilla de cada capítulo de línea** (componente `<LineChapter>` alimentado por `src/data/lineas.ts`):

| # | Bloque | Objetivo |
|---|---|---|
| a | **Portada**: foto a pantalla completa, nombre gigante, etiqueta `LÍNEA 0X`, descripción corta | Impacto y contexto |
| b | **Velo**: la portada se opaca (blur + velo + grano) y queda fija como fondo | Transición al contenido |
| c | **La colección**: texto + 2–3 cifras grandes en dorado | Qué es y por qué vende |
| d | **Referencias / fragancias**: carrusel horizontal de productos (PNG transparente) con nombre, "inspirado en" y notas | Mostrar el producto |
| e | **Preparación / fórmula**: % gigantes en dorado + pasos numerados | Facilidad de producción |
| f | **Envases**: 1–2 presentaciones | Opciones |
| g | **Costos**: ficha técnica en grid (insumo → valor), total destacado. En móvil son tarjetas apiladas, nunca una tabla ancha | Rentabilidad |
| h | **CTA**: "Cotizar línea X" → WhatsApp con texto prellenado | Conversión |

Las líneas tienen distinto número de bloques. Se omiten los que no aplican; el contenido sale de `_recursos/contenido/textos-cartilla.md`.

## 7. Animaciones (nivel: inmersivo)
| Momento | Efecto | Técnica |
|---|---|---|
| Carga | Cortina negra → el logo aparece → la cala aparece desde el blur (`filter: blur(40px) → 0`, opacity) y las palabras entran por líneas con máscara | GSAP timeline, máximo 1.8 s, saltable |
| Hero intro | **Parallax de capas**: el texto se mueve más lento que la cala y la cala escala 1 → 1.08 | ScrollTrigger scrub |
| **Portada de cada línea** | Pin de 100svh. Con el scroll, la foto pasa a `scale 1.0 → 1.12`, `blur 0 → 24px`, el velo de opacity 0 → .72 y el grano de 0 → .12. El título sube y se desvanece | ScrollTrigger `pin` + `scrub: true`. Blur sobre la capa de imagen; en móvil, un **segundo `<img>` ya desenfocado** con crossfade, porque animar `filter` es caro |
| Contenido sobre el velo | Los bloques suben (y 40 → 0, opacity) en stagger y las cifras doradas cuentan de 0 al valor | `ScrollTrigger.batch`, contador con `gsap.to` sobre un objeto |
| Referencias | Carrusel horizontal pinneado (scroll vertical → desplazamiento horizontal) en desktop; scroll-snap nativo en móvil | ScrollTrigger + `containerAnimation` |
| **Cambio de línea** | **Wipe con clip-path**: la portada de la siguiente línea entra desde abajo con `clip-path: inset(100% 0 0 0) → inset(0)`. Al mismo tiempo, el contador `0X / 06` gira como un odómetro y el nombre de la línea pasa por un rótulo central | ScrollTrigger timeline en el límite entre capítulos |
| Índice de capítulos | Se fija al pasar la intro y resalta la línea activa con un subrayado dorado | ScrollTrigger `onToggle` |
| CTA | Hover/tap: un relleno dorado sube y la flecha se desplaza | CSS (transform) |

- Solo se animan `transform`, `opacity` y `clip-path`. El blur va limitado a una capa y se reemplaza por crossfade en móvil.
- Con `prefers-reduced-motion`: sin pin ni scrub. Las portadas se muestran estáticas con el velo ya aplicado, las transiciones son cortes con fundido de 200 ms y Lenis queda desactivado.

## 8. Rendimiento, calidad de imagen y accesibilidad
- **Calidad de imagen (pedido explícito: "mucha calidad, no tan comprimidas"):**
  - Usar siempre los originales de `_recursos`, que son PNG o JPG sin recomprimir, **nunca** las imágenes del PDF optimizado.
  - `<Picture formats={['avif','webp']} quality={90}>` con `widths=[750, 1080, 1600, 2400, 3200]` y `sizes="100vw"` en las portadas.
  - Los productos recortados van en **WebP con alpha, calidad 92**.
  - No subir imágenes por encima de su tamaño original.
- La portada intro es el LCP: `fetchpriority="high"`, preload y una variante de 1600px para móvil.
- **Art direction en móvil:** las portadas son 16:9 y en móvil se usa `object-position` por línea. Donde el sujeto se pierda, crear un recorte vertical 9:16 [supuesto: se generan en la fase 3].
- **Recorte de la cala:** separar la cala del fondo negro (máscara por luminancia o remove-bg) para el hero estilo Vonder → `cala-recorte.webp` con alpha.
- Objetivos:
  - LCP < 2.5 s en 4G.
  - CLS < 0.05.
  - JS < 120 KB gzip.
  - Lazy-load de todo lo que esté fuera de la intro.
- Accesibilidad:
  - Contraste AA: el texto sobre fotos siempre lleva velo o gradiente.
  - Las cifras doradas sobre negro superan AA.
  - `alt` descriptivo en los productos y `alt=""` en los fondos decorativos.
  - Foco visible en dorado y navegación por teclado del índice.
  - `lang="es-CO"`.

## 9. Plan de construcción por fases
1. **Setup:**
   - Proyecto Astro, GSAP, Lenis y las skills.
   - `tokens.css`, fuentes en WOFF2 locales y grano global.
   - `src/data/lineas.ts`, con los textos de `textos-cartilla.md` estructurados por línea.
2. **Layout base:**
   - Retícula, metadatos de esquina e índice de capítulos.
   - Componente `<LineChapter>` estático en mobile-first.
   - Botón CTA de WhatsApp con texto por línea.
3. **Imágenes:**
   - Preparar los assets finales en `src/assets/lineas/0X-*`.
   - Hacer el recorte de la cala, las variantes 9:16 para móvil y las versiones desenfocadas para el crossfade.
4. **Secciones:** intro, las 6 líneas y el cierre, con todo el contenido real.
5. **Animaciones:** Lenis + ScrollTrigger:
   - Velo de portada.
   - Reveals.
   - Contadores.
   - Carrusel.
   - Wipe entre líneas.
   - Odómetro.
   - `prefers-reduced-motion`.
6. **QA:**
   - Pruebas en iPhone y Android reales.
   - Lighthouse móvil.
   - Revisión con Impeccable y Taste, copy por Humanizer y remove-ai-marks.
7. **Deploy:** definir el hosting y el dominio, y configurar OG image y favicon.

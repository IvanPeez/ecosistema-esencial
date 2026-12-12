// Prepara los assets finales de imagen a partir de los ORIGINALES de _recursos
// (nunca del PDF optimizado). Salida: src/assets/… ; Astro genera después las
// variantes AVIF/WebP (calidad 90, alpha 92) y los anchos responsivos.
//
// Intermedios: JPEG q97 con croma 4:4:4 (visualmente sin pérdida y ~10× más
// livianos que los PNG fuente) y PNG para lo que lleva transparencia.
// Nunca se escala hacia arriba.
//
// Uso: node scripts/prepare-images.mjs            (omite lo ya generado)
//      node scripts/prepare-images.mjs --force    (regenera todo)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, '_recursos');
const OUT = path.join(ROOT, 'src', 'assets');
const FORCE = process.argv.includes('--force');

const JPG = { quality: 97, chromaSubsampling: '4:4:4', mozjpeg: true };
const BLUR_W = { desktop: 1600, movil: 900 };
// blur CSS 24px a ~1440px de ancho ≈ sigma 24 a 1600px; móvil 375px css → ~sigma 18 a 900px
const BLUR_SIGMA = { desktop: 24, movil: 18 };

const r = (...p) => path.join(SRC, ...p);
const co = (f) => r('cartilla', 'imagenes-originales', f);
const l2 = (f) => r('linea-2-humidificador', f);

/** Portada: fuente 16:9 + fuente o recorte vertical 9:16 para móvil. */
const lineas = [
  {
    dir: '01-difusores',
    portada: co('p04_0_2752x1536.png'),
    movil: { from: co('p04_0_2752x1536.png'), x: 0.56 },
    refs: {
      bambu: r('linea-1-difusores', 'bamboo rattan 2.png'),
      manzanela: r('linea-1-difusores', 'manzanela.png'),
      'sexy-christmas': r('linea-1-difusores', 'serxy christmas rattan.png'),
      spelove: r('linea-1-difusores', 'spelove rattan.png'),
      ultraman: r('linea-1-difusores', 'ultraman rattan 2.png'),
    },
  },
  {
    dir: '02-humidificador',
    portada: co('p05_0_2752x1536.png'),
    movil: { from: co('p05_0_2752x1536.png'), x: 0.44 },
    refs: {
      'king-aura-hd': l2('SCANDAL.png'),
      'urban-ranger-hd': l2('santal 33.png'),
      'karalhy-hd': l2('KARPOS.png'),
      'sapporo-hd': l2('ISSEY MIYAKE.png'),
      'new-extravagance-hd': l2('IL KAKUNO.png'),
      'rome-legend-hd': l2('BORN IN ROMA VALENTINO.png'),
      'vibrant-evening-hd': l2('9PM REBEL.png'),
      'pink-dune-hd': l2('yara.png'),
    },
  },
  {
    dir: '03-textil',
    portada: co('p13_0_2752x1536.png'),
    movil: { from: co('p13_0_2752x1536.png'), x: 0.6 },
    refs: {
      'agua-de-linos': l2('AGUA DE LINOS ESCENARIO.png'),
      'grennish-soft': l2('GREENNISH SOFT ESCENARIO.png'),
      'te-verde': l2('TE VERDE ESCENARIO.png'),
      'perdura-manzana': l2('PERDURA MANZANA.png'),
    },
  },
  {
    dir: '04-mascotas',
    portada: co('p17_0_1672x941.jpg'),
    movil: { from: co('p17_0_1672x941.jpg'), x: 0.8 },
    // Ojo: los nombres de archivo no coinciden con la etiqueta del frasco.
    // "PANTUVE.png" es Brookie (perro) y "PANTUVE2.png" es Pantuve (gato).
    refs: {
      pantuve: r('linea-4-mascotas', 'PERFUMES PARA MASCOTAS PANTUVE2.png'),
      casper: r('linea-4-mascotas', 'PERFUMES PARA MASCOTAS CASPER NEOPET2.png'),
      'dreamy-pik': r('linea-4-mascotas', 'PERFUMES PARA MASCOTAS DREAMY PIK NEO.png'),
      'flor-de-algodon': r('linea-4-mascotas', 'PERFUMES PARA MASCOTAS FLOR DE ALGODON.png'),
      brookie: r('linea-4-mascotas', 'PERFUMES PARA MASCOTAS PANTUVE.png'),
    },
  },
  {
    dir: '05-splash',
    portada: r('linea-5-splash', '01-portada-hero.png'),
    movil: { from: r('linea-5-splash', '02-la-coleccion-v2.png'), x: 0.42 },
    extra: {
      gamas: r('linea-5-splash', '03-las-gamas-v2.png'),
    },
    envases: {
      'pink-rosca': r('linea-5-splash', '04-pink-rosca.png'),
      'ibiza-premium': r('linea-5-splash', '05-ibiza-premium.png'),
    },
  },
  {
    dir: '06-crema',
    portada: r('linea-6-crema', '01-portada-hero.png'),
    movil: { from: r('linea-6-crema', '02-la-coleccion.png'), x: 0.55 },
    envases: {
      mantequilla: r('linea-6-crema', '03-mantequilla.png'),
      mimosa: r('linea-6-crema', '04-mimosa.png'),
    },
  },
];

// ── utilidades ──────────────────────────────────────────────────────────
const log = (...a) => console.log(...a);
const exists = (p) => !FORCE && fs.existsSync(p);
const ensure = (p) => fs.mkdirSync(path.dirname(p), { recursive: true });

async function toJpg(src, out, pipe = (s) => s) {
  if (exists(out)) return log('  =', path.relative(ROOT, out));
  ensure(out);
  await pipe(sharp(src).rotate()).flatten({ background: '#0a0a0a' }).jpeg(JPG).toFile(out);
  const m = await sharp(out).metadata();
  log('  +', path.relative(ROOT, out), `${m.width}x${m.height}`);
}

/** Recorte vertical 9:16 a resolución completa (sin escalar), centrado en x. */
async function crop916(src, x, out) {
  const m = await sharp(src).metadata();
  let w = Math.round((m.height * 9) / 16);
  let h = m.height;
  if (w > m.width) {
    w = m.width;
    h = Math.round((m.width * 16) / 9);
  }
  const left = Math.max(0, Math.min(m.width - w, Math.round(m.width * x - w / 2)));
  const top = Math.max(0, Math.round((m.height - h) / 2));
  await toJpg(src, out, (s) => s.extract({ left, top, width: w, height: h }));
}

async function blurred(src, out, width, sigma) {
  await toJpg(src, out, (s) => s.resize({ width, withoutEnlargement: true }).blur(sigma));
}

/** Cala recortada: alpha por luminancia sobre el fondo negro del PSD. */
async function calaRecorte() {
  const src = r('portada', 'capas', '00-Relleno-generativo.png');
  const out = path.join(OUT, 'intro', 'cala-recorte.png');
  const outBlur = path.join(OUT, 'intro', 'cala-recorte-blur.png');
  if (exists(out)) {
    log('  =', path.relative(ROOT, out));
  } else {
    await buildCala(src, out);
  }
  // Versión ya desenfocada (con alpha) para la entrada: crossfade en vez de
  // animar filter: blur(). Equivale a blur(40px) a 1440px de ancho; como está
  // desenfocada, 800px de ancho alcanzan (se escala sin perder nada).
  if (exists(outBlur)) return log('  =', path.relative(ROOT, outBlur));
  await sharp(out).resize({ width: 800 }).blur(20).png({ compressionLevel: 9 }).toFile(outBlur);
  log('  +', path.relative(ROOT, outBlur));
}

async function buildCala(src, out) {
  ensure(out);

  const { data, info } = await sharp(src).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  // Máscara: luminancia suavizada (quita el grano) con rampa lineal 12→110.
  // Lineal + des-mezcla contra negro: el borde difuso queda claro y translúcido
  // (sin halo oscuro al pasar sobre el texto blanco del hero).
  const lum = await sharp(src).removeAlpha().greyscale().blur(1.5).raw().toBuffer();
  const lo = 12;
  const hi = 110;
  const rgba = Buffer.alloc(info.width * info.height * 4);
  let minX = info.width, minY = info.height, maxX = 0, maxY = 0;
  for (let i = 0, p = 0; i < lum.length; i++, p += 4) {
    const t = Math.min(1, Math.max(0, (lum[i] - lo) / (hi - lo)));
    const a = Math.round(255 * t);
    // Des-premultiplica contra negro para que los bordes no queden grises.
    const k = a > 0 ? 255 / a : 0;
    rgba[p] = Math.min(255, data[i * 3] * k);
    rgba[p + 1] = Math.min(255, data[i * 3 + 1] * k);
    rgba[p + 2] = Math.min(255, data[i * 3 + 2] * k);
    rgba[p + 3] = a;
    if (a > 8) {
      const x = i % info.width, y = (i / info.width) | 0;
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
  }
  // Se conserva el lienzo completo (3483×1960) para que la cala quede alineada
  // con el fondo y el texto del PSD; solo se informa la caja útil.
  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile(out);
  log('  +', path.relative(ROOT, out), `${info.width}x${info.height}`, `caja ${minX},${minY}–${maxX},${maxY}`);
}

// ── ejecución ───────────────────────────────────────────────────────────
log('Intro');
await calaRecorte();

for (const l of lineas) {
  log(l.dir);
  const base = path.join(OUT, 'lineas', l.dir);
  const portada = path.join(base, 'portada.jpg');
  const movil = path.join(base, 'portada-movil.jpg');
  await toJpg(l.portada, portada);
  await crop916(l.movil.from, l.movil.x, movil);
  await blurred(portada, path.join(base, 'portada-blur.jpg'), BLUR_W.desktop, BLUR_SIGMA.desktop);
  await blurred(movil, path.join(base, 'portada-movil-blur.jpg'), BLUR_W.movil, BLUR_SIGMA.movil);
  for (const [slug, src] of Object.entries(l.refs ?? {})) await toJpg(src, path.join(base, 'refs', `${slug}.jpg`));
  for (const [slug, src] of Object.entries(l.envases ?? {})) await toJpg(src, path.join(base, 'envases', `${slug}.jpg`));
  for (const [slug, src] of Object.entries(l.extra ?? {})) await toJpg(src, path.join(base, `${slug}.jpg`));
}

// Logo (PNG con alpha, se sirve tal cual por astro:assets)
const logoOut = path.join(OUT, 'marca', 'logo-timaran-blanco.png');
if (!exists(logoOut)) {
  ensure(logoOut);
  fs.copyFileSync(r('logo', 'logo-timaran-blanco.png'), logoOut);
  log('  +', path.relative(ROOT, logoOut));
}
log('Listo.');

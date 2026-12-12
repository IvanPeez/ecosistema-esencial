// Assets finales de imagen (generados con `npm run images` desde _recursos).
// src/assets/lineas/0X-<id>/
//   portada.jpg · portada-movil.jpg (9:16) · portada-blur.jpg · portada-movil-blur.jpg
//   refs/<slug>.jpg · envases/<slug>.jpg · gamas.jpg
import type { ImageMetadata } from 'astro';

type Glob = Record<string, ImageMetadata>;
const all = import.meta.glob<ImageMetadata>('../assets/lineas/*/**/*.{jpg,png}', {
  eager: true,
  import: 'default',
}) as Glob;

import calaRecorte from '../assets/intro/cala-recorte.png';
import calaRecorteBlur from '../assets/intro/cala-recorte-blur.png';
import logo from '../assets/marca/logo-timaran-blanco.png';

export const logoTimaran = logo;

export const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Busca un asset por id de línea ("difusores") y ruta relativa a su carpeta. */
function find(lineaId: string, rel: string): ImageMetadata | undefined {
  const key = Object.keys(all).find((k) => {
    const m = k.match(/\/lineas\/\d\d-([^/]+)\/(.+)$/);
    return m && m[1] === lineaId && m[2] === rel;
  });
  return key ? all[key] : undefined;
}
function must(lineaId: string, rel: string): ImageMetadata {
  const img = find(lineaId, rel);
  if (!img) throw new Error(`Falta la imagen ${lineaId}/${rel}. Corre \`npm run images\`.`);
  return img;
}

export interface Portada {
  src: ImageMetadata; // 16:9
  movil: ImageMetadata; // 9:16 (art direction en pantallas verticales)
  blur: ImageMetadata; // ya desenfocada, para el crossfade del velo (fase 5)
  movilBlur: ImageMetadata;
  /** object-position de la foto 16:9 cuando se recorta (tablet vertical). */
  pos: string;
}

const pos: Record<string, string> = {
  difusores: '56% 50%',
  humidificador: '44% 50%',
  textil: '58% 50%',
  mascotas: '80% 50%',
  splash: '50% 50%',
  crema: '58% 50%',
};

export function portada(lineaId: string): Portada {
  return {
    src: must(lineaId, 'portada.jpg'),
    movil: must(lineaId, 'portada-movil.jpg'),
    blur: must(lineaId, 'portada-blur.jpg'),
    movilBlur: must(lineaId, 'portada-movil-blur.jpg'),
    pos: pos[lineaId] ?? '50% 50%',
  };
}

// La intro es solo la cala recortada sobre el negro de la página (el recorte se
// des-mezcló contra negro, así que se ve igual que la foto). Eso permite el
// parallax de la cala sin que asome la flor de una foto de fondo.
export const intro = {
  cala: calaRecorte,
  /** Ya desenfocada, para la entrada (crossfade, sin animar filter). */
  calaBlur: calaRecorteBlur,
  pos: '58% 50%',
  /** En vertical la flor ocupa más que el ancho: se corre a la derecha para
   *  que "Ecosistema" (detrás) quede legible y la flor la roce, como en el PSD. */
  posMovil: '40% 50%',
};

/** Foto de una referencia por su nombre ("King Aura HD" → refs/king-aura-hd.jpg). */
export const refImagen = (lineaId: string, nombre: string) => find(lineaId, `refs/${slug(nombre)}.jpg`);

/** Foto de un envase: el archivo cuyo slug empieza el nombre ("Pink Rosca + válvula" → pink-rosca). */
export function envaseImagen(lineaId: string, nombre: string): ImageMetadata | undefined {
  const s = slug(nombre);
  const key = Object.keys(all).find((k) => {
    const m = k.match(/\/lineas\/\d\d-([^/]+)\/envases\/([^/]+)\.jpg$/);
    return m && m[1] === lineaId && s.startsWith(m[2]!);
  });
  return key ? all[key] : undefined;
}

export const extraImagen = (lineaId: string, nombre: string) => find(lineaId, `${nombre}.jpg`);

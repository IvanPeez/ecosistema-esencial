// Compila la landing y la deja lista para servirse dentro de otra web, en cualquier carpeta.
// TimaranWeb la publica en /ecosistema/ (Vercel) y en /TimaranWeb/ecosistema/ (GitHub Pages): con
// una base fija una de las dos quedaría sin imágenes, así que las rutas absolutas del build pasan a
// ser relativas a la página y el resultado se copia al destino.
// Uso: npm run exportar -- [destino]   (por defecto ../WEBTIMARAN/TimaranWeb/public/ecosistema)

import { execSync } from 'node:child_process';
import { readFile, writeFile, readdir, rm, cp } from 'node:fs/promises';
import { join } from 'node:path';

const destino = process.argv[2] ?? '../WEBTIMARAN/TimaranWeb/public/ecosistema';
const DIST = 'dist';
const ASTRO = join(DIST, '_astro');
// Lo que la página pide por ruta absoluta: scripts e imágenes, fuentes, la textura y los iconos.
const RUTAS = '(_astro|fonts|grain\\.svg|logodt\\.svg)';

execSync('npx astro build', { stdio: 'inherit' });

// index.html está en la raíz de la carpeta: "/_astro/…" pasa a "./_astro/…" en atributos (="),
// en los srcset (", "), en JSON (&quot;) y en el CSS que va inline (url(/fonts/…)).
const paginaRuta = join(DIST, 'index.html');
const pagina = (await readFile(paginaRuta, 'utf8'))
	.replace(new RegExp(`(="|, |&quot;)/${RUTAS}`, 'g'), '$1./$2')
	.replace(new RegExp(`url\\((['"]?)/${RUTAS}`, 'g'), 'url($1./$2');
await writeFile(paginaRuta, pagina);

// Las hojas de estilo que no van inline están en _astro/: url(/fonts/…) pasa a url(../fonts/…).
const archivos = (await readdir(ASTRO)).map((f) => join(ASTRO, f));
for (const css of archivos.filter((f) => f.endsWith('.css'))) {
	const texto = (await readFile(css, 'utf8')).replace(new RegExp(`url\\((['"]?)/${RUTAS}`, 'g'), 'url($1../$2');
	await writeFile(css, texto);
}

// Ninguna ruta absoluta a los archivos de la página debe sobrevivir.
const absoluta = new RegExp(`["'(,\\s;]/${RUTAS}`);
for (const f of [paginaRuta, ...archivos.filter((a) => /\.(css|js)$/.test(a))]) {
	const resto = (await readFile(f, 'utf8')).match(absoluta);
	if (resto) throw new Error(`Queda una ruta absoluta en ${f}: …${resto[0]}…`);
}

await rm(destino, { recursive: true, force: true });
await cp(DIST, destino, { recursive: true });
console.log(`✓ Landing exportada a ${destino} con rutas relativas (sírvela en una URL que acabe en /).`);

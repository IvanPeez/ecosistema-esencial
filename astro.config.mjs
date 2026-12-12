// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  build: {
    // El CSS (~30 KB) va inline: sin una petición que bloquee el primer pintado
    inlineStylesheets: 'always',
  },
});

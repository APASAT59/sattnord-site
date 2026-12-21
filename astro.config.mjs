// @ts-check
import { defineConfig } from 'astro/config';

// Site publié sur GitHub Pages : https://apasat59.github.io/sattnord/
// Si un nom de domaine personnalisé est ajouté plus tard, mettre site = 'https://mondomaine.fr' et base = '/'.
export default defineConfig({
  site: 'https://apasat59.github.io',
  base: '/sattnord',
  trailingSlash: 'always',
});

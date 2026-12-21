// @ts-check
import { defineConfig } from 'astro/config';

// Site publié sur GitHub Pages : https://sattnord.github.io/ (dépôt sattnord/sattnord.github.io)
// Si un nom de domaine personnalisé est ajouté plus tard, remplacer site par 'https://mondomaine.fr'.
export default defineConfig({
  site: 'https://sattnord.github.io',
  base: '/',
  trailingSlash: 'always',
});

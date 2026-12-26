import { satteri } from '@astrojs/markdown-satteri'
import { defineConfig } from 'astro/config'

// SITE est l'adresse complète du site, sous-dossier compris. GitHub Pages la donne (.github/workflows/pages.yml).
// Sans elle, le site se construit pour la racine d'un domaine.
const adresse = process.env.SITE ? new URL(process.env.SITE) : null

export default defineConfig({
  site: adresse?.origin,
  base: adresse?.pathname,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  // La ponctuation est réglée dans src/donnees/docs.ts : la version automatique abîmerait les options « --exemple ».
  markdown: { syntaxHighlight: false, processor: satteri({ features: { smartPunctuation: false } }) }
})

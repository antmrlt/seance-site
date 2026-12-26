import { satteri } from '@astrojs/markdown-satteri'
import { defineConfig } from 'astro/config'

// L'adresse du site n'est pas encore choisie. Une fois connue : SITE=https://… npm run build.
// Elle sert aux liens entre langues et à l'image de partage.
export default defineConfig({
  site: process.env.SITE || undefined,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  // La ponctuation est réglée dans src/donnees/docs.ts : la version automatique abîmerait les options « --exemple ».
  markdown: { syntaxHighlight: false, processor: satteri({ features: { smartPunctuation: false } }) }
})

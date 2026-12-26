// Vérifie le site construit : liens internes, ancres, fichiers, et mêmes sections dans les deux langues.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/(\w:)/, '$1')
const pages = readdirSync(DIST, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.html'))
const lire = (f) => readFileSync(join(DIST, f), 'utf8')
const ancres = Object.fromEntries(pages.map((f) => [f, [...lire(f).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])]))
const erreurs = []

for (const page of pages) {
  const doubles = ancres[page].filter((a, i, t) => t.indexOf(a) !== i)
  if (doubles.length) erreurs.push(`${page} : ancres en double : ${doubles.join(', ')}`)
  for (const [, lien] of lire(page).matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(lien)) continue
    const [chemin, ancre] = lien.split('#')
    const cible = !chemin ? page : chemin.endsWith('/') ? `${chemin.slice(1)}index.html` : chemin.slice(1)
    if (!existsSync(join(DIST, cible))) erreurs.push(`${page} : ${lien} n'existe pas`)
    else if (ancre && !ancres[cible]?.includes(ancre)) erreurs.push(`${page} : l'ancre ${lien} n'existe pas`)
  }
}

const sections = (l) => readdirSync(new URL(`../src/content/docs/${l}/`, import.meta.url)).sort()
const [en, fr] = ['en', 'fr'].map(sections)
for (const f of new Set([...en, ...fr])) if (!en.includes(f) || !fr.includes(f)) erreurs.push(`Documentation : ${f} manque dans une langue`)

console.log(erreurs.length ? erreurs.join('\n') : `${pages.length} pages et ${en.length} sections vérifiées, rien à signaler.`)
process.exitCode = erreurs.length ? 1 : 0

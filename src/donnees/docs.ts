import { getCollection } from 'astro:content'
import type { Langue } from '../textes'

export interface Section {
  ancre: string
  titre: string
  html: string
}
export interface Groupe {
  nom: string
  sections: Section[]
}

/** Apostrophes courbes, et espaces insécables devant la ponctuation double du français. */
const ponctuer = (t: string) =>
  t
    .replace(/'|&#39;|&#x27;/g, '’')
    .replace(/« /g, '«\u00a0')
    .replace(/ ([»:;?!])/g, '\u00a0$1')

/** Règle le texte, jamais le code ni les balises. */
const typographie = (html: string) =>
  html
    .split(/(<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>|<[^>]+>)/)
    .map((bout, i) => (i % 2 ? bout : ponctuer(bout)))
    .join('')

/** Sur téléphone un tableau devient une liste : chaque case y garde le nom de sa colonne. */
const nommerCases = (html: string) =>
  html.replace(/<table>[\s\S]*?<\/table>/g, (table) => {
    const noms = [...table.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1]!.replace(/<[^>]+>|"/g, ''))
    let i = 0
    return table
      .replace('<table>', `<table class="colonnes-${noms.length}">`)
      .replace(/<th(?=[\s>])/g, '<th scope="col"')
      .replace(/<td/g, () => `<td data-colonne="${noms[i++ % noms.length]}"`)
  })

const preparer = (html: string) =>
  nommerCases(typographie(html))
    // « Avec Docker » revient dans plusieurs sections : seules les sections portent une ancre.
    .replace(/<(h[3-6]) id="[^"]*"/g, '<$1')
    // Un bloc trop large défile : il doit aussi défiler au clavier.
    .replace(/<pre[^>]*>/g, '<pre tabindex="0">')

export async function lireDocs(langue: Langue): Promise<Groupe[]> {
  const pages = (await getCollection('docs', (p) => p.id.startsWith(`${langue}/`))).sort((a, b) => a.id.localeCompare(b.id))
  const groupes: Groupe[] = []
  for (const p of pages) {
    if (groupes.at(-1)?.nom !== p.data.group) groupes.push({ nom: p.data.group, sections: [] })
    groupes.at(-1)!.sections.push({
      ancre: p.id.replace(/^\w+\/\d+-/, ''),
      titre: ponctuer(p.data.title),
      html: preparer(p.rendered?.html ?? '')
    })
  }
  return groupes
}

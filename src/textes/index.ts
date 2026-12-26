import en from './en'
import fr from './fr'

export type Langue = 'en' | 'fr'
export type Textes = typeof fr
export const textes: Record<Langue, Textes> = { en, fr }

export const DEPOT = 'https://github.com/antmrlt/seance'
export const COMMANDES = {
  linux: ['git clone https://github.com/antmrlt/seance.git && bash seance/installation/installer.sh'],
  windows: ['git clone https://github.com/antmrlt/seance.git', 'seance\\installation\\installer.cmd']
}

/** L'anglais est à la racine, le français sous /fr/. */
export const adresse = (langue: Langue, page: 'accueil' | 'docs') => `/${langue === 'fr' ? 'fr/' : ''}${page === 'docs' ? 'docs/' : ''}`

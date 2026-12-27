// Les éléments de l'accueil montent ou descendent à leur propre vitesse pendant le défilement.
// Chacun retrouve sa vraie place quand il est au centre de la fenêtre (ou au plus près, en haut et en bas de page).
// Les icônes et la ligne du trajet ne bougent pas : elles doivent rester reliées.

/** Sélecteur, vitesse sur grand écran, vitesse quand tout est empilé. Positif : plus vite que la page ; négatif : plus lentement. */
const VITESSES: [string, number, number][] = [
  ['.haut h1', 0.18, 0.1],
  ['.haut .promesse', 0.1, 0.06],
  ['.haut .commande', 0.05, 0.03],
  ['.demo', 0.06, 0],
  ['.programmes > :first-child', 0.09, 0.04],
  ['.programmes > :last-child', 0.15, 0.06],
  ['#trajet .intro', 0.12, 0.06],
  ['#trajet .texte', 0.14, 0.05],
  ['#trajet .exemple', -0.14, 0.07],
  ['.question', 0.12, 0.05],
  ['#installer h2', 0.08, 0.05],
  ['#installer .commande', 0.14, 0.08],
  ['footer .mot', 0.5, 0.5]
]

const calme = matchMedia('(prefers-reduced-motion: reduce)')
const empile = matchMedia('(max-width: 860px)')
const elements = VITESSES.flatMap(([selecteur, large, etroit]) =>
  [...document.querySelectorAll<HTMLElement>(selecteur)].map((e) => ({ e, large, etroit, repos: 0, decalage: 0 }))
)

function placer() {
  for (const x of elements) {
    const vitesse = calme.matches ? 0 : empile.matches ? x.etroit : x.large
    const distance = Math.min(innerHeight, Math.max(-innerHeight, x.repos - scrollY))
    const d = Math.round(distance * vitesse * 10) / 10
    if (d === x.decalage) continue
    x.decalage = d
    x.e.style.translate = d ? `0 ${d}px` : ''
  }
}
function mesurer() {
  const fin = document.documentElement.scrollHeight - innerHeight
  for (const x of elements) {
    const { top, height } = x.e.getBoundingClientRect()
    // Le défilement auquel l'élément est à sa place.
    x.repos = Math.min(fin, Math.max(0, top - x.decalage + scrollY + height / 2 - innerHeight / 2))
  }
  placer()
}
for (const { e } of elements) e.style.willChange = 'translate'
addEventListener('scroll', placer, { passive: true })
addEventListener('resize', mesurer)
calme.addEventListener('change', placer)
// Une image ou une police qui arrive peut décaler la page.
new ResizeObserver(mesurer).observe(document.body)
mesurer()

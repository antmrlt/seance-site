// La ligne du trajet se remplit au rythme du défilement, et se vide en remontant.
// Une étape s'allume quand la ligne qui y mène est pleine.
const FRONT = 0.72 // hauteur du remplissage dans la fenêtre
const calme = matchMedia('(prefers-reduced-motion: reduce)')
const etapes = [...document.querySelectorAll<HTMLElement>('[data-etape]')].map((etape) => ({
  etape,
  icone: etape.querySelector<HTMLElement>('.icone')!,
  traces: [...etape.querySelectorAll<HTMLElement>('.trace')]
}))

let prevu = false
function remplir() {
  prevu = false
  const front = calme.matches ? Infinity : innerHeight * FRONT
  // Toutes les mesures d'abord, les écritures ensuite.
  const parts = etapes.map(({ icone, traces }) => {
    // Un seul des deux tracés est affiché, selon la largeur.
    const trace = traces.map((t) => t.getBoundingClientRect()).find((r) => r.height > 0)
    if (!trace) return front >= icone.getBoundingClientRect().top ? 1 : 0
    return Math.min(1, Math.max(0, (front - trace.top) / trace.height))
  })
  etapes.forEach(({ etape }, i) => {
    etape.style.setProperty('--plein', String(parts[i]))
    etape.classList.toggle('attend', parts[i] < 1)
  })
}
function prevoir() {
  if (prevu) return
  prevu = true
  requestAnimationFrame(remplir)
}
addEventListener('scroll', prevoir, { passive: true })
addEventListener('resize', prevoir)
calme.addEventListener('change', prevoir)
// Une image ou une police qui arrive peut décaler la page.
new ResizeObserver(prevoir).observe(document.body)
remplir()

// Le tracé du trajet se remplit au rythme du défilement, et se vide en remontant.
// Une étape s'allume quand le tracé atteint son icône ; l'image de fin, quand tout est rempli.
const FRONT = 0.62 // hauteur du remplissage dans la fenêtre
const calme = matchMedia('(prefers-reduced-motion: reduce)')
// Les tracés en S sur grand écran, la ligne droite sur téléphone : ceux qui sont cachés ont une hauteur nulle.
const traces = [...document.querySelectorAll<HTMLElement>('[data-trace]')]
const fin = document.querySelector<HTMLElement>('[data-fin]')!
const etapes = [...document.querySelectorAll<HTMLElement>('[data-etape]')].map((etape) => ({
  etape,
  icone: etape.querySelector<HTMLElement>('.icone')!
}))

// La lueur : sa place en travers du tracé, là où la courbe passe à la hauteur remplie (l'ambre descend toujours), et la pente de la ligne.
function lueur(trace: HTMLElement, plein: number) {
  const courbe = trace.querySelector('path')
  if (!courbe) return { x: 50, angle: 0 }
  const longueur = courbe.getTotalLength()
  let [haut, bas] = [0, longueur]
  for (let i = 0; i < 12; i++) {
    const milieu = (haut + bas) / 2
    if (courbe.getPointAtLength(milieu).y < plein * 100) haut = milieu
    else bas = milieu
  }
  // La pente se prend sur un bout de courbe, pour que la lueur tourne sans à-coups. Le dessin est étiré : on repasse en pixels.
  const p = courbe.getPointAtLength(Math.max(0, bas - 12))
  const q = courbe.getPointAtLength(Math.min(longueur, bas + 4))
  const angle = -Math.atan2((q.x - p.x) * trace.clientWidth, (q.y - p.y) * trace.clientHeight)
  return { x: courbe.getPointAtLength(bas).x, angle }
}

let prevu = false
function remplir() {
  prevu = false
  const front = calme.matches ? Infinity : innerHeight * FRONT
  // Toutes les mesures d'abord, les écritures ensuite.
  const pleins = traces.map((trace) => {
    const { top, height } = trace.getBoundingClientRect()
    return height ? Math.min(1, Math.max(0, (front - top) / height)) : -1 // caché
  })
  const actif = pleins.findLastIndex((p) => p > 0)
  const attend = etapes.map(({ icone }, i) => i > 0 && icone.getBoundingClientRect().top > front)
  traces.forEach((trace, i) => {
    trace.style.setProperty('--plein', String(Math.abs(pleins[i])))
    trace.classList.toggle('actif', i === actif)
    if (i !== actif) return
    const { x, angle } = lueur(trace, pleins[i])
    trace.style.setProperty('--x', `${x}%`)
    trace.style.setProperty('--angle', `${angle}rad`)
  })
  etapes.forEach(({ etape }, i) => etape.classList.toggle('attend', attend[i]))
  fin.classList.toggle('attend', pleins.some((p) => p >= 0 && p < 1))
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

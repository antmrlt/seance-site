// Défilement amorti à la molette, qui se cale sur la démo puis sur chaque étape du trajet.
// Un seul ressort fait tout : un cran ou un calage ne fait que déplacer sa cible, la vitesse ne saute jamais.
// Le clavier, la barre et les ancres gardent le défilement du navigateur ; au doigt, le calage est en CSS (Accueil.astro).
const PORTEE = 0.35 // distance maximale du point visé, en hauteurs de fenêtre
const PAUSE = 120 // ms sans mouvement avant de se caler
const MOLETTE = 10 // raideur du ressort à la molette : plus bas, plus d'inertie
const CALAGE = 5.5 // raideur du ressort pendant le calage : plus bas, plus doux
const JEU = 15 // px : la fin de course d'un pavé tactile ne fait pas passer au point suivant

if (matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)').matches) {
  const demo = document.querySelector<HTMLElement>('.demo')!
  const icones = [...document.querySelectorAll<HTMLElement>('[data-etape] .icone')]
  let y = scrollY
  let pose = y // dernière position posée par le ressort
  let vitesse = 0 // px par seconde
  let cible = y
  let raideur = MOLETTE
  let image = 0
  let avant = 0
  let calage = 0 // début du calage en cours, 0 sinon
  let attente = 0

  const centre = (e: HTMLElement) => {
    const { top, height } = e.getBoundingClientRect()
    return Math.round(top + scrollY + height / 2 - innerHeight / 2)
  }
  const points = () => {
    // La démo entière si elle tient dans la fenêtre, sinon son écran seul.
    const ecran = [...demo.querySelectorAll<HTMLElement>('.ecran')].find((e) => e.offsetHeight > 0)
    return [0, centre(ecran && demo.offsetHeight > innerHeight ? ecran : demo), ...icones.map(centre)]
  }
  const borner = (v: number) => Math.min(document.documentElement.scrollHeight - innerHeight, Math.max(0, v))

  function arreter() {
    cancelAnimationFrame(image)
    clearTimeout(attente)
    image = vitesse = calage = 0
    y = cible = scrollY
  }
  function avancer(t: number) {
    // La page a bougé sans nous (ancre, clavier, barre) : on lui laisse la main.
    if (Math.abs(scrollY - pose) > 2) return arreter()
    const dt = Math.min(0.05, Math.max(0, (t - avant) / 1000))
    avant = t
    // Ressort à amortissement critique, solution exacte : pas de rebond, même si une image manque.
    const ecart = y - cible
    const pente = vitesse + raideur * ecart
    const reste = Math.exp(-raideur * dt)
    y = cible + (ecart + pente * dt) * reste
    vitesse = (vitesse - raideur * pente * dt) * reste
    const fini = Math.abs(y - cible) < 0.3 && Math.abs(vitesse) < 5
    if (fini) y = cible
    scrollTo({ top: y, behavior: 'instant' })
    pose = scrollY
    if (!fini) image = requestAnimationFrame(avancer)
    else image = vitesse = calage = 0
  }
  function lancer() {
    if (image) return
    avant = performance.now()
    pose = scrollY
    image = requestAnimationFrame(avancer)
  }
  function caler(sens: number) {
    const tous = points()
    // Toujours le prochain point dans le sens du geste, jamais en arrière.
    const point = sens > 0 ? tous.find((p) => p > cible - JEU) : tous.findLast((p) => p < cible + JEU)
    if (point === undefined || Math.abs(point - cible) > innerHeight * PORTEE) return
    cible = borner(point)
    // Assez raide pour ne pas dépasser le point à la vitesse en cours.
    raideur = Math.min(MOLETTE, Math.max(CALAGE, Math.abs(vitesse) / Math.max(1, Math.abs(cible - y))))
    calage = performance.now()
    lancer()
  }

  addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.shiftKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return
      e.preventDefault()
      const delta = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1)
      // Fin de course du pavé tactile pendant le calage : il continue.
      if (calage && Math.abs(delta) < JEU && delta * (cible - y) >= 0 && performance.now() - calage < 700) return
      if (!image) y = cible = scrollY
      // Un cran pendant le calage repart de là où la page allait s'arrêter, pas du point visé.
      if (calage) cible = y + vitesse / MOLETTE
      calage = 0
      raideur = MOLETTE
      cible = borner(cible + delta)
      lancer()
      clearTimeout(attente)
      attente = window.setTimeout(caler, PAUSE, Math.sign(delta))
    },
    { passive: false }
  )
}

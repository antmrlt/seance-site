// Défilement amorti à la molette et vers les ancres, qui se cale sur la démo puis sur chaque étape du trajet.
// Au doigt, le défilement du téléphone est gardé : le calage y est fait en CSS (Accueil.astro).
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const PAUSE = 140 // ms sans mouvement avant de se caler
const PORTEE = 0.8 // distance maximale du point visé, en hauteurs de fenêtre
const JEU = 15 // px : la fin de course d'un pavé tactile ne fait pas passer au point suivant

if (matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)').matches) {
  const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 })
  const demo = document.querySelector<HTMLElement>('.demo')!
  const icones = [...document.querySelectorAll<HTMLElement>('[data-etape] .icone')]

  const centre = (e: HTMLElement) => {
    const { top, height } = e.getBoundingClientRect()
    return Math.round(top + scrollY + height / 2 - innerHeight / 2)
  }
  const points = () => {
    // La démo entière si elle tient dans la fenêtre, sinon son écran seul.
    const ecran = [...demo.querySelectorAll<HTMLElement>('.ecran')].find((e) => e.offsetHeight > 0)
    return [0, centre(ecran && demo.offsetHeight > innerHeight ? ecran : demo), ...icones.map(centre)]
  }

  let attente = 0
  lenis.on('virtual-scroll', ({ deltaY, event }) => {
    if (!deltaY || event.type.startsWith('touch') || (event as WheelEvent).ctrlKey) return
    clearTimeout(attente)
    attente = window.setTimeout(() => {
      const vise = lenis.targetScroll
      // Toujours le prochain point dans le sens du geste, jamais en arrière.
      const point = deltaY > 0 ? points().find((p) => p > vise - JEU) : points().findLast((p) => p < vise + JEU)
      if (point === undefined || Math.abs(point - vise) > innerHeight * PORTEE) return
      lenis.scrollTo(point, { duration: 0.9, easing: (t) => 1 - (1 - t) ** 3, programmatic: false })
    }, PAUSE)
  })
}

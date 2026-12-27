// La mise au point : un élément de l'accueil arrive flou par le bas de la fenêtre, puis devient net.
// Il redevient flou s'il repart par le bas, jamais par le haut. Les styles sont dans base.css (.point, .flou).
// Les étapes du trajet ont la leur, au rythme de la ligne (Etape.astro).
const BORD = 0.12 // part du bas de la fenêtre où l'élément reste flou

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const oeil = new IntersectionObserver(
    (entrees) => {
      for (const { target, isIntersecting, boundingClientRect } of entrees)
        target.classList.toggle('flou', !isIntersecting && boundingClientRect.top > 0)
    },
    { rootMargin: `0px 0px -${BORD * 100}% 0px` }
  )
  for (const e of document.querySelectorAll<HTMLElement>('.demo, .programmes p, .programmes li, #trajet .intro, .question, #installer h2, #installer .commande')) {
    // Les logos d'une même ligne se règlent l'un après l'autre.
    if (e.matches('li')) e.style.transitionDelay = `${[...e.parentElement!.children].indexOf(e) * 70}ms`
    e.classList.add('point')
    if (e.getBoundingClientRect().top > innerHeight * (1 - BORD)) e.classList.add('flou')
    oeil.observe(e)
  }
}

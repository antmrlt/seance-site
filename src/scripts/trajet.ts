// Les étapes du trajet s'affichent au défilement, dans l'ordre, une seule fois.
const etapes = [...document.querySelectorAll<HTMLElement>('[data-etape]')]

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const oeil = new IntersectionObserver(
    (entrees) => {
      for (const { target, isIntersecting, boundingClientRect } of entrees) {
        if (!isIntersecting && boundingClientRect.top >= 0) {
          target.classList.add('attend')
          continue
        }
        // Arrivée directe plus bas dans la page : les étapes sautées s'affichent aussi.
        for (const e of etapes.slice(0, etapes.indexOf(target as HTMLElement) + 1)) {
          e.classList.remove('attend')
          oeil.unobserve(e)
        }
      }
    },
    { threshold: 0.4 }
  )
  etapes.forEach((e) => oeil.observe(e))
}

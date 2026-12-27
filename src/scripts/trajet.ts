// Les étapes du trajet s'affichent en descendant, et se défont en remontant.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // La zone observée s'étend sans fin vers le haut : seul compte le passage du bas de la fenêtre,
  // même si un saut dans la page enjambe plusieurs étapes.
  const oeil = new IntersectionObserver(
    (entrees) => {
      for (const { target, isIntersecting } of entrees) target.classList.toggle('attend', !isIntersecting)
    },
    { threshold: 0.4, rootMargin: '1000000px 0px 0px 0px' }
  )
  document.querySelectorAll('[data-etape]').forEach((e) => oeil.observe(e))
}

// La barre de défilement : un trait posé sur la page, sans bande derrière. Elle paraît quand la page bouge
// ou quand la souris approche du bord. Celle du navigateur est masquée dans base.css, aux mêmes conditions.
if (matchMedia('(pointer: fine) and (scripting: enabled)').matches) {
  const racine = document.documentElement
  const barre = document.createElement('div')
  barre.className = 'barre-page'
  barre.setAttribute('aria-hidden', 'true')
  const trait = barre.appendChild(document.createElement('div'))
  document.body.append(barre)

  let course = 0 // chemin du trait, en px
  let page = 0 // chemin de la page, en px
  let repos = 0
  const placer = () => {
    trait.style.transform = `translateY(${page ? (scrollY / page) * course : 0}px)`
  }
  const mesurer = () => {
    page = racine.scrollHeight - innerHeight
    const hauteur = Math.max(48, (barre.clientHeight * innerHeight) / racine.scrollHeight)
    course = barre.clientHeight - hauteur
    trait.style.height = `${hauteur}px`
    barre.hidden = page < 2
    placer()
  }
  const montrer = () => {
    barre.classList.add('visible')
    clearTimeout(repos)
    repos = window.setTimeout(() => barre.classList.remove('visible'), 900)
  }
  addEventListener('scroll', () => {
    placer()
    montrer()
  }, { passive: true })
  addEventListener('resize', mesurer)
  new ResizeObserver(mesurer).observe(document.body)

  // Attraper le trait, ou cliquer à côté pour l'amener sous la souris.
  let prise = 0
  barre.addEventListener('pointerdown', (e) => {
    if (e.button) return
    e.preventDefault()
    const { top, height } = trait.getBoundingClientRect()
    const dessus = e.clientY >= top && e.clientY <= top + height
    prise = dessus ? e.clientY - top : height / 2
    barre.setPointerCapture(e.pointerId)
    barre.classList.add('prise')
    if (!dessus) glisser(e)
  })
  const glisser = (e: PointerEvent) => {
    if (!barre.classList.contains('prise') || !course) return
    const y = e.clientY - prise - barre.getBoundingClientRect().top
    scrollTo({ top: (y / course) * page, behavior: 'instant' })
  }
  barre.addEventListener('pointermove', glisser)
  barre.addEventListener('lostpointercapture', () => barre.classList.remove('prise'))
}

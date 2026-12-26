// La démo : lecture seulement à l'écran, chapitres et caméra calés sur le temps de la vidéo.
interface Reperes {
  duree: number
  chapitres: number[]
  /** [seconde, x, y, zoom] : le point visé, en part de l'écran. */
  vues: [number, number, number, number][]
}

function animer(demo: HTMLElement) {
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches
  const boutons = [...demo.querySelectorAll<HTMLButtonElement>('.chapitres button')]
  const fils = boutons.map((b) => b.querySelector<HTMLElement>('.fil span')!)
  const phrases = [...demo.querySelectorAll<HTMLElement>('.legende p span')]
  const lire = demo.querySelector<HTMLButtonElement>('[data-lire]')!
  const ecrans = [...demo.querySelectorAll<HTMLElement>('.ecran')].map((el) => ({
    el,
    film: el.querySelector('video')!,
    reperes: JSON.parse(el.dataset.reperes!) as Reperes
  }))
  let joue = !calme
  let visible = false
  let chapitre = -1
  let vue = -1
  let image = 0

  /** L'écran affiché : ordinateur ou téléphone, selon la largeur. */
  const actif = () => ecrans.find((e) => e.el.offsetWidth) ?? ecrans[0]!
  const dernier = (debuts: number[], t: number) => Math.max(0, debuts.findLastIndex((d) => t >= d))

  function suivre() {
    const { film, reperes } = actif()
    const t = film.currentTime
    const c = dernier(reperes.chapitres, t + 0.05)
    if (c !== chapitre) {
      chapitre = c
      boutons.forEach((b, i) => (i === c ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')))
      phrases.forEach((p, i) => (p.hidden = i !== c))
    }
    fils.forEach((f, i) => {
      const debut = reperes.chapitres[i]!
      const fin = reperes.chapitres[i + 1] ?? reperes.duree
      f.style.transform = `scaleX(${Math.min(1, Math.max(0, (t - debut) / (fin - debut)))})`
    })
    const v = dernier(reperes.vues.map(([d]) => d), t)
    if (v !== vue) {
      vue = v
      const [, x, y, zoom] = reperes.vues[v]!
      const decalage = (part: number) => Math.min(0, Math.max(1 - zoom, 0.5 - zoom * part)) * 100
      film.style.transform = calme ? 'none' : `translate(${decalage(x)}%, ${decalage(y)}%) scale(${zoom})`
    }
  }

  function boucle() {
    suivre()
    image = requestAnimationFrame(boucle)
  }

  function regler() {
    const { film } = actif()
    cancelAnimationFrame(image)
    lire.textContent = (joue ? demo.dataset.pause : demo.dataset.lecture)!
    for (const e of ecrans) if (e.film !== film) e.film.pause()
    if (!joue || !visible) {
      film.pause()
      return suivre()
    }
    film.play().catch((erreur: DOMException) => {
      // Lecture automatique refusée par le navigateur : le bouton propose de la lancer.
      if (erreur.name !== 'NotAllowedError') return
      joue = false
      regler()
    })
    boucle()
  }

  boutons.forEach((b, i) =>
    b.addEventListener('click', () => {
      const { film, reperes } = actif()
      const aller = () => {
        film.currentTime = reperes.chapitres[i]! + 0.02
        vue = -1
        suivre()
      }
      joue = visible = true
      if (film.readyState) aller()
      else film.addEventListener('loadedmetadata', aller, { once: true })
      regler()
    })
  )
  lire.addEventListener('click', () => {
    joue = !joue
    visible = true
    regler()
  })
  for (const { film } of ecrans) {
    film.muted = true
    film.addEventListener('seeked', suivre)
  }
  matchMedia('(max-width: 760px)').addEventListener('change', () => {
    vue = -1
    regler()
  })
  new IntersectionObserver(
    (entrees) => {
      visible = entrees.at(-1)!.isIntersecting
      regler()
    },
    { threshold: 0.15 }
  ).observe(demo)
}

document.querySelectorAll<HTMLElement>('.demo').forEach(animer)

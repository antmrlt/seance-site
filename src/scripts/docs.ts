// La documentation : un bouton Copier par bloc de code, et le sommaire qui suit la lecture.
for (const pre of document.querySelectorAll('.docs pre')) {
  const bloc = document.createElement('div')
  bloc.className = 'commande'
  const bouton = document.createElement('button')
  bouton.type = 'button'
  bouton.dataset.copieDe = ''
  bouton.setAttribute('aria-live', 'polite')
  bouton.textContent = document.body.dataset.copier!
  pre.replaceWith(bloc)
  bloc.append(pre, bouton)
}

const sections = [...document.querySelectorAll<HTMLElement>('.docs section')]
const liens = [...document.querySelectorAll<HTMLAnchorElement>('.sommaire a')]
const cote = document.querySelector<HTMLElement>('aside.sommaire')!
const menu = document.querySelector<HTMLDetailsElement>('details.sommaire')!
const ici = document.querySelector<HTMLElement>('[data-ici]')!
const titre = ici.textContent!
let courante = ''
let actif: HTMLAnchorElement | undefined
let image = 0

function suivre() {
  image = 0
  const lue = sections.findLast((s) => s.getBoundingClientRect().top < 140)
  const section = lue?.id ?? ''
  if (section !== courante) changer(section)
  if (!lue || !actif) return
  // Le fil du sommaire descend avec la lecture, du haut de la rubrique au lien en cours.
  const { top, height } = lue.getBoundingClientRect()
  const part = Math.min(1, Math.max(0, (140 - top) / height))
  actif.closest('ul')!.style.setProperty('--lu', `${actif.offsetTop + part * actif.offsetHeight}px`)
}

function changer(section: string) {
  actif = undefined
  courante = section
  ici.textContent = titre
  for (const a of liens) {
    if (a.hash !== `#${section}`) {
      a.removeAttribute('aria-current')
      continue
    }
    a.setAttribute('aria-current', 'true')
    ici.textContent = a.textContent
    const rubrique = a.closest<HTMLDetailsElement>('aside details')
    if (rubrique) {
      rubrique.open = true
      actif = a
    }
    // Garde le lien courant en vue dans le sommaire, sans faire bouger la page.
    if (cote.contains(a)) cote.scrollTop += a.getBoundingClientRect().top - cote.getBoundingClientRect().top - cote.clientHeight / 2
  }
}

addEventListener('scroll', () => (image ||= requestAnimationFrame(suivre)), { passive: true })
menu.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) menu.open = false
})
suivre()

// Les schémas et les ouvertures de chapitre s'animent à leur arrivée, une seule fois.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const oeil = new IntersectionObserver(
    (entrees) => {
      for (const { target, isIntersecting } of entrees) {
        target.classList.toggle('attend', !isIntersecting)
        if (isIntersecting) oeil.unobserve(target)
      }
    },
    { rootMargin: '0px 0px -15% 0px' }
  )
  document.querySelectorAll('[data-parait]').forEach((e) => oeil.observe(e))
}

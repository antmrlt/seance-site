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
let image = 0

function suivre() {
  image = 0
  const section = sections.findLast((s) => s.getBoundingClientRect().top < 140)?.id ?? ''
  if (section === courante) return
  courante = section
  ici.textContent = titre
  for (const a of liens) {
    if (a.hash !== `#${section}`) {
      a.removeAttribute('aria-current')
      continue
    }
    a.setAttribute('aria-current', 'true')
    ici.textContent = a.textContent
    // Garde le lien courant en vue dans le sommaire, sans faire bouger la page.
    if (cote.contains(a)) cote.scrollTop += a.getBoundingClientRect().top - cote.getBoundingClientRect().top - cote.clientHeight / 2
  }
}

addEventListener('scroll', () => (image ||= requestAnimationFrame(suivre)), { passive: true })
menu.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) menu.open = false
})
suivre()

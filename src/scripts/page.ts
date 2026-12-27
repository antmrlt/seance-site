// Copier une commande, choisir un système, garder la section en changeant de langue.
const { copier, copie, echec } = document.body.dataset
const calme = matchMedia('(prefers-reduced-motion: reduce)')
const retours = new WeakMap<HTMLElement, number>()

/** Change le mot d'un bouton : l'ancien se floute et s'efface, le nouveau devient net. Le fond du bouton ne bouge pas. */
async function fondre(bouton: HTMLElement, mot: string) {
  let texte = bouton.querySelector('span')
  if (!texte) {
    texte = document.createElement('span')
    texte.style.display = 'inline-block'
    texte.append(...bouton.childNodes)
    bouton.append(texte)
  }
  if (texte.textContent === mot) return
  if (calme.matches) {
    texte.textContent = mot
    return
  }
  const flou = { filter: 'blur(0.375rem)', opacity: 0 }
  const net = { filter: 'blur(0)', opacity: 1 }
  for (const a of texte.getAnimations()) a.cancel()
  try {
    await texte.animate([net, { ...flou, transform: 'scale(0.92)' }], { duration: 160, easing: 'ease-in', fill: 'forwards' }).finished
  } catch {
    return // un autre clic a pris la suite
  }
  const avant = bouton.offsetWidth
  texte.textContent = mot
  for (const a of texte.getAnimations()) a.cancel()
  // Les deux mots n'ont pas la même longueur : la largeur du bouton glisse au lieu de sauter.
  bouton.animate([{ width: `${avant}px`, minWidth: 0 }, { width: `${bouton.offsetWidth}px`, minWidth: 0 }], { duration: 320, easing: 'cubic-bezier(0.22, 0.8, 0.24, 1)' })
  texte.animate([{ ...flou, transform: 'scale(1.06)' }, net], { duration: 320, easing: 'cubic-bezier(0.22, 0.8, 0.24, 1)' })
}

document.addEventListener('click', async (e) => {
  const cible = e.target as HTMLElement
  const bouton = cible.closest<HTMLButtonElement>('[data-copie-de]')
  if (bouton) {
    // Le bloc d'installation contient deux commandes : celle de l'onglet affiché.
    const code = [...bouton.closest('.commande')!.querySelectorAll('code')].find((c) => !c.closest('[hidden]'))
    let dit = copie!
    try {
      await navigator.clipboard.writeText(code!.textContent!.trim())
    } catch {
      dit = echec!
    }
    const bloc = bouton.closest('.commande')!
    bloc.classList.toggle('copiee', dit === copie)
    fondre(bouton, dit)
    clearTimeout(retours.get(bouton))
    retours.set(bouton, window.setTimeout(() => {
      fondre(bouton, copier!)
      bloc.classList.remove('copiee')
    }, 1800))
  }
  const systeme = cible.closest<HTMLElement>('[data-systeme]')?.dataset.systeme
  if (systeme) choisir(systeme)
})

/** L'onglet Linux ou Windows du bloc d'installation. */
function choisir(systeme: string) {
  for (const o of document.querySelectorAll<HTMLElement>('[role=tab]')) {
    const actif = o.dataset.systeme === systeme
    o.setAttribute('aria-selected', String(actif))
    o.tabIndex = actif ? 0 : -1
    document.getElementById(o.getAttribute('aria-controls')!)!.hidden = !actif
  }
}
document.querySelector('[role=tablist]')?.addEventListener('keydown', (e) => {
  if (!['ArrowLeft', 'ArrowRight'].includes((e as KeyboardEvent).key)) return
  const autre = document.querySelector<HTMLElement>('[role=tab][aria-selected=false]')!
  choisir(autre.dataset.systeme!)
  autre.focus()
})

document.querySelector<HTMLAnchorElement>('[data-langue]')?.addEventListener('click', (e) => {
  const lien = e.currentTarget as HTMLAnchorElement
  const section = document.querySelector('.sommaire [aria-current]')?.getAttribute('href')
  lien.hash = section ?? location.hash
})

// Un lien vers la page où l'on est déjà remonte en haut, sans la recharger ni rejouer la transition.
document.addEventListener('click', (e) => {
  const lien = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]')
  if (!lien || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
  if (lien.hash || lien.origin !== location.origin || lien.pathname !== location.pathname) return
  e.preventDefault()
  history.replaceState(history.state, '', lien.pathname)
  scrollTo(0, 0)
})

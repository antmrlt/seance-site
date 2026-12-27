// Copier une commande, choisir un système, garder la section en changeant de langue.
const { copier, copie, echec } = document.body.dataset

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
    bouton.textContent = dit
    setTimeout(() => {
      bouton.textContent = copier!
      bloc.classList.remove('copiee')
    }, 1800)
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

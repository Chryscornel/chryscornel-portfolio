/* Full screen menu. Huge numbered items with a character roll on hover,
   the current page faded with an underline. The toggle morphs from two
   dots to a close state. */

import gsap from 'gsap'

const EASE = 'expo.out'

export function createMenu({ onNavigate }) {
  const toggle = document.getElementById('menuToggle')
  const overlay = document.getElementById('menuOverlay')
  const items = Array.from(overlay.querySelectorAll('.menu-item'))
  let open = false
  let currentRoute = '/projects'

  gsap.set(overlay, { clipPath: 'inset(0 0 100% 0)', visibility: 'hidden' })

  function markCurrent(route) {
    currentRoute = route
    for (const item of items) {
      const itemRoute = item.getAttribute('data-menu-route')
      const anchor = item.getAttribute('data-menu-anchor')
      const isCurrent = itemRoute === route && !anchor
      item.classList.toggle('is-current', isCurrent)
    }
  }

  function openMenu() {
    open = true
    toggle.setAttribute('aria-expanded', 'true')
    overlay.setAttribute('aria-hidden', 'false')
    document.body.style.overflow = 'hidden'
    gsap.to(overlay, {
      clipPath: 'inset(0 0 0% 0)',
      visibility: 'visible',
      duration: 0.8,
      ease: EASE
    })
    gsap.fromTo(
      items,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.07, delay: 0.15, ease: EASE, overwrite: true }
    )
    gsap.fromTo(
      overlay.querySelector('.menu-footer'),
      { opacity: 0 },
      { opacity: 1, duration: 0.6, delay: 0.5 }
    )
  }

  function closeMenu() {
    if (!open) return
    open = false
    toggle.setAttribute('aria-expanded', 'false')
    overlay.setAttribute('aria-hidden', 'true')
    document.body.style.overflow = ''
    gsap.to(overlay, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.7,
      ease: 'power3.inOut',
      onComplete: () => gsap.set(overlay, { visibility: 'hidden' })
    })
  }

  toggle.addEventListener('click', () => (open ? closeMenu() : openMenu()))

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) closeMenu()
  })

  overlay.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-nav]')
    if (!link) return
    e.preventDefault()
    e.stopPropagation()
    const href = link.getAttribute('href')
    const item = link.closest('.menu-item')
    const anchor = item ? item.getAttribute('data-menu-anchor') : ''
    closeMenu()
    setTimeout(() => {
      if (onNavigate) onNavigate(href, anchor)
    }, 350)
  })

  return { openMenu, closeMenu, markCurrent, isOpen: () => open }
}

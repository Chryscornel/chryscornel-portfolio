/* Filter dropdown for the projects listing. Rounded white card, pill
   chips with superscript counts, active chip navy with white text,
   blurred backdrop. Picking a chip rebuilds the stream. */

import gsap from 'gsap'
import { CATEGORIES, countByCategory } from './data.js'

const EASE = 'expo.out'

export function createFilters({ onSelect }) {
  const pill = document.getElementById('filterPill')
  const panel = document.getElementById('filterPanel')
  const backdrop = document.getElementById('filterBackdrop')
  const chipsWrap = document.getElementById('filterChips')
  const countEl = document.getElementById('filterCount')
  let open = false
  let active = 'All'

  function render(projects) {
    const counts = countByCategory(projects)
    chipsWrap.innerHTML = ''
    for (const cat of CATEGORIES) {
      const chip = document.createElement('button')
      chip.type = 'button'
      chip.className = 'filter-chip'
      chip.setAttribute('aria-pressed', cat === active ? 'true' : 'false')
      chip.innerHTML = `${cat}<sup>${counts[cat] || 0}</sup>`
      chip.addEventListener('click', () => {
        active = cat
        countEl.textContent = cat === 'All' ? '' : String(counts[cat] || 0)
        render(projects)
        close()
        if (onSelect) onSelect(cat)
      })
      chipsWrap.appendChild(chip)
    }
  }

  function openPanel() {
    open = true
    pill.setAttribute('aria-expanded', 'true')
    panel.hidden = false
    backdrop.hidden = false
    gsap.fromTo(
      panel,
      { opacity: 0, y: -12, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: EASE }
    )
    gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.4 })
  }

  function close() {
    if (!open) return
    open = false
    pill.setAttribute('aria-expanded', 'false')
    gsap.to(panel, {
      opacity: 0,
      y: -8,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        panel.hidden = true
      }
    })
    gsap.to(backdrop, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        backdrop.hidden = true
      }
    })
  }

  pill.addEventListener('click', () => (open ? close() : openPanel()))
  backdrop.addEventListener('click', close)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) close()
  })

  return {
    render,
    close,
    get active() {
      return active
    },
    setActive(cat) {
      active = cat
    }
  }
}

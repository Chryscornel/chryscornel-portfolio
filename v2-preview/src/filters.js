/* Filter chips for the projects listing. Always visible in one linear
   row under the header, like the Unseen Studio reference: All, Branding,
   Social Media, AI Video, Presentations, each with a superscript count.
   The active chip is amber. Picking a chip rebuilds the listing. */

import { CATEGORIES, countByCategory } from './data.js'

export function createFilters({ onSelect }) {
  const chipsWrap = document.getElementById('filterChips')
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
        if (cat === active) return
        active = cat
        render(projects)
        if (onSelect) onSelect(cat)
      })
      chipsWrap.appendChild(chip)
    }
  }

  return {
    render,
    close() {},
    get active() {
      return active
    },
    setActive(cat) {
      active = cat
    }
  }
}

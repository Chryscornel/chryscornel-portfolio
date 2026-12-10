/* History API router with GSAP page transitions.
   Routes: /projects (listing) and /projects/:slug (case study).
   The wipe runs 1.2 to 1.6 seconds, per the reference motion tokens. */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getProject, getNextProject } from './data.js'

gsap.registerPlugin(ScrollTrigger)

const EASE_INOUT = 'power3.inOut'

export function createRouter({ app, stream, filters, lenis, menu, loadProjects, renderListing, renderCaseStudy, onView }) {
  let current = null
  let transitioning = false
  let projectsCache = []

  function wipeIn() {
    const panels = document.querySelectorAll('.page-wipe-panel')
    gsap.set(panels, { transformOrigin: 'bottom', scaleY: 0 })
    return gsap.to(panels, { scaleY: 1, duration: 0.65, stagger: 0.08, ease: EASE_INOUT })
  }

  function wipeOut() {
    const panels = document.querySelectorAll('.page-wipe-panel')
    gsap.set(panels, { transformOrigin: 'top', scaleY: 1 })
    return gsap.to(panels, { scaleY: 0, duration: 0.65, stagger: 0.08, ease: EASE_INOUT })
  }

  function parse(path) {
    const clean = path.replace(/\/+$/, '') || '/'
    if (clean === '/' || clean === '/projects') return { name: 'listing' }
    const m = clean.match(/^\/projects\/([a-z0-9-]+)$/)
    if (m) return { name: 'case-study', slug: m[1] }
    return { name: 'listing' }
  }

  async function render(path, anchor) {
    const route = parse(path)
    const projects = await loadProjects()
    projectsCache = projects

    if (current && current.destroy) current.destroy()
    current = null

    if (route.name === 'listing') {
      document.body.setAttribute('data-route', 'projects')
      const view = renderListing(app, {
        projects,
        stream,
        router: api,
        filters,
        lenis
      })
      current = view
      if (onView) onView('listing', view)
    } else {
      const project = getProject(projects, route.slug)
      if (!project) {
        api.go('/projects', { replace: true })
        return
      }
      document.body.setAttribute('data-route', 'case-study')
      const next = getNextProject(projects, route.slug)
      const view = renderCaseStudy(app, {
        project,
        next,
        router: api,
        stream
      })
      current = view
      if (onView) onView('case-study', view)
    }

    if (menu) menu.markCurrent(route.name === 'listing' ? '/projects' : '/projects/' + route.slug)
    ScrollTrigger.refresh()

    if (anchor) {
      requestAnimationFrame(() => {
        const el = document.getElementById(anchor)
        if (!el) return
        if (lenis) lenis.scrollTo(el, { offset: -80 })
        else el.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }

  async function go(url, { replace = false, anchor = '' } = {}) {
    if (transitioning) return
    const target = new URL(url, window.location.origin)
    const path = target.pathname
    if (path === window.location.pathname && !anchor) return
    transitioning = true
    if (lenis) lenis.stop()
    if (menu) menu.closeMenu()
    if (filters) filters.close()
    await wipeIn()
    if (replace) window.history.replaceState({}, '', path)
    else window.history.pushState({}, '', path)
    window.scrollTo(0, 0)
    await render(path, anchor || target.hash.replace('#', ''))
    await wipeOut()
    if (lenis) lenis.start()
    transitioning = false
  }

  function onPopState() {
    const path = window.location.pathname
    render(path, window.location.hash.replace('#', ''))
  }

  window.addEventListener('popstate', onPopState)

  const api = {
    go,
    async start() {
      const path = window.location.pathname
      if (path === '/' || path === '') {
        window.history.replaceState({}, '', '/projects')
      }
      await render(window.location.pathname, window.location.hash.replace('#', ''))
    },
    get projects() {
      return projectsCache
    },
    destroy() {
      window.removeEventListener('popstate', onPopState)
      if (current && current.destroy) current.destroy()
    }
  }
  return api
}

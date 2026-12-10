/* Boot. Wires the loader gate, Lenis smooth scroll, custom cursor,
   full screen menu, filter dropdown, Three.js stream and the router. */

import './styles/main.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { loadProjects, filterProjects } from './data.js'
import { createLoader } from './loader.js'
import { createCursor } from './cursor.js'
import { createMenu } from './menu.js'
import { createFilters } from './filters.js'
import { createStream } from './three/stream.js'
import { createRouter } from './router.js'
import { renderListing } from './projects-listing.js'
import { renderCaseStudy } from './case-study.js'

gsap.registerPlugin(ScrollTrigger)

const app = document.getElementById('app')
const canvas = document.getElementById('gl')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis = null
if (!reducedMotion) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
}

const stream = createStream({ canvas })
const cursor = createCursor()

let currentView = null
let allProjects = []

const filters = createFilters({
  onSelect: (category) => {
    if (currentView && currentView.applyFilter) {
      currentView.applyFilter(filterProjects(allProjects, category))
    }
  }
})

const menu = createMenu({
  onNavigate: (href, anchor) => router.go(href, { anchor })
})

const router = createRouter({
  app,
  stream,
  filters,
  lenis,
  menu,
  loadProjects,
  renderListing,
  renderCaseStudy,
  onView: (name, view) => {
    currentView = view
  }
})

/* Global handling for in-app links. The listing card labels intercept
   their own clicks first for the expand transition. */
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-nav]')
  if (!link) return
  e.preventDefault()
  const href = link.getAttribute('href')
  router.go(href)
})

/* Preload the first media so the stream is ready behind the gate. */
function preloadMedia(projects) {
  const jobs = projects.slice(0, 6).map((p) => {
    const first = p.videos && p.videos.length ? p.videos[0] : null
    const src = first ? first.poster || (p.images[0] && p.images[0].image) : p.images[0] && p.images[0].image
    if (!src) return Promise.resolve()
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = resolve
      img.onerror = resolve
      img.src = src
      setTimeout(resolve, 4000)
    })
  })
  return Promise.allSettled(jobs)
}

async function boot() {
  const loader = createLoader({
    onEnter: () => {
      /* Scene is already warm behind the gate. Nothing else to do. */
    }
  })
  if (loader.skipIfEntered()) {
    try {
      allProjects = await loadProjects()
      filters.render(allProjects)
      await router.start()
    } catch (err) {
      app.innerHTML = '<p style="padding:4rem 1rem;">Sorry, the projects could not be loaded. Please reload the page.</p>'
    }
    return
  }

  loader.setProgress(10)
  try {
    allProjects = await loadProjects()
    loader.setProgress(35)
    filters.render(allProjects)
    await preloadMedia(allProjects)
    loader.setProgress(85)
    await router.start()
    loader.setProgress(100)
  } catch (err) {
    const line = document.querySelector('.loader-line')
    if (line) line.textContent = 'Sorry, the projects could not be loaded. Please reload the page.'
  }
}

boot()

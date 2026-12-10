/* Projects listing page.
   Two modes. WebGL mode: a fixed Three.js depth stream driven by native
   scroll over a tall spacer, with DOM labels tracking each card.
   Fallback mode: a vertical list of the same cards with GSAP reveals,
   used on low-power devices, when prefers-reduced-motion is set, or
   when WebGL is unavailable. */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cardMedia } from './data.js'

gsap.registerPlugin(ScrollTrigger)

const EASE = 'expo.out'

export function isFallbackMode() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  const cores = navigator.hardwareConcurrency || 8
  const memory = navigator.deviceMemory || 8
  if (cores <= 4 || memory <= 4) return true
  return false
}

function footerHTML() {
  return `
  <footer class="projects-footer" id="contact">
    <h2>Selected <span class="serif-accent">Projects</span></h2>
    <p class="projects-footer-about" id="about">Cornelius Chiemika is a Social Media Branding and AI Video Content Creator based in Nigeria. He builds brands, social systems and short video ads for small teams that are actively promoting online.</p>
    <div class="projects-footer-contact">
      <div>
        <p class="cs-label">Say hello</p>
        <a href="mailto:cornechrys@gmail.com">cornechrys@gmail.com</a><br />
        <a href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2BHZqGSmb9yETQ2szUt-K9wJyzTR8wUHy74JMJxfzsRLvS3IvO89488cWNVAKyWjOf4ywAGrT0" target="_blank" rel="noopener">Book a discovery call</a>
      </div>
      <div>
        <p class="cs-label">Elsewhere</p>
        <a href="https://www.instagram.com/chryscorneldesign" target="_blank" rel="noopener">Instagram</a><br />
        <a href="https://www.tiktok.com/@chryscorneldesign" target="_blank" rel="noopener">TikTok</a><br />
        <a href="https://www.behance.net/cornelichiemik" target="_blank" rel="noopener">Behance</a>
      </div>
    </div>
    <div class="projects-footer-meta">
      <span>&copy; 2026 Cornelius Chiemika</span>
      <span>Social Media Branding and AI Video Content Creator</span>
      <span>Nigeria</span>
    </div>
  </footer>`
}

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function renderListing(app, { projects, stream, router, filters, lenis }) {
  const labelsEl = document.getElementById('cardLabels')
  const useFallback = isFallbackMode() || !stream.webglOK
  let destroyed = false
  let lastStates = new Map()
  let scrollHandler = null
  let triggers = []

  document.body.setAttribute('data-route', 'projects')
  document.body.classList.remove('dark-ui')
  document.body.style.backgroundColor = ''
  document.documentElement.style.setProperty('--project-bg', '#f6f4ef')

  if (useFallback) {
    stream.hide()
    labelsEl.innerHTML = ''
    app.innerHTML = `
      <div class="projects-page">
        <section class="fallback-list" aria-label="Projects">
          <h1>Projects</h1>
          <p class="fallback-list-intro">Looking for a creative partner for your project? <a href="mailto:cornechrys@gmail.com">Say hello</a>.</p>
          <ul>
            ${projects.map((p) => {
              const media = cardMedia(p)
              const mediaHtml = media.type === 'video'
                ? `<video src="${media.src}" poster="${media.poster || ''}" muted loop playsinline preload="none" aria-label="${escapeHtml(p.title)} video"></video>`
                : `<img src="${media.src}" alt="${escapeHtml(p.title)} project visual" loading="lazy" />`
              return `<li class="fallback-card">
                <article>
                  <a href="/projects/${p.slug}" data-nav aria-label="${escapeHtml(p.title)}, ${escapeHtml(p.descriptor)}">
                    <div class="fallback-card-media">${mediaHtml}</div>
                    <div class="card-label-title">${escapeHtml(p.title)}</div>
                    <div class="card-label-desc">${escapeHtml(p.descriptor)}</div>
                    <div class="card-label-rule"><span>${escapeHtml(p.category)}</span><span class="arrow">&searr;</span></div>
                  </a>
                </article>
              </li>`
            }).join('')}
          </ul>
        </section>
        ${footerHTML()}
      </div>`

    const cards = app.querySelectorAll('.fallback-card')
    gsap.set(cards, { y: 48, opacity: 0 })
    for (const card of cards) {
      const trigger = ScrollTrigger.create({
        trigger: card,
        start: 'top 88%',
        once: true,
        onEnter: () => gsap.to(card, { y: 0, opacity: 1, duration: 1, ease: EASE })
      })
      triggers.push(trigger)
    }

    const videos = app.querySelectorAll('.fallback-card video')
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target
          if (entry.isIntersecting) video.play().catch(() => {})
          else video.pause()
        }
      },
      { threshold: 0.4 }
    )
    videos.forEach((v) => io.observe(v))

    return {
      destroy() {
        destroyed = true
        triggers.forEach((t) => t.kill())
        triggers = []
        io.disconnect()
        app.innerHTML = ''
      }
    }
  }

  /* WebGL stream mode */
  stream.show()
  const perCardVh = 45
  app.innerHTML = `
    <div class="projects-page">
      <div class="projects-intro" id="projectsIntro">
        <h1><span class="serif-accent">Projects</span></h1>
        <p>Looking for a creative partner for your project? <a href="mailto:cornechrys@gmail.com">Say hello</a>.</p>
      </div>
      <div class="stream-spacer" id="streamSpacer" style="height: ${100 + projects.length * perCardVh}vh"></div>
      <div class="projects-scroll-hint" id="scrollHint">Scroll to explore</div>
      ${footerHTML()}
    </div>`

  const intro = document.getElementById('projectsIntro')
  const hint = document.getElementById('scrollHint')
  const spacer = document.getElementById('streamSpacer')

  function buildLabels(list) {
    labelsEl.innerHTML = ''
    for (const p of list) {
      const div = document.createElement('div')
      div.className = 'card-label'
      div.dataset.slug = p.slug
      div.style.opacity = '0'
      div.innerHTML = `
        <a href="/projects/${p.slug}" data-card-link="${p.slug}" aria-label="${escapeHtml(p.title)}, ${escapeHtml(p.descriptor)}">
          <div class="card-label-title">${escapeHtml(p.title)}</div>
          <div class="card-label-desc">${escapeHtml(p.descriptor)}</div>
          <div class="card-label-rule"><span>${escapeHtml(p.category)}</span><span class="arrow">&searr;</span></div>
        </a>`
      labelsEl.appendChild(div)
    }
  }

  buildLabels(projects)
  stream.setProjects(projects)

  function updateProgress() {
    if (destroyed) return
    const max = Math.max(spacer.offsetHeight - window.innerHeight, 1)
    const progress = Math.max(0, Math.min(1, window.scrollY / max))
    stream.setScrollProgress(progress)
    const fade = Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.7))
    if (intro) intro.style.opacity = String(fade)
    if (hint) hint.style.opacity = String(Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.4)))
  }

  scrollHandler = () => updateProgress()
  window.addEventListener('scroll', scrollHandler, { passive: true })
  updateProgress()

  stream.setFrameHandler((states) => {
    if (destroyed) return
    lastStates = new Map(states.map((s) => [s.project.slug, s]))
    for (const state of states) {
      const el = labelsEl.querySelector(`[data-slug="${state.project.slug}"]`)
      if (!el) continue
      if (!state.visible) {
        el.style.opacity = '0'
        el.style.pointerEvents = 'none'
        el.querySelector('a').setAttribute('tabindex', '-1')
        continue
      }
      el.style.width = Math.min(state.width, window.innerWidth * 0.64) + 'px'
      el.style.transform = `translate(${state.x - Math.min(state.width, window.innerWidth * 0.64) / 2}px, ${state.y + 14}px)`
      el.style.opacity = String(state.opacity)
      el.style.pointerEvents = state.opacity > 0.5 ? 'auto' : 'none'
      el.querySelector('a').setAttribute('tabindex', state.opacity > 0.5 ? '0' : '-1')
    }
  })

  /* Click a card: expand its media to full screen, tween the page
     background to the project colour, then load the case study. */
  async function expandAndGo(project) {
    const state = lastStates.get(project.slug)
    const media = cardMedia(project)
    const overlay = document.createElement('div')
    overlay.setAttribute('aria-hidden', 'true')
    overlay.style.cssText = 'position:fixed;z-index:170;overflow:hidden;background:#000;pointer-events:none;'
    if (state) {
      overlay.style.left = Math.max(0, state.x - state.width / 2) + 'px'
      overlay.style.top = Math.max(0, state.y - state.height) + 'px'
      overlay.style.width = state.width + 'px'
      overlay.style.height = state.height + 'px'
    } else {
      overlay.style.left = '10vw'
      overlay.style.top = '20vh'
      overlay.style.width = '80vw'
      overlay.style.height = '45vw'
    }
    if (media.type === 'video') {
      overlay.innerHTML = `<video src="${media.src}" poster="${media.poster || ''}" muted loop playsinline autoplay style="width:100%;height:100%;object-fit:cover;"></video>`
    } else if (media.src) {
      overlay.innerHTML = `<img src="${media.src}" alt="" style="width:100%;height:100%;object-fit:cover;" />`
    }
    document.body.appendChild(overlay)
    stream.setBackground(project.bg_color || '#f6f4ef')
    gsap.to(document.body, { backgroundColor: project.bg_color || '#f6f4ef', duration: 1, ease: EASE })
    gsap.to(labelsEl, { opacity: 0, duration: 0.4 })
    await gsap.to(overlay, {
      left: 0,
      top: 0,
      width: '100vw',
      height: '100vh',
      duration: 1.1,
      ease: 'power3.inOut'
    })
    overlay.remove()
    gsap.set(labelsEl, { opacity: 1 })
    router.go(`/projects/${project.slug}`)
  }

  function onLabelClick(e) {
    const link = e.target.closest('[data-card-link]')
    if (!link) return
    e.preventDefault()
    e.stopPropagation()
    const slug = link.getAttribute('data-card-link')
    const project = projects.find((p) => p.slug === slug)
    if (!project) return
    expandAndGo(project)
  }
  labelsEl.addEventListener('click', onLabelClick)

  return {
    destroy() {
      destroyed = true
      window.removeEventListener('scroll', scrollHandler)
      labelsEl.removeEventListener('click', onLabelClick)
      stream.setFrameHandler(null)
      labelsEl.innerHTML = ''
      app.innerHTML = ''
    },
    applyFilter(list) {
      buildLabels(list)
      stream.setProjects(list)
      spacer.style.height = `${100 + list.length * perCardVh}vh`
      if (lenis) lenis.scrollTo(0, { immediate: true })
      else window.scrollTo(0, 0)
      updateProgress()
    }
  }
}

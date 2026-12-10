/* Projects listing page.
   Two-column staggered grid on mobile and desktop, with the fold.
   The whole listing behaves like one continuous sheet fed through a
   roller, never truly flat. A fixed fold line sits just below the
   pinned heading. As a card scrolls up past the line, its image bends
   backward and foreshortens, the top edge arching and the corners
   pulling in, while the title strip below stays flat and legible a
   beat longer, then the whole card folds away under the heading.
   Cards are at their flattest mid-viewport and arrive from the bottom
   slightly curled. The two columns move with a slight stagger, so
   pairings shift as you scroll. Slow and damped: every card eases
   toward its fold target each frame. With prefers-reduced-motion the
   cards stay flat and the fold is off.
   The WebGL stream is not used for the cards any more; it stays
   hidden on this route and its code is kept for later use. */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cardMedia } from './data.js'

gsap.registerPlugin(ScrollTrigger)

const EASE = 'expo.out'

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
  document.body.setAttribute('data-route', 'projects')
  document.body.classList.remove('dark-ui')
  document.body.style.backgroundColor = ''
  document.documentElement.style.setProperty('--project-bg', '#050509')
  /* Coming back from a case study, snap the stream back to the dark
     site background and keep its canvas hidden on this route. */
  if (stream && stream.setBackground) stream.setBackground('#050509', false)
  if (stream && stream.hide) stream.hide()

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let current = projects.slice()
  let destroyed = false
  let raf = 0
  let io = null

  app.innerHTML = `
    <div class="projects-page">
      <div class="grid-intro" id="gridIntro">
        <h1><span class="serif-accent">Projects</span></h1>
      </div>
      <section class="grid-list" aria-label="Projects">
        <ul class="grid" id="projectGrid"></ul>
      </section>
      ${footerHTML()}
    </div>`

  const intro = document.getElementById('gridIntro')
  const grid = document.getElementById('projectGrid')
  let cards = []

  function cardHTML(p) {
    const media = cardMedia(p)
    const mediaHtml = media.type === 'video'
      ? `<video src="${media.src}" poster="${media.poster || ''}" muted loop playsinline preload="none" aria-label="${escapeHtml(p.title)} video"></video>`
      : `<img src="${media.src}" alt="${escapeHtml(p.title)} project visual" loading="lazy" />`
    return `<li class="grid-card">
      <article>
        <a href="/projects/${p.slug}" data-nav data-card-link="${p.slug}" aria-label="${escapeHtml(p.title)}, ${escapeHtml(p.descriptor)}">
          <div class="grid-card-media">${mediaHtml}</div>
          <div class="grid-card-info">
            <div class="grid-card-title">${escapeHtml(p.title)}</div>
            <div class="grid-card-desc">${escapeHtml(p.descriptor)}</div>
            <div class="grid-card-rule"><span>${escapeHtml(p.category)}</span><span class="arrow">&searr;</span></div>
          </div>
        </a>
      </article>
    </li>`
  }

  function watchVideos() {
    if (io) io.disconnect()
    const videos = grid.querySelectorAll('video')
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target
          if (destroyed) return
          if (entry.isIntersecting) video.play().catch(() => {})
          else video.pause()
        }
      },
      { threshold: 0.4 }
    )
    videos.forEach((v) => io.observe(v))
  }

  function buildCards(list) {
    grid.innerHTML = list.map(cardHTML).join('')
    cards = [...grid.querySelectorAll('.grid-card')].map((el, i) => ({
      el,
      media: el.querySelector('.grid-card-media'),
      info: el.querySelector('.grid-card-info'),
      right: i % 2 === 1,
      fold: 0,
      entry: 1,
      lerp: i % 2 === 1 ? 0.09 : 0.13
    }))
    watchVideos()
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v))
  }

  /* The fold. Runs every frame while the listing is mounted so the
     curl eases toward its target instead of snapping to the scroll
     position. The right column folds at a line 26px lower and eases
     more slowly, which is the stagger between the two columns. */
  function tick() {
    if (destroyed) return
    raf = requestAnimationFrame(tick)
    if (reducedMotion) return
    const vh = window.innerHeight
    const foldBase = intro.getBoundingClientRect().bottom
    for (const c of cards) {
      const rect = c.el.getBoundingClientRect()
      if (rect.bottom < -80 || rect.top > vh + 400) continue
      const foldY = foldBase + (c.right ? 26 : 0)
      const foldTarget = clamp((foldY - rect.top) / (rect.height * 0.85), 0, 1)
      const entryTarget = clamp((rect.top - vh * 0.62) / (vh * 0.38), 0, 1)
      c.fold += (foldTarget - c.fold) * c.lerp
      c.entry += (entryTarget - c.entry) * c.lerp
      /* 2 degrees of permanent curl keeps the sheet from ever reading
         as truly flat, then the fold bends it back up to 68 degrees
         and the entry curl adds up to 14 degrees. */
      const angle = 2 + c.fold * 66 + c.entry * 14
      const scaleY = 1 - c.fold * 0.5 - c.entry * 0.05
      const scaleX = 1 - c.fold * 0.04
      c.media.style.transform = `perspective(1000px) rotateX(${angle.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`
      c.media.style.opacity = String(1 - c.fold * 0.85)
      const topRadius = 18 + c.fold * 26
      c.media.style.borderRadius = `${topRadius.toFixed(0)}px ${topRadius.toFixed(0)}px 18px 18px`
      /* The title strip stays flat and legible until the card is
         almost folded away, then it fades with the rest. */
      const infoFade = clamp((c.fold - 0.45) / 0.55, 0, 1)
      c.info.style.opacity = String(1 - infoFade)
      c.el.style.pointerEvents = c.fold > 0.6 ? 'none' : ''
    }
  }

  buildCards(current)
  if (!reducedMotion) raf = requestAnimationFrame(tick)

  /* Click a card: expand its media to full screen, tween the page
     background to the project colour, then load the case study. */
  async function expandAndGo(project, mediaEl) {
    const media = cardMedia(project)
    const overlay = document.createElement('div')
    overlay.setAttribute('aria-hidden', 'true')
    overlay.style.cssText = 'position:fixed;z-index:170;overflow:hidden;background:#000;pointer-events:none;'
    const rect = mediaEl.getBoundingClientRect()
    overlay.style.left = rect.left + 'px'
    overlay.style.top = rect.top + 'px'
    overlay.style.width = rect.width + 'px'
    overlay.style.height = rect.height + 'px'
    if (media.type === 'video') {
      overlay.innerHTML = `<video src="${media.src}" poster="${media.poster || ''}" muted loop playsinline autoplay style="width:100%;height:100%;object-fit:cover;"></video>`
    } else if (media.src) {
      overlay.innerHTML = `<img src="${media.src}" alt="" style="width:100%;height:100%;object-fit:cover;" />`
    }
    document.body.appendChild(overlay)
    if (stream && stream.webglOK && stream.setBackground) stream.setBackground(project.bg_color || '#050509')
    gsap.to(document.body, { backgroundColor: project.bg_color || '#050509', duration: 1, ease: EASE })
    await gsap.to(overlay, {
      left: 0,
      top: 0,
      width: '100vw',
      height: '100vh',
      duration: 1.1,
      ease: 'power3.inOut'
    })
    overlay.remove()
    router.go(`/projects/${project.slug}`)
  }

  function onGridClick(e) {
    const link = e.target.closest('[data-card-link]')
    if (!link) return
    e.preventDefault()
    e.stopPropagation()
    const slug = link.getAttribute('data-card-link')
    const project = current.find((p) => p.slug === slug)
    if (!project) return
    expandAndGo(project, link.querySelector('.grid-card-media'))
  }
  grid.addEventListener('click', onGridClick)

  return {
    destroy() {
      destroyed = true
      cancelAnimationFrame(raf)
      if (io) io.disconnect()
      grid.removeEventListener('click', onGridClick)
      app.innerHTML = ''
    },
    applyFilter(list) {
      current = list.slice()
      buildCards(current)
      if (lenis) lenis.scrollTo(0, { immediate: true })
      else window.scrollTo(0, 0)
    }
  }
}

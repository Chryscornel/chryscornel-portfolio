/* Projects listing page.
   Two-column grid, pairs level, with a paper curl fold.
   The whole listing behaves like one continuous sheet fed through a
   roller, never truly flat. A fixed fold line sits just below the
   pinned heading and the visible filter row. The two cards in a row
   share one fixed 4:3 media frame, so the pair is the same height and
   folds together at the same pace, and the pair below rises as a pair
   to fill the space, leaving no void.
   The curl is built from horizontal strips. Each card's media is cut
   into six strips, every strip showing its own band of the same image
   or video. Each strip rotates around its own top edge, the top
   strips turning further than the ones below, so the sheet curls
   instead of hinging flat and the picture itself bends with the
   frame. The top edge of the card arches as it folds, the sides
   bow inward slightly, and the strips overlap by 1px at each
   boundary so the sheet reads as one piece, with no seam. The media
   wrapper's height follows the projected height of the curled
   strips, so the title strip below stays attached to the image as
   one sheet: flat and legible a beat longer, then bending and
   flipping over the crest with the card.
   Cards are at their flattest mid-viewport and arrive from the bottom
   slightly curled. Slow and damped: every card eases toward its fold
   target each frame. With prefers-reduced-motion the cards stay flat
   and the fold is off.
   The WebGL stream is not used for the cards any more; it stays
   hidden on this route and its code is kept for later use. */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cardMedia } from './data.js'

gsap.registerPlugin(ScrollTrigger)

const EASE = 'expo.out'
const STRIPS = 6
const MAX_ANGLE = 65
const INFO_MAX_ANGLE = 95
const ARCH_MAX = 22
const LERP = 0.12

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
        <h1><span class="serif-accent">Selected</span><span>Projects</span></h1>
      </div>
      <section class="grid-list" aria-label="Projects">
        <ul class="grid" id="projectGrid"></ul>
      </section>
      ${footerHTML()}
    </div>`

  const intro = document.getElementById('gridIntro')
  const grid = document.getElementById('projectGrid')
  let cards = []

  /* One band of the card's picture. The inner element is six times
     the strip height and shifted up by its band, so the strip shows
     exactly its own slice of the same image or video. */
  function mediaStrips(p) {
    const media = cardMedia(p)
    let inner = ''
    if (media.type === 'video') {
      inner = `<video src="${media.src}" poster="${media.poster || ''}" muted loop playsinline preload="none" aria-label="${escapeHtml(p.title)} video"></video>`
    } else if (media.src) {
      inner = `<img src="${media.src}" alt="${escapeHtml(p.title)} project visual" loading="lazy" />`
    }
    let strips = ''
    for (let i = 0; i < STRIPS; i++) {
      strips += `<div class="fold-strip" data-strip="${i}"><div class="fold-strip-inner" style="transform: translateY(${(-i * 100 / STRIPS).toFixed(3)}%)">${inner}</div></div>`
    }
    return strips
  }

  function cardHTML(p) {
    return `<li class="grid-card">
      <article>
        <a href="/projects/${p.slug}" data-nav data-card-link="${p.slug}" aria-label="${escapeHtml(p.title)}, ${escapeHtml(p.descriptor)}">
          <div class="grid-card-media">${mediaStrips(p)}</div>
          <div class="grid-card-info">
            <div class="grid-card-title">${escapeHtml(p.title)}</div>
            <div class="grid-card-desc">${escapeHtml(p.descriptor)}</div>
            <div class="grid-card-rule"><span>${escapeHtml(p.category)}</span><span class="arrow">&searr;</span></div>
          </div>
        </a>
      </article>
    </li>`
  }

  /* Videos play only while their card is in view and mostly unfolded.
     All six slices of one card play and pause together, so the picture
     stays whole. A card that is curling away pauses its video, so the
     browser is never decoding a dozen videos at once. */
  function watchVideos() {
    if (io) io.disconnect()
    const byMedia = new Map(cards.map((c) => [c.media, c]))
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (destroyed) return
          const card = byMedia.get(entry.target)
          if (!card) continue
          if (reducedMotion) {
            /* With the fold off there is no tick to manage playback,
               so the observer plays and pauses directly. */
            const videos = card.videos
            if (entry.isIntersecting) videos.forEach((v) => v.play().catch(() => {}))
            else videos.forEach((v) => v.pause())
          } else {
            card.inView = entry.isIntersecting
          }
        }
      },
      { threshold: 0.25 }
    )
    cards.forEach((c) => io.observe(c.media))
  }

  /* Keep the slices of one video in step. The first slice is the
     master; if another slice drifts more than a tenth of a second
     behind it, it is pulled back to the master's time. */
  function syncVideoSlices(card) {
    if (!card.videos || card.videos.length < 2) return
    const master = card.videos[0]
    const onTime = () => {
      if (destroyed) return
      for (let i = 1; i < card.videos.length; i++) {
        const v = card.videos[i]
        if (Math.abs(v.currentTime - master.currentTime) > 0.12) {
          v.currentTime = master.currentTime
        }
      }
    }
    master.addEventListener('timeupdate', onTime)
    card.unsync = () => master.removeEventListener('timeupdate', onTime)
  }

  function buildCards(list) {
    grid.innerHTML = list.map(cardHTML).join('')
    cards = [...grid.querySelectorAll('.grid-card')].map((el) => {
      const media = el.querySelector('.grid-card-media')
      const info = el.querySelector('.grid-card-info')
      const strips = [...el.querySelectorAll('.fold-strip')].map((s) => ({ el: s }))
      const videos = [...media.querySelectorAll('video')]
      const card = {
        el,
        media,
        info,
        strips,
        videos,
        fold: 0,
        entry: 1,
        inView: false,
        playing: false,
        frameH: media.offsetWidth * 0.75,
        infoH: info.offsetHeight,
        restH: 0,
        unsync: null
      }
      card.restH = card.frameH + card.infoH
      syncVideoSlices(card)
      return card
    })
    watchVideos()
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v))
  }

  function smooth(t) {
    return t * t * (3 - 2 * t)
  }

  /* The paper curl, applied to one card. The strips turn progressively:
     the top strip starts first and turns furthest, the bottom strip
     starts later and turns least, so the bend travels down the sheet
     instead of hinging it flat. The wrapper's height follows the
     projected height of the curled strips, so the title below stays
     attached to the picture and the row below rises as the pair
     folds, leaving no void. */
  function applyCurl(c) {
    const f = c.fold
    const entryAngle = 2 + c.entry * 10
    const stripH = c.frameH / STRIPS
    let y = 0
    for (let i = 0; i < STRIPS; i++) {
      const delay = (i / (STRIPS - 1)) * 0.25
      const fi = smooth(clamp((f - delay) / 0.65, 0, 1))
      const angle = fi * MAX_ANGLE + entryAngle
      const proj = stripH * Math.cos((angle * Math.PI) / 180)
      const s = c.strips[i]
      /* Each strip overlaps the one above by 1px. The projected height
         is a cosine approximation, and the perspective divide leaves a
         sub-pixel seam at each boundary; the overlap covers it, and the
         image is continuous across the boundary, so the seam is
         invisible. */
      s.el.style.top = (y - i).toFixed(1) + 'px'
      s.el.style.height = stripH.toFixed(1) + 'px'
      /* The arch belongs to the top edge of the card alone. Giving
         every strip an arched top edge opened a dark seam at each
         internal boundary, so the card read as segmented instead of
         one sheet of paper. */
      const arch = i === 0 ? Math.round(fi * ARCH_MAX) : 0
      const sx = 1 - fi * 0.05
      s.el.style.transform = `perspective(1100px) rotateX(${angle.toFixed(2)}deg) scaleX(${sx.toFixed(3)})`
      s.el.style.borderRadius = arch > 0 ? `50% 50% 0 0 / ${arch}px ${arch}px 0 0` : ''
      y += proj
    }
    c.media.style.height = Math.max(0, y - (STRIPS - 1)).toFixed(1) + 'px'
    /* The title is the last segment of the sheet. It stays flat while
       the picture curls, then bends and flips over the crest. */
    const infoFold = clamp((f - 0.55) / 0.45, 0, 1)
    const infoAngle = infoFold * INFO_MAX_ANGLE + c.entry * 4
    const infoProj = Math.max(0, c.infoH * Math.cos((Math.min(infoAngle, 90) * Math.PI) / 180))
    c.info.style.height = infoProj.toFixed(1) + 'px'
    c.info.style.transform = `perspective(1100px) rotateX(${infoAngle.toFixed(2)}deg)`
    c.info.style.opacity = String(1 - clamp((infoFold - 0.6) / 0.4, 0, 1) * 0.9)
  }

  /* The fold. Runs every frame while the listing is mounted so the
     curl eases toward its target instead of snapping to the scroll
     position. One fold line for both columns, one pace, so each row
     folds as a pair. The crest is the bottom edge of the pinned
     heading, measured live, so it follows the taller two-line
     heading and the visible filter row. */
  function tick() {
    if (destroyed) return
    raf = requestAnimationFrame(tick)
    if (reducedMotion) return
    const vh = window.innerHeight
    const foldBase = intro.getBoundingClientRect().bottom
    for (const c of cards) {
      const rect = c.el.getBoundingClientRect()
      if (rect.bottom < -80 || rect.top > vh + 400) continue
      const foldTarget = clamp((foldBase - rect.top) / (c.restH * 0.85), 0, 1)
      const entryTarget = clamp((rect.top - vh * 0.62) / (vh * 0.38), 0, 1)
      c.fold += (foldTarget - c.fold) * LERP
      c.entry += (entryTarget - c.entry) * LERP
      applyCurl(c)
      /* Play only while in view and mostly unfolded. A card that is
         curling away freezes on its current frame. */
      if (c.videos.length) {
        const shouldPlay = c.inView && c.fold < 0.5
        if (shouldPlay !== c.playing) {
          c.playing = shouldPlay
          c.videos.forEach((v) => {
            if (shouldPlay) v.play().catch(() => {})
            else v.pause()
          })
        }
      }
      c.el.style.pointerEvents = c.fold > 0.6 ? 'none' : ''
    }
  }

  /* Card sizes change with the viewport, so re-measure the frame and
     title heights after a resize and let the fold re-derive. */
  function onResize() {
    for (const c of cards) {
      c.info.style.height = ''
      c.frameH = c.media.offsetWidth * 0.75
      c.infoH = c.info.offsetHeight
      c.restH = c.frameH + c.infoH
    }
  }
  window.addEventListener('resize', onResize)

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
      for (const c of cards) if (c.unsync) c.unsync()
      window.removeEventListener('resize', onResize)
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

/* Case study template. Same section order as the reference spec:
   hero, overview and meta, hero media, concept exploration slider,
   narrative text, media stack, angled collage, brand section,
   recognition or delivered list, next project with a progress ring
   that auto-transitions. Every section is optional and driven by
   projects.json. */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

gsap.registerPlugin(ScrollTrigger)

const EASE = 'expo.out'

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/* The second frame for a tall video: the full video at its true
   portrait aspect ratio, never cropped or reframed. */
function fullFrameFigure(item) {
  const ratio = item.aspect === '4:5' ? '4 / 5' : '9 / 16'
  return `<figure class="cs-full-frame">
    <video src="${item.src}" ${item.poster ? `poster="${item.poster}"` : ''} muted loop playsinline preload="none" style="aspect-ratio: ${ratio}; object-fit: contain" aria-label="${escapeHtml((item.alt || 'Project video') + ', full frame')}"></video>
    <figcaption>Full frame</figcaption>
  </figure>`
}

function mediaFigure(item, { lazy = true, includeFullFrame = true } = {}) {
  if (item.type === 'video') {
    const first = `<figure>
      <video src="${item.src}" ${item.poster ? `poster="${item.poster}"` : ''} muted loop playsinline preload="none" aria-label="${escapeHtml(item.alt || 'Project video')}"></video>
      ${item.caption ? `<figcaption>${escapeHtml(item.caption)}</figcaption>` : ''}
    </figure>`
    /* Tall social videos play twice: the frame as designed, then the full
       video at its true portrait aspect ratio, never cropped or reframed.
       The hero's full frame is placed after the brief instead, so the
       hero only carries the first frame when it is moved. */
    if (item.tall && includeFullFrame) {
      return first + fullFrameFigure(item)
    }
    return first
  }
  return `<figure>
    <img src="${item.src}" alt="${escapeHtml(item.alt || 'Project visual')}" ${lazy ? 'loading="lazy"' : ''} />
    ${item.caption ? `<figcaption>${escapeHtml(item.caption)}</figcaption>` : ''}
  </figure>`
}

/* Concept groups, used only when a project splits its concept images
   into groups. A pair lays two cards side by side, a feature gives
   one card its own full page. Images keep their true aspect ratio
   and are never cropped. Projects without groups keep the slider. */
function conceptGroups(groups, project) {
  return groups.map((g) => {
    const items = g.images.map((img) => {
      const cls = g.layout === 'feature' ? 'cs-concept-feature-item' : 'cs-concept-pair-item'
      return `<figure class="${cls}"><img src="${img.src}" alt="${escapeHtml(img.alt || project.title + ' concept')}" loading="lazy" draggable="false" />${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ''}</figure>`
    }).join('')
    return g.layout === 'feature'
      ? `<div class="cs-concept-feature">${items}</div>`
      : `<div class="cs-concept-pair">${items}</div>`
  }).join('')
}

export function renderCaseStudy(app, { project, next, router, stream }) {
  const s = project.sections || {}
  const hero = s.hero_media || null
  /* A tall hero video plays twice: the first frame at the top, and the
     full frame after the brief, before the cut. Projects without a
     narrative keep the full frame right after the hero. */
  const heroFullFrame = hero && hero.type === 'video' && hero.tall && (s.narrative || []).length
    ? fullFrameFigure({ ...hero, alt: project.title + ' hero media' })
    : null
  const tags = project.tags && project.tags.length ? project.tags : [project.category]
  const triggers = []
  const observers = []
  const splits = []
  let destroyed = false
  let nextTimer = null

  if (stream) stream.hide()
  document.body.setAttribute('data-route', 'case-study')
  document.body.classList.toggle('dark-ui', !project.light_mode)
  document.body.style.backgroundColor = project.bg_color || '#f6f4ef'
  document.documentElement.style.setProperty('--project-bg', project.bg_color || '#f6f4ef')

  const heroVisual = hero && hero.type === 'video'
    ? (hero.poster || (project.images[0] && project.images[0].image))
    : (hero && hero.src) || (project.images[0] && project.images[0].image)

  const metaRight = []
  if (project.date) metaRight.push(['Date', project.date])
  if (project.client) metaRight.push(['Client', project.client])
  if (project.location) metaRight.push(['Location', project.location])

  const hasMeta = (project.services && project.services.length) || metaRight.length > 0

  app.innerHTML = `
  <article class="case-study ${project.light_mode ? '' : 'dark-ui'}">
    <section class="cs-section cs-hero">
      ${heroVisual ? `<div class="cs-hero-visual" aria-hidden="true"><img src="${heroVisual}" alt="" /></div>` : ''}
      <p class="cs-hero-kicker">${escapeHtml(project.title)} and Cornelius Chiemika</p>
      <h1>
        <span class="mask-line"><span class="serif-accent">Projects/</span></span>
        <span class="mask-line"><span>${escapeHtml(project.title)}</span></span>
      </h1>
      <div class="cs-hero-tags">
        ${tags.map((t, i) => `<span class="cs-hero-tag ${i % 2 === 1 ? 'serif-accent' : ''}">${escapeHtml(t)}</span>`).join('')}
      </div>
    </section>

    ${s.overview || hasMeta ? `
    <section class="cs-section cs-overview">
      ${s.overview ? `<p>${escapeHtml(s.overview)}</p>` : ''}
    </section>
    ${hasMeta ? `
    <section class="cs-section cs-meta">
      <div class="cs-meta-block">
        <h3>Services</h3>
        <ul>${(project.services || []).map((sv) => `<li>${escapeHtml(sv)}</li>`).join('')}</ul>
      </div>
      <div class="cs-meta-block">
        <dl>
          ${metaRight.map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}
        </dl>
        ${project.link ? `<a class="pill cs-view-project" href="${project.link}" target="_blank" rel="noopener"><span class="pill-label"><span>View project &searr;</span><span aria-hidden="true">View project &searr;</span></span></a>` : ''}
      </div>
    </section>` : ''}` : ''}

    ${hero ? `<section class="cs-hero-media">${mediaFigure({ ...hero, alt: project.title + ' hero media' }, { lazy: false, includeFullFrame: !heroFullFrame })}</section>` : ''}

    ${s.concept ? `
    <section class="cs-section cs-concept">
      <div class="cs-concept-head">
        <p class="cs-label">${escapeHtml(s.concept.label || 'Concept exploration')}</p>
        ${s.concept.caption ? `<p>${escapeHtml(s.concept.caption)}</p>` : ''}
      </div>
      ${s.concept.groups && s.concept.groups.length ? conceptGroups(s.concept.groups, project) : `
      <div class="cs-slider" data-slider>
        <div class="cs-slider-track">
          ${s.concept.images.map((img) => `<figure class="cs-slider-item"><img src="${img.src}" alt="${escapeHtml(img.alt || project.title + ' concept')}" loading="lazy" draggable="false" />${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ''}</figure>`).join('')}
        </div>
      </div>`}
    </section>` : ''}

    ${(s.narrative || []).map((n, i) => `
    <section class="cs-section cs-narrative" data-narrative>
      <h2>${escapeHtml(n.heading)}</h2>
      <p data-words>${escapeHtml(n.text)}</p>
    </section>${i === 0 && heroFullFrame ? `
    <section class="cs-section cs-stack">
      ${heroFullFrame}
    </section>` : ''}`).join('')}

    ${s.stack && s.stack.length ? `
    <section class="cs-section cs-stack">
      ${s.stack.map((item) => mediaFigure(item)).join('')}
    </section>` : ''}

    ${s.collage && s.collage.images && s.collage.images.length ? `
    <section class="cs-section cs-collage">
      <div class="cs-collage-track" data-collage>
        ${s.collage.images.map((src) => `<figure><img src="${src}" alt="${escapeHtml(project.title)} collage visual" loading="lazy" /></figure>`).join('')}
      </div>
    </section>` : ''}

    ${s.brand ? `
    <section class="cs-section cs-brand">
      <h2>${escapeHtml(s.brand.heading)}</h2>
      ${s.brand.text ? `<p>${escapeHtml(s.brand.text)}</p>` : ''}
      ${s.brand.images && s.brand.images.length ? `
      <div class="cs-brand-gallery">
        ${s.brand.images.map((img) => `<figure><img src="${img.src}" alt="${escapeHtml(img.alt || project.title + ' brand visual')}" loading="lazy" />${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ''}</figure>`).join('')}
      </div>` : ''}
    </section>` : ''}

    ${s.delivered && s.delivered.length ? `
    <section class="cs-section cs-recognition">
      <h2>What was delivered</h2>
      <ul>
        ${s.delivered.map((item) => `<li><span class="recognition-row"><span class="recognition-arrow">&nearr;</span>${escapeHtml(item)}</span></li>`).join('')}
      </ul>
    </section>` : ''}

    ${s.recognition && s.recognition.length ? `
    <section class="cs-section cs-recognition">
      <h2>Awards and Recognition</h2>
      <ul>
        ${s.recognition.map((r) => r.link
          ? `<li><a href="${r.link}" target="_blank" rel="noopener"><span class="recognition-arrow">&nearr;</span>${escapeHtml(r.title)}</a></li>`
          : `<li><span class="recognition-row"><span class="recognition-arrow">&nearr;</span>${escapeHtml(r.title)}</span></li>`).join('')}
      </ul>
    </section>` : ''}

    ${next ? `
    <section class="cs-section cs-next" data-next>
      <p class="cs-label">Next</p>
      <h2>
        <span class="mask-line"><span class="serif-accent">Projects/</span></span>
        <span class="mask-line"><span>${escapeHtml(next.title)}</span></span>
      </h2>
      <p class="cs-next-keep">(Keep scrolling)</p>
      <svg class="cs-next-ring" viewBox="0 0 92 92" aria-hidden="true">
        <circle class="ring-bg" cx="46" cy="46" r="42"></circle>
        <circle class="ring-fill" id="nextRingFill" cx="46" cy="46" r="42"></circle>
      </svg>
      <a class="cs-next-link" href="/projects/${next.slug}" data-nav>Open the next project, ${escapeHtml(next.title)}</a>
    </section>` : ''}

    <footer class="cs-footer">
      <p><a href="/projects" data-nav>&larr; All projects</a> &nbsp;.&nbsp; <a href="mailto:cornechrys@gmail.com">Say hello</a></p>
    </footer>
  </article>`

  /* Hero title lines rise from a mask */
  const maskSpans = app.querySelectorAll('.cs-hero .mask-line > span')
  gsap.fromTo(maskSpans, { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.08, ease: EASE, delay: 0.15 })

  /* Media reveal on enter */
  const figures = app.querySelectorAll('.cs-hero-media figure, .cs-stack figure, .cs-brand-gallery figure, .cs-concept-pair figure, .cs-concept-feature figure')
  figures.forEach((fig) => {
    const trigger = ScrollTrigger.create({
      trigger: fig,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.fromTo(fig, { clipPath: 'inset(12% 4% 12% 4%)', scale: 1.04 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.1, ease: EASE })
    })
    triggers.push(trigger)
  })

  /* Narrative word by word scroll scrub */
  const wordParas = app.querySelectorAll('[data-words]')
  wordParas.forEach((p) => {
    const split = new SplitType(p, { types: 'words' })
    splits.push(split)
    gsap.set(split.words, { opacity: 0.18 })
    const trigger = ScrollTrigger.create({
      trigger: p,
      start: 'top 82%',
      end: 'bottom 45%',
      scrub: 0.6,
      onUpdate: (self) => {
        const count = split.words.length
        const upto = Math.floor(self.progress * count)
        split.words.forEach((w, i) => {
          w.style.opacity = i < upto ? '1' : '0.18'
        })
      }
    })
    triggers.push(trigger)
  })

  /* Concept slider drag with inertia */
  const slider = app.querySelector('[data-slider]')
  if (slider) {
    const track = slider.querySelector('.cs-slider-track')
    let offset = 0
    let velocity = 0
    let dragging = false
    let startX = 0
    let startOffset = 0
    let lastX = 0
    let raf = 0

    function bounds() {
      const max = Math.min(0, slider.clientWidth - track.scrollWidth - 24)
      return { min: max, max: 0 }
    }
    function apply() {
      track.style.transform = `translateX(${offset}px)`
    }
    function decay() {
      if (dragging) return
      velocity *= 0.94
      offset += velocity
      const b = bounds()
      if (offset < b.min) { offset = b.min; velocity = 0 }
      if (offset > b.max) { offset = b.max; velocity = 0 }
      apply()
      if (Math.abs(velocity) > 0.2) raf = requestAnimationFrame(decay)
    }
    slider.addEventListener('pointerdown', (e) => {
      dragging = true
      startX = e.clientX
      lastX = e.clientX
      startOffset = offset
      velocity = 0
      cancelAnimationFrame(raf)
      slider.setPointerCapture(e.pointerId)
    })
    slider.addEventListener('pointermove', (e) => {
      if (!dragging) return
      velocity = e.clientX - lastX
      lastX = e.clientX
      offset = startOffset + (e.clientX - startX)
      const b = bounds()
      if (offset < b.min - 60) offset = b.min - 60
      if (offset > b.max + 60) offset = b.max + 60
      apply()
    })
    function endDrag() {
      if (!dragging) return
      dragging = false
      raf = requestAnimationFrame(decay)
    }
    slider.addEventListener('pointerup', endDrag)
    slider.addEventListener('pointercancel', endDrag)
  }

  /* Collage slow horizontal drift tied to scroll */
  const collage = app.querySelector('[data-collage]')
  if (collage) {
    const trigger = ScrollTrigger.create({
      trigger: collage,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.8,
      onUpdate: (self) => {
        gsap.set(collage, { x: -140 + self.progress * 280 })
      }
    })
    triggers.push(trigger)
  }

  /* Videos play only in view, click toggles play and pause */
  const videos = app.querySelectorAll('video')
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target
        if (destroyed) return
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      }
    },
    { threshold: 0.35 }
  )
  videos.forEach((v) => io.observe(v))
  observers.push(io)
  videos.forEach((v) => {
    v.addEventListener('click', () => {
      if (v.paused) v.play().catch(() => {})
      else v.pause()
    })
  })

  /* Recognition and delivered rows slide in */
  const rows = app.querySelectorAll('.cs-recognition li')
  if (rows.length) {
    gsap.set(rows, { y: 28, opacity: 0 })
    const trigger = ScrollTrigger.create({
      trigger: rows[0].closest('.cs-recognition'),
      start: 'top 85%',
      once: true,
      onEnter: () => gsap.to(rows, { y: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: EASE })
    })
    triggers.push(trigger)
  }

  /* Next project progress ring and auto transition */
  const nextSection = app.querySelector('[data-next]')
  if (nextSection && next) {
    const ring = document.getElementById('nextRingFill')
    const CIRC = 264
    const trigger = ScrollTrigger.create({
      trigger: nextSection,
      start: 'top 75%',
      end: 'bottom 55%',
      scrub: 0.4,
      onUpdate: (self) => {
        if (destroyed) return
        const p = self.progress
        if (ring) ring.style.strokeDashoffset = String(CIRC - CIRC * p)
        if (p >= 0.995) {
          if (!nextTimer) {
            nextTimer = setTimeout(() => {
              if (destroyed) return
              gsap.to(document.body, { backgroundColor: next.bg_color || '#f6f4ef', duration: 0.9, ease: EASE })
              router.go(`/projects/${next.slug}`)
            }, 650)
          }
        } else if (nextTimer) {
          clearTimeout(nextTimer)
          nextTimer = null
        }
      }
    })
    triggers.push(trigger)
  }

  /* Refresh measurements once images settle */
  const imgs = app.querySelectorAll('img')
  imgs.forEach((img) => {
    if (img.complete) return
    img.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
  })
  requestAnimationFrame(() => ScrollTrigger.refresh())

  window.scrollTo(0, 0)

  return {
    destroy() {
      destroyed = true
      if (nextTimer) clearTimeout(nextTimer)
      triggers.forEach((t) => t.kill())
      observers.forEach((o) => o.disconnect())
      splits.forEach((s) => {
        try { s.revert() } catch (err) { /* already reverted */ }
      })
      app.innerHTML = ''
    }
  }
}

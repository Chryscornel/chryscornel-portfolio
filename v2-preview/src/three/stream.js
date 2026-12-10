/* Three.js depth stream for the projects listing.
   Cards float in a soft foggy space with slow drifting amber dust.
   Scrolling moves cards along the Z axis and the list wraps, so cards
   recycle through the fog. Film grain and vignette are DOM overlays;
   chromatic aberration runs as a single custom shader pass.
   If WebGL is unavailable the module reports webglOK false and the
   caller renders the DOM fallback list instead. */

import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import gsap from 'gsap'

const PAPER = 0xf6f4ef
const AMBER = 0xffb703
const CARD_W = 4.6
const CARD_H = 2.42
const SPACING = 3.4
const FRONT_Z = -10.5
const LERP = 0.09

const AberrationShader = {
  uniforms: {
    tDiffuse: { value: null },
    amount: { value: 0.0016 }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float amount;
    varying vec2 vUv;
    void main() {
      vec2 dir = vUv - 0.5;
      float r2 = dot(dir, dir);
      vec2 offset = dir * amount * r2 * 4.0;
      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      gl_FragColor = vec4(r, g, b, 1.0);
    }
  `
}

function wrap(value, max) {
  return ((value % max) + max) % max
}

function makeParticleSprite() {
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 64
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.4, 'rgba(255,255,255,0.5)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

export function createStream({ canvas, onFrame }) {
  let frameHandler = onFrame || null
  let renderer = null
  let composer = null
  let scene = null
  let camera = null
  let clock = new THREE.Clock()
  let webglOK = true

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance'
    })
  } catch (err) {
    webglOK = false
  }
  if (renderer) {
    const test = renderer.getContext()
    if (!test) webglOK = false
  }
  if (!webglOK || !renderer) {
    return {
      webglOK: false,
      setProjects() {},
      setScrollProgress() {},
      show() {},
      hide() {},
      setBackground() {},
      destroy() {}
    }
  }

  const isSmall = window.innerWidth < 768
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2))
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.outputColorSpace = THREE.SRGBColorSpace

  scene = new THREE.Scene()
  scene.background = new THREE.Color(PAPER)
  scene.fog = new THREE.Fog(PAPER, 14, 30)

  camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 100)
  camera.position.set(0, 0, 0)
  camera.lookAt(0, 0, -1)

  const ambient = new THREE.AmbientLight(0xffffff, 1.15)
  scene.add(ambient)
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.9)
  dirLight.position.set(4, 6, 4)
  scene.add(dirLight)

  /* Amber dust particles */
  const PARTICLE_COUNT = 260
  const pGeo = new THREE.BufferGeometry()
  const pBase = new Float32Array(PARTICLE_COUNT * 3)
  const pSeed = new Float32Array(PARTICLE_COUNT)
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    pBase[i * 3] = (Math.random() - 0.5) * 24
    pBase[i * 3 + 1] = (Math.random() - 0.5) * 13
    pBase[i * 3 + 2] = 8 - Math.random() * 38
    pSeed[i] = Math.random() * Math.PI * 2
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pBase.slice(), 3))
  const pMat = new THREE.PointsMaterial({
    color: AMBER,
    size: 0.14,
    map: makeParticleSprite(),
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  })
  const particles = new THREE.Points(pGeo, pMat)
  scene.add(particles)

  /* Post processing: render pass plus one chromatic aberration pass */
  let useComposer = true
  try {
    composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const aberration = new ShaderPass(AberrationShader)
    composer.addPass(aberration)
  } catch (err) {
    useComposer = false
    composer = null
  }

  const loader = new THREE.TextureLoader()
  loader.setCrossOrigin('anonymous')

  let projects = []
  let groups = []
  let scrollTarget = 0
  let scrollCurrent = 0
  let scrollVelocity = 0
  let lastScroll = 0
  let visible = true
  let destroyed = false
  const tmpVec = new THREE.Vector3()

  function loadTexture(src) {
    return new Promise((resolve) => {
      loader.load(
        src,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace
          tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy())
          resolve(tex)
        },
        undefined,
        () => resolve(null)
      )
    })
  }

  function disposeGroup(group) {
    group.traverse((obj) => {
      if (obj.isMesh) {
        if (obj.geometry) obj.geometry.dispose()
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        for (const m of mats) {
          if (m.map && m.map.isVideoTexture) {
            const video = m.map.image
            if (video && video.pause) video.pause()
          }
          if (m.map) m.map.dispose()
          m.dispose()
        }
      }
    })
    scene.remove(group)
  }

  async function buildCard(project) {
    const group = new THREE.Group()
    group.userData.project = project
    const geo = new THREE.PlaneGeometry(CARD_W, CARD_H)
    const media = project.videos && project.videos.length ? project.videos[0] : null
    let texture = null

    if (media) {
      texture = await loadTexture(media.poster || (project.images[0] && project.images[0].image))
      const videoEl = document.createElement('video')
      videoEl.muted = true
      videoEl.loop = true
      videoEl.playsInline = true
      videoEl.preload = 'metadata'
      videoEl.src = media.src
      videoEl.addEventListener('canplay', () => {
        if (destroyed) return
        const vTex = new THREE.VideoTexture(videoEl)
        vTex.colorSpace = THREE.SRGBColorSpace
        const mesh = group.children[0]
        if (mesh) {
          if (mesh.material.map) mesh.material.map.dispose()
          mesh.material.map = vTex
          mesh.material.needsUpdate = true
        }
        group.userData.videoEl = videoEl
      })
      videoEl.load()
    } else if (project.images && project.images[0]) {
      texture = await loadTexture(project.images[0].image)
    }

    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      fog: true
    })
    if (texture) mat.map = texture
    const mesh = new THREE.Mesh(geo, mat)
    mesh.userData.isCard = true
    group.add(mesh)
    group.position.z = FRONT_Z
    scene.add(group)
    return group
  }

  async function setProjects(next) {
    for (const g of groups) disposeGroup(g)
    groups = []
    projects = next.slice()
    scrollTarget = 0
    scrollCurrent = 0
    const built = await Promise.all(projects.map((p) => buildCard(p)))
    if (destroyed) return
    groups = built.filter(Boolean)
  }

  function setScrollProgress(p) {
    scrollTarget = Math.max(0, Math.min(1, p)) * Math.max(projects.length, 1)
  }

  function projectToScreen(x, y, z) {
    tmpVec.set(x, y, z).project(camera)
    return {
      x: (tmpVec.x * 0.5 + 0.5) * window.innerWidth,
      y: (-tmpVec.y * 0.5 + 0.5) * window.innerHeight,
      behind: tmpVec.z > 1
    }
  }

  function tick() {
    if (destroyed || !visible) return
    const dt = Math.min(clock.getDelta(), 0.05)
    const t = clock.elapsedTime

    scrollVelocity = scrollTarget - scrollCurrent
    scrollCurrent += scrollVelocity * LERP
    lastScroll = scrollCurrent

    /* Particles drift */
    const pos = pGeo.attributes.position
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const s = pSeed[i]
      pos.array[i * 3] = pBase[i * 3] + Math.sin(t * 0.12 + s) * 0.6
      pos.array[i * 3 + 1] = pBase[i * 3 + 1] + Math.sin(t * 0.09 + s * 1.7) * 0.45
    }
    pos.needsUpdate = true

    const n = Math.max(groups.length, 1)
    const states = []
    for (let i = 0; i < groups.length; i++) {
      const group = groups[i]
      const depth = wrap(i - scrollCurrent, n)
      const z = FRONT_Z - depth * SPACING
      group.position.z = z
      group.position.y = Math.sin(t * 0.5 + i * 1.3) * 0.08
      group.rotation.y = THREE.MathUtils.clamp(scrollVelocity * 0.02, -0.08, 0.08)
      group.visible = z > -30

      const videoEl = group.userData.videoEl
      if (videoEl) {
        if (depth < 1.2 && videoEl.paused) videoEl.play().catch(() => {})
        if (depth > 2.5 && !videoEl.paused) videoEl.pause()
      }

      const center = projectToScreen(0, 0, z)
      const bottom = projectToScreen(0, -CARD_H / 2, z)
      const top = projectToScreen(0, CARD_H / 2, z)
      const width = Math.abs(projectToScreen(CARD_W / 2, 0, z).x - projectToScreen(-CARD_W / 2, 0, z).x)
      const opacity = depth < 0.6 ? 1 : depth < 1.6 ? 0.9 : depth < 2.6 ? 0.4 : 0
      states.push({
        project: group.userData.project,
        depth,
        x: center.x,
        y: bottom.y,
        height: Math.abs(bottom.y - top.y),
        width,
        opacity,
        visible: group.visible && !center.behind && opacity > 0
      })
    }

    if (useComposer && composer) composer.render()
    else renderer.render(scene, camera)

    if (frameHandler) frameHandler(states)
  }

  gsap.ticker.add(tick)

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
    if (composer) composer.setSize(window.innerWidth, window.innerHeight)
  }
  window.addEventListener('resize', onResize)

  function setBackground(colorHex, animate = true) {
    const target = new THREE.Color(colorHex)
    if (!animate) {
      scene.background = target
      scene.fog.color.copy(target)
      return
    }
    gsap.to(scene.background, {
      r: target.r,
      g: target.g,
      b: target.b,
      duration: 1.1,
      ease: 'expo.out'
    })
    gsap.to(scene.fog.color, {
      r: target.r,
      g: target.g,
      b: target.b,
      duration: 1.1,
      ease: 'expo.out'
    })
  }

  return {
    webglOK: true,
    setProjects,
    setScrollProgress,
    setFrameHandler(fn) {
      frameHandler = fn
    },
    show() {
      visible = true
      canvas.style.display = ''
    },
    hide() {
      visible = false
      canvas.style.display = 'none'
    },
    setBackground,
    destroy() {
      destroyed = true
      gsap.ticker.remove(tick)
      window.removeEventListener('resize', onResize)
      for (const g of groups) disposeGroup(g)
      pGeo.dispose()
      pMat.dispose()
      if (composer) composer.dispose()
      renderer.dispose()
    }
  }
}

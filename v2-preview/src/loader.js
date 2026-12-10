/* Loader gate. Shows a progress bar while projects.json and the first
   media preload, then asks for a click before starting, which is what
   unlocks the scene. There is no audio track in this build, so both
   buttons simply enter; the quiet one is kept for parity with the
   reference gate. */

import gsap from 'gsap'

const EASE = 'expo.out'

export function createLoader({ onEnter }) {
  const loader = document.getElementById('loader')
  /* The amber arc draws itself around the C when the browser can animate
     a registered custom property; otherwise it simply fades in. */
  if (window.CSS && CSS.registerProperty) {
    loader.querySelector('.loader-mark')?.classList.add('has-sweep')
  }
  const fill = document.getElementById('loaderProgressFill')
  const percent = document.getElementById('loaderPercent')
  const enterBtn = document.getElementById('loaderEnter')
  const quietBtn = document.getElementById('loaderEnterQuiet')
  let entered = false
  let progress = 0

  function setProgress(value) {
    progress = Math.max(progress, Math.min(100, Math.round(value)))
    fill.style.width = progress + '%'
    percent.textContent = progress + '%'
    if (progress >= 100) {
      enterBtn.disabled = false
      enterBtn.focus()
    }
  }

  function enter() {
    if (entered) return
    entered = true
    sessionStorage.setItem('cc-entered', '1')
    gsap.to(loader, {
      yPercent: -100,
      duration: 1.1,
      ease: EASE,
      onComplete: () => {
        loader.remove()
        if (onEnter) onEnter()
      }
    })
  }

  enterBtn.addEventListener('click', enter)
  quietBtn.addEventListener('click', enter)
  loader.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !enterBtn.disabled) enter()
  })

  return {
    setProgress,
    enter,
    isEntered: () => entered,
    /* If the visitor already entered this session, skip the gate. */
    skipIfEntered() {
      if (sessionStorage.getItem('cc-entered') === '1') {
        loader.remove()
        entered = true
        return true
      }
      return false
    }
  }
}

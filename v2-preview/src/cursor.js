/* Custom cursor. Ring trails the pointer with easing and switches state:
   default, hover (over links and buttons), drag (over the concept slider)
   and video play or pause (over videos). Hidden on touch devices by CSS. */

export function createCursor() {
  const cursor = document.getElementById('cursor')
  const label = document.getElementById('cursorLabel')
  if (!cursor) return { setState() {}, setLabel() {}, destroy() {} }

  const finePointer = window.matchMedia('(pointer: fine)').matches
  if (!finePointer) {
    cursor.remove()
    return { setState() {}, setLabel() {}, destroy() {} }
  }

  let x = window.innerWidth / 2
  let y = window.innerHeight / 2
  let ringX = x
  let ringY = y
  let raf = 0
  let state = 'default'

  function render() {
    ringX += (x - ringX) * 0.18
    ringY += (y - ringY) * 0.18
    cursor.style.transform = `translate(${ringX}px, ${ringY}px)`
    raf = requestAnimationFrame(render)
  }
  raf = requestAnimationFrame(render)

  function setState(next) {
    if (next === state) return
    state = next
    cursor.setAttribute('data-state', next)
  }

  function setLabel(text) {
    label.textContent = text || ''
  }

  function onMove(e) {
    x = e.clientX
    y = e.clientY
    const target = e.target
    if (!target || !target.closest) return
    if (target.closest('.cs-slider')) {
      setState('drag')
      setLabel('Drag')
      return
    }
    if (target.closest('video')) {
      const video = target.closest('video')
      setState(video.paused ? 'video-play' : 'video-pause')
      setLabel(video.paused ? 'Play' : 'Pause')
      return
    }
    if (target.closest('a, button, .filter-chip')) {
      setState('hover')
      setLabel('')
      return
    }
    setState('default')
    setLabel('')
  }

  function onLeave() {
    setState('default')
    setLabel('')
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('mouseleave', onLeave)

  return {
    setState,
    setLabel,
    destroy() {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }
}

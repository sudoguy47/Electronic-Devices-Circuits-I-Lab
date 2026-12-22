/**
 * Single Lenis instance + single RAF loop shared by the page.
 * - Wheel is smoothed on pointer-fine devices; native touch scrolling and
 *   momentum on Android/tablets are preserved (syncTouch: false).
 * - Disabled entirely under prefers-reduced-motion.
 * - Anchor navigation handled with sticky-nav offset; nested scrollers bypass Lenis.
 * - Exposed destroy() for clean unmount.
 */
import Lenis from '../../assets/vendor/lenis.mjs'

let lenis = null
let rafId = 0
let frameCallback = null
let anchorHandler = null
let mediaQuery = null
let motionListener = null

const nestedSelectors = '.concepts__rail, .labs__rail-sticky, aside nav, .scroll-x, [data-lenis-prevent]'

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function installAnchors(offset) {
  anchorHandler = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.target.closest?.('a[href^="#"]')
    if (!link) return
    const id = link.getAttribute('href').slice(1)
    const target = id && document.getElementById(id)
    if (!target || !lenis) return
    event.preventDefault()
    lenis.scrollTo(target, { offset, duration: 1.05 })
    if (link.dataset.lab) document.getElementById('lab-' + link.dataset.lab)?.focus({ preventScroll: true })
    history.replaceState(null, '', '#' + id)
  }
  document.addEventListener('click', anchorHandler)
}

export function initSmoothScroll({ anchors = false, offset = 0, onFrame = null } = {}) {
  if (lenis) return lenis
  if (reducedMotion()) return null

  frameCallback = onFrame
  lenis = new Lenis({
    autoRaf: false,
    smoothWheel: true,
    syncTouch: false,
    // Time-based easing (not fps-dependent lerp) avoids velocity jitter when frame times vary.
    duration: 1.15,
    wheelMultiplier: 1,
    anchors: false,
    prevent: (node) => !!node?.closest?.(nestedSelectors)
  })

  const loop = (time) => {
    lenis.raf(time)
    frameCallback?.(time, lenis.scroll)
    rafId = requestAnimationFrame(loop)
  }
  rafId = requestAnimationFrame(loop)

  if (anchors) installAnchors(offset)

  // Clean up if the user enables reduced motion mid-session.
  mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionListener = (e) => { if (e.matches) destroySmoothScroll() }
  mediaQuery.addEventListener?.('change', motionListener)
  return lenis
}

export function getLenis() {
  return lenis
}

export function destroySmoothScroll() {
  if (rafId) cancelAnimationFrame(rafId)
  rafId = 0
  if (anchorHandler) document.removeEventListener('click', anchorHandler)
  anchorHandler = null
  if (mediaQuery && motionListener) mediaQuery.removeEventListener?.('change', motionListener)
  mediaQuery = null
  motionListener = null
  if (lenis) lenis.destroy()
  lenis = null
  frameCallback = null
}

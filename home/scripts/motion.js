/* Optimized scroll storytelling engine: IO-driven, cached layout, zero reads in scroll. */
import { initSmoothScroll, destroySmoothScroll, getLenis } from './smooth-scroll.js'

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const root = document.documentElement
const fineDesktop = !reduced && !window.matchMedia('(pointer: coarse)').matches && window.innerWidth >= 960

let revealIO, counterIO, sectionIO, panelIO, parallaxIO
let maxScroll = 1
let ticking = false
const parallaxCache = new Map() // element -> {top, height, speed}
const activeParallax = new Set()

function measure() {
  maxScroll = Math.max(1, root.scrollHeight - window.innerHeight)
  for (const el of parallaxCache.keys()) {
    parallaxCache.set(el, {
      top: el.getBoundingClientRect().top + window.scrollY,
      height: el.offsetHeight,
      speed: Number(el.dataset.parallax || 0.06)
    })
  }
}

let navEl = null
let progressEl = null
let lastProgressKey = -1
let lastScrolled = null
const lastParallaxPx = new Map()

function updateScrollUI(y) {
  navEl ||= document.querySelector('.nav')
  progressEl ||= document.querySelector('.nav__progress')

  // Quantized progress: writing a :root custom property every frame forces
  // style recalculation across every var() consumer — write the bar directly, only on change.
  const progressKey = Math.round(Math.min(1, y / maxScroll) * 500)
  if (progressEl && progressKey !== lastProgressKey) {
    lastProgressKey = progressKey
    progressEl.style.transform = 'scaleX(' + (progressKey / 500) + ')'
  }

  const scrolled = y > 24
  if (navEl && scrolled !== lastScrolled) {
    lastScrolled = scrolled
    navEl.classList.toggle('is-scrolled', scrolled)
  }

  // Integer-pixel parallax only when the offset actually changes (sub-pixel writes repaint).
  const mid = y + window.innerHeight / 2
  for (const el of activeParallax) {
    const m = parallaxCache.get(el)
    if (!m) continue
    const px = Math.round((mid - (m.top + m.height / 2)) * -m.speed)
    if (lastParallaxPx.get(el) !== px) {
      lastParallaxPx.set(el, px)
      el.style.setProperty('--parallax', px + 'px')
    }
  }
}

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    updateScrollUI(getLenis()?.scroll ?? window.scrollY)
    ticking = false
  })
}

let resizeHandler = null

function observeReveals(scope) {
  const items = [...scope.querySelectorAll('[data-reveal]:not(.is-visible)')]
  if (!items.length) return
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'))
    return
  }
  revealIO ||= new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      e.target.classList.add('is-visible')
      revealIO.unobserve(e.target)
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
  items.forEach((el) => revealIO.observe(el))
}

function observeCounters(scope) {
  const items = [...scope.querySelectorAll('[data-count]')]
  if (!items.length || reduced || !('IntersectionObserver' in window)) return
  counterIO ||= new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      const el = e.target
      const target = Number(el.dataset.count)
      const start = performance.now()
      const step = (now) => {
        const p = Math.min(1, (now - start) / 950)
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3)))).padStart(Number(el.dataset.pad || 0), '0')
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
      counterIO.unobserve(el)
    }
  }, { threshold: 0.5 })
  items.forEach((el) => counterIO.observe(el))
}

function observeParallax(scope) {
  if (!fineDesktop || !('IntersectionObserver' in window)) return
  const items = [...scope.querySelectorAll('[data-parallax]')].filter((el) => !parallaxCache.has(el))
  if (!items.length) return
  items.forEach((el) => parallaxCache.set(el, { top: 0, height: 0, speed: Number(el.dataset.parallax || 0.06) }))
  parallaxIO ||= new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) activeParallax.add(e.target)
      else activeParallax.delete(e.target)
    }
  }, { rootMargin: '120px 0px' })
  items.forEach((el) => parallaxIO.observe(el))
  measure()
}

function observeSections(scope) {
  const navLinks = [...document.querySelectorAll('.nav__link[href^="#"], .nav__bottom-item[data-section]')]
  const sections = navLinks.map((a) => {
    const id = a.classList.contains('nav__bottom-item') ? a.dataset.section : a.getAttribute('href').slice(1)
    return document.getElementById(id)
  }).filter(Boolean)
  if (!sections.length || !('IntersectionObserver' in window)) return
  sectionIO?.disconnect()
  sectionIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      navLinks.forEach((a) => {
        const id = a.classList.contains('nav__bottom-item') ? a.dataset.section : a.getAttribute('href').slice(1)
        const active = id === e.target.id
        a.classList.toggle('is-active', active)
        if (active) a.setAttribute('aria-current', 'location')
        else a.removeAttribute('aria-current')
      })
    }
  }, { rootMargin: '-30% 0px -55% 0px' })
  sections.forEach((s) => sectionIO.observe(s))
}

function observeLabPanels(scope) {
  const panels = [...scope.querySelectorAll('.lab-panel')]
  if (!panels.length || !('IntersectionObserver' in window)) return
  panelIO ||= new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      const id = e.target.dataset.lab
      document.querySelectorAll('.labs__index a').forEach((a) => a.classList.toggle('is-active', a.dataset.lab === id))
    }
  }, { rootMargin: '-28% 0px -52% 0px' })
  panels.forEach((p) => panelIO.observe(p))
}

/** Register observers for dynamically mounted content. */
export function observeDynamic(scope = document) {
  observeReveals(scope)
  observeCounters(scope)
  observeParallax(scope)
  observeSections(scope)
  observeLabPanels(scope)
  measure()
  onScroll()
}

function initDrawer() {
  const toggle = document.querySelector('.nav__toggle')
  const drawer = document.querySelector('.nav__drawer')
  if (!toggle || !drawer) return
  const focusables = () => [...drawer.querySelectorAll('a[href]')]
  const close = (restore = true) => {
    if (!drawer.classList.contains('is-open')) return
    drawer.classList.remove('is-open')
    toggle.setAttribute('aria-expanded', 'false')
    document.body.style.overflow = ''
    if (restore) toggle.focus()
  }
  toggle.addEventListener('click', () => {
    const open = !drawer.classList.contains('is-open')
    drawer.classList.toggle('is-open', open)
    toggle.setAttribute('aria-expanded', String(open))
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) focusables()[0]?.focus()
  })
  drawer.addEventListener('click', (e) => { if (e.target.closest('a')) close(false) })
  window.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('is-open')) return
    if (e.key === 'Escape') return close()
    if (e.key !== 'Tab') return
    const items = focusables()
    if (e.shiftKey && document.activeElement === items[0]) { e.preventDefault(); items[items.length - 1].focus() }
    else if (!e.shiftKey && document.activeElement === items[items.length - 1]) { e.preventDefault(); items[0].focus() }
  })
}

export function initMotion() {
  requestAnimationFrame(() => root.classList.add('is-ready'))
  observeDynamic(document)

  // Overview layers light up once (pure CSS class toggle)
  const layersTarget = document.querySelector('.overview__layers')
  if (layersTarget && 'IntersectionObserver' in window) {
    const lio = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return
      document.querySelectorAll('.layer').forEach((l, i) => setTimeout(() => l.classList.add('is-lit'), i * 110))
      lio.disconnect()
    }, { threshold: 0.25 })
    lio.observe(layersTarget)
  }

  initDrawer()

  // Lenis drives ONE rAF loop; reduced-motion uses a passive event-driven fallback.
  // Lenis reads html's scroll-padding-top (--nav-h + 16px) automatically.
  const lenis = initSmoothScroll({
    anchors: true,
    offset: 0,
    onFrame: (_time, y) => updateScrollUI(y)
  })
  if (!lenis) {
    window.addEventListener('scroll', onScroll, { passive: true })
  }

  let resizePending = false
  resizeHandler = () => {
    if (resizePending) return
    resizePending = true
    requestAnimationFrame(() => { measure(); updateScrollUI(getLenis()?.scroll ?? window.scrollY); resizePending = false })
  }
  window.addEventListener('resize', resizeHandler, { passive: true })
  // NOTE: no body ResizeObserver — it fired measure() (layout reads) on every
  // height change (lazy chunks, fonts), causing forced-sync-layout jank mid-scroll.
  // observeDynamic() re-measures after lazy content mounts instead.

  window.addEventListener('pagehide', destroyMotion, { once: true })
  window.__edcHome = { lenis: getLenis, destroy: destroyMotion }
}

export function destroyMotion() {
  destroySmoothScroll()
  if (resizeHandler) window.removeEventListener('resize', resizeHandler)
  resizeHandler = null
  revealIO?.disconnect(); revealIO = null
  counterIO?.disconnect(); counterIO = null
  sectionIO?.disconnect(); sectionIO = null
  panelIO?.disconnect(); panelIO = null
  parallaxIO?.disconnect(); parallaxIO = null
}

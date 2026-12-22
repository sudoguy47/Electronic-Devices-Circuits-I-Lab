/* Lightweight scroll-driven storytelling engine. No external dependencies. */

export function initMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const root = document.documentElement

  requestAnimationFrame(() => root.classList.add('is-ready'))

  // 1. Staggered scroll reveals
  const reveals = [...document.querySelectorAll('[data-reveal]')]
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'))
  } else {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    reveals.forEach((el) => io.observe(el))
  }

  // 2. Count-up telemetry (real catalog numbers)
  const counters = [...document.querySelectorAll('[data-count]')]
  if (!reduced && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target
        const target = Number(el.dataset.count)
        const start = performance.now()
        const dur = 950
        const step = (now) => {
          const p = Math.min(1, (now - start) / dur)
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3)))).padStart(Number(el.dataset.pad || 0), '0')
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
        cio.unobserve(el)
      }
    }, { threshold: 0.5 })
    counters.forEach((el) => cio.observe(el))
  }

  // 3. Scroll progress + gentle parallax + nav state
  const nav = document.querySelector('.nav')
  let ticking = false
  const allowParallax = !reduced && !window.matchMedia('(pointer: coarse)').matches && window.innerWidth >= 960
  const parallaxEls = allowParallax ? [...document.querySelectorAll('[data-parallax]')] : []
  const onScroll = () => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      root.style.setProperty('--scroll-progress', String(Math.min(1, window.scrollY / max)))
      nav?.classList.toggle('is-scrolled', window.scrollY > 24)
      const mid = window.innerHeight / 2
      for (const el of parallaxEls) {
        const r = el.getBoundingClientRect()
        const speed = Number(el.dataset.parallax || 0.06)
        const offset = (r.top + r.height / 2 - mid) * -speed
        el.style.setProperty('--parallax', offset.toFixed(1) + 'px')
      }
      ticking = false
    })
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  // 4. Active nav section highlighting (top links + mobile bottom navigation)
  const navLinks = [...document.querySelectorAll('.nav__link[href^="#"], .nav__bottom-item[data-section]')]
  const sections = [...new Map(navLinks.map((a) => {
    const id = a.classList.contains('nav__bottom-item') ? a.dataset.section : a.getAttribute('href').slice(1)
    const el = document.getElementById(id)
    return el ? [el.id, el] : [id, null]
  }).filter(([, el]) => el)).values()]
  if ('IntersectionObserver' in window && sections.length) {
    const sio = new IntersectionObserver((entries) => {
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
    sections.forEach((s) => sio.observe(s))
  }

  // 5. Overview topology layers light up as the composition enters
  const layers = [...document.querySelectorAll('.layer')]
  if ('IntersectionObserver' in window && layers.length) {
    const lio = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        layers.forEach((l, i) => setTimeout(() => l.classList.add('is-lit'), i * 110))
        lio.disconnect()
      }
    }, { threshold: 0.25 })
    lio.observe(document.querySelector('.overview__layers'))
  }

  // 6. Sticky lab rail sync with scrolled lab panels
  const panels = [...document.querySelectorAll('.lab-panel')]
  const railLinks = [...document.querySelectorAll('.labs__index a')]
  if ('IntersectionObserver' in window && panels.length) {
    const pio = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const id = e.target.dataset.lab
        railLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.lab === id))
      }
    }, { rootMargin: '-28% 0px -52% 0px' })
    panels.forEach((p) => pio.observe(p))
  }

  // 7. Mobile drawer with focus management and Tab containment
  const toggle = document.querySelector('.nav__toggle')
  const drawer = document.querySelector('.nav__drawer')
  if (toggle && drawer) {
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
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    })
  }
}

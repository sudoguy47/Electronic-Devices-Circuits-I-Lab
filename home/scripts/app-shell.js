/**
 * Shared application shell for the compiled lab app:
 * - Home button matching the homepage's "Enter Lab" CTA
 * - Same bottom navigation used on the homepage (mobile)
 * - Lands directly on #/experiments instead of the dashboard
 */
import { initSmoothScroll, getLenis, destroySmoothScroll } from './smooth-scroll.js'

;(function () {
  const HOME = './index.html'
  const ARROW = `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H4m4.5-4.5L4 8l4.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>`
  const ICONS = {
    home: `<svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true"><path d="M3 9.5 10 3.5l7 6v7h-5v-5H8v5H3v-7Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
    labs: `<svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="6" height="6" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="3" width="6" height="6" stroke="currentColor" stroke-width="1.5"/><rect x="3" y="11" width="6" height="6" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="11" width="6" height="6" stroke="currentColor" stroke-width="1.5"/></svg>`,
    concepts: `<svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true"><path d="M3 14h3l2-8 4 8 2-4h3" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
    sim: `<svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true"><rect x="2.5" y="4" width="15" height="12" rx="1" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 11h2.5l1.5-3 2 5 1.5-2h3" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`
  }

  function normalizeHash() {
    const h = location.hash
    if (!h || h === '#' || h === '#/') {
      location.replace(location.pathname + location.search + '#/experiments')
      return true
    }
    return false
  }

  const shell = document.createElement('div')
  shell.id = 'app-shell'
  shell.innerHTML = `
    <a class="app-home-btn btn-primary" href="${HOME}">${ARROW}<span>Home</span></a>
    <nav class="app-bottom-nav" aria-label="Primary navigation">
      <a class="app-bottom-item" data-nav="home" href="${HOME}">${ICONS.home}<span>Home</span></a>
      <a class="app-bottom-item" data-nav="labs" href="#/experiments">${ICONS.labs}<span>Labs</span></a>
      <a class="app-bottom-item" data-nav="concepts" href="#/experiments/exp01?tab=theory">${ICONS.concepts}<span>Concepts</span></a>
      <a class="app-bottom-item" data-nav="sim" href="#/simulator">${ICONS.sim}<span>Simulator</span></a>
    </nav>`
  document.body.appendChild(shell)

  function paint() {
    normalizeHash()
    const h = location.hash || '#/experiments'
    const exp = h.match(/^#\/experiments\/(exp[\w-]+)/)?.[1] || 'exp01'
    shell.querySelector('[data-nav="concepts"]').href = '#/experiments/' + exp + '?tab=theory'
    let active = 'labs'
    if (h.includes('tab=theory')) active = 'concepts'
    else if (h.startsWith('#/simulator')) active = 'sim'
    shell.querySelectorAll('.app-bottom-item').forEach((a) => {
      const on = a.dataset.nav === active
      a.classList.toggle('is-active', on)
      if (on) a.setAttribute('aria-current', 'location')
      else a.removeAttribute('aria-current')
    })
  }

  window.addEventListener('hashchange', () => {
    paint()
    getLenis()?.resize()
  })
  normalizeHash()
  paint()

  // Smooth wheel scrolling without touching native Android touch momentum.
  initSmoothScroll({ anchors: false })
  window.addEventListener('pagehide', destroySmoothScroll, { once: true })

  // Sidebar brand returns to the homepage
  document.addEventListener('click', (e) => {
    const brand = e.target.closest('aside > div:first-child > a[href="#/"]')
    if (brand) {
      e.preventDefault()
      location.href = HOME
    }
  })
})()

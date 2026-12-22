import { appRoute, esc } from '../scripts/helpers.js'

const MARK = `<svg class="brand__mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <rect x="1" y="1" width="30" height="30" stroke="#33485c"/>
  <path d="M4 16 H10 M22 16 H28" stroke="var(--signal)" stroke-width="1.5"/>
  <path d="M10 10 L10 22 L21 16 Z" stroke="var(--signal)" stroke-width="1.5" stroke-linejoin="round"/>
  <line x1="21" y1="10" x2="21" y2="22" stroke="var(--signal-bright)" stroke-width="1.8"/>
  <circle cx="4" cy="16" r="1.8" fill="var(--signal)"/><circle cx="28" cy="16" r="1.8" fill="var(--signal)"/>
</svg>`

const MENU = `<svg viewBox="0 0 20 20" fill="none" width="20" height="20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="1.5"/></svg>`
const HOME = `<svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true"><path d="M3 9.5 10 3.5l7 6v7h-5v-5H8v5H3v-7Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`
const LABS = `<svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="6" height="6" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="3" width="6" height="6" stroke="currentColor" stroke-width="1.5"/><rect x="3" y="11" width="6" height="6" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="11" width="6" height="6" stroke="currentColor" stroke-width="1.5"/></svg>`
const CONCEPT = `<svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true"><path d="M3 14h3l2-8 4 8 2-4h3" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`
const ENTER = `<svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true"><path d="M3 10h12m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>`

export function renderNavbar({ course }) {
  const links = [
    ['#hero', 'Home'],
    ['#overview', 'Platform'],
    ['#labs', 'Labs'],
    ['#concepts', 'Concepts'],
    ['#simulation', 'Simulations'],
    ['#journey', 'Method']
  ]
  const bottom = [
    ['#hero', 'Home', HOME],
    ['#labs', 'Labs', LABS],
    ['#concepts', 'Concepts', CONCEPT],
    [appRoute('/experiments'), 'Enter Lab', ENTER]
  ]
  return `
  <header class="nav" id="top">
    <div class="nav__inner">
      <a class="brand" href="#hero">
        ${MARK}
        <span class="brand__text">
          <span class="brand__name">Electronic Devices &amp; Circuits I</span>
          <span class="brand__code">${esc(course.code)} · Interactive Laboratory</span>
        </span>
      </a>
      <nav class="nav__links" aria-label="Homepage sections">
        ${links.map(([href, label]) => `<a class="nav__link" href="${href}">${label}</a>`).join('')}
      </nav>
      <div class="nav__actions">
        <a class="btn btn--primary btn--sm" href="${appRoute('/experiments')}">Enter Lab</a>
        <button class="nav__toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">${MENU}</button>
      </div>
    </div>
    <div class="nav__progress" aria-hidden="true"></div>
  </header>
  <nav class="nav__drawer" id="mobile-drawer" aria-label="Full navigation">
    <div class="nav__drawer-label overline">Sections</div>
    ${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}
    <div class="nav__drawer-label overline">Platform</div>
    <a href="${appRoute('/experiments')}">All Experiments</a>
    <a href="${appRoute('/simulator')}">Circuit Simulator</a>
    <a href="${appRoute('/components')}">Component Library</a>
    <a href="${appRoute('/manuals')}">Lab Manuals</a>
  </nav>
  <nav class="nav__bottom" aria-label="Primary navigation">
    ${bottom.map(([href, label, icon]) => `<a class="nav__bottom-item" href="${href}"${href.startsWith('#') ? ` data-section="${href.slice(1)}"` : ''}>${icon}<span>${label}</span></a>`).join('')}
  </nav>`
}

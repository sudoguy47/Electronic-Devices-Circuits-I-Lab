/* HomePage composition — critical shell first, viewport-aware chunks thereafter. */
import { catalog } from './data/catalog.js'
import { initMotion, observeDynamic } from './scripts/motion.js'
import { renderNavbar } from './sections/navbar.js'
import { renderHero, mountHero } from './sections/hero.js'
import { renderOverview } from './sections/overview.js'

const labs = [...catalog.experiments].sort((a, b) => a.number - b.number)
const ctx = { catalog, labs, stats: catalog.counts, course: catalog.course }

document.getElementById('home').innerHTML = [
  renderNavbar(ctx),
  `<main id="main">`,
  renderHero(ctx),
  renderOverview(ctx),
  `<div id="trigger-discovery" aria-hidden="true"></div>`,
  `<div id="slot-labs" class="lazy-slot" style="min-height:1500px"></div>`,
  `<div id="slot-concepts" class="lazy-slot" style="min-height:900px"></div>`,
  `<div id="trigger-interactive" aria-hidden="true"></div>`,
  `<div id="slot-simulation" class="lazy-slot" style="min-height:900px"></div>`,
  `<div id="slot-journey" class="lazy-slot" style="min-height:700px"></div>`,
  `<div id="slot-start" class="lazy-slot" style="min-height:600px"></div>`,
  `</main>`,
  `<div id="slot-footer" class="lazy-slot" style="min-height:260px"></div>`
].join('\n')

mountHero()
initMotion()

let fullCatalogPromise
function getFullCatalog() {
  return fullCatalogPromise ||= import('./data/catalog-details.js').then(({ catalogDetails }) => ({
    ...catalog,
    experiments: catalogDetails.experiments,
    library: catalogDetails.library,
    defaults: catalogDetails.defaults
  }))
}

const loaded = new Set()

async function loadDiscovery() {
  if (loaded.has('discovery')) return
  loaded.add('discovery')
  const [full, labsMod, conceptsMod, mathMod] = await Promise.all([
    getFullCatalog(),
    import('./sections/labs.js'),
    import('./sections/concepts.js'),
    import('./scripts/math.js')
  ])
  const detailsCtx = { ...ctx, catalog: full, labs: [...full.experiments].sort((a, b) => a.number - b.number) }
  document.getElementById('slot-labs').innerHTML = labsMod.renderLabs(detailsCtx)
  document.getElementById('slot-concepts').innerHTML = conceptsMod.renderConcepts(detailsCtx)
  labsMod.mountLabs()
  conceptsMod.mountConcepts(detailsCtx)
  observeDynamic(document.getElementById('slot-labs'))
  observeDynamic(document.getElementById('slot-concepts'))
  mathMod.observeMath()
  cachePositions()
  checkScroll()
}

async function loadInteractive() {
  if (loaded.has('interactive')) return
  loaded.add('interactive')
  const [full, simMod, journeyMod, ctaMod, footerMod] = await Promise.all([
    getFullCatalog(),
    import('./sections/simulation.js'),
    import('./sections/journey.js'),
    import('./sections/final-cta.js'),
    import('./sections/footer.js')
  ])
  const detailsCtx = { ...ctx, catalog: full, labs: [...full.experiments].sort((a, b) => a.number - b.number) }
  document.getElementById('slot-simulation').innerHTML = simMod.renderSimulation(detailsCtx)
  document.getElementById('slot-journey').innerHTML = journeyMod.renderJourney(detailsCtx)
  document.getElementById('slot-start').innerHTML = ctaMod.renderFinalCTA()
  document.getElementById('slot-footer').innerHTML = footerMod.renderFooter(detailsCtx)
  simMod.mountSimulation(detailsCtx)
  journeyMod.mountJourney()
  observeDynamic(document.getElementById('slot-simulation'))
  observeDynamic(document.getElementById('slot-journey'))
  observeDynamic(document.getElementById('slot-start'))
}

function trigger(triggerId, loader) {
  const el = document.getElementById(triggerId)
  if (!el || !('IntersectionObserver' in window)) return loader()
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return
    io.disconnect()
    loader()
  }, { rootMargin: '350px 0px' })
  io.observe(el)
}

trigger('trigger-discovery', loadDiscovery)
trigger('trigger-interactive', loadInteractive)

// Fallback for fast flings / anchor jumps that skip the IO rootMargin band.
const triggers = [
  [document.getElementById('trigger-discovery'), loadDiscovery],
  [document.getElementById('trigger-interactive'), loadInteractive]
]
let positions = []
let checkQueued = false
function cachePositions() {
  positions = triggers.map(([el]) => el.getBoundingClientRect().top + window.scrollY)
}
function checkScroll() {
  if (checkQueued) return
  checkQueued = true
  requestAnimationFrame(() => {
    const reach = window.scrollY + window.innerHeight + 400
    triggers.forEach(([, loader], i) => { if (reach >= positions[i]) loader() })
    checkQueued = false
  })
}
cachePositions()
window.addEventListener('resize', cachePositions, { passive: true })
window.addEventListener('scroll', checkScroll, { passive: true })
checkScroll()

// Prepare upcoming discovery chunk when the user expresses intent via nav links.
document.querySelectorAll('.nav__link[href="#labs"], .nav__bottom-item[data-section="labs"], .btn[href="#labs"]').forEach((a) => {
  a.addEventListener('pointerenter', loadDiscovery, { once: true })
  a.addEventListener('focus', loadDiscovery, { once: true })
})

// Prefetch the lab application on CTA intent.
document.addEventListener('pointerenter', prefetchLab, true)
document.addEventListener('focusin', prefetchLab, true)
let labPrefetched = false
function prefetchLab(e) {
  if (labPrefetched || !e.target?.closest?.('a[href*="app.html"]')) return
  labPrefetched = true
  const link = document.createElement('link')
  link.rel = 'prefetch'
  link.href = './app.html'
  document.head.appendChild(link)
}

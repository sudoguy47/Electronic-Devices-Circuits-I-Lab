/* HomePage composition — data-driven, modular, no hardcoded lab count. */
import { catalog } from './data/catalog.js'
import { initMotion } from './scripts/motion.js'
import { observeMath } from './scripts/math.js'
import { renderNavbar } from './sections/navbar.js'
import { renderHero, mountHero } from './sections/hero.js'
import { renderOverview } from './sections/overview.js'
import { renderLabs, mountLabs } from './sections/labs.js'
import { renderConcepts, mountConcepts } from './sections/concepts.js'
import { renderSimulation, mountSimulation } from './sections/simulation.js'
import { renderJourney, mountJourney } from './sections/journey.js'
import { renderFinalCTA } from './sections/final-cta.js'
import { renderFooter } from './sections/footer.js'

const labs = [...catalog.experiments].sort((a, b) => a.number - b.number)
const stats = {
  experiments: labs.length,
  theory: labs.reduce((n, l) => n + (l.theory?.length || 0), 0),
  formulas: labs.reduce((n, l) => n + (l.formulas?.length || 0), 0),
  procedures: labs.reduce((n, l) => n + (l.procedureCount || 0), 0),
  components: catalog.library?.length || 0,
  engines: new Set(labs.map((l) => l.simulation?.engineId).filter(Boolean)).size
}

const ctx = { catalog, labs, stats, course: catalog.course }

document.getElementById('home').innerHTML = [
  renderNavbar(ctx),
  `<main id="main">`,
  renderHero(ctx),
  renderOverview(ctx),
  renderLabs(ctx),
  renderConcepts(ctx),
  renderSimulation(ctx),
  renderJourney(ctx),
  renderFinalCTA(ctx),
  `</main>`,
  renderFooter(ctx)
].join('\n')

mountHero()
mountLabs()
mountConcepts(ctx)
mountSimulation(ctx)
mountJourney()
initMotion()
observeMath()

import { ARROW, appRoute, esc } from '../scripts/helpers.js'

export function renderOverview({ course, stats, labs }) {
  const layers = [
    {
      no: '01', name: 'Laboratories', sub: 'Full experiment workbenches with manual sheets',
      count: `${labs.length} LABS`, href: appRoute('/experiments')
    },
    {
      no: '02', name: 'Circuit experiments', sub: 'Schematic, working principle, procedure & observation tables',
      count: `${stats.procedures} STEPS`, href: appRoute('/experiments')
    },
    {
      no: '03', name: 'Theory & concepts', sub: 'Derivations, device physics and annotated equations',
      count: `${stats.theory} TOPICS`, href: '#concepts'
    },
    {
      no: '04', name: 'Live simulations', sub: 'Numerical engines with waveform and measurement outputs',
      count: `${stats.engines} ENGINES`, href: appRoute('/simulator')
    },
    {
      no: '05', name: 'Component reference', sub: 'Symbols, pinouts, working principles and specifications',
      count: `${stats.components} PARTS`, href: appRoute('/components')
    }
  ]

  return `
  <section class="section overview" id="overview" aria-labelledby="overview-title">
    <div class="section__inner overview__grid">
      <div class="overview__copy">
        <div class="section__index overline" data-reveal="fade"><b>02</b> / PLATFORM OVERVIEW</div>
        <h2 class="section-title" id="overview-title" data-reveal>One system.<br>Every layer of<br><em>the circuit.</em></h2>
        <p class="section-lead" data-reveal style="--delay:90ms">
          ${esc(course.title)} is built as a connected learning environment. Each experiment carries its
          manual procedure, device theory, live numerical solver, interactive schematic and observation
          table in one place — so nothing is learned in isolation.
        </p>
        <div class="overview__foot" data-reveal style="--delay:160ms">
          <a class="btn btn--ghost btn--sm" href="${appRoute('/manuals')}">Lab Manuals ${ARROW}</a>
          <span class="chip chip--live">EEE 242 · by ${esc(course.instructor)}</span>
        </div>
      </div>

      <div class="overview__layers" data-reveal="scale" style="--delay:100ms" aria-label="Platform architecture">
        ${layers.map((l, i) => `
          <a class="layer" href="${l.href}" style="--delay:${i * 60}ms">
            <span class="layer__node" aria-hidden="true"></span>
            <span class="layer__no">${l.no}</span>
            <span class="layer__name">${esc(l.name)}<span class="layer__sub">${esc(l.sub)}</span></span>
            <span class="layer__count">${esc(l.count)}</span>
          </a>`).join('')}
      </div>
    </div>
  </section>`
}

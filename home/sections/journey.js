import { ARROW, appRoute, esc } from '../scripts/helpers.js'

export function renderJourney({ labs }) {
  const first = labs[0]?.id || 'exp01'
  const steps = [
    ['Discover a lab', `Browse all ${labs.length} experiments, their difficulty level, manual sheets and the components on the bench.`, appRoute('/experiments'), 'Explore all labs'],
    ['Understand the theory', 'Read the derivation, device physics and annotated KaTeX equations behind the circuit before touching a single wire.', appRoute('/experiments/' + first, 'theory'), 'Open theory'],
    ['Explore the circuit', 'Inspect the labelled schematic and select any component to see its role in the current path.', appRoute('/experiments/' + first, 'circuit'), 'View schematic'],
    ['Perform experiments', 'Switch power on, tune voltage, resistance, capacitance and frequency, and watch the oscilloscope response in real time.', appRoute('/experiments/' + first, 'simulation'), 'Run simulator'],
    ['Analyze results', 'Compare theoretical and simulated measurements, then record bench readings in saved observation tables.', appRoute('/experiments/' + first, 'datasheet'), 'Observation tables'],
    ['Prepare for viva', 'Revise procedures, component pinouts, working principles and specifications from the reference library.', appRoute('/manuals'), 'Lab manuals']
  ]

  const xs = [100, 300, 500, 700, 900, 1100]
  const ys = [116, 64, 116, 64, 116, 64]
  let d = `M20 116 H${xs[0]}`
  for (let i = 1; i < xs.length; i++) {
    d += ` L${xs[i] - 26} ${ys[i - 1]} L${xs[i] - 10} ${ys[i]} H${xs[i]}`
  }
  d += ' H1180'

  return `
  <section class="section journey" id="journey" aria-labelledby="journey-title" data-steps='${esc(JSON.stringify(steps))}'>
    <div class="section__inner">
      <div class="section__head">
        <div>
          <div class="section__index overline" data-reveal="fade"><b>06</b> / METHOD</div>
          <h2 class="section-title" id="journey-title" data-reveal>Follow the<br><em>signal path.</em></h2>
        </div>
        <p class="section-lead" data-reveal style="--delay:80ms">
          A deliberate progression from first curiosity to viva readiness. Select any node to see
          where that step leads inside the laboratory.
        </p>
      </div>

      <div class="journey__trace" data-reveal="scale" id="journey-trace">
        <svg class="journey__svg" viewBox="0 0 1200 190" role="group" aria-label="Six-step learning path">
          <path d="${d}" fill="none" stroke="#26394c" stroke-width="1.6"/>
          <path class="journey__signal" d="${d}"/>
          ${xs.map((x, i) => `
            <g class="journey__node ${i === 0 ? 'is-active' : ''}" data-step="${i}" tabindex="0" role="button" aria-pressed="${i === 0}" aria-label="Step ${i + 1}: ${esc(steps[i][0])}">
              <circle class="outer" cx="${x}" cy="${ys[i]}" r="17"/>
              <circle class="inner" cx="${x}" cy="${ys[i]}" r="4.5"/>
              <text x="${x}" y="${ys[i] + 40}" text-anchor="middle">0${i + 1}</text>
            </g>`).join('')}
        </svg>
        <div class="journey__detail" id="journey-detail" aria-live="polite">
          <div class="journey__detail-no" id="journey-no">01</div>
          <div>
            <h3 class="journey__detail-title" id="journey-title-step">${esc(steps[0][0])}</h3>
            <p class="journey__detail-text" id="journey-text">${esc(steps[0][1])}</p>
          </div>
          <a class="btn btn--ghost btn--sm" id="journey-cta" href="${steps[0][2]}">${esc(steps[0][3])} ${ARROW}</a>
        </div>
      </div>
    </div>
  </section>`
}

export function mountJourney() {
  const section = document.getElementById('journey')
  const trace = document.getElementById('journey-trace')
  if (!section || !trace) return
  const steps = JSON.parse(section.dataset.steps || '[]')
  const nodes = [...trace.querySelectorAll('.journey__node')]

  function select(i) {
    const s = steps[i]
    if (!s) return
    nodes.forEach((n, idx) => {
      n.classList.toggle('is-active', idx === i)
      n.setAttribute('aria-pressed', String(idx === i))
    })
    document.getElementById('journey-no').textContent = String(i + 1).padStart(2, '0')
    document.getElementById('journey-title-step').textContent = s[0]
    document.getElementById('journey-text').textContent = s[1]
    const cta = document.getElementById('journey-cta')
    cta.href = s[2]
    cta.innerHTML = `${s[3]} ${ARROW}`
  }

  nodes.forEach((n) => {
    n.addEventListener('click', () => select(Number(n.dataset.step)))
    n.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(Number(n.dataset.step)) }
    })
  })
}

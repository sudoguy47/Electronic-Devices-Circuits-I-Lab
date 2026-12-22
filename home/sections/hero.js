import { ARROW, appRoute, esc } from '../scripts/helpers.js'
import { heroCircuit } from '../scripts/hero-circuit.js'

export function renderHero({ course, stats, labs }) {
  const first = labs[0]
  return `
  <section class="hero" id="hero" aria-labelledby="hero-title">
    <div class="hero__ambient" aria-hidden="true"></div>
    <div class="grid-lines" aria-hidden="true"></div>
    <div class="hero__inner">
      <div class="hero__copy">
        <div class="hero__eyebrow" data-reveal="fade">
          <span class="rule-dash" aria-hidden="true"></span>
          <span class="overline">${esc([course.code, course.institution].filter(Boolean).join(' · '))}</span>
        </div>
        <h1 class="hero__title" id="hero-title">
          <span class="line"><span style="--delay:80ms">Electronics,</span></span>
          <span class="line"><span style="--delay:190ms"><em>understood</em></span></span>
          <span class="line"><span style="--delay:300ms">by doing.</span></span>
        </h1>
        <p class="hero__lead" data-reveal style="--delay:400ms">
          A live laboratory for ${esc(course.title)}. Change a resistor, watch a waveform respond,
          follow current through a circuit, and connect the mathematics to the bench.
        </p>
        <div class="hero__actions" data-reveal style="--delay:500ms">
          <a class="btn btn--primary" href="#labs">Explore Labs ${ARROW}</a>
          <a class="btn btn--ghost" href="#concepts">Explore Concepts</a>
        </div>
        <div class="hero__note" data-reveal="fade" style="--delay:620ms">
          <span>${labs.length} LIVE EXPERIMENTS</span>
          <span>${stats.engines} NUMERICAL SOLVERS</span>
          <span>INTERACTIVE 3D BENCH</span>
        </div>
      </div>

      <div class="hero__stage" id="hero-stage" data-reveal="scale" style="--delay:260ms" data-parallax="0.035">
        <span class="hero__stage-tag">Fig. 01 · Silicon p-n junction</span>
        ${heroCircuit()}
        <div class="hero__stage-controls">
          <div class="bias-switch" role="group" aria-label="Diode bias mode">
            <button type="button" data-bias="forward" aria-pressed="true">Forward bias</button>
            <button type="button" data-bias="reverse" aria-pressed="false">Reverse bias</button>
          </div>
          <span class="hero__readout" id="hero-readout">I_D · CONDUCTING</span>
        </div>
      </div>
    </div>

    <div class="hero__telemetry">
      <div class="telemetry">
        <div class="telemetry__item" data-reveal="fade" style="--delay:0ms">
          <span class="telemetry__val" data-count="${stats.experiments}" data-pad="2">${String(stats.experiments).padStart(2, '0')}</span>
          <span class="telemetry__lbl">Lab experiments</span>
        </div>
        <div class="telemetry__item" data-reveal="fade" style="--delay:80ms">
          <span class="telemetry__val" data-count="${stats.theory}">${stats.theory}</span>
          <span class="telemetry__lbl">Theory topics</span>
        </div>
        <div class="telemetry__item" data-reveal="fade" style="--delay:160ms">
          <span class="telemetry__val" data-count="${stats.formulas}">${stats.formulas}</span>
          <span class="telemetry__lbl">Derived formulas</span>
        </div>
        <div class="telemetry__item" data-reveal="fade" style="--delay:240ms">
          <span class="telemetry__val" data-count="${stats.components}">${stats.components}</span>
          <span class="telemetry__lbl">Catalogued components</span>
        </div>
      </div>
    </div>
    ${first ? `<span hidden data-primary-lab="${esc(first.id)}" data-primary-route="${appRoute('/experiments/' + first.id)}"></span>` : ''}
  </section>`
}

export function mountHero() {
  const stage = document.getElementById('hero-stage')
  const readout = document.getElementById('hero-readout')
  if (!stage || !readout) return
  const buttons = [...stage.querySelectorAll('[data-bias]')]
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const reverse = btn.dataset.bias === 'reverse'
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
      stage.classList.toggle('is-reverse', reverse)
      readout.classList.toggle('is-reverse', reverse)
      readout.textContent = reverse ? 'I_S · REVERSE LEAKAGE' : 'I_D · CONDUCTING'
    })
  })
}

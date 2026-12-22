import { ARROW, PLAY, appRoute } from '../scripts/helpers.js'
import { finalTraces } from '../scripts/diagrams.js'

export function renderFinalCTA() {
  return `
  <section class="final" id="start" aria-labelledby="final-title">
    ${finalTraces()}
    <div class="final__inner">
      <div class="overline" data-reveal="fade">07 / BEGIN</div>
      <h2 class="final__title" id="final-title" data-reveal>Understand the Circuit.<br><em>Experience the Science.</em></h2>
      <p class="final__lead" data-reveal style="--delay:90ms">
        The benches are set up, the solvers are live, and every manual is ready.
        Pick an experiment and see what happens when you change the values.
      </p>
      <div class="final__actions" data-reveal style="--delay:170ms">
        <a class="btn btn--primary" href="${appRoute('/experiments')}">Start Exploring ${ARROW}</a>
        <a class="btn btn--ghost" href="${appRoute('/simulator')}">${PLAY} Open Simulator</a>
      </div>
    </div>
  </section>`
}

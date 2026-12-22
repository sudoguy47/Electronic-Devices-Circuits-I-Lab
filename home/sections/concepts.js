import { ARROW, appRoute, esc, math, pad2 } from '../scripts/helpers.js'
import { hydrateMath } from '../scripts/math.js'
import { conceptDiagram, conceptKind } from '../scripts/diagrams.js'

export function buildConcepts(labs) {
  return labs.flatMap((lab) =>
    (lab.theory || []).map((t, idx) => ({
      id: lab.id + '-' + idx,
      heading: t.heading,
      content: t.content,
      lab,
      kind: conceptKind(t.heading, lab.simulation?.engineId),
      formula: lab.formulas?.[Math.min(idx, (lab.formulas?.length || 1) - 1)] || lab.formulas?.[0]
    }))
  )
}

export function renderConcepts({ labs }) {
  const concepts = buildConcepts(labs)
  const first = concepts[0]
  if (!first) return ''
  return `
  <section class="section concepts" id="concepts" aria-labelledby="concepts-title">
    <div class="section__inner">
      <div class="section__head">
        <div>
          <div class="section__index overline" data-reveal="fade"><b>04</b> / CONCEPTS</div>
          <h2 class="section-title" id="concepts-title" data-reveal>The ideas behind<br><em>the waveform.</em></h2>
        </div>
        <p class="section-lead" data-reveal style="--delay:80ms">
          ${concepts.length} theory topics drawn directly from the laboratory manuals — from the p-n junction
          and Shockley's equation to ripple factor, clipping thresholds and DC restoration.
        </p>
      </div>
      <div class="concepts__stage" data-reveal="scale" id="concepts-stage">
        <div class="concepts__rail" role="tablist" aria-label="Theory topics" aria-orientation="vertical">
          <div class="concepts__rail-label overline">Theory index · ${concepts.length}</div>
          ${concepts.map((c, i) => `
            <button class="concept-btn" type="button" role="tab" id="ctab-${i}"
              aria-selected="${i === 0}" aria-controls="concept-panel" tabindex="${i === 0 ? 0 : -1}" data-concept="${i}">
              <span class="concept-btn__name">${esc(c.heading)}</span>
              <span class="concept-btn__meta">EXP ${pad2(c.lab.number)} · ${esc(c.lab.simulation?.engineId || 'theory')}</span>
            </button>`).join('')}
        </div>
        <div class="concepts__detail" id="concept-panel" role="tabpanel" aria-labelledby="ctab-0">
          <div class="concepts__copy">
            <div class="overline" id="concept-kicker">EXP ${pad2(first.lab.number)} · ${esc(first.lab.title)}</div>
            <h3 class="concepts__title" id="concept-title">${esc(first.heading)}</h3>
            <p class="concepts__text" id="concept-text">${esc(first.content)}</p>
            <div class="concepts__formula">
              <small>Relation from the lab manual</small>
              <div id="concept-formula">${first.formula ? math(first.formula.latex, true) : ''}</div>
            </div>
            <a class="btn btn--ghost btn--sm" id="concept-link" href="${appRoute('/experiments/' + first.lab.id, 'theory')}">Read full theory ${ARROW}</a>
          </div>
          <div class="concepts__visual" id="concept-visual">
            <span class="concepts__visual-tag" id="concept-tag">${esc(first.heading)}</span>
            <div id="concept-svg">${conceptDiagram(first.kind, '#6BAEE6', { bias: 'forward' })}</div>
            <div class="concepts__bias" id="concept-bias" hidden>
              <span class="overline" style="color:#6BAEE6">Bias state</span>
              <div class="bias-switch" role="group" aria-label="Junction bias">
                <button type="button" data-bias="forward" aria-pressed="true">Forward</button>
                <button type="button" data-bias="reverse" aria-pressed="false">Reverse</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`
}

export function mountConcepts({ labs }) {
  const concepts = buildConcepts(labs)
  const stage = document.getElementById('concepts-stage')
  const panel = document.getElementById('concept-panel')
  if (!stage || !concepts.length) return
  const buttons = [...stage.querySelectorAll('[data-concept]')]
  let bias = 'forward'

  function paint(i) {
    const c = concepts[i]
    buttons.forEach((b, idx) => {
      b.setAttribute('aria-selected', String(idx === i))
      b.tabIndex = idx === i ? 0 : -1
    })
    panel.setAttribute('aria-labelledby', 'ctab-' + i)
    panel.classList.add('is-swapping')
    requestAnimationFrame(() => {
      document.getElementById('concept-kicker').textContent = `EXP ${pad2(c.lab.number)} · ${c.lab.title}`
      document.getElementById('concept-title').textContent = c.heading
      document.getElementById('concept-text').textContent = c.content
      document.getElementById('concept-formula').innerHTML = c.formula ? math(c.formula.latex, true) : ''
      document.getElementById('concept-link').href = appRoute('/experiments/' + c.lab.id, 'theory')
      document.getElementById('concept-tag').textContent = c.heading
      document.getElementById('concept-svg').innerHTML = conceptDiagram(c.kind, '#6BAEE6', { bias })
      const biasBox = document.getElementById('concept-bias')
      biasBox.hidden = c.kind !== 'junction'
      panel.classList.remove('is-swapping')
      hydrateMath(panel)
    })
  }

  buttons.forEach((b) => b.addEventListener('click', () => paint(Number(b.dataset.concept))))
  stage.querySelector('[role="tablist"]')?.addEventListener('keydown', (e) => {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(e.key)) return
    const current = buttons.findIndex((b) => b.getAttribute('aria-selected') === 'true')
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 : (current + step + buttons.length) % buttons.length
    e.preventDefault()
    paint(next)
    buttons[next].focus()
  })
  stage.addEventListener('click', (e) => {
    const bb = e.target.closest('#concept-bias [data-bias]')
    if (!bb) return
    bias = bb.dataset.bias
    stage.querySelectorAll('#concept-bias [data-bias]').forEach((b) => b.setAttribute('aria-pressed', String(b === bb)))
    const active = Number(buttons.find((b) => b.getAttribute('aria-selected') === 'true')?.dataset.concept || 0)
    document.getElementById('concept-svg').innerHTML = conceptDiagram(concepts[active].kind, '#6BAEE6', { bias })
  })
}

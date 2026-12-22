import { ARROW, appRoute, esc, pad2, shortTitle } from '../scripts/helpers.js'
import { math } from '../scripts/math.js'
import { labDiagram } from '../scripts/diagrams.js'

const THEMES = ['#6BAEE6', '#5DD3C4', '#E0AD6A', '#A99BF2', '#7FC8A9', '#E58C8C']
const LAYOUTS = ['', 'lab-panel--flip', 'lab-panel--wide']

export function renderLabs({ labs }) {
  const rail = labs.map((lab) => `
    <li><a href="#lab-${esc(lab.id)}" data-lab="${esc(lab.id)}">
      <span class="labs__index-no">${pad2(lab.number)}</span>
      <span class="labs__index-name">${esc(shortTitle(lab.title))}</span>
    </a></li>`).join('')

  const panels = labs.map((lab, i) => {
    const accent = THEMES[i % THEMES.length]
    const layout = LAYOUTS[i % LAYOUTS.length]
    const f = lab.formulas?.[0]
    const route = '/experiments/' + lab.id
    const facts = [
      [lab.theory?.length ?? 0, 'Theory topics'],
      [lab.formulas?.length ?? 0, 'Formulas'],
      [lab.components?.length ?? 0, 'Components']
    ]
    const longDesc = (lab.subtitle || '').length > 55
    return `
    <article class="lab-panel ${layout}" id="lab-${esc(lab.id)}" data-lab="${esc(lab.id)}" style="--accent:${accent}" tabindex="-1">
      <div class="lab-panel__top">
        <div class="lab-panel__id">
          <span class="lab-panel__num">EXP ${pad2(lab.number)}</span>
          <span class="lab-panel__manual">${esc(lab.manualFile || 'Manual')}</span>
        </div>
        <span class="chip">${esc(lab.difficulty || 'Laboratory')} · ${esc(lab.simulation?.engineId || 'circuit')}</span>
      </div>
      <div class="lab-panel__body">
        <div class="lab-panel__copy" data-reveal>
          <p class="lab-panel__kicker">Experiment ${pad2(lab.number)} · ${esc(lab.simulation?.outputs?.length ?? 0)} live outputs</p>
          <h3 class="lab-panel__title">${esc(shortTitle(lab.title))}</h3>
          <p class="lab-panel__subtitle" id="desc-${esc(lab.id)}"${longDesc ? ' data-clamp="true"' : ''}>${esc(lab.subtitle)}</p>
          ${longDesc ? `<button type="button" class="lab-panel__expand" aria-expanded="false" aria-controls="desc-${esc(lab.id)}">Show full description</button>` : ''}
          <div class="lab-panel__facts">
            ${facts.map(([v, k]) => `<div class="lab-panel__fact"><strong>${v}</strong><span>${esc(k)}</span></div>`).join('')}
          </div>
          ${f ? `<div class="lab-panel__formula"><small>Key relation</small>${math(f.latex, true)}</div>` : ''}
          <div class="lab-panel__actions">
            <a class="btn btn--primary" href="${appRoute(route)}">Explore Lab ${ARROW}</a>
            <a class="btn btn--ghost lab-panel__secondary-link" href="${appRoute(route, 'theory')}">Theory</a>
            <a class="btn btn--text lab-panel__secondary-link" href="${appRoute(route, 'datasheet')}">Lab sheet ${ARROW}</a>
          </div>
          ${lab.observationTables?.length ? `<details class="lab-panel__more">
            <summary>Manual &amp; observation tables</summary>
            <div class="lab-panel__tags">${lab.observationTables.slice(0, 2).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
          </details>` : ''}
        </div>
        <div class="lab-panel__visual" data-reveal="scale" style="--delay:110ms" data-parallax="0.025">
          ${labDiagram(lab, accent)}
        </div>
      </div>
    </article>`
  }).join('')

  return `
  <section class="section labs" id="labs" aria-labelledby="labs-title">
    <div class="section__inner">
      <div class="labs__layout">
        <aside class="labs__rail" aria-label="Experiment index">
          <div class="labs__rail-sticky">
            <div class="labs__rail-head">
              <div class="section__index overline" data-reveal="fade"><b>03</b> / EXPERIMENTS</div>
              <h2 class="section-title" id="labs-title" data-reveal>Explore<br>the Labs</h2>
            </div>
            <ol class="labs__index">${rail}</ol>
            <div class="labs__rail-foot">
              <a class="btn btn--ghost btn--sm" href="${appRoute('/experiments')}">All Experiments ${ARROW}</a>
            </div>
          </div>
        </aside>
        <div class="labs__stages">${panels}</div>
      </div>

      <div class="labs__all" data-reveal>
        <div class="labs__all-head">
          <span class="overline">Direct entry · ${labs.length} laboratory routes</span>
          <a class="btn btn--text" href="${appRoute('/simulator')}">Open the simulator ${ARROW}</a>
        </div>
        <div class="labs__all-grid">
          ${labs.map((l) => `<a href="${appRoute('/experiments/' + l.id)}"><span>EXP ${pad2(l.number)}</span><span>${esc(shortTitle(l.title))}</span></a>`).join('')}
        </div>
      </div>
    </div>
  </section>`
}

export function mountLabs() {
  document.querySelectorAll('.lab-panel__expand').forEach((btn) => {
    btn.addEventListener('click', () => {
      const desc = document.getElementById(btn.getAttribute('aria-controls'))
      const expanded = btn.getAttribute('aria-expanded') === 'true'
      btn.setAttribute('aria-expanded', String(!expanded))
      btn.textContent = expanded ? 'Show full description' : 'Show less'
      desc?.classList.toggle('is-expanded', !expanded)
    })
  })
  document.querySelectorAll('.labs__index a[data-lab]').forEach((a) => {
    a.addEventListener('click', () => {
      document.getElementById('lab-' + a.dataset.lab)?.focus({ preventScroll: true })
    })
  })
}

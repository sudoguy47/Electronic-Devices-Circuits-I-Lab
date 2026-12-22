import { ARROW, appRoute, esc, formatValue, pad2, shortTitle } from '../scripts/helpers.js'

const PALETTE = ['#6BAEE6', '#5DD3C4', '#E0AD6A', '#A99BF2', '#7FC8A9', '#E58C8C']
const KIND_BY_ENGINE = {
  'diode-iv': 'diode-iv',
  'rectifier': 'rectifier',
  'clipper': 'clipper',
  'clamper': 'clamper'
}
const SLIDER_IDS = {
  'rectifier': ['Vm', 'frequency', 'C'],
  'diode-iv': ['Vapplied', 'R', 'n', 'VBV'],
  'clipper': ['Vm', 'Vbias'],
  'clamper': ['Vm', 'Vbias']
}

function engineLabel(kind, type, lab) {
  if (kind === 'rectifier') return type === 'full-wave' ? 'Full-wave bridge' : 'Half-wave rectifier'
  if (kind === 'diode-iv') return 'Diode I–V characteristic'
  if (kind === 'clipper') return 'Biased clipper'
  if (kind === 'clamper') return 'DC clamper'
  return shortTitle(lab.title)
}

/** One preview configuration per lab — new labs appear automatically. */
export function buildEngines(catalog) {
  return [...catalog.experiments]
    .sort((a, b) => a.number - b.number)
    .filter((lab) => lab.simulation?.parameters?.length)
    .map((lab, i) => {
      const engineId = lab.simulation.engineId || 'circuit'
      const kind = KIND_BY_ENGINE[engineId] || 'generic'
      const defaults = lab.simulation.defaults || {}
      const type = defaults.type || (lab.title.toLowerCase().includes('full-wave') ? 'full-wave' : 'half-wave')
      const allowed = SLIDER_IDS[kind] || ['Vm', 'frequency', 'C', 'Vbias']
      const params = lab.simulation.parameters
        .filter((p) => allowed.includes(p.id))
        .map((p) => ({
          ...p,
          value: typeof defaults[p.id] === 'number' ? defaults[p.id] : (p.min + p.max) / 2
        }))
      return {
        key: lab.id,
        label: `${pad2(lab.number)} / ${engineLabel(kind, type, lab)}`,
        color: PALETTE[i % PALETTE.length],
        kind,
        type,
        lab,
        params,
        defaults
      }
    })
}

export function renderSimulation({ catalog }) {
  const engines = buildEngines(catalog)
  const first = engines[0]
  if (!first) return ''
  return `
  <section class="section simulation" id="simulation" aria-labelledby="simulation-title">
    <div class="section__inner">
      <div class="section__head">
        <div>
          <div class="section__index overline" data-reveal="fade"><b>05</b> / SIMULATION</div>
          <h2 class="section-title" id="simulation-title" data-reveal>Learn through<br><em>simulation.</em></h2>
        </div>
        <p class="section-lead" data-reveal style="--delay:80ms">
          Adjust real circuit parameters and watch the governing mathematics respond immediately.
          Every preview below uses the same equations and parameter ranges as the laboratory solvers.
        </p>
      </div>

      <div class="sim__bench" data-reveal="scale" id="sim-bench">
        <div class="sim__topbar">
          <span><span class="dot" style="display:inline-block;margin-right:8px"></span>Mathematical preview · ${engines.length} circuit configurations</span>
          <span id="sim-engine-tag">${esc(first.label)}</span>
        </div>
        <div class="sim__body">
          <div class="sim__controls">
            <p class="sim__group-label">Solver configuration</p>
            <div class="sim__engines" role="group" aria-label="Simulation engine">
              ${engines.map((e, i) => `<button type="button" class="sim__engine" data-engine="${i}" aria-pressed="${i === 0}">${esc(e.label)}</button>`).join('')}
            </div>
            <p class="sim__group-label">Circuit parameters</p>
            <div id="sim-sliders"></div>
          </div>
          <div class="sim__scope">
            <div class="sim__screen">
              <div class="sim__legend">
                <span><b>—</b> <span id="sim-legend-out">V_out</span></span>
                <span><i>—</i> V_in / reference</span>
              </div>
              <canvas id="sim-canvas" aria-label="Live circuit waveform preview"></canvas>
            </div>
            <div class="sim__metrics" id="sim-metrics" aria-live="polite" aria-atomic="true"></div>
          </div>
        </div>
        <div class="sim__foot">
          <span>Analytical preview for exploration. Full numerical solver, oscilloscope, circuit diagram and 3D bench assembly live inside the lab.</span>
          <a class="btn btn--primary btn--sm" href="${appRoute('/simulator')}">Open Circuit Simulator ${ARROW}</a>
        </div>
      </div>
    </div>
  </section>`
}

/* ---------- Honest physics models matching the platform's equations ---------- */
function diodeModel(v, Is, n, VT, VBV) {
  if (v < -VBV) return -Is - (Math.abs(v) - VBV) * 0.002
  const x = Math.min(v / (n * VT), 60)
  return Is * (Math.exp(x) - 1)
}

function solveDiode(Vs, R, n, Is, VT, VBV) {
  let vd = Math.min(Vs, 0.8)
  for (let i = 0; i < 80; i++) {
    const id = diodeModel(vd, Is, n, VT, VBV)
    const f = vd + id * R - Vs
    const eps = 1e-6
    const df = 1 + (diodeModel(vd + eps, Is, n, VT, VBV) - diodeModel(vd - eps, Is, n, VT, VBV)) / (2 * eps) * R
    vd -= f / Math.max(df, 1e-9)
    vd = Math.max(-VBV - 2, Math.min(Vs, vd))
  }
  const id = diodeModel(vd, Is, n, VT, VBV)
  const rd = (n * VT) / (Math.abs(id) + Is)
  return { vd, id, rd, vr: Vs - vd }
}

function rectifierTrace(cfg, p) {
  const VD0 = 0.7
  const Vm = p.Vm ?? 5
  const f = p.frequency ?? 100
  const RL = cfg.type === 'full-wave' ? 1200 : 10000
  const C = p.C ?? 0
  const dips = cfg.type === 'full-wave' ? 2 : 1
  const Vp = Math.max(0, Vm - dips * VD0)
  const cycles = 4
  const steps = 1600
  const dt = (cycles / f) / steps
  const raw = []
  let vc = 0
  for (let i = 0; i <= steps; i++) {
    const t = i * dt
    const vin = Vm * Math.sin(2 * Math.PI * f * t)
    const rect = cfg.type === 'full-wave' ? Math.abs(vin) : Math.max(0, vin)
    const source = rect - dips * VD0
    let vout
    if (C > 0 && source >= vc) {
      vout = source
      vc = source
    } else if (C > 0) {
      vc *= Math.exp(-dt / (RL * C))
      vout = vc
    } else {
      vout = Math.max(0, source)
    }
    raw.push({ t: i / steps, vin, vout })
  }
  // Steady-state metrics from the last cycle
  const start = Math.floor(steps * (cycles - 1) / cycles)
  const slice = raw.slice(start)
  const vdc = slice.reduce((s, r) => s + r.vout, 0) / slice.length
  const vmax = Math.max(...slice.map((r) => r.vout))
  const vmin = Math.min(...slice.map((r) => r.vout))
  const vrms = Math.sqrt(slice.reduce((s, r) => s + r.vout * r.vout, 0) / slice.length)
  const vrRms = Math.sqrt(Math.max(0, vrms * vrms - vdc * vdc))
  return {
    raw, cycles,
    metrics: [
      ['V_p (peak)', Vp.toFixed(2) + ' V'],
      ['V_dc', vdc.toFixed(2) + ' V'],
      ['V_r(pp)', (vmax - vmin).toFixed(2) + ' V'],
      ['Ripple γ', (vdc > 0 ? vrRms / vdc : 0).toFixed(3)]
    ]
  }
}

function clipperTrace(p) {
  const Vm = p.Vm ?? 10
  const Vbias = p.Vbias ?? 3
  const VD0 = 0.7
  const limit = Math.max(0, Vbias + VD0)
  const raw = []
  for (let i = 0; i <= 720; i++) {
    const t = i / 720
    const vin = Vm * Math.sin(2 * Math.PI * 2 * t)
    const vout = Math.max(-limit, Math.min(limit, vin))
    raw.push({ t, vin, vout })
  }
  return {
    raw, cycles: 2,
    metrics: [
      ['V_clip (+)', '+' + limit.toFixed(2) + ' V'],
      ['V_clip (−)', '−' + limit.toFixed(2) + ' V'],
      ['V_in (pp)', (2 * Vm).toFixed(2) + ' V'],
      ['V_out (pp)', (2 * Math.min(Vm, limit)).toFixed(2) + ' V']
    ]
  }
}

function clamperTrace(p) {
  const Vm = p.Vm ?? 10
  const Vbias = p.Vbias ?? 5
  const VD0 = 0.7
  const shift = Vm - VD0 - Vbias
  const raw = []
  for (let i = 0; i <= 720; i++) {
    const t = i / 720
    const vin = Vm * Math.sin(2 * Math.PI * 2 * t)
    const vout = vin + shift
    raw.push({ t, vin, vout })
  }
  return {
    raw, cycles: 2,
    metrics: [
      ['DC shift V_C', shift.toFixed(2) + ' V'],
      ['V_out max', (Vm + shift).toFixed(2) + ' V'],
      ['V_out min', (-Vm + shift).toFixed(2) + ' V'],
      ['V_out(pp)', (2 * Vm).toFixed(2) + ' V']
    ]
  }
}

function genericTrace(params) {
  const Vm = params.Vm ?? 5
  const gain = Math.max(0.2, Math.min(1.8, (params.gain ?? 1)))
  const raw = []
  for (let i = 0; i <= 720; i++) {
    const t = i / 720
    const vin = Vm * Math.sin(2 * Math.PI * 2 * t)
    raw.push({ t, vin, vout: vin * gain })
  }
  return {
    raw, cycles: 2,
    metrics: [
      ['V_in peak', Vm.toFixed(2) + ' V'],
      ['V_out peak', (Vm * gain).toFixed(2) + ' V'],
      ['Transfer gain', gain.toFixed(2)],
      ['Response', 'Linear preview']
    ]
  }
}

function draw(canvas, cfg, params) {
  if (!canvas) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = canvas.clientWidth || 640
  const h = canvas.clientHeight || 320
  canvas.width = w * dpr
  canvas.height = h * dpr
  const ctx = canvas.getContext('2d')
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  const pad = { l: 34, r: 18, t: 28, b: 24 }
  const cw = w - pad.l - pad.r
  const ch = h - pad.t - pad.b
  const midY = pad.t + ch / 2
  ctx.strokeStyle = 'rgba(107,174,230,0.22)'
  ctx.lineWidth = 1
  ctx.beginPath(); ctx.moveTo(pad.l, midY); ctx.lineTo(pad.l + cw, midY); ctx.stroke()

  // Diode I-V preview
  if (cfg.kind === 'diode-iv') {
    const Vs = params.Vapplied ?? 5
    const R = params.R ?? 1000
    const n = params.n ?? 1
    const VBV = params.VBV ?? 50
    const q = solveDiode(Vs, R, n, 1e-12, 0.026, VBV)
    const vMax = 1.2
    const iMax = Math.max(0.002, Math.min(0.02, (Vs / R) * 1.05))
    const X = (v) => pad.l + (v / vMax) * cw
    const Y = (i) => pad.t + ch - (Math.min(i, iMax) / iMax) * ch
    ctx.strokeStyle = '#788a9c'; ctx.lineWidth = 1.4; ctx.beginPath()
    for (let k = 0; k <= 300; k++) {
      const v = (k / 300) * vMax
      const i = diodeModel(v, 1e-12, n, 0.026, VBV)
      k ? ctx.lineTo(X(v), Y(i)) : ctx.moveTo(X(v), Y(i))
    }
    ctx.stroke()
    ctx.strokeStyle = cfg.color; ctx.lineWidth = 2.2; ctx.beginPath()
    for (let k = 0; k <= 300; k++) {
      const v = (k / 300) * Math.min(Vs, vMax)
      const i = diodeModel(v, 1e-12, n, 0.026, VBV)
      k ? ctx.lineTo(X(v), Y(i)) : ctx.moveTo(X(v), Y(i))
    }
    ctx.stroke()
    ctx.fillStyle = cfg.color
    ctx.beginPath(); ctx.arc(X(Math.min(q.vd, vMax)), Y(q.id), 4, 0, Math.PI * 2); ctx.fill()
    ctx.font = '10px JetBrains Mono, monospace'
    ctx.fillStyle = '#788a9c'; ctx.fillText('I_D (mA)', 8, pad.t + 10)
    ctx.fillText('V_D →', pad.l + cw - 42, pad.t + ch + 18)
    return {
      metrics: [
        ['V_D', q.vd.toFixed(3) + ' V'],
        ['I_D', (q.id * 1000).toFixed(3) + ' mA'],
        ['V_R = V_s − V_D', q.vr.toFixed(3) + ' V'],
        ['r_d (dynamic)', (q.rd).toFixed(1) + ' Ω']
      ],
      legend: 'Forward I–V curve'
    }
  }

  const out = cfg.kind === 'rectifier' ? rectifierTrace(cfg, params)
    : cfg.kind === 'clipper' ? clipperTrace(params)
    : cfg.kind === 'clamper' ? clamperTrace(params)
    : genericTrace(params)

  const allVals = out.raw.flatMap((r) => [r.vin, r.vout])
  const peak = Math.max(1, ...allVals.map(Math.abs)) * 1.15
  const Xf = (t) => pad.l + t * cw
  const Y = (v) => midY - (v / peak) * (ch / 2)

  ctx.strokeStyle = '#5d7185'; ctx.lineWidth = 1.3; ctx.beginPath()
  out.raw.forEach((r, i) => i ? ctx.lineTo(Xf(r.t), Y(r.vin)) : ctx.moveTo(Xf(r.t), Y(r.vin)))
  ctx.stroke()

  ctx.strokeStyle = cfg.color; ctx.lineWidth = 2.3; ctx.beginPath()
  out.raw.forEach((r, i) => i ? ctx.lineTo(Xf(r.t), Y(r.vout)) : ctx.moveTo(Xf(r.t), Y(r.vout)))
  ctx.stroke()

  ctx.font = '10px JetBrains Mono, monospace'
  ctx.fillStyle = '#788a9c'; ctx.fillText('+' + peak.toFixed(0) + ' V', 6, pad.t + 8)
  ctx.fillText('−' + peak.toFixed(0) + ' V', 6, pad.t + ch)
  return { metrics: out.metrics, legend: cfg.kind === 'rectifier' ? 'Rectified / filtered output' : 'Processed output' }
}

export function mountSimulation({ catalog }) {
  const bench = document.getElementById('sim-bench')
  if (!bench) return
  const engines = buildEngines(catalog)
  const canvas = document.getElementById('sim-canvas')
  const slidersEl = document.getElementById('sim-sliders')
  const metricsEl = document.getElementById('sim-metrics')
  const tagEl = document.getElementById('sim-engine-tag')
  const legendEl = document.getElementById('sim-legend-out')
  const engineBtns = [...bench.querySelectorAll('[data-engine]')]
  let active = 0

  function renderSliders() {
    const cfg = engines[active]
    slidersEl.innerHTML = cfg.params.map((p, i) => {
      const isCap = p.id === 'C'
      const isFreq = p.id === 'frequency'
      const unit = isCap ? 'µF' : isFreq ? ' Hz' : p.unit || ''
      const shown = isCap ? (p.value * 1e6).toFixed(1) : formatValue(p.value)
      return `<div class="sim__slider">
        <div class="sim__slider-head"><label for="sim-p-${i}">${esc(p.label)}</label><output id="sim-o-${i}" for="sim-p-${i}">${shown}${esc(unit)}</output></div>
        <input id="sim-p-${i}" type="range" min="${p.min}" max="${p.max}" step="${(p.max - p.min) / 100}" value="${p.value}" data-param="${esc(p.id)}" data-index="${i}" aria-describedby="sim-o-${i}">
      </div>`
    }).join('')
    slidersEl.querySelectorAll('input').forEach((input) => {
      input.addEventListener('input', () => {
        const cfg2 = engines[active]
        const param = cfg2.params.find((q) => q.id === input.dataset.param)
        param.value = Number(input.value)
        const isCap = param.id === 'C'
        const isFreq = param.id === 'frequency'
        const unit = isCap ? ' µF' : isFreq ? ' Hz' : param.unit ? ' ' + param.unit : ''
        document.getElementById('sim-o-' + input.dataset.index).textContent =
          (isCap ? (param.value * 1e6).toFixed(1) : formatValue(param.value)) + unit
        redraw()
      })
    })
  }

  function redraw() {
    const cfg = engines[active]
    const params = Object.fromEntries(cfg.params.map((p) => [p.id, p.value]))
    const res = draw(canvas, cfg, params)
    if (!res) return
    legendEl.textContent = res.legend
    metricsEl.innerHTML = res.metrics.map(([k, v]) => `<div class="sim__metric"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('')
  }

  engineBtns.forEach((btn) => btn.addEventListener('click', () => {
    active = Number(btn.dataset.engine)
    engineBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
    tagEl.textContent = engines[active].label
    renderSliders()
    redraw()
  }))

  renderSliders()
  redraw()
  if ('ResizeObserver' in window) new ResizeObserver(redraw).observe(canvas.parentElement)
  else window.addEventListener('resize', redraw)
}

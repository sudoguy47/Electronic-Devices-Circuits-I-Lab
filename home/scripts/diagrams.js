/* Technical SVG illustrations generated from real circuit mathematics. */
import { grid, axes, label, pad, diodeSymbol } from './svg-primitives.js'

function pathFrom(fn, { x0 = 60, x1 = 540, mid = 240, scale = 110, steps = 280 } = {}) {
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const x = x0 + (x1 - x0) * t
    const y = mid - fn(t) * scale
    d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)
  }
  return d
}

/* ==========================================================================
   Lab visuals — selected by engine type + experiment metadata
   ========================================================================== */
export function labDiagram(exp, accent = '#6BAEE6') {
  const engine = exp.simulation?.engineId || ''
  if (engine === 'diode-iv') return diodeIV(accent)
  if (engine === 'rectifier') return exp.number % 2 === 0 ? halfWave(accent) : fullWave(accent)
  if (engine === 'clipper') return clipper(accent)
  if (engine === 'clamper') return clamper(accent)
  return genericCircuit(exp, accent)
}

function diodeIV(a) {
  const forward = pathFrom((t) => {
    const v = t * 1.2
    return Math.min(1, (Math.exp(Math.min(v / 0.13, 7)) - 1) / 1100)
  }, { x0: 300, x1: 540, mid: 350, scale: 280, steps: 180 })
  const reverse = pathFrom((t) => {
    const v = t
    return v > 0.78 ? -Math.min(1, (v - 0.78) * 6) : -0.015
  }, { x0: 60, x1: 300, mid: 350, scale: 280, steps: 140 })
  return `<svg viewBox="0 0 600 480" role="img" aria-label="Silicon diode forward and reverse I-V characteristic">
    ${grid()} ${axes(60, 350, 550, 50, a)}
    <line x1="60" y1="190" x2="540" y2="190" stroke="#33485c" stroke-dasharray="3 5" stroke-width="0.8"/>
    <path d="${reverse}" fill="none" stroke="${a}" stroke-width="2.4"/>
    <path d="${forward}" fill="none" stroke="${a}" stroke-width="2.4"/>
    <path class="trace-signal" d="${forward}" stroke="${a}" stroke-width="3.2"/>
    <circle cx="352" cy="290" r="4" fill="${a}"/>
    <circle cx="352" cy="290" r="11" fill="none" stroke="${a}" stroke-opacity="0.4"/>
    <line x1="352" y1="290" x2="352" y2="350" stroke="${a}" stroke-opacity="0.4" stroke-dasharray="2 3"/>
    ${label(352, 276, 'Q · OPERATING POINT', a, 9)}
    ${label(420, 226, 'I_D', '#eef3f8', 11)}
    ${label(196, 178, 'I_S', '#788a9c', 9)}
    ${label(60, 372, '−V_BV', '#788a9c', 9)}
    ${label(288, 372, '0', '#788a9c', 9)}
    ${label(330, 372, 'V_γ ≈ 0.7 V', a, 9)}
    ${label(540, 372, '+V_D', '#788a9c', 9, 'end')}
    ${label(60, 62, 'FORWARD BIAS  /  REVERSE BIAS', '#4e6072', 9)}
    ${diodeSymbol(510, 95, a, 'right')}
  </svg>
  <div class="lab-panel__visual-cap"><span>Shockley characteristic</span><span>I = Iₛ(e^(V/nVᵀ) − 1)</span></div>`
}

function halfWave(a) {
  const vin = pathFrom((t) => Math.sin(t * Math.PI * 4), { x0: 70, x1: 530, mid: 150, scale: 62 })
  const vout = pathFrom((t) => Math.max(0, Math.sin(t * Math.PI * 4) - 0.09), { x0: 70, x1: 530, mid: 320, scale: 90 })
  return `<svg viewBox="0 0 600 480" role="img" aria-label="Half-wave rectifier input sine and pulsating DC output waveforms">
    ${grid()}
    <line x1="60" y1="150" x2="540" y2="150" stroke="#33485c" stroke-width="1"/>
    <line x1="60" y1="320" x2="540" y2="320" stroke="#33485c" stroke-width="1"/>
    <path d="${vin}" fill="none" stroke="#788a9c" stroke-width="1.7"/>
    <path d="${vout}" fill="none" stroke="${a}" stroke-width="2.4"/>
    <path class="trace-signal" d="${vout}" stroke="${a}"/>
    <g stroke="${a}" stroke-opacity="0.35" stroke-dasharray="2 4">
      <line x1="127" y1="150" x2="127" y2="320"/><line x1="262" y1="150" x2="262" y2="320"/>
      <line x1="397" y1="150" x2="397" y2="320"/>
    </g>
    ${diodeSymbol(300, 412, a, 'right')}
    ${label(70, 66, 'V_in (AC)', '#788a9c', 10)}
    ${label(70, 236, 'V_out (pulsating DC)', a, 10)}
    ${label(535, 236, 'V_p = V_m − V_D0', a, 9, 'end')}
    ${pad(110, 412, a)} ${pad(490, 412, a)}
  </svg>
  <div class="lab-panel__visual-cap"><span>Half-wave conduction</span><span>V_dc ≈ 0.318 V_p</span></div>`
}

function fullWave(a) {
  const vin = pathFrom((t) => Math.sin(t * Math.PI * 4), { x0: 70, x1: 530, mid: 135, scale: 52 })
  const vout = pathFrom((t) => Math.abs(Math.sin(t * Math.PI * 4)) - 0.09, { x0: 70, x1: 530, mid: 310, scale: 92 })
  const diamond = `<g transform="translate(300 408)">
      <path d="M0 -38 L58 0 L0 38 L-58 0 Z" fill="none" stroke="#33485c" stroke-width="1.2"/>
      ${diodeSymbol(29, -19, a, 'down')}
      ${diodeSymbol(29, 19, a, 'left')}
      ${diodeSymbol(-29, 19, a, 'up')}
      ${diodeSymbol(-29, -19, a, 'right')}
      ${pad(-58, 0, a, 3)} ${pad(58, 0, a, 3)}
    </g>`
  return `<svg viewBox="0 0 600 480" role="img" aria-label="Full-wave bridge rectifier diamond and doubled ripple frequency waveform">
    ${grid()}
    <line x1="60" y1="135" x2="540" y2="135" stroke="#33485c" stroke-width="1"/>
    <line x1="60" y1="310" x2="540" y2="310" stroke="#33485c" stroke-width="1"/>
    <path d="${vin}" fill="none" stroke="#788a9c" stroke-width="1.7"/>
    <path d="${vout}" fill="none" stroke="${a}" stroke-width="2.4"/>
    <path class="trace-signal" d="${vout}" stroke="${a}"/>
    ${diamond}
    ${label(70, 58, 'V_in (AC)', '#788a9c', 10)}
    ${label(70, 224, 'V_out · 2f ripple', a, 10)}
    ${label(535, 224, 'V_p = V_m − 2V_D0', a, 9, 'end')}
    ${label(300, 470, 'D2 · D3 / D1 · D4 CONDUCTING PAIRS', '#4e6072', 9, 'middle')}
  </svg>
  <div class="lab-panel__visual-cap"><span>Four-diode bridge</span><span>V_dc ≈ 0.637 V_p</span></div>`
}

function clipper(a) {
  const vin = pathFrom((t) => Math.sin(t * Math.PI * 4), { x0: 70, x1: 530, mid: 140, scale: 58 })
  const clip = pathFrom((t) => {
    const v = Math.sin(t * Math.PI * 4)
    return Math.max(-0.52, Math.min(0.52, v))
  }, { x0: 70, x1: 530, mid: 310, scale: 90 })
  return `<svg viewBox="0 0 600 480" role="img" aria-label="Biased clipper waveform with positive and negative clipping thresholds">
    ${grid()}
    <line x1="60" y1="140" x2="540" y2="140" stroke="#33485c"/>
    <line x1="60" y1="310" x2="540" y2="310" stroke="#33485c"/>
    <line x1="60" y1="263" x2="540" y2="263" stroke="${a}" stroke-opacity="0.45" stroke-dasharray="4 5"/>
    <line x1="60" y1="357" x2="540" y2="357" stroke="${a}" stroke-opacity="0.45" stroke-dasharray="4 5"/>
    <path d="${vin}" fill="none" stroke="#788a9c" stroke-width="1.7"/>
    <path d="${clip}" fill="none" stroke="${a}" stroke-width="2.4"/>
    <path class="trace-signal" d="${clip}" stroke="${a}"/>
    ${label(70, 58, 'V_in (10 Vp)', '#788a9c', 10)}
    ${label(70, 226, 'V_out · clipped', a, 10)}
    ${label(535, 258, '+V_bias + V_D0', a, 9, 'end')}
    ${label(535, 373, '−(V_bias + V_D0)', a, 9, 'end')}
    ${diodeSymbol(240, 424, a, 'right')}
    ${label(300, 424, 'R₁', '#788a9c', 10)}
    ${pad(180, 424, a, 3)} ${pad(420, 424, a, 3)}
  </svg>
  <div class="lab-panel__visual-cap"><span>Biased parallel limiter</span><span>V_clip = V_bias + 0.7 V</span></div>`
}

function clamper(a) {
  const vin = pathFrom((t) => Math.sin(t * Math.PI * 4), { x0: 70, x1: 530, mid: 140, scale: 58 })
  const vout = pathFrom((t) => Math.sin(t * Math.PI * 4) + 0.52, { x0: 70, x1: 530, mid: 310, scale: 78 })
  return `<svg viewBox="0 0 600 480" role="img" aria-label="Clamper input sine and DC-shifted output waveform">
    ${grid()}
    <line x1="60" y1="140" x2="540" y2="140" stroke="#33485c"/>
    <line x1="60" y1="310" x2="540" y2="310" stroke="#33485c"/>
    <path d="${vin}" fill="none" stroke="#788a9c" stroke-width="1.7"/>
    <path d="${vout}" fill="none" stroke="${a}" stroke-width="2.4"/>
    <path class="trace-signal" d="${vout}" stroke="${a}"/>
    <g stroke="${a}" stroke-opacity="0.4" stroke-dasharray="3 4">
      <line x1="80" y1="310" x2="80" y2="269"/>
      <line x1="80" y1="269" x2="520" y2="269"/>
    </g>
    ${label(95, 262, 'DC SHIFT = V_C', a, 9)}
    ${label(70, 58, 'V_in (AC, 0 V avg)', '#788a9c', 10)}
    ${label(70, 226, 'V_out (DC restored)', a, 10)}
    ${label(535, 226, 'V_out,pp = V_in,pp', a, 9, 'end')}
    <g transform="translate(300 420)">
      <line x1="-110" y1="0" x2="-40" y2="0" stroke="${a}" stroke-width="1.4"/>
      <line x1="-40" y1="-12" x2="-40" y2="12" stroke="${a}" stroke-width="2.6"/>
      <line x1="-28" y1="-12" x2="-28" y2="12" stroke="${a}" stroke-width="2.6"/>
      <line x1="-28" y1="0" x2="40" y2="0" stroke="${a}" stroke-width="1.4"/>
      ${diodeSymbol(85, 0, a, 'up')}
      ${label(-34, 28, 'C', '#788a9c', 10, 'middle')}
      ${label(85, 28, 'D', '#788a9c', 10, 'middle')}
      ${pad(-110, 0, a, 3)} ${pad(120, 0, a, 3)}
    </g>
  </svg>
  <div class="lab-panel__visual-cap"><span>DC restorer</span><span>τ = R·C ≫ T</span></div>`
}

function genericCircuit(exp, accent) {
  const seed = exp.id.split('').reduce((s, c) => s + c.charCodeAt(0), 0)
  const wave = pathFrom((t) => Math.sin(t * Math.PI * 4 + seed) * (0.5 + 0.3 * Math.sin(t * Math.PI * 2)), { x0: 60, x1: 540, mid: 240, scale: 100 })
  return `<svg viewBox="0 0 600 480" role="img" aria-label="Circuit schematic for ${exp.title}">
    ${grid()}
    <path d="M60 380 H180 L220 340 H380 L420 380 H540" fill="none" stroke="#33485c" stroke-width="1.5"/>
    <path class="trace-signal" d="M60 380 H180 L220 340 H380 L420 380 H540" stroke="${accent}"/>
    <path d="${wave}" fill="none" stroke="${accent}" stroke-width="2"/>
    ${[60, 180, 380, 540].map((x, i) => pad(x, i === 0 || i === 3 ? 380 : 340, accent, 4)).join('')}
    ${label(60, 76, 'EXP ' + String(exp.number).padStart(2, '0') + ' · LIVE CIRCUIT', '#4e6072', 10)}
  </svg>
  <div class="lab-panel__visual-cap"><span>${exp.simulation?.engineId || 'circuit'}</span><span>${exp.simulation?.outputs?.length || 0} outputs</span></div>`
}

/* ==========================================================================
   Concepts: mapped to real theory headings and interactive where meaningful
   ========================================================================== */
export function conceptDiagram(kind, accent = '#6BAEE6', state = {}) {
  const reverse = state.bias === 'reverse'
  if (kind === 'junction' || kind === 'forward' || kind === 'reverse') {
    const w = reverse ? 74 : 28
    return `<svg viewBox="0 0 480 420" role="img" aria-label="P-N junction depletion region under ${reverse ? 'reverse' : 'forward'} bias">
      ${grid(20, 20, 440, 380, 40)}
      <rect x="70" y="90" width="${170 - w / 2}" height="210" fill="#6BAEE6" fill-opacity="0.06" stroke="#2d4255"/>
      <rect x="${240 - w / 2}" y="90" width="${170 - w / 2}" height="210" fill="#e0ad6a" fill-opacity="0.05" stroke="#3b4b55"/>
      <rect x="${240 - w / 2}" y="90" width="${w}" height="210" fill="#080d13" stroke="${accent}" stroke-opacity="0.55" stroke-dasharray="4 4"/>
      <line x1="240" y1="75" x2="240" y2="330" stroke="${accent}" stroke-width="1.5" stroke-dasharray="5 5"/>
      ${label(120, 120, 'p-type', '#9dd0f8', 13, 'middle')}
      ${label(360, 120, 'n-type', '#e0ad6a', 13, 'middle')}
      ${label(240, 205, reverse ? 'WIDER' : 'NARROW', accent, 9, 'middle')}
      ${label(240, 222, 'DEPLETION', '#788a9c', 9, 'middle')}
      <g class="${reverse ? '' : 'trace-signal'}" stroke="${accent}" stroke-width="1.6" fill="none">
        <path d="M120 210 H360"/>
      </g>
      ${label(70, 345, reverse ? '− V_bias  →  barrier ↑' : '+ V_bias  →  barrier ↓', accent, 10)}
      ${label(410, 345, 'I ≈ 0', reverse ? '#788a9c' : '#5dd3c4', 11, 'end')}
    </svg>`
  }
  if (kind === 'shockley' || kind === 'iv') {
    const d = pathFrom((t) => Math.min(1, (Math.exp(t * 6.5) - 1) / 660), { x0: 70, x1: 420, mid: 340, scale: 260 })
    return `<svg viewBox="0 0 480 420" role="img" aria-label="Exponential Shockley diode current curve">
      ${grid(20, 20, 440, 380, 40)} ${axes(70, 340, 430, 55, accent)}
      <path d="${d}" fill="none" stroke="${accent}" stroke-width="2.4"/>
      <path class="trace-signal" d="${d}" stroke="${accent}"/>
      <line x1="210" y1="55" x2="210" y2="340" stroke="${accent}" stroke-opacity="0.35" stroke-dasharray="3 4"/>
      ${label(220, 80, 'V_γ ≈ 0.7 V', accent, 10)}
      ${label(430, 360, 'V_D', '#788a9c', 10, 'end')}
      ${label(80, 60, 'I_D', '#788a9c', 10)}
    </svg>`
  }
  if (kind === 'ripple' || kind === 'filter' || kind === 'capacitor') {
    const d = pathFrom((t) => {
      const phase = (t * 3) % 1
      return 0.55 + 0.35 * Math.exp(-phase * 3.2)
    }, { x0: 50, x1: 430, mid: 330, scale: 210 })
    const sine = pathFrom((t) => Math.sin(t * Math.PI * 6) * 0.72 + 0.1, { x0: 50, x1: 430, mid: 150, scale: 90 })
    return `<svg viewBox="0 0 480 420" role="img" aria-label="Capacitor charge and discharge ripple waveform">
      ${grid(20, 20, 440, 380, 40)}
      <path d="${sine}" fill="none" stroke="#788a9c" stroke-width="1.5"/>
      <path d="${d}" fill="none" stroke="${accent}" stroke-width="2.4"/>
      <path class="trace-signal" d="${d}" stroke="${accent}"/>
      ${label(50, 50, 'AC INPUT', '#788a9c', 9)}
      ${label(50, 220, 'FILTERED DC · V_r(pp)', accent, 9)}
      ${label(430, 385, 't', '#788a9c', 10, 'end')}
    </svg>`
  }
  if (kind === 'bridge' || kind === 'rectif') {
    const d = pathFrom((t) => Math.abs(Math.sin(t * Math.PI * 4)) - 0.08, { x0: 50, x1: 430, mid: 300, scale: 180 })
    return `<svg viewBox="0 0 480 420" role="img" aria-label="Full-wave rectified output with doubled ripple frequency">
      ${grid(20, 20, 440, 380, 40)}
      <line x1="40" y1="300" x2="440" y2="300" stroke="#33485c"/>
      <path d="${d}" fill="none" stroke="${accent}" stroke-width="2.4"/>
      <path class="trace-signal" d="${d}" stroke="${accent}"/>
      ${label(50, 55, '2f RIPPLE · TWO DIODE DROPS', accent, 9)}
      ${label(430, 325, 'V_p = V_m − 2V_D0', '#788a9c', 10, 'end')}
    </svg>`
  }
  if (kind === 'clip') {
    const d = pathFrom((t) => Math.max(-0.46, Math.min(0.46, Math.sin(t * Math.PI * 4))), { x0: 50, x1: 430, mid: 220, scale: 150 })
    return `<svg viewBox="0 0 480 420" role="img" aria-label="Clipped waveform at biased threshold">
      ${grid(20, 20, 440, 380, 40)}
      <line x1="40" y1="151" x2="440" y2="151" stroke="${accent}" stroke-opacity="0.4" stroke-dasharray="4 4"/>
      <line x1="40" y1="289" x2="440" y2="289" stroke="${accent}" stroke-opacity="0.4" stroke-dasharray="4 4"/>
      <line x1="40" y1="220" x2="440" y2="220" stroke="#33485c"/>
      <path d="${d}" fill="none" stroke="${accent}" stroke-width="2.4"/>
      <path class="trace-signal" d="${d}" stroke="${accent}"/>
      ${label(50, 50, 'THRESHOLD LIMITING', accent, 9)}
      ${label(430, 140, '+V_bias + V_D0', accent, 9, 'end')}
    </svg>`
  }
  if (kind === 'clamp' || kind === 'timeconstant') {
    const d = pathFrom((t) => Math.sin(t * Math.PI * 4) + 0.42, { x0: 50, x1: 430, mid: 220, scale: 120 })
    return `<svg viewBox="0 0 480 420" role="img" aria-label="DC level shifting of an AC waveform">
      ${grid(20, 20, 440, 380, 40)}
      <line x1="40" y1="220" x2="440" y2="220" stroke="#33485c"/>
      <line x1="40" y1="170" x2="440" y2="170" stroke="${accent}" stroke-opacity="0.45" stroke-dasharray="4 4"/>
      <path d="${d}" fill="none" stroke="${accent}" stroke-width="2.4"/>
      <path class="trace-signal" d="${d}" stroke="${accent}"/>
      ${label(50, 50, 'V_out = V_in + V_C', accent, 10)}
      ${label(430, 160, 'DC baseline', accent, 9, 'end')}
    </svg>`
  }
  return `<svg viewBox="0 0 480 420" role="img" aria-label="Circuit theory diagram">
    ${grid(20, 20, 440, 380, 40)}
    <path d="M50 280 H160 L200 240 H320 L360 280 H430" fill="none" stroke="${accent}" stroke-width="1.8"/>
    ${pad(50, 280, accent)} ${pad(430, 280, accent)}
    ${label(50, 60, 'CIRCUIT PRINCIPLE', accent, 10)}
  </svg>`
}

export function conceptKind(heading, engineId) {
  const h = heading.toLowerCase()
  if (/depletion|forward bias|reverse bias|p-n|junction|avalanche/.test(h)) return 'junction'
  if (/shockley|equation|kvl|resistance/.test(h)) return 'shockley'
  if (/cvd|capacitor|ripple|filter/.test(h)) return 'ripple'
  if (/bridge|full-wave|two diode|double/.test(h)) return 'bridge'
  if (/clip|limit/.test(h)) return 'clip'
  if (/clamper|level shift|time constant/.test(h)) return 'clamp'
  if (engineId === 'diode-iv') return 'shockley'
  if (engineId === 'clipper') return 'clip'
  if (engineId === 'clamper') return 'clamp'
  if (engineId === 'rectifier') return 'ripple'
  return 'generic'
}

export function finalTraces() {
  return `<svg class="final__svg" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g fill="none" stroke="#26394c" stroke-width="1">
      <path d="M0 560 H280 L420 420 H640 L720 340 H720"/>
      <path d="M1440 560 H1160 L1020 420 H800 L720 340"/>
      <path d="M0 120 H260 L360 220 H580 L640 280 H720"/>
      <path d="M1440 120 H1180 L1080 220 H860 L800 280 H720"/>
      <path d="M0 340 H180 L280 440 H480"/>
      <path d="M1440 340 H1260 L1160 440 H960"/>
    </g>
    <path class="trace-signal trace-signal--slow" d="M0 560 H280 L420 420 H640 L720 340" stroke="#6BAEE6" stroke-width="1.8"/>
    <path class="trace-signal trace-signal--alt" d="M1440 560 H1160 L1020 420 H800 L720 340" stroke="#5dd3c4" stroke-width="1.8"/>
    ${pad(720, 340, '#6BAEE6', 6)}
    <circle cx="720" cy="340" r="22" fill="none" stroke="#6BAEE6" stroke-opacity="0.3"/>
  </svg>`
}

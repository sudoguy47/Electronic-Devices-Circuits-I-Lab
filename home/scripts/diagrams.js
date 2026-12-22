/* Technical SVG illustrations generated from real circuit mathematics. */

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

const grid = (x = 40, y = 36, w = 520, h = 408, step = 40) => {
  let s = `<g opacity="0.5" stroke="#1b2a38" stroke-width="0.7">`
  for (let i = x; i <= x + w; i += step) s += `<line x1="${i}" y1="${y}" x2="${i}" y2="${y + h}"/>`
  for (let j = y; j <= y + h; j += step) s += `<line x1="${x}" y1="${j}" x2="${x + w}" y2="${j}"/>`
  return s + '</g>'
}

const axes = (ox = 60, oy = 380, ex = 550, ey = 46, accent = '#6BAEE6') => `
  <g stroke="#415568" stroke-width="1">
    <line x1="${ox}" y1="${oy}" x2="${ex}" y2="${oy}"/>
    <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${ey}"/>
  </g>
  <text x="${ex}" y="${oy + 16}" text-anchor="end" fill="#788a9c" font-family="JetBrains Mono, monospace" font-size="10">t / V</text>`

const label = (x, y, text, fill = '#788a9c', size = 10, anchor = 'start') =>
  `<text x="${x}" y="${y}" fill="${fill}" font-family="JetBrains Mono, monospace" font-size="${size}" text-anchor="${anchor}">${text}</text>`

const pad = (x, y, accent = '#6BAEE6', r = 5) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#0b141d" stroke="${accent}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="1.6" fill="${accent}"/>`

/* Diode symbol rotated for horizontal or vertical use */
function diodeSymbol(x, y, accent = '#6BAEE6', dir = 'right') {
  const inner = `
    <path d="M-12 -10 L-12 10 L10 0 Z" fill="none" stroke="${accent}" stroke-width="1.8" stroke-linejoin="round"/>
    <line x1="10" y1="-10" x2="10" y2="10" stroke="${accent}" stroke-width="2"/>
    <line x1="-26" y1="0" x2="-12" y2="0" stroke="${accent}" stroke-width="1.4"/>
    <line x1="10" y1="0" x2="26" y2="0" stroke="${accent}" stroke-width="1.4"/>`
  const rot = { right: 0, down: 90, left: 180, up: -90 }[dir] ?? 0
  return `<g transform="translate(${x} ${y}) rotate(${rot})">${inner}</g>`
}

/* ==========================================================================
   Hero: interactive PCB board with signal pulses and a p-n junction
   ========================================================================== */
export function heroCircuit() {
  return `
  <svg class="hero__stage-svg" viewBox="0 0 600 570" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Interactive printed circuit board with animated electronic signals and a silicon diode">
    <defs>
      <radialGradient id="coreGlow"><stop offset="0%" stop-color="#6BAEE6" stop-opacity="0.22"/><stop offset="100%" stop-color="#6BAEE6" stop-opacity="0"/></radialGradient>
      <marker id="arrowHead" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 8 4 0 8Z" fill="#6BAEE6"/></marker>
    </defs>
    <circle cx="300" cy="275" r="180" fill="url(#coreGlow)"/>
    ${grid(20, 20, 560, 530, 40)}
    <!-- outer PCB routing -->
    <g class="trace-base">
      <path d="M40 120 H150 L190 160 H300"/>
      <path d="M40 220 H120 L160 260 H245"/>
      <path d="M40 420 H150 L200 370 H245"/>
      <path d="M355 260 H440 L480 220 H560"/>
      <path d="M355 370 H420 L470 420 H560"/>
      <path d="M300 160 V95 H480 L520 135 V220"/>
      <path d="M300 440 V500 H460 L500 460"/>
      <path d="M150 120 V60 H240"/>
      <path d="M480 220 V300 H560"/>
    </g>
    <!-- animated forward signal paths -->
    <g>
      <path class="trace-signal" d="M40 120 H150 L190 160 H300 L355 260 H440 L480 220 H560"/>
      <path class="trace-signal trace-signal--alt" d="M40 220 H120 L160 260 H245 L300 275 L355 370 H420 L470 420 H560"/>
      <path class="trace-signal trace-signal--slow" d="M40 420 H150 L200 370 H245 L300 275 L355 260 H440 L480 220 H560"/>
      <path class="trace-signal trace-signal--alt" d="M300 160 V95 H480 L520 135 V220 H560"/>
      <path class="trace-signal trace-signal--slow" d="M300 440 V500 H460 L500 460 H560"/>
    </g>
    <!-- reverse leakage (faint, shown in reverse bias) -->
    <path class="trace-signal trace-signal--rev" d="M560 220 H480 L440 260 H355 L300 275 L245 260 H160 L120 220 H40"/>
    <!-- solder pads -->
    ${[[40, 120], [40, 220], [40, 420], [560, 220], [560, 420], [560, 300], [240, 60], [500, 460]].map(([x, y]) => pad(x, y)).join('')}
    <!-- central component package -->
    <rect x="228" y="206" width="144" height="138" rx="3" fill="#0b141d" stroke="#33485c" stroke-width="1.2"/>
    <rect x="236" y="214" width="128" height="122" rx="2" fill="none" stroke="#1c2b39" stroke-width="1"/>
    ${diodeSymbol(300, 275, '#6BAEE6', 'right')}
    <g class="diode-glow">
      <circle cx="300" cy="275" r="34" fill="none" stroke="#6BAEE6" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="3 5"/>
      ${label(300, 325, 'D1 · 1N4007', '#9dd0f8', 9, 'middle')}
    </g>
    ${label(146, 108, 'Vs · 0–16 V', '#788a9c', 9)}
    ${label(446, 448, 'RL · 1 kΩ', '#788a9c', 9)}
    ${label(62, 200, 'A', '#6BAEE6', 11)}
    ${label(538, 200, 'K', '#6BAEE6', 11, 'end')}
    ${label(300, 194, 'p-n JUNCTION', '#4e6072', 9, 'middle')}
    ${label(40, 540, 'TRACE LAYER 01 · SIGNAL PATH', '#4e6072', 9)}
    ${label(560, 540, 'VD0 ≈ 0.7 V', '#4e6072', 9, 'end')}
  </svg>`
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

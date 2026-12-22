/* Above-the-fold interactive PCB illustration (lazy diagram-free chunk) */
import { grid, pad, diodeSymbol, label } from './svg-primitives.js'

export function heroCircuit() {
  return `
  <svg class="hero__stage-svg" viewBox="0 0 600 570" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Interactive printed circuit board with animated electronic signals and a silicon diode">
    <defs>
      <radialGradient id="coreGlow"><stop offset="0%" stop-color="#6BAEE6" stop-opacity="0.22"/><stop offset="100%" stop-color="#6BAEE6" stop-opacity="0"/></radialGradient>
    </defs>
    <circle cx="300" cy="275" r="180" fill="url(#coreGlow)"/>
    ${grid(20, 20, 560, 530, 40)}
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
    <g>
      <path class="trace-signal" d="M40 120 H150 L190 160 H300 L355 260 H440 L480 220 H560"/>
      <path class="trace-signal trace-signal--alt" d="M40 220 H120 L160 260 H245 L300 275 L355 370 H420 L470 420 H560"/>
      <path class="trace-signal trace-signal--slow" d="M40 420 H150 L200 370 H245 L300 275 L355 260 H440 L480 220 H560"/>
      <path class="trace-signal trace-signal--alt" d="M300 160 V95 H480 L520 135 V220 H560"/>
      <path class="trace-signal trace-signal--slow" d="M300 440 V500 H460 L500 460 H560"/>
    </g>
    <path class="trace-signal trace-signal--rev" d="M560 220 H480 L440 260 H355 L300 275 L245 260 H160 L120 220 H40"/>
    ${[[40, 120], [40, 220], [40, 420], [560, 220], [560, 420], [560, 300], [240, 60], [500, 460]].map(([x, y]) => pad(x, y)).join('')}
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
    ${label(300, 194, 'p-n JUNCTION', '#74889b', 9, 'middle')}
    ${label(40, 540, 'TRACE LAYER 01 · SIGNAL PATH', '#74889b', 9)}
    ${label(560, 540, 'VD0 ≈ 0.7 V', '#74889b', 9, 'end')}
  </svg>`
}

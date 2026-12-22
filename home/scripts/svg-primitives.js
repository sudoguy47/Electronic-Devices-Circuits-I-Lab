/* Shared SVG primitives — small, dependency-free */
export const grid = (x = 40, y = 36, w = 520, h = 408, step = 40) => {
  let s = `<g opacity="0.5" stroke="#1b2a38" stroke-width="0.7">`
  for (let i = x; i <= x + w; i += step) s += `<line x1="${i}" y1="${y}" x2="${i}" y2="${y + h}"/>`
  for (let j = y; j <= y + h; j += step) s += `<line x1="${x}" y1="${j}" x2="${x + w}" y2="${j}"/>`
  return s + '</g>'
}

export const axes = (ox = 60, oy = 380, ex = 550, ey = 46) => `
  <g stroke="#415568" stroke-width="1">
    <line x1="${ox}" y1="${oy}" x2="${ex}" y2="${oy}"/>
    <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${ey}"/>
  </g>
  <text x="${ex}" y="${oy + 16}" text-anchor="end" fill="#788a9c" font-family="JetBrains Mono, monospace" font-size="10">t / V</text>`

export const label = (x, y, text, fill = '#788a9c', size = 10, anchor = 'start') =>
  `<text x="${x}" y="${y}" fill="${fill}" font-family="JetBrains Mono, monospace" font-size="${size}" text-anchor="${anchor}">${text}</text>`

export const pad = (x, y, accent = '#6BAEE6', r = 5) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#0b141d" stroke="${accent}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="1.6" fill="${accent}"/>`

export function diodeSymbol(x, y, accent = '#6BAEE6', dir = 'right') {
  const inner = `
    <path d="M-12 -10 L-12 10 L10 0 Z" fill="none" stroke="${accent}" stroke-width="1.8" stroke-linejoin="round"/>
    <line x1="10" y1="-10" x2="10" y2="10" stroke="${accent}" stroke-width="2"/>
    <line x1="-26" y1="0" x2="-12" y2="0" stroke="${accent}" stroke-width="1.4"/>
    <line x1="10" y1="0" x2="26" y2="0" stroke="${accent}" stroke-width="1.4"/>`
  const rot = { right: 0, down: 90, left: 180, up: -90 }[dir] ?? 0
  return `<g transform="translate(${x} ${y}) rotate(${rot})">${inner}</g>`
}

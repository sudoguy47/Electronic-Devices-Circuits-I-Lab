// Shared presentation helpers
export { math } from './math.js'

export function esc(str = '') {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
}

/** Link into the existing React application using its native hash routes. */
export function appRoute(path, tab) {
  let target = path.startsWith('/') ? path : '/' + path
  if (tab) target += (target.includes('?') ? '&' : '?') + 'tab=' + encodeURIComponent(tab)
  return './app.html#' + target
}

export const ARROW = `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>`
export const PLAY = `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 2.8 13 8l-9 5.2V2.8Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`

export function shortTitle(title) {
  return String(title).replace(/^Study of (a )?/i, '')
}

export function pad2(n) {
  return String(n).padStart(2, '0')
}

export function formatValue(v) {
  if (v >= 1e6) return (v / 1e6).toFixed(v % 1e6 ? 1 : 0) + ' M'
  if (v >= 1e3) return (v / 1e3).toFixed(v % 1e3 ? 1 : 0) + ' k'
  if (v < 1) return v.toFixed(v < 0.01 ? 3 : 2)
  return String(v)
}

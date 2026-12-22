import { appRoute, esc } from '../scripts/helpers.js'

export function renderFooter({ course, labs }) {
  return `
  <footer class="footer">
    <div class="footer__grid">
      <div>
        <a class="brand" href="#hero">
          <svg class="brand__mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="30" height="30" stroke="#33485c"/>
            <path d="M4 16 H10 M22 16 H28" stroke="#6BAEE6" stroke-width="1.5"/>
            <path d="M10 10 L10 22 L21 16 Z" stroke="#6BAEE6" stroke-width="1.5"/>
            <line x1="21" y1="10" x2="21" y2="22" stroke="#9DD0F8" stroke-width="1.8"/>
          </svg>
          <span class="brand__text">
            <span class="brand__name">Electronic Devices &amp; Circuits I</span>
            <span class="brand__code">${esc(course.code)} · ${esc(course.institution)}</span>
          </span>
        </a>
        <p style="margin-top:18px;max-width:44ch;color:var(--ink-3);font-size:13px">
          An interactive laboratory companion for ${esc(course.department)}, ${esc(course.institution)}.
          Instructor: ${esc(course.instructor)}.
        </p>
      </div>
      <div class="footer__col">
        <h3>Experiments</h3>
        <div class="footer__links">
          ${labs.map((l) => `<a href="${appRoute('/experiments/' + l.id)}">${String(l.number).padStart(2, '0')} · ${esc(l.title.replace(/^Study of (a )?/i, ''))}</a>`).join('')}
        </div>
      </div>
      <div class="footer__col">
        <h3>Platform</h3>
        <div class="footer__links">
          <a href="${appRoute('/experiments')}">All Experiments</a>
          <a href="${appRoute('/simulator')}">Circuit Simulator</a>
          <a href="${appRoute('/components')}">Component Library</a>
          <a href="${appRoute('/manuals')}">Lab Manuals</a>
          <a href="#hero">Back to top</a>
        </div>
      </div>
    </div>
    <div class="footer__bottom">
      <span>EEE 242 · Electronic Devices &amp; Circuits I Lab</span>
      <span>Made with care by Shreyas</span>
    </div>
  </footer>`
}

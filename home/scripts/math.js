/**
 * Lazy KaTeX rendering. The 259 KB KaTeX module and its stylesheet are only
 * fetched once a formula is actually present in the viewport, removing the
 * largest initial-load long task from the homepage.
 */
let katexPromise = null

function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
}

export function math(latex) {
  return `<span class="math-pending" data-latex="${escapeHtml(latex)}">${escapeHtml(latex)}</span>`
}

function loadKatex() {
  if (!katexPromise) {
    katexPromise = Promise.all([
      import('../../assets/katex-Wt2plJ40.js'),
      new Promise((resolve) => {
        if (document.querySelector('link[data-katex]')) return resolve()
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = './assets/katex-DMZ4qLFT.css'
        link.dataset.katex = 'true'
        link.onload = resolve
        link.onerror = resolve
        document.head.appendChild(link)
      })
    ]).then(([mod]) => mod.t)
  }
  return katexPromise
}

export function observeMath(root = document) {
  const nodes = [...root.querySelectorAll('.math-pending')]
  if (!nodes.length) return
  if (!('IntersectionObserver' in window)) return hydrateMath(root)
  const io = new IntersectionObserver((entries) => {
    const visible = entries.filter((e) => e.isIntersecting)
    if (!visible.length) return
    visible.forEach((e) => io.unobserve(e.target))
    hydrateMath(root)
  }, { rootMargin: '400px 0px' })
  nodes.forEach((n) => io.observe(n))
}

export async function hydrateMath(root = document) {
  const nodes = [...root.querySelectorAll('.math-pending')]
  if (!nodes.length) return
  try {
    const katex = await loadKatex()
    for (const el of nodes) {
      if (!el.isConnected) continue
      el.innerHTML = katex.renderToString(el.dataset.latex || '', {
        displayMode: el.parentElement?.classList.contains('lab-panel__formula') ||
          el.parentElement?.classList.contains('concepts__formula'),
        throwOnError: false,
        strict: false
      })
      el.classList.remove('math-pending')
    }
  } catch {
    // Plain LaTeX remains visible if the module fails to load.
  }
}

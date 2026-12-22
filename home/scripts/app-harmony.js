/**
 * Minimal progressive accessibility enhancement for the compiled lab app.
 * Adds aria-current="page" to the active navigation link without touching
 * application state, routes, or bundle internals.
 */
(function () {
  let queued = false
  function sync() {
    queued = false
    document.querySelectorAll('.nav-item-active').forEach((el) => el.setAttribute('aria-current', 'page'))
    document.querySelectorAll('.nav-item:not(.nav-item-active)').forEach((el) => el.removeAttribute('aria-current'))
  }
  function schedule() {
    if (queued) return
    queued = true
    requestAnimationFrame(sync)
  }
  window.addEventListener('hashchange', schedule)
  if ('MutationObserver' in window) {
    new MutationObserver(schedule).observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    })
  }
  schedule()
})()

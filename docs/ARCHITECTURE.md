# Architecture & Design System — Electronic Devices & Circuits I Lab

## 1. Project shape (audit)

The repository ships a **compiled React SPA** (no source files):

| Entry | Responsibility | Key assets |
| --- | --- | --- |
| `index.html` | Immersive discovery homepage (standalone ES modules) | `home/**` |
| `app.html` | Original lab application, unchanged bundle + shared shell | `assets/index-B-BBwFMy.js` (198 KB), `charts-*.js` (440 KB), `react-vendor-*.js` (246 KB), `katex-*.js` (259 KB), `home/scripts/app-shell.js`, `home/styles/app-shell.css` |
| `sw.js` | Offline cache, network-first for navigation + `/home/` | — |
| `404.html` | Forwards legacy path-style URLs to hash routes | — |
| `scripts/serve.py` | Local server with no-cache dev headers & SPA fallback | — |

Routing: React Router 7 **HashRouter** — `#/`, `#/experiments`, `#/experiments/:id`, `#/experiments/:id?tab=...`, `#/simulator`, `#/manuals`, `#/components`. Six experiment tabs: `simulation`, `circuit`, `working`, `theory`, `overview`, `datasheet`. Data: 5 experiments, 17 theory topics, 19 formulas, 4 numerical engines, 8 catalogue components; observation tables persist in `localStorage`.

### Audit findings addressed
| Area | Finding | Resolution |
| --- | --- | --- |
| Design system | Two parallel systems: compiled Tailwind RGB palette vs homepage CSS variables | `home/styles/core-tokens.css` as single source of truth; `app-harmony.css` maps compiled primitives onto tokens |
| Contrast | `--ink-4` `#4e6072` = 3.0:1 on dark base (fails WCAG AA) | Subtle ink raised to `#74889b` (≥4.75:1 on all surfaces); muted `#93a5b7` |
| Touch targets | Lab tabs 36 px, Reset 24 px, Power 26 px on coarse pointers | `app-harmony.css` sets `min-height: 44px` on interactive controls for `(pointer: coarse)`; homepage bottom nav 56 px |
| Navigation | Homepage had top-only links; no `aria-current` in lab sidebar | 4-item mobile bottom nav + full-index drawer with focus trap; `app-harmony.js` sets `aria-current="page"` |
| Progressive disclosure | Mobile lab previews showed all metadata and secondary links at once | Clamped description + "Show full description", `<details>` for observation tables, secondary links revealed ≥720 px |
| Loading | KaTeX (259 KB JS + 29 KB CSS) eagerly imported for 6 formulas; 104 ms module-eval long task | `home/scripts/math.js` lazy-imports KaTeX + CSS on intersection / interaction |
| Tablet | Single-column collapse below 1100 px wasted tablet space | Content-driven breakpoints 720 / 960 / 1240 with adaptive two-column compositions |
| Keyboard a11y | Concept tabs lacked arrow-key navigation | WAI-ARIA tablist with roving tabindex, Arrow/Home/End keys |
| Motion | Parallax ran on all viewports | Disabled on `(pointer: coarse)` and `<960px`; full `prefers-reduced-motion` support |

### Shared shell & clean entry
`home/scripts/app-shell.js` + `home/styles/app-shell.css` give the lab app the same UI/UX family as the homepage:
- A **Home** button styled identically to the homepage's "Enter Lab" CTA, plus a matching 4-item bottom navigation on phones (Home · Labs · Concepts · Simulator). The Concepts item contextualizes to the current experiment's theory tab.
- Entering `app.html` (empty hash or `#/`) redirects to `#/experiments` so the lab sections appear immediately; the compiled Dashboard nav item, "Platform" overline, "Lab Platform" badge and sidebar credit footer are hidden via `app-harmony.css` to remove clutter.

## 2. Unified design system

`home/styles/core-tokens.css` is loaded **first** in both `index.html` and `app.html`. Every color, type family, spacing step, radius, shadow, motion duration, layout constraint and touch target derives from it. `home/styles/app-harmony.css` loads **after** the compiled lab stylesheet and re-maps compiled utility classes (`.bg-bg-surface`, `.card`, `.btn-primary`, `.tab`, `.nav-item`, `.formula-box`, …) onto the tokens — no bundle rebuild required.

**Breakpoints (content-driven, not device-named)**

- `<720px` — phone: single column, clamped descriptions, bottom navigation, 2×2 telemetry, touch ≥44 px.
- `720–959px` — portrait tablet: horizontal lab/concept index, wider visuals, no bottom nav.
- `960–1239px` — landscape tablet / small laptop: adaptive sticky lab rail (210 px), split concept stage, split simulator bench.
- `≥1240px` — desktop: full editorial alternating lab showcases, sticky index, parallax (fine pointers only), max shell 1360 px.
- `≥1600px` — lab app main content constrained to 1360 px centered.

## 3. Component & data architecture

```
scripts/
  sync-data.mjs            generates catalog from assets/index-*.js (discovers every experiment object)
  vendor-lenis.mjs         copies Lenis browser build into assets/vendor/
  serve.py                 local dev server (immutable /assets/, no-cache elsewhere, SPA fallback)
home/
  data/catalog.js          generated summary (2.1 KB) consumed above the fold
  data/catalog-details.js  lazy-loaded full details (theory, formulas, components)
  scripts/helpers.js       escaping, route builder, icons
  scripts/math.js          lazy KaTeX loader + progressive renderer
  scripts/diagrams.js      technical SVG generators (per engine, fallback)
  scripts/motion.js        reveals, count-up, progress, nav sync, parallax, drawer
  sections/                navbar, hero, overview, labs, concepts, simulation, journey, final-cta, footer
  styles/                  core-tokens, tokens, layout, sections, motion, app-harmony
  main.js                  HomePage composition & stats derivation
docs/
  screenshots/             README showcase captures
  ARCHITECTURE.md          this document
```

**Expansion workflow:** rebuild the lab app → `node scripts/sync-data.mjs` → the new lab automatically appears in the hero telemetry, overview counts, lab showcase (cyclic accent/layout), concepts index, simulation configurations, learning journey links, footer, and direct-route grid. No hardcoded lab count or per-lab layout exists.

## 4. Performance strategy

- **Lean critical payload:** `catalog.js` (2.1 KB summary) vs lazy `catalog-details.js` (22.8 KB); `svg-primitives.js` + `hero-circuit.js` ship above the fold while `diagrams.js` (lab/concept visuals) is deferred.
- **Viewport-aware chunks:** critical shell (navbar, hero, overview) renders first; `IntersectionObserver` with `rootMargin: 350px` + a cached-position scroll fallback loads discovery (labs, concepts, math) and interactive (simulation, journey, final CTA, footer) chunks before they enter view, with reserved placeholder heights (CLS = 0). Loaders are idempotent.
- **Lazy KaTeX:** 253 KB module + 29 KB CSS + woff2 fonts load only when formulas approach the viewport.
- **Scroll engine:** passive rAF-throttled listener, cached layout measurements (zero `getBoundingClientRect` in scroll), IO-gated parallax active set, `content-visibility: auto` on below-the-fold sections, no `backdrop-filter` on mobile bars, disabled heavy animations on coarse pointers.
- **Caching:** `sw.js` v3 — network-first for HTML, stale-while-revalidate for `/home/` chunks, cache-first for fingerprinted `/assets/`; `scripts/serve.py` sets `immutable` for `/assets/` and `no-cache` elsewhere. App CTA intent prefetches `app.html`.
- **Lenis smooth scrolling:** `lenis@1.3.32` installed via `package.json` and vendored to `assets/vendor/` (`npm run vendor:lenis`) for static hosting. `home/scripts/smooth-scroll.js` owns **one** Lenis instance and **one** RAF loop, driven by `motion.js` (homepage) and `app-shell.js` (lab app). Wheel smoothing only (`syncTouch: false`) keeps native Android touch momentum; `anchors: true` on the homepage respects `scroll-padding-top`; nested scrollers bypass Lenis; disabled and cleaned up under `prefers-reduced-motion`; `destroy()` registered on `pagehide`. No GSAP/ScrollTrigger is present.
- Compiled lab bundle remains a single graph (static imports in prebuilt output); its 3 heavy modulepreloads (charts, react-vendor, katex) are kept/deprioritized accordingly — a known limitation documented below.

### Measured results (local Chromium, warm SW, 1360×900)
| Metric | Before | After |
| --- | --- | --- |
| Homepage initial JS | 109 KB / 15 modules | **31 KB / 9 modules** |
| Homepage initial encoded payload | 154 KB / 21 requests | **76 KB / 15 requests** |
| Homepage FCP / DCL | 776 ms / 466 ms | **360 ms / 195 ms** |
| Homepage long tasks / blocking | 4 / 287.9 ms | **1 / 5.1 ms** |
| Scroll CLS (full page) | — | **0** |
| Lab app FCP / DCL (unchanged bundle) | 204 ms / 116 ms | **208 ms / 111 ms** |
| Lighthouse (both entry points) | — | **1.00 / 1.00 / 1.00** |

## 5. Known limitations & future work

1. **Compiled lab source unavailable:** React components inside `assets/index-*.js` cannot be refactored here. Visual/token consistency and touch/a11y improvements are applied via `app-harmony.css` + `app-harmony.js`. Heading hierarchy in lab tab panels (`h1 → h3`) and code splitting of Recharts/KaTeX require the original source project.
2. **Fonts:** Google Fonts are external; self-hosting subsetted woff2 files would remove third-party latency and improve offline support.
3. **KaTeX font formats:** the compiled bundle ships 19 font files (woff2/woff/ttf); modern browsers only fetch woff2.
4. **Recommended next steps:** rebuild the lab app from source with the token layer, route-level `React.lazy` for chart/KaTeX views, proper `h2` tab headings, and an automated axe-core / Lighthouse CI gate.

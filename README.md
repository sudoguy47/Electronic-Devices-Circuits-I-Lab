# Electronic Devices & Circuits I Lab

An interactive laboratory companion for **EEE 242 — Electronic Devices & Circuits I**. Explore diode circuits, change component values, watch the mathematics update in real time, and see the components assembled as detailed three-dimensional bench parts.

**Live site:** [sudoguy47.github.io/Electronic-Devices-Circuits-I-Lab](https://sudoguy47.github.io/Electronic-Devices-Circuits-I-Lab/)

### Immersive homepage

`index.html` is a standalone scroll-driven showcase that links into the existing laboratory application at `app.html#/…` (the original app bundle and all its routes are unchanged).

Run locally with SPA-friendly serving:

```bash
python serve.py 5173
# open http://127.0.0.1:5173/
```

Design tokens and architectural decisions are documented in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md). Both entry points share `home/styles/core-tokens.css`; `app.html` layers `home/styles/app-harmony.css` over the compiled lab stylesheet for consistent colors, spacing and touch targets.

The homepage reads `home/data/catalog.js`, generated from the application bundle. After adding a new lab to the app and rebuilding, refresh the catalog with:

```bash
node home/scripts/sync-data.mjs
```

Smooth scrolling uses [`lenis`](https://github.com/darkroomengineering/lenis) (`npm install`, then `npm run vendor:lenis` to refresh the vendored static build in `assets/vendor/`). Reduced-motion preferences disable it; native touch momentum is preserved.

---

## What you can do

- Choose from **five laboratory experiments**: diode I–V characteristics, half-wave rectifier, full-wave bridge rectifier, clipper circuits and clamper circuits.
- Inspect the **circuit diagram** for each experiment and select any component to read what it does.
- Switch circuit power **on/off** directly from the schematic card.
- Adjust voltage, resistance, capacitance, frequency and diode model with **tap-to-expand controls**.
- Watch an oscilloscope trace that draws like a real meter, with **play/pause and 0.5× / 1× / 2× speed**.
- Compare **theoretical and simulated** measurements side by side.
- See the **complete circuit assembled in 3D** on a bench, with animated current flowing through the wires.
- Browse a **component library** with symbols, pin identification, working principles and specifications.
- Enter bench readings in **observation tables**, which are saved locally in your browser.
- Use it comfortably on a phone: the interface becomes compact, with expandable controls and text.

---

## Dashboard

![Dashboard of the Electronic Devices & Circuits I Lab](docs/01-dashboard.webp)

## Interactive simulator

![Full-wave bridge rectifier simulation](docs/02-simulator.webp)

## Circuit diagrams

Selectable, labelled schematic from the lab manuals:

![Full-wave bridge rectifier circuit diagram](docs/06-circuit.webp)

## Components

Each component includes its circuit symbol, physical illustration, pinout and operating principle:

![Component library entry for a silicon diode](docs/07-component.webp)

![Component library overview](docs/04-components.webp)

## 3D circuit assembly

Every component is drawn as a physical part on a bench. The dashed traces show the path of current; use the play/pause and speed controls to inspect conduction:

![Three-dimensional bench assembly of the bridge rectifier](docs/03-bench-3d.webp)

## Mobile

![Compact mobile view of an experiment](docs/05-mobile.webp)

---

## Experiments

| No. | Experiment | Highlights |
| --- | --- | --- |
| 01 | I–V characteristics of a Si diode | Forward/reverse bias, cut-in voltage, Shockley equation |
| 02 | Half-wave rectifier | Diode drop, capacitor filter, ripple factor |
| 03 | Full-wave bridge rectifier | Four-diode bridge, 2f ripple, CVD two-diode drop |
| 04 | Clipper circuits | Biased positive, negative and combination clippers |
| 05 | Clamper circuits | Positive, negative and biased DC restoration |

---

Made with ❤️ **Shreyas**

/**
 * Generates home/data/catalog.js from the compiled application bundle.
 * Run: node home/scripts/sync-data.mjs
 *
 * The homepage consumes this generated catalog and never assumes a fixed
 * number of experiments, theory topics, or modules.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const assetsDir = path.join(root, 'assets')
const bundleFile = fs.readdirSync(assetsDir).find((f) => /^index-[A-Za-z0-9_-]+\.js$/.test(f))
if (!bundleFile) throw new Error('Could not find application bundle in assets/')
const src = fs.readFileSync(path.join(assetsDir, bundleFile), 'utf8')

/** Scan a balanced literal starting at `start`. */
function balanced(start, open = '{', close = '}') {
  let depth = 0
  let quote = null
  for (let i = start; i < src.length; i++) {
    const ch = src[i]
    if (quote) {
      if (ch === '\\') { i++; continue }
      if (ch === quote) quote = null
      continue
    }
    if (ch === '`' || ch === '"' || ch === "'") { quote = ch; continue }
    if (ch === open) depth++
    else if (ch === close) {
      depth--
      if (depth === 0) return src.slice(start, i + 1)
    }
  }
  throw new Error('Unbalanced literal at ' + start)
}

function strings(str) {
  return [...str.matchAll(/`((?:\\.|[^`\\])*)`/g)].map((m) => m[1].replace(/\\`/g, '`'))
}

function scalar(text, key) {
  const m = text.match(new RegExp('(?:^|[,{])' + key + ':`((?:\\\\.|[^`\\\\])*)`'))
  return m ? m[1].replace(/\\`/g, '`') : undefined
}

function num(text, key) {
  const m = text.match(new RegExp('(?:^|[,{])' + key + ':(-?[\\d.]+(?:[eE][+-]?\\d+)?)'))
  return m ? Number(m[1]) : undefined
}

function between(text, from, to) {
  const a = text.indexOf(from)
  if (a === -1) return ''
  const b = to ? text.indexOf(to, a + from.length) : text.length
  return text.slice(a + from.length, b === -1 ? text.length : b)
}

// Locate experiment objects: every experiment begins with {id:`exp...`,number:
const expStarts = [...src.matchAll(/\{id:`([a-z0-9-]+)`,number:\d+/g)].map((m) => m.index)
if (expStarts.length === 0) throw new Error('No experiment objects found in bundle')

const experiments = expStarts.map((start) => {
  const text = balanced(start)
  const componentsText = between(text, 'components:[', 'theory:[')
  const theoryText = between(text, 'theory:[', 'formulas:[')
  const formulasText = between(text, 'formulas:[', 'workingPrinciple:[')
  const workingText = between(text, 'workingPrinciple:[', 'procedure:[')
  const procedureText = between(text, 'procedure:[', 'observationTableSpec:')
  const simText = between(text, 'simulationConfig:{', 'observationTableSpec:')
  const obsText = between(text, 'observationTableSpec:{', null)

  // Components: objects inside components[]
  const components = [...componentsText.matchAll(/\{name:`((?:\\.|[^`\\])*)`/g)].map((m, idx, arr) => {
    const seg = componentsText.slice(m.index, arr[idx + 1]?.index ?? componentsText.length)
    return {
      name: m[1],
      value: scalar(seg, 'value') ?? '',
      quantity: num(seg, 'quantity') ?? 1,
      role: scalar(seg, 'role') ?? ''
    }
  })

  // Theory sections
  const theory = [...theoryText.matchAll(/\{heading:`((?:\\.|[^`\\])*)`,content:`((?:\\.|[^`\\])*)`\}/g)]
    .map((m) => ({ heading: m[1], content: m[2] }))

  // Formulas (first entry may also carry a variables[] array)
  const formulaStarts = [...formulasText.matchAll(/\{latex:`/g)].map((m) => m.index)
  const formulas = formulaStarts.map((m, i, arr) => {
    const seg = formulasText.slice(m.index, arr[i + 1]?.index ?? formulasText.length)
    return {
      // Bundle source stores LaTeX escaped (\\) inside template literals; the
      // runtime string contains a single backslash. Unescape so KaTeX receives it intact.
      latex: (scalar(seg, 'latex') ?? '').replace(/\\\\/g, '\\'),
      description: scalar(seg, 'description') ?? ''
    }
  })

  const phases = [...workingText.matchAll(/phase:`((?:\\.|[^`\\])*)`/g)].map((m) => m[1])
  const parameters = [...simText.matchAll(/\{id:`([^`]+)`,label:`([^`]+)`,min:(-?[\d.]+(?:[eE][+-]?\d+)?),max:(-?[\d.]+(?:[eE][+-]?\d+)?),default:([A-Za-z_$][\w$]*)\.([A-Za-z_$][\w$]*)/g)]
    .map((m) => ({ id: m[1], label: m[2], min: Number(m[3]), max: Number(m[4]), defaultRef: m[5] + '.' + m[6] }))

  return {
    id: scalar(text, 'id'),
    number: num(text, 'number'),
    title: scalar(text, 'title'),
    subtitle: scalar(text, 'subtitle'),
    manualFile: scalar(text, 'manualFile'),
    difficulty: scalar(text, 'difficulty'),
    objectives: strings(between(text, 'objectives:[', 'learningOutcomes:[')),
    learningOutcomes: strings(between(text, 'learningOutcomes:[', 'components:[')),
    components,
    theory,
    formulas,
    workingPhases: phases,
    procedureCount: strings(procedureText).length,
    simulation: {
      engineId: scalar(simText, 'engineId'),
      parameters,
      outputs: strings(between(simText, 'outputs:[', null))
    },
    observationTables: [...obsText.matchAll(/heading:`((?:\\.|[^`\\])*)`/g)].map((m) => m[1])
  }
})

// Component library
const libText = balanced(src.indexOf('var St=[') + 'var St='.length, '[', ']')
const library = [...libText.matchAll(/\{id:`([^`]+)`,name:`((?:\\.|[^`\\])*)`,category:`([^`]+)`/g)].map((m, idx, arr) => {
  const seg = libText.slice(m.index, arr[idx + 1]?.index ?? libText.length)
  return {
    id: m[1],
    name: m[2],
    category: m[3],
    modelNumber: scalar(seg, 'modelNumber') ?? '',
    function: scalar(seg, 'function') ?? '',
    applications: strings(between(seg, 'applications:[', 'relatedExperiments:'))
  }
})

// Solver defaults (real constants used by the app)
function defaultObject(varName) {
  const m = src.match(new RegExp('(?:var |,|;|\\})' + varName + '=\\{'))
  if (!m) return {}
  const start = m.index + m[0].length - 1
  const text = balanced(start)
  const obj = {}
  for (const p of text.matchAll(/([A-Za-z_$][\w$]*):(`[^`]*`|-?[\d.]+(?:[eE][+-]?\d+)?)/g)) {
    const v = p[2]
    obj[p[1]] = v.startsWith('`') ? v.slice(1, -1) : Number(v)
  }
  return obj
}

const catalog = {
  generatedFrom: bundleFile,
  generatedAt: new Date().toISOString().slice(0, 10),
  course: {
    code: 'EEE 242',
    title: 'Electronic Devices & Circuits I Lab',
    institution: 'Southeast University',
    department: 'Department of Computer Science & Engineering',
    instructor: 'Mayukh Mallick'
  },
  experiments,
  library,
  defaults: {
    diode: defaultObject('G'),
    halfWave: defaultObject('nt'),
    fullWave: defaultObject('rt'),
    clipper: defaultObject('lt'),
    clamper: defaultObject('K')
  },
  tabs: ['simulation', 'circuit', 'working', 'theory', 'overview', 'datasheet']
}

const defaultSourceToKey = { G: 'diode', nt: 'halfWave', rt: 'fullWave', lt: 'clipper', K: 'clamper' }
for (const exp of experiments) {
  const ref = exp.simulation.parameters.find((p) => p.defaultRef)?.defaultRef
  const key = ref ? defaultSourceToKey[ref.split('.')[0]] : undefined
  exp.simulation.defaults = key ? catalog.defaults[key] : {}
}

// Split into a lean above-the-fold catalog and a lazy-loaded details payload.
const summary = {
  generatedFrom: bundleFile,
  generatedAt: catalog.generatedAt,
  course: catalog.course,
  counts: {
    experiments: experiments.length,
    theory: experiments.reduce((n, e) => n + e.theory.length, 0),
    formulas: experiments.reduce((n, e) => n + e.formulas.length, 0),
    procedures: experiments.reduce((n, e) => n + e.procedureCount, 0),
    components: library.length,
    engines: new Set(experiments.map((e) => e.simulation.engineId).filter(Boolean)).size
  },
  experiments: experiments.map((e) => ({
    id: e.id, number: e.number, title: e.title, subtitle: e.subtitle,
    manualFile: e.manualFile, difficulty: e.difficulty,
    engineId: e.simulation.engineId
  }))
}
const details = {
  experiments,
  library,
  defaults: catalog.defaults,
  tabs: catalog.tabs
}

const dataDir = path.join(root, 'home', 'data')
fs.mkdirSync(dataDir, { recursive: true })
const header = `// Auto-generated from ${bundleFile} by home/scripts/sync-data.mjs\n// Do not edit by hand — update the application bundle and re-run sync-data.mjs.\n`
fs.writeFileSync(path.join(dataDir, 'catalog.js'), header + `export const catalog = ${JSON.stringify(summary, null, 2)}\n`)
fs.writeFileSync(path.join(dataDir, 'catalog-details.js'), header + `export const catalogDetails = ${JSON.stringify(details)}\n`)

console.log(`Synced ${experiments.length} experiments, ${library.length} components from ${bundleFile}`)
console.log(`  catalog.js ${(fs.statSync(path.join(dataDir, 'catalog.js')).size / 1024).toFixed(1)} KB · catalog-details.js ${(fs.statSync(path.join(dataDir, 'catalog-details.js')).size / 1024).toFixed(1)} KB`)
for (const e of experiments) {
  console.log(`  ${String(e.number).padStart(2, '0')} ${e.id} · ${e.simulation.engineId} · ${e.theory.length} theory · ${e.formulas.length} formulas · ${e.components.length} parts`)
}

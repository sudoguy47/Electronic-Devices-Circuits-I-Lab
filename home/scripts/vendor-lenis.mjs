/** Copy Lenis's browser ESM build + CSS into assets/vendor for static hosting. */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const src = path.join(root, 'node_modules/lenis/dist')
const dest = path.join(root, 'assets/vendor')
fs.mkdirSync(dest, { recursive: true })
for (const file of ['lenis.mjs', 'lenis.css']) {
  fs.copyFileSync(path.join(src, file), path.join(dest, file))
}
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'node_modules/lenis/package.json'), 'utf8'))
console.log(`Vendored Lenis ${pkg.version} -> assets/vendor/`)

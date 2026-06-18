import { build, type BuildOptions } from 'esbuild'
import * as sass from 'sass'
import { writeFileSync, mkdirSync, cpSync } from 'node:fs'

mkdirSync('dist', { recursive: true })

// ─── SCSS → CSS ───────────────────────────────────────────────────────────────
const expanded = sass.compile('src/scss/pastel.scss', {
  style: 'expanded',
  sourceMap: true,
})
writeFileSync('dist/pastel.css', expanded.css)
if (expanded.sourceMap) {
  writeFileSync('dist/pastel.css.map', JSON.stringify(expanded.sourceMap))
}

const compressed = sass.compile('src/scss/pastel.scss', { style: 'compressed' })
writeFileSync('dist/pastel.min.css', compressed.css)

// ─── TypeScript → JS ──────────────────────────────────────────────────────────
// ESM build: es2017 is the right target for ESM — browsers that support
// native ESM also support async/await and modern JS, so no need to go lower.
const esmOpts: BuildOptions = {
  bundle: true,
  platform: 'browser',
  target: ['es2017'],
  external: [],
}

await build({ ...esmOpts, entryPoints: ['src/ts/index.ts'], outfile: 'dist/pastel.js',     format: 'esm', sourcemap: true })
await build({ ...esmOpts, entryPoints: ['src/ts/index.ts'], outfile: 'dist/pastel.min.js', format: 'esm', minify: true })

// IIFE shim: es2015 minimum — esbuild doesn't lower const/let to var (needs Babel for IE11)
await build({
  bundle: true,
  platform: 'browser',
  target: ['es2015'],
  entryPoints: ['src/ts/shim.ts'],
  outfile: 'dist/pastel.shim.js',
  format: 'iife',
  globalName: 'PastelCSS',
  minify: true,
})

// ─── Copy dist → DOCS/public ─────────────────────────────────────────────────
// Gives the SolidJS docs app access to built assets as plain static files
// (e.g. /pastel.css, /pastel.shim.js) in addition to the @dist alias.
mkdirSync('DOCS/public', { recursive: true })
cpSync('dist', 'DOCS/public', { recursive: true })

console.log('PastelCSS built → dist/  +  DOCS/public/')

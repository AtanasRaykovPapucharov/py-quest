// Builds plain JSON lesson files (one per language) from the bilingual sources in src/content.
// The app loads only the generated JSON, so no lesson text is processed at runtime.
// Run: npm run content   (also runs automatically before dev and build)
import { writeFileSync, mkdirSync } from 'node:fs'
import python from '../src/content/python.js'
import math from '../src/content/math.js'
import physics from '../src/content/physics.js'
import data from '../src/content/data.js'
import ai from '../src/content/ai.js'
import bugs from '../src/content/bugs.js'
import playground from '../src/content/playground.js'
import { localize, LOCALES } from '../src/content/i18n.js'

const raw = { worlds: [python, math, physics, data, ai], bugs, playground }
const builtAt = new Date().toISOString()
mkdirSync('src/content/generated', { recursive: true })

for (const loc of LOCALES) {
  const out = localize(raw, loc)
  // sanity checks: every lesson must have text in this language
  for (const w of out.worlds) {
    for (const l of w.levels) {
      for (const f of ['title', 'theory', 'source']) {
        if (typeof l[f] !== 'string' || !l[f].trim()) throw new Error(`[${loc}] ${w.id}/${l.id}: empty ${f}`)
      }
      if (!l.challenge.task || !l.example.code) throw new Error(`[${loc}] ${w.id}/${l.id}: missing task/example`)
    }
  }
  out.meta = { locale: loc, builtAt }
  writeFileSync(`src/content/generated/${loc}.json`, JSON.stringify(out))
  console.log(`content ${loc}: ${out.worlds.reduce((n, w) => n + w.levels.length, 0)} levels → src/content/generated/${loc}.json`)
}

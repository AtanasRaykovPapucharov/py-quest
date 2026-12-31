// Builds plain JSON lesson files (one per language) from the bilingual sources in src/content.
// The app loads only the generated JSON, so no lesson text is processed at runtime.
// Run: npm run content   (also runs automatically before dev and build)
import { writeFileSync, mkdirSync } from 'node:fs'
import logic from '../src/content/logic.js'
import python from '../src/content/python.js'
import math from '../src/content/math.js'
import physics from '../src/content/physics.js'
import data from '../src/content/data.js'
import ai from '../src/content/ai.js'
import bugs from '../src/content/bugs.js'
import playground from '../src/content/playground.js'
import cheatsheet from '../src/content/cheatsheet.js'
import xPython from '../src/content/extra/python.js'
import xMath from '../src/content/extra/math.js'
import xPhysics from '../src/content/extra/physics.js'
import xData from '../src/content/extra/data.js'
import xAi from '../src/content/extra/ai.js'
import pLogic from '../src/content/practice/logic.js'
import pPython from '../src/content/practice/python.js'
import pMath from '../src/content/practice/math.js'
import pPhysics from '../src/content/practice/physics.js'
import pData from '../src/content/practice/data.js'
import pAi from '../src/content/practice/ai.js'
import { localize, LOCALES } from '../src/content/i18n.js'

// Extra lessons are inserted after the lesson named in `after`; practice tasks are attached by lesson id.
function assemble (world, extras, practice) {
  const levels = [...world.levels]
  for (const { after, ...lvl } of extras) {
    const i = levels.findIndex((l) => l.id === after)
    if (i < 0) throw new Error(`${world.id}: extra lesson ${lvl.id} — no lesson '${after}'`)
    levels.splice(i + 1, 0, lvl)
  }
  const bosses = levels.filter((l) => l.boss)
  if (bosses.length !== 1 || levels[levels.length - 1] !== bosses[0]) throw new Error(`${world.id}: the boss must be the single last lesson`)
  for (const id of Object.keys(practice)) {
    if (!levels.some((l) => l.id === id)) throw new Error(`${world.id}: practice for unknown lesson '${id}'`)
  }
  return {
    ...world,
    levels: levels.map((l) => ({ ...l, practice: (practice[l.id] || []).map((p, i) => ({ id: `${l.id}-p${i + 1}`, ...p })) }))
  }
}

const raw = {
  worlds: [
    assemble(logic, [], pLogic),
    assemble(python, xPython, pPython),
    assemble(math, xMath, pMath),
    assemble(physics, xPhysics, pPhysics),
    assemble(data, xData, pData),
    assemble(ai, xAi, pAi)
  ],
  bugs,
  playground,
  cheatsheet
}
const builtAt = new Date().toISOString()
mkdirSync('src/content/generated', { recursive: true })

// Small, language-independent structure for the game store (ids, xp, counts).
// It is bundled with the app; the big per-language lesson files are loaded on demand.
const structure = {
  meta: { builtAt },
  worlds: raw.worlds.map((w) => ({
    id: w.id,
    unlockStars: w.unlockStars,
    levels: w.levels.map((l) => ({
      id: l.id, xp: l.xp, boss: !!l.boss, quizCount: l.quiz.length,
      practice: l.practice.map((p) => ({ id: p.id, stars: p.stars }))
    }))
  })),
  bugs: raw.bugs.map((b) => ({ id: b.id, xp: b.xp }))
}
writeFileSync('src/content/generated/structure.json', JSON.stringify(structure))

for (const loc of LOCALES) {
  const out = localize(raw, loc)
  // sanity checks: every lesson must have text in this language
  for (const w of out.worlds) {
    for (const l of w.levels) {
      for (const f of ['title', 'theory', 'source']) {
        if (typeof l[f] !== 'string' || !l[f].trim()) throw new Error(`[${loc}] ${w.id}/${l.id}: empty ${f}`)
      }
      if (!l.challenge.task || !l.example.code) throw new Error(`[${loc}] ${w.id}/${l.id}: missing task/example`)
      if (l.practice.length < 2) throw new Error(`[${loc}] ${w.id}/${l.id}: needs 2 practice tasks`)
      for (const p of l.practice) {
        if (!p.title || !p.task || !p.solution || !p.tests?.length) throw new Error(`[${loc}] ${w.id}/${l.id}/${p.id}: incomplete practice`)
      }
    }
  }
  out.meta = { locale: loc, builtAt }
  writeFileSync(`src/content/generated/${loc}.json`, JSON.stringify(out))
  console.log(`content ${loc}: ${out.worlds.reduce((n, w) => n + w.levels.length, 0)} levels, ${out.worlds.reduce((n, w) => n + w.levels.reduce((m, l) => m + l.practice.length, 0), 0)} practice tasks → src/content/generated/${loc}.json`)
}

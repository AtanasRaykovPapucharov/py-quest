// Lesson content is authored bilingually in python.js, math.js, … (with L('bg', 'en'))
// and compiled to plain JSON by scripts/build-content.mjs. The app only reads the JSON.
import bg from './generated/bg.json'
import en from './generated/en.json'

const CONTENT = { bg, en }

/** All lesson content for one language ('bg' | 'en'). */
export function contentFor (locale) {
  return CONTENT[locale] || CONTENT.bg
}

// Language-independent structure (ids, xp, counts) — used by the game store.
export const worlds = bg.worlds
export const bugs = bg.bugs
export const totalLevels = worlds.reduce((n, w) => n + w.levels.length, 0)
export const contentBuiltAt = bg.meta?.builtAt || ''

export function levelKey (worldId, levelId) {
  return `${worldId}/${levelId}`
}

export function getWorld (id, locale = 'bg') {
  return contentFor(locale).worlds.find((w) => w.id === id)
}

/** Every quiz question tagged with its world, for the arena. */
export function allQuestions (locale = 'bg') {
  const out = []
  for (const w of contentFor(locale).worlds) {
    for (const l of w.levels) {
      for (const q of l.quiz) out.push({ ...q, worldId: w.id, levelId: l.id, worldTitle: w.title, emoji: w.emoji })
    }
  }
  return out
}

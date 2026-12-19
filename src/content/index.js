// Lesson content is authored bilingually in python.js, math.js, … (with L('bg', 'en'))
// and compiled to plain JSON by scripts/build-content.mjs.
//
// For a fast start only the small language-independent structure.json is bundled with the app.
// The big lesson file for a language (~400–500 KB) is a separate chunk, downloaded on demand:
// once before the app mounts (boot/i18n.js) and again only when the language is switched.
import structure from './generated/structure.json'

const LOADERS = {
  bg: () => import('./generated/bg.json'),
  en: () => import('./generated/en.json')
}
const CONTENT = {}
const pending = {}

/** Download (once) the lessons for a language. Safe to call many times. */
export function loadContent (locale) {
  const loc = LOADERS[locale] ? locale : 'bg'
  if (CONTENT[loc]) return Promise.resolve(CONTENT[loc])
  if (!pending[loc]) {
    pending[loc] = LOADERS[loc]()
      .then((m) => { CONTENT[loc] = m.default || m; return CONTENT[loc] })
      .catch((e) => { delete pending[loc]; throw e })
  }
  return pending[loc]
}

/** True when the lessons for this language are already in memory. */
export function isContentLoaded (locale) {
  return !!CONTENT[locale]
}

/** All lesson content for one language ('bg' | 'en'). Call loadContent() first. */
export function contentFor (locale) {
  return CONTENT[locale] || CONTENT.bg || CONTENT.en
}

// Language-independent structure (ids, xp, counts) — used by the game store.
export const worlds = structure.worlds
export const bugs = structure.bugs
export const totalLevels = worlds.reduce((n, w) => n + w.levels.length, 0)
export const totalPractice = worlds.reduce((n, w) => n + w.levels.reduce((m, l) => m + l.practice.length, 0), 0)
export const totalQuestions = worlds.reduce((n, w) => n + w.levels.reduce((m, l) => m + l.quizCount, 0), 0)
export const contentBuiltAt = structure.meta?.builtAt || ''

export function levelKey (worldId, levelId) {
  return `${worldId}/${levelId}`
}

export function getWorld (id, locale = 'bg') {
  return contentFor(locale).worlds.find((w) => w.id === id)
}

/** Stable id of a quiz question: world/level/index (same in every language). */
export function questionId (worldId, levelId, index) {
  return `${worldId}/${levelId}/${index}`
}

/** Every quiz question tagged with its world and a stable id, for the arena. */
export function allQuestions (locale = 'bg') {
  const out = []
  for (const w of contentFor(locale).worlds) {
    for (const l of w.levels) {
      l.quiz.forEach((q, i) => out.push({ ...q, id: questionId(w.id, l.id, i), worldId: w.id, levelId: l.id, worldTitle: w.title, emoji: w.emoji }))
    }
  }
  return out
}

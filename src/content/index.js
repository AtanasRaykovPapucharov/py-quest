import python from './python'
import math from './math'
import physics from './physics'
import data from './data'
import ai from './ai'
import rawBugs from './bugs'
import { localize, LOCALES } from './i18n'

const RAW = { worlds: [python, math, physics, data, ai], bugs: rawBugs }
const cache = {}

/** All lesson content resolved for one language ('bg' | 'en'). */
export function contentFor (locale) {
  const loc = LOCALES.includes(locale) ? locale : 'bg'
  if (!cache[loc]) cache[loc] = localize(RAW, loc)
  return cache[loc]
}

// Language-independent structure (ids, xp, counts) — used by the game store.
const base = contentFor('bg')
export const worlds = base.worlds
export const bugs = base.bugs
export const totalLevels = worlds.reduce((n, w) => n + w.levels.length, 0)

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

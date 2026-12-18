import python from './python'
import math from './math'
import physics from './physics'
import data from './data'
import ai from './ai'
import bugs from './bugs'

export const worlds = [python, math, physics, data, ai]
export { bugs }

export function getWorld (id) {
  return worlds.find((w) => w.id === id)
}

export function getLevel (worldId, levelId) {
  const w = getWorld(worldId)
  return w ? w.levels.find((l) => l.id === levelId) : undefined
}

export function levelKey (worldId, levelId) {
  return `${worldId}/${levelId}`
}

/** Every quiz question tagged with its world, for the arena. */
export function allQuestions () {
  const out = []
  for (const w of worlds) {
    for (const l of w.levels) {
      for (const q of l.quiz) out.push({ ...q, worldId: w.id, levelId: l.id, color: w.color, emoji: w.emoji })
    }
  }
  return out
}

/** Every coding challenge (levels + bugs) for the daily quest. */
export function allChallenges () {
  const out = []
  for (const w of worlds) {
    for (const l of w.levels) out.push({ type: 'level', worldId: w.id, levelId: l.id, title: l.title, emoji: l.emoji, world: w })
  }
  for (const b of bugs) out.push({ type: 'bug', id: b.id, title: b.title, emoji: '🐞' })
  return out
}

export const totalLevels = worlds.reduce((n, w) => n + w.levels.length, 0)

import { contentFor } from '@/content'

/** Same challenge for everyone on a given day (deterministic by date). */
export function dailyChallenge (locale = 'bg', date = new Date()) {
  const all = []
  for (const w of contentFor(locale).worlds) for (const l of w.levels) all.push({ world: w, level: l })
  const key = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate()
  let h = key
  h = Math.imul((h >>> 16) ^ h, 0x45d9f3b)
  h = Math.imul((h >>> 16) ^ h, 0x45d9f3b)
  h = (h >>> 16) ^ h
  return all[Math.abs(h) % all.length]
}

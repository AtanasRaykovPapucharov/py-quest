// Helpers for bilingual (BG / EN) lesson content.
export const LOCALES = ['bg', 'en']

/** A value that differs by language. */
export const L = (bg, en) => ({ __L: true, bg, en })

/** Python code: kept raw so \n etc. reach Python unchanged. */
export const py = String.raw

/** Markdown text: raw, with \` turned back into a backtick for inline code. */
export const md = (s, ...v) => String.raw(s, ...v).replace(/\\`/g, '`')

/** Resolve every L(...) inside a value for one language. */
export function localize (value, locale) {
  if (Array.isArray(value)) return value.map((v) => localize(v, locale))
  if (value && typeof value === 'object') {
    if (value.__L) return localize(value[locale] ?? value.bg, locale)
    const out = {}
    for (const k of Object.keys(value)) out[k] = localize(value[k], locale)
    return out
  }
  return value
}

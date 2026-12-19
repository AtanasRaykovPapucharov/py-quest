// =====================================================================
// Game Book Hub – нивото, рангът, мисиите и трофеите на играча в профила му в хъба.
// Трофеите се броят като „открити краища“ (N от 29); „Всички мисии“ (all-levels) = завършена игра,
// с резултат = събраните звезди в % (3 на мисия).
// Без хъба (директно отваряне) нищо не се праща.
// =====================================================================
import { watch } from 'vue'
import { useGameStore, ACHIEVEMENTS } from './stores/game'
import bg from './i18n/bg'
import en from './i18n/en'

const safe = (fn) => {
  try {
    const r = fn()
    if (r && typeof r.catch === 'function') r.catch(() => {})
  } catch {
    /* играта продължава */
  }
}
let last = ''

export function connectHub ({ store, gbh }) {
  const game = useGameStore(store)
  const total = ACHIEVEMENTS.length
  const rank = (msgs) => msgs.ranks?.['r' + Math.min(game.level, 10)] || ''

  const send = () => {
    const got = Object.keys(game.achievements || {}).filter((id) => game.achievements[id])
    const done = game.completedCount
    const all = game.totalLevels
    const s = {
      label: `Ниво ${game.level} · ${rank(bg)} · ${done} от ${all} мисии`,
      label_en: `Level ${game.level} · ${rank(en)} · ${done} of ${all} missions`,
      percent: all ? Math.round((done / all) * 100) : 0
    }
    const key = JSON.stringify(s)
    if (key !== last) {
      last = key
      safe(() => gbh.status(s))
    }
    const seen = gbh.localEndings?.() ?? []
    for (const id of got) if (!seen.includes(id)) safe(() => gbh.ending(id))
  }
  watch(() => [game.xp, game.completedCount, Object.keys(game.achievements || {}).length], send, { immediate: true })

  // всички мисии → играта е завършена; резултат = звездите (3 на мисия) в %
  watch(
    () => !!game.achievements?.['all-levels'],
    (doneAll, before) => {
      if (doneAll && before === false) {
        const max = game.totalLevels * 3
        safe(() => gbh.complete(max ? Math.round((game.totalStars / max) * 100) : undefined))
      }
    }
  )
}

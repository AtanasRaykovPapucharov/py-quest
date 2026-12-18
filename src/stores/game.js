import { defineStore, acceptHMRUpdate } from 'pinia'
import { Notify } from 'quasar'
import { worlds, bugs, levelKey, totalLevels } from '@/content'
import { playSound } from '@/services/fx'
import { i18n } from '@/boot/i18n'

const t = (...a) => i18n.global.t(...a)

const STORAGE_KEY = 'pyquest-save-v1'

export const RANKS = [
  { level: 1, icon: '🥚' }, { level: 2, icon: '🐣' }, { level: 3, icon: '✍️' }, { level: 4, icon: '🔁' },
  { level: 5, icon: '⚙️' }, { level: 6, icon: '🧠' }, { level: 7, icon: '📊' }, { level: 8, icon: '🪐' },
  { level: 9, icon: '🤖' }, { level: 10, icon: '🐉' }
]

export function rankTitle (level) {
  return t('ranks.r' + Math.min(level, 10))
}

export const HINT_COST = 5
export const SOLUTION_COST = 25

/** Total XP needed to reach a given level: 0, 100, 300, 600, 1000, … */
export function achText (id) {
  const k = id.replace(/-/g, '_')
  return { title: t(`ach.${k}.t`), desc: t(`ach.${k}.d`) }
}

export function xpForLevel (n) {
  return 50 * (n - 1) * n
}

export const ACHIEVEMENTS = [
  { id: 'first-run', icon: '▶️' },
  { id: 'first-error', icon: '💥' },
  { id: 'errors-10', icon: '🧯' },
  { id: 'first-level', icon: '🏁' },
  { id: 'levels-10', icon: '🔟' },
  { id: 'all-levels', icon: '👑' },
  { id: 'first-boss', icon: '🐉' },
  { id: 'three-stars', icon: '🌟' },
  { id: 'no-hints', icon: '🧘' },
  { id: 'perfect-quiz', icon: '🎓' },
  { id: 'world-python', icon: '🐍' },
  { id: 'world-math', icon: '🧮' },
  { id: 'world-physics', icon: '⚛️' },
  { id: 'world-data', icon: '📊' },
  { id: 'world-ai', icon: '🤖' },
  { id: 'bugs-5', icon: '🐞' },
  { id: 'bugs-all', icon: '🕷️' },
  { id: 'arena-200', icon: '⚡' },
  { id: 'arena-combo-8', icon: '🔥' },
  { id: 'streak-3', icon: '📅' },
  { id: 'streak-7', icon: '🗓️' },
  { id: 'daily', icon: '☀️' },
  { id: 'playground-20', icon: '🧪' },
  { id: 'night-owl', icon: '🦉' },
  { id: 'level-5', icon: '⭐' }
]

function today () {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function defaultState () {
  return {
    profile: { name: '', avatar: '🐍' },
    xp: 0,
    gems: 20,
    progress: {}, // key → { theory, example, quizBest, challenge, hintsUsed, solutionShown, stars }
    bugsSolved: {},
    arenaBest: 0,
    arenaBestCombo: 0,
    streak: { count: 0, last: null },
    dailyDone: null,
    achievements: {},
    stats: { runs: 0, errors: 0, playgroundRuns: 0, noHintSolves: 0 },
    settings: { freeMode: false, sound: true },
    drafts: {} // key → code the learner was writing
  }
}

export const useGameStore = defineStore('game', {
  state: () => {
    const base = defaultState()
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (saved) return { ...base, ...saved, profile: { ...base.profile, ...saved.profile }, stats: { ...base.stats, ...saved.stats }, settings: { ...base.settings, ...saved.settings } }
    } catch (e) { /* corrupted save → start fresh */ }
    return base
  },

  getters: {
    level: (s) => {
      let n = 1
      while (s.xp >= xpForLevel(n + 1)) n++
      return n
    },
    rank () {
      const r = [...RANKS].reverse().find((x) => this.level >= x.level) || RANKS[0]
      return { ...r, title: rankTitle(this.level) }
    },
    levelProgress () {
      const a = xpForLevel(this.level)
      const b = xpForLevel(this.level + 1)
      return { current: this.xp - a, needed: b - a, ratio: (this.xp - a) / (b - a) }
    },
    totalStars: (s) => Object.values(s.progress).reduce((n, p) => n + (p.stars || 0), 0),
    completedCount: (s) => Object.values(s.progress).filter((p) => p.challenge).length,
    totalLevels: () => totalLevels
  },

  actions: {
    save () {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.$state)) } catch (e) { /* storage full or blocked */ }
    },

    lp (worldId, levelId) {
      const k = levelKey(worldId, levelId)
      if (!this.progress[k]) this.progress[k] = { theory: false, example: false, quizBest: 0, challenge: false, hintsUsed: 0, solutionShown: false, stars: 0 }
      return this.progress[k]
    },

    worldStars (worldId) {
      const w = worlds.find((x) => x.id === worldId)
      return w.levels.reduce((n, l) => n + (this.progress[levelKey(worldId, l.id)]?.stars || 0), 0)
    },
    worldCompleted (worldId) {
      const w = worlds.find((x) => x.id === worldId)
      return w.levels.filter((l) => this.progress[levelKey(worldId, l.id)]?.challenge).length
    },
    isWorldUnlocked (worldId) {
      if (this.settings.freeMode) return true
      const w = worlds.find((x) => x.id === worldId)
      return this.totalStars >= w.unlockStars
    },
    isLevelUnlocked (worldId, levelId) {
      if (!this.isWorldUnlocked(worldId)) return false
      if (this.settings.freeMode) return true
      const w = worlds.find((x) => x.id === worldId)
      const i = w.levels.findIndex((l) => l.id === levelId)
      if (i <= 0) return true
      return !!this.progress[levelKey(worldId, w.levels[i - 1].id)]?.challenge
    },

    addXp (amount, reason = '') {
      if (amount <= 0) return
      const before = this.level
      this.xp += amount
      Notify.create({ message: t('game.xp', { n: amount }) + (reason ? ' · ' + t('game.reason.' + reason) : ''), color: 'secondary', textColor: 'dark', icon: 'bolt', timeout: 1500, position: 'top-right' })
      if (this.level > before) {
        playSound(this.settings.sound, 'levelup')
        this.gems += 10
        Notify.create({ message: t('game.newLevel', { n: this.level, icon: this.rank.icon, title: this.rank.title }), color: 'accent', icon: 'military_tech', timeout: 3500, position: 'center', classes: 'levelup-toast' })
        if (this.level >= 5) this.unlock('level-5')
      }
      this.save()
    },

    addGems (n) {
      this.gems += n
      this.save()
    },
    spendGems (n) {
      if (this.gems < n) return false
      this.gems -= n
      this.save()
      return true
    },

    unlock (id) {
      if (this.achievements[id]) return
      const a = ACHIEVEMENTS.find((x) => x.id === id)
      if (!a) return
      this.achievements[id] = Date.now()
      playSound(this.settings.sound, 'achievement')
      const txt = achText(id)
      Notify.create({ message: t('game.achievement', { icon: a.icon, title: txt.title }), caption: txt.desc, color: 'dark', icon: 'emoji_events', timeout: 3000, classes: 'achievement-toast' })
      this.addGems(5)
    },

    touchStreak () {
      const t = today()
      if (this.streak.last === t) return
      const y = new Date(); y.setDate(y.getDate() - 1)
      const ys = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`
      this.streak.count = this.streak.last === ys ? this.streak.count + 1 : 1
      this.streak.last = t
      if (this.streak.count >= 3) this.unlock('streak-3')
      if (this.streak.count >= 7) this.unlock('streak-7')
      this.save()
    },

    recordRun (ok, where = 'level') {
      this.stats.runs++
      if (!ok) this.stats.errors++
      if (where === 'playground') this.stats.playgroundRuns++
      this.unlock('first-run')
      if (!ok) this.unlock('first-error')
      if (this.stats.errors >= 10) this.unlock('errors-10')
      if (this.stats.playgroundRuns >= 20) this.unlock('playground-20')
      if (new Date().getHours() >= 23) this.unlock('night-owl')
      this.touchStreak()
      this.save()
    },

    markTheory (w, l) {
      const p = this.lp(w, l)
      if (!p.theory) { p.theory = true; this.addXp(10, 'theory') }
      this.save()
    },
    markExample (w, l) {
      const p = this.lp(w, l)
      if (!p.example) { p.example = true; this.addXp(10, 'example') }
      this.save()
    },
    markQuiz (w, l, correct, total) {
      const p = this.lp(w, l)
      if (correct > p.quizBest) {
        this.addXp((correct - p.quizBest) * 10, 'quiz')
        p.quizBest = correct
      }
      if (correct === total) this.unlock('perfect-quiz')
      this.recomputeStars(w, l)
    },
    useHint (w, l) {
      const p = this.lp(w, l)
      p.hintsUsed++
      this.save()
    },
    markChallenge (w, l, level) {
      const p = this.lp(w, l)
      const first = !p.challenge
      p.challenge = true
      if (first) {
        this.addXp(level.xp, level.boss ? 'boss' : 'mission')
        if (!p.hintsUsed && !p.solutionShown) {
          this.stats.noHintSolves++
          if (this.stats.noHintSolves >= 5) this.unlock('no-hints')
        }
        this.unlock('first-level')
        if (level.boss) this.unlock('first-boss')
        if (this.completedCount >= 10) this.unlock('levels-10')
        if (this.completedCount >= totalLevels) this.unlock('all-levels')
        const world = worlds.find((x) => x.id === w)
        if (this.worldCompleted(w) === world.levels.length) this.unlock('world-' + w)
      }
      return this.recomputeStars(w, l)
    },
    recomputeStars (w, l) {
      const p = this.lp(w, l)
      const level = worlds.find((x) => x.id === w).levels.find((x) => x.id === l)
      let stars = 0
      if (p.challenge) {
        stars = 1
        if (p.quizBest === level.quiz.length) stars++
        if (!p.hintsUsed && !p.solutionShown) stars++
      }
      if (stars > p.stars) {
        this.addGems((stars - p.stars) * 5)
        p.stars = stars
        if (stars === 3) this.unlock('three-stars')
      }
      this.save()
      return p.stars
    },

    solveBug (id) {
      if (this.bugsSolved[id]) return false
      this.bugsSolved[id] = true
      const b = bugs.find((x) => x.id === id)
      this.addXp(b.xp, 'bug')
      const n = Object.keys(this.bugsSolved).length
      if (n >= 5) this.unlock('bugs-5')
      if (n >= bugs.length) this.unlock('bugs-all')
      this.save()
      return true
    },

    finishArena (score, combo) {
      let record = false
      if (score > this.arenaBest) { this.arenaBest = score; record = true }
      if (combo > this.arenaBestCombo) this.arenaBestCombo = combo
      if (score >= 200) this.unlock('arena-200')
      if (combo >= 8) this.unlock('arena-combo-8')
      this.addXp(Math.round(score / 10), 'arena')
      this.touchStreak()
      this.save()
      return record
    },

    isDailyDone () {
      return this.dailyDone === today()
    },
    completeDaily (xp) {
      if (this.isDailyDone()) return false
      this.dailyDone = today()
      this.addXp(xp, 'daily')
      this.addGems(10)
      this.unlock('daily')
      this.save()
      return true
    },

    saveDraft (key, code) {
      this.drafts[key] = code
      this.save()
    },

    resetAll () {
      this.$state = defaultState()
      this.save()
    },
    exportSave () {
      return JSON.stringify(this.$state)
    },
    importSave (text) {
      const data = JSON.parse(text)
      this.$state = { ...defaultState(), ...data }
      this.save()
    }
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useGameStore, import.meta.hot))
}

import { defineStore, acceptHMRUpdate } from 'pinia'
import { Notify } from 'quasar'
import { worlds, bugs, levelKey, totalLevels } from '@/content'
import { playSound } from '@/services/fx'

const STORAGE_KEY = 'pyquest-save-v1'

export const RANKS = [
  { level: 1, title: 'Яйце на питон', icon: '🥚' },
  { level: 2, title: 'Питонче', icon: '🐣' },
  { level: 3, title: 'Скриптописец', icon: '✍️' },
  { level: 4, title: 'Цикломан', icon: '🔁' },
  { level: 5, title: 'Функционер', icon: '⚙️' },
  { level: 6, title: 'Алгоритмист', icon: '🧠' },
  { level: 7, title: 'Учен по данни', icon: '📊' },
  { level: 8, title: 'Симулатор на вселени', icon: '🪐' },
  { level: 9, title: 'AI архитект', icon: '🤖' },
  { level: 10, title: 'Велик питон', icon: '🐉' }
]

export const HINT_COST = 5
export const SOLUTION_COST = 25

/** Total XP needed to reach a given level: 0, 100, 300, 600, 1000, … */
export function xpForLevel (n) {
  return 50 * (n - 1) * n
}

export const ACHIEVEMENTS = [
  { id: 'first-run', icon: '▶️', title: 'Първа стъпка', desc: 'Пусни първата си Python програма.' },
  { id: 'first-error', icon: '💥', title: 'Учи се от грешките', desc: 'Виж първата си грешка (всички програмисти ги правят!).' },
  { id: 'errors-10', icon: '🧯', title: 'Пожарникар', desc: 'Преживей 10 грешки и продължи напред.' },
  { id: 'first-level', icon: '🏁', title: 'Мисията изпълнена', desc: 'Завърши първото си ниво.' },
  { id: 'levels-10', icon: '🔟', title: 'Десетобоец', desc: 'Завърши 10 нива.' },
  { id: 'all-levels', icon: '👑', title: 'Пълна корона', desc: 'Завърши всички нива във всички светове.' },
  { id: 'first-boss', icon: '🐉', title: 'Убиец на босове', desc: 'Победи първия бос.' },
  { id: 'three-stars', icon: '🌟', title: 'Перфекционист', desc: 'Вземи 3 звезди на ниво.' },
  { id: 'no-hints', icon: '🧘', title: 'Сам мога', desc: 'Реши 5 предизвикателства без подсказки.' },
  { id: 'perfect-quiz', icon: '🎓', title: 'Отличник', desc: 'Отговори вярно на всички въпроси в тест.' },
  { id: 'world-python', icon: '🐍', title: 'Господар на острова', desc: 'Завърши всички нива на Остров Python.' },
  { id: 'world-math', icon: '🧮', title: 'Покорител на върха', desc: 'Завърши Планината на числата.' },
  { id: 'world-physics', icon: '⚛️', title: 'Лаборант', desc: 'Завърши Лабораторията.' },
  { id: 'world-data', icon: '📊', title: 'Кмет на данните', desc: 'Завърши Града на данните.' },
  { id: 'world-ai', icon: '🤖', title: 'Създател на агенти', desc: 'Завърши Кулата на AI.' },
  { id: 'bugs-5', icon: '🐞', title: 'Ловец на бъгове', desc: 'Поправи 5 бъга.' },
  { id: 'bugs-all', icon: '🕷️', title: 'Екзорсист', desc: 'Поправи всички бъгове.' },
  { id: 'arena-200', icon: '⚡', title: 'Гладиатор', desc: 'Събери 200 точки в Арената.' },
  { id: 'arena-combo-8', icon: '🔥', title: 'Комбо майстор', desc: 'Направи серия от 8 верни отговора в Арената.' },
  { id: 'streak-3', icon: '📅', title: 'Навик', desc: 'Учи 3 поредни дни.' },
  { id: 'streak-7', icon: '🗓️', title: 'Седмица на питона', desc: 'Учи 7 поредни дни.' },
  { id: 'daily', icon: '☀️', title: 'Дневна мисия', desc: 'Изпълни дневно предизвикателство.' },
  { id: 'playground-20', icon: '🧪', title: 'Експериментатор', desc: 'Пусни 20 програми в Пясъчника.' },
  { id: 'night-owl', icon: '🦉', title: 'Нощна птица', desc: 'Пусни код след 23:00.' },
  { id: 'level-5', icon: '⭐', title: 'Ниво 5', desc: 'Достигни ниво 5 на играч.' }
]

function today () {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function defaultState () {
  return {
    profile: { name: 'Питонче', avatar: '🐍' },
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
      return [...RANKS].reverse().find((r) => this.level >= r.level) || RANKS[0]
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
      Notify.create({ message: `+${amount} XP${reason ? ' · ' + reason : ''}`, color: 'secondary', textColor: 'dark', icon: 'bolt', timeout: 1500, position: 'top-right' })
      if (this.level > before) {
        playSound(this.settings.sound, 'levelup')
        this.gems += 10
        Notify.create({ message: `НОВО НИВО ${this.level}! ${this.rank.icon} ${this.rank.title} · +10 💎`, color: 'accent', icon: 'military_tech', timeout: 3500, position: 'center', classes: 'levelup-toast' })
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
      Notify.create({ message: `Постижение: ${a.icon} ${a.title}`, caption: a.desc, color: 'dark', icon: 'emoji_events', timeout: 3000, classes: 'achievement-toast' })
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
      if (!p.theory) { p.theory = true; this.addXp(10, 'теория') }
      this.save()
    },
    markExample (w, l) {
      const p = this.lp(w, l)
      if (!p.example) { p.example = true; this.addXp(10, 'пример') }
      this.save()
    },
    markQuiz (w, l, correct, total) {
      const p = this.lp(w, l)
      if (correct > p.quizBest) {
        this.addXp((correct - p.quizBest) * 10, 'тест')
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
        this.addXp(level.xp, level.boss ? 'победен бос!' : 'мисия')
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
      this.addXp(b.xp, 'бъг поправен')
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
      this.addXp(Math.round(score / 10), 'арена')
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
      this.addXp(xp, 'дневна мисия ×2')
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

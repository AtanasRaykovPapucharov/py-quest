<template>
  <q-page class="page-wrap arena">
    <div v-if="phase === 'start'" class="arena-start text-center">
      <div class="arena-logo">⚡</div>
      <h1 class="hero-title">{{ t('arena.title') }}</h1>
      <p class="hero-sub q-mx-auto" style="max-width: 560px">
        {{ t('arena.intro') }}
      </p>
      <div class="q-my-md">
        <div class="text-caption text-grey-5 q-mb-sm">{{ t('arena.from') }}</div>
        <div class="row justify-center q-gutter-sm">
          <q-btn
            v-for="opt in filters" :key="opt.id" rounded no-caps unelevated
            :color="filter === opt.id ? 'secondary' : 'grey-9'" :text-color="filter === opt.id ? 'dark' : 'white'"
            :label="opt.label" @click="filter = opt.id"
          />
        </div>
        <div class="row justify-center q-mt-md">
          <q-btn
            rounded no-caps unelevated :disable="!game.mistakeIds.length"
            :color="filter === 'mistakes' ? 'negative' : 'grey-9'"
            @click="filter = 'mistakes'"
          >
            {{ t('arena.mistakes') }}<span v-if="game.mistakeIds.length" class="review-badge">{{ game.mistakeIds.length }}</span>
          </q-btn>
        </div>
        <div class="text-caption text-grey-6 q-mt-sm">{{ game.mistakeIds.length ? t('arena.repeatNote') : t('arena.noMistakes') }}</div>
      </div>
      <q-btn unelevated rounded no-caps size="xl" color="secondary" text-color="dark" icon="bolt" :label="t('arena.start')" class="q-mt-md" @click="start" />
      <div class="row justify-center q-gutter-xl q-mt-xl">
        <div><div class="big-num">{{ game.arenaBest }}</div><div class="text-caption text-grey-5">{{ t('arena.best') }}</div></div>
        <div><div class="big-num">{{ game.arenaBestCombo }}</div><div class="text-caption text-grey-5">{{ t('arena.bestCombo') }}</div></div>
      </div>
    </div>

    <div v-else-if="phase === 'play'" class="arena-play">
      <div class="arena-hud">
        <div class="hud-time" :class="{ low: timeLeft <= 10 }">⏱ {{ Math.ceil(timeLeft) }}</div>
        <q-linear-progress :value="timeLeft / DURATION" :color="timeLeft <= 10 ? 'negative' : 'secondary'" track-color="grey-9" rounded size="10px" class="col q-mx-md" />
        <div class="hud-score">{{ score }}</div>
      </div>
      <div class="row items-center q-mt-sm">
        <div class="combo" :class="{ hot: multiplier > 1 }">🔥 ×{{ multiplier }} <span class="text-caption text-grey-5">{{ t('arena.streak', { n: combo }) }}</span></div>
        <q-space />
        <div class="text-caption text-grey-5">{{ current.emoji }} {{ current.worldTitle }}</div>
      </div>

      <transition name="pop" mode="out-in">
        <div :key="qIndex" class="panel-card q-mt-md">
          <div class="text-h6 q-mb-md question">{{ current.q }}</div>
          <div class="arena-options">
            <q-btn
              v-for="(opt, i) in current.options" :key="i" no-caps unelevated class="option"
              :class="flash !== null ? (i === current.answer ? 'correct' : (i === flash ? 'wrong' : 'dim')) : ''"
              :disable="flash !== null" @click="answer(i)"
            >
              <span class="opt-letter">{{ t('quiz.letters')[i] }}</span>{{ opt }}
            </q-btn>
          </div>
        </div>
      </transition>
      <div v-if="floatText" class="float-text" :class="floatGood ? 'good' : 'bad'">{{ floatText }}</div>
    </div>

    <div v-else class="arena-end text-center">
      <div class="arena-logo">{{ newRecord ? '🏆' : '⚡' }}</div>
      <div class="text-h4">{{ t('arena.points', { n: score }) }}</div>
      <div v-if="newRecord" class="text-secondary text-h6 q-mt-xs">{{ t('arena.record') }}</div>
      <div class="text-grey-5 q-mt-sm">{{ t('arena.summary', { right, wrong, combo: bestCombo }) }}</div>
      <div class="text-grey-5">+{{ Math.round(score / 10) }} XP</div>

      <div v-if="mistakes.length" class="panel-card text-left q-mt-lg mistakes">
        <div class="text-subtitle1 q-mb-sm">{{ t('arena.learn') }}</div>
        <div v-for="(m, i) in mistakes" :key="i" class="q-mb-sm">
          <div class="text-weight-medium">{{ m.q }}</div>
          <div class="text-positive">✔ {{ m.options[m.answer] }}</div>
          <div class="text-caption text-grey-5">{{ m.explain }}</div>
        </div>
      </div>

      <div class="row justify-center q-gutter-sm q-mt-lg">
        <q-btn unelevated rounded no-caps size="lg" color="secondary" text-color="dark" icon="replay" :label="t('arena.again')" @click="start" />
        <q-btn flat rounded no-caps size="lg" :label="t('arena.settings')" @click="phase = 'start'" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { useGameStore } from '@/stores/game'
import { useI18n } from 'vue-i18n'
import { allQuestions } from '@/content'
import { useContent } from '@/composables/content'
import { playSound, confetti } from '@/services/fx'

const DURATION = 60
const game = useGameStore()
const { t, locale } = useI18n()
const content = useContent()

const filters = computed(() => [{ id: 'all', label: t('arena.all') }, ...content.value.worlds.map((w) => ({ id: w.id, label: `${w.emoji} ${w.title}` }))])
const filter = ref('all')
const phase = ref('start')
const pool = ref([])
const qIndex = ref(0)
const score = ref(0)
const combo = ref(0)
const bestCombo = ref(0)
const right = ref(0)
const wrong = ref(0)
const timeLeft = ref(DURATION)
const flash = ref(null)
const floatText = ref('')
const floatGood = ref(true)
const newRecord = ref(false)
const mistakes = ref([])
let timer = null

const current = computed(() => pool.value[qIndex.value % pool.value.length])
const multiplier = computed(() => 1 + Math.floor(combo.value / 3))

function shuffle (a) {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

// Weighted shuffle (Efraimidis–Spirakis): key = u^(1/w), sort descending.
// Questions you missed have a bigger weight, so they come up earlier and more often.
function weightedShuffle (qs) {
  return qs
    .map((q) => ({ q, k: Math.pow(Math.random(), 1 / game.qWeight(q.id)) }))
    .sort((a, b) => b.k - a.k)
    .map((x) => x.q)
}

function start () {
  if (filter.value === 'mistakes' && !game.mistakeIds.length) filter.value = 'all'
  const missed = new Set(game.mistakeIds)
  const qs = allQuestions(locale.value).filter((q) =>
    filter.value === 'all' || q.worldId === filter.value || (filter.value === 'mistakes' && missed.has(q.id)))
  pool.value = filter.value === 'mistakes' ? shuffle(qs) : weightedShuffle(qs)
  qIndex.value = 0; score.value = 0; combo.value = 0; bestCombo.value = 0
  right.value = 0; wrong.value = 0; timeLeft.value = DURATION; flash.value = null
  mistakes.value = []; newRecord.value = false
  phase.value = 'play'
  clearInterval(timer)
  let last = performance.now()
  timer = setInterval(() => {
    const now = performance.now()
    timeLeft.value -= (now - last) / 1000
    last = now
    if (timeLeft.value <= 0) end()
  }, 100)
}

function showFloat (text, good) {
  floatText.value = text
  floatGood.value = good
  setTimeout(() => { floatText.value = '' }, 700)
}

function answer (i) {
  flash.value = i
  game.recordAnswer(current.value.id, i === current.value.answer)
  if (i === current.value.answer) {
    combo.value++
    bestCombo.value = Math.max(bestCombo.value, combo.value)
    const pts = 10 * multiplier.value
    score.value += pts
    right.value++
    showFloat(`+${pts}`, true)
    playSound(game.settings.sound, 'correct')
  } else {
    combo.value = 0
    wrong.value++
    timeLeft.value = Math.max(0, timeLeft.value - 3)
    if (!mistakes.value.includes(current.value)) mistakes.value.push(current.value)
    showFloat('−3 s', false)
    playSound(game.settings.sound, 'wrong')
  }
  setTimeout(() => {
    flash.value = null
    qIndex.value++
  }, i === current.value.answer ? 350 : 900)
}

function end () {
  clearInterval(timer)
  phase.value = 'end'
  newRecord.value = game.finishArena(score.value, bestCombo.value) && score.value > 0
  if (newRecord.value) { confetti(); playSound(game.settings.sound, 'win') }
}

onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <q-page class="page-wrap arena">
    <div v-if="phase === 'start'" class="arena-start text-center">
      <div class="arena-logo">⚡</div>
      <h1 class="hero-title">Арена</h1>
      <p class="hero-sub q-mx-auto" style="max-width: 560px">
        60 секунди. Колкото можеш повече верни отговора. Всеки 3 поредни верни вдигат множителя 🔥.
        Грешен отговор нулира серията и взима 3 секунди.
      </p>
      <div class="q-my-md">
        <div class="text-caption text-grey-5 q-mb-sm">Въпроси от:</div>
        <div class="row justify-center q-gutter-sm">
          <q-btn
            v-for="opt in filters" :key="opt.id" rounded no-caps unelevated
            :color="filter === opt.id ? 'secondary' : 'grey-9'" :text-color="filter === opt.id ? 'dark' : 'white'"
            :label="opt.label" @click="filter = opt.id"
          />
        </div>
      </div>
      <q-btn unelevated rounded no-caps size="xl" color="secondary" text-color="dark" icon="bolt" label="Старт!" class="q-mt-md" @click="start" />
      <div class="row justify-center q-gutter-xl q-mt-xl">
        <div><div class="big-num">{{ game.arenaBest }}</div><div class="text-caption text-grey-5">рекорд</div></div>
        <div><div class="big-num">{{ game.arenaBestCombo }}</div><div class="text-caption text-grey-5">най-дълга серия</div></div>
      </div>
    </div>

    <div v-else-if="phase === 'play'" class="arena-play">
      <div class="arena-hud">
        <div class="hud-time" :class="{ low: timeLeft <= 10 }">⏱ {{ Math.ceil(timeLeft) }}</div>
        <q-linear-progress :value="timeLeft / DURATION" :color="timeLeft <= 10 ? 'negative' : 'secondary'" track-color="grey-9" rounded size="10px" class="col q-mx-md" />
        <div class="hud-score">{{ score }}</div>
      </div>
      <div class="row items-center q-mt-sm">
        <div class="combo" :class="{ hot: multiplier > 1 }">🔥 ×{{ multiplier }} <span class="text-caption text-grey-5">серия {{ combo }}</span></div>
        <q-space />
        <div class="text-caption text-grey-5">{{ current.emoji }} {{ worldTitle(current.worldId) }}</div>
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
              <span class="opt-letter">{{ 'АБВГ'[i] }}</span>{{ opt }}
            </q-btn>
          </div>
        </div>
      </transition>
      <div v-if="floatText" class="float-text" :class="floatGood ? 'good' : 'bad'">{{ floatText }}</div>
    </div>

    <div v-else class="arena-end text-center">
      <div class="arena-logo">{{ newRecord ? '🏆' : '⚡' }}</div>
      <div class="text-h4">{{ score }} точки</div>
      <div v-if="newRecord" class="text-secondary text-h6 q-mt-xs">Нов рекорд!</div>
      <div class="text-grey-5 q-mt-sm">{{ right }} верни · {{ wrong }} грешни · най-дълга серия {{ bestCombo }}</div>
      <div class="text-grey-5">+{{ Math.round(score / 10) }} XP</div>

      <div v-if="mistakes.length" class="panel-card text-left q-mt-lg mistakes">
        <div class="text-subtitle1 q-mb-sm">📝 Научи от грешките</div>
        <div v-for="(m, i) in mistakes" :key="i" class="q-mb-sm">
          <div class="text-weight-medium">{{ m.q }}</div>
          <div class="text-positive">✔ {{ m.options[m.answer] }}</div>
          <div class="text-caption text-grey-5">{{ m.explain }}</div>
        </div>
      </div>

      <div class="row justify-center q-gutter-sm q-mt-lg">
        <q-btn unelevated rounded no-caps size="lg" color="secondary" text-color="dark" icon="replay" label="Още веднъж" @click="start" />
        <q-btn flat rounded no-caps size="lg" label="Настройки" @click="phase = 'start'" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { useGameStore } from '@/stores/game'
import { allQuestions, worlds, getWorld } from '@/content'
import { playSound, confetti } from '@/services/fx'

const DURATION = 60
const game = useGameStore()

const filters = [{ id: 'all', label: '🌍 Всички' }, ...worlds.map((w) => ({ id: w.id, label: `${w.emoji} ${w.title}` }))]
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
const worldTitle = (id) => getWorld(id)?.title

function shuffle (a) {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

function start () {
  const qs = allQuestions().filter((q) => filter.value === 'all' || q.worldId === filter.value)
  pool.value = shuffle(qs)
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

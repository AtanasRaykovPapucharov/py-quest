<template>
  <q-page v-if="level" class="page-wrap level-page" :style="{ '--wc': world.color }">
    <div class="level-top">
      <q-btn flat round icon="arrow_back" :to="`/world/${world.id}`" :aria-label="t('level.toMap')" />
      <div class="level-emoji" :class="{ boss: level.boss }">{{ level.emoji }}</div>
      <div class="col">
        <div class="text-caption text-grey-5">{{ world.emoji }} {{ world.title }} · {{ t('level.mission', { n: index + 1, total: world.levels.length }) }}</div>
        <h1 class="level-h1">{{ level.title }}</h1>
      </div>
      <div class="node-stars big">
        <span v-for="s in 3" :key="s" :class="{ on: prog.stars >= s }">★</span>
      </div>
    </div>

    <div v-if="!game.isLevelUnlocked(world.id, level.id)" class="locked-panel">
      {{ t('level.locked') }}
      <div v-if="prevLevel" class="q-mt-md">
        <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon="arrow_back" :label="`${prevLevel.emoji} ${prevLevel.title}`" :to="`/level/${world.id}/${prevLevel.id}`" />
      </div>
    </div>

    <template v-else>
      <q-tabs v-model="tab" dense no-caps align="left" class="level-tabs" active-color="secondary" indicator-color="secondary" inline-label outside-arrows mobile-arrows>
        <q-tab name="theory" icon="menu_book" :label="t('level.tabTheory') + (prog.theory ? ' ✓' : '')" />
        <q-tab name="example" icon="code" :label="t('level.tabExample') + (prog.example ? ' ✓' : '')" />
        <q-tab name="quiz" icon="quiz" :label="t('level.tabQuiz', { n: prog.quizBest, total: level.quiz.length })" />
        <q-tab name="challenge" :icon="level.boss ? 'local_fire_department' : 'flag'" :label="(level.boss ? t('level.tabBoss') : t('level.tabMission')) + (prog.challenge ? ' ✓' : '')" />
        <q-tab v-if="level.practice?.length" name="practice" icon="fitness_center" :label="t('level.tabPractice', { n: practiceDone, total: level.practice.length })" />
      </q-tabs>

      <div class="q-mt-md">
        <section v-if="tab === 'theory'" class="tab-section">
          <div class="panel-card">
            <MdView :text="level.theory" :labs="labs" />
            <div class="source-note">{{ t('level.sourceNote', { src: level.source }) }}</div>
          </div>
          <div class="text-right q-mt-md">
            <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon-right="arrow_forward" :label="t('level.understood')" @click="doneTheory" />
          </div>
        </section>

        <section v-if="tab === 'example'" class="tab-section">
          <div class="panel-card">
            <div class="text-body1 q-mb-sm">{{ t('level.exampleIntro') }}</div>
            <CodeRunner :initial="level.example.code" :stdin="level.example.stdin || ''" min-height="260px" @result="onExample" />
          </div>
          <div class="text-right q-mt-md">
            <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon-right="arrow_forward" :label="t('level.toQuiz')" @click="tab = 'quiz'" />
          </div>
        </section>

        <section v-if="tab === 'quiz'" class="tab-section">
          <div class="panel-card">
            <QuizBox :key="quizKey" :questions="level.quiz" @answered="onAnswer" @finished="onQuiz" />
          </div>
          <div class="text-right q-mt-md">
            <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon-right="arrow_forward" :label="level.boss ? t('level.toBoss') : t('level.toMission')" @click="tab = 'challenge'" />
          </div>
        </section>

        <section v-if="tab === 'challenge'" class="tab-section">
          <div class="panel-card" :class="{ 'boss-card': level.boss }">
            <div v-if="level.boss" class="boss-banner">{{ t('level.bossBanner', { xp: level.xp }) }}</div>
            <MdView :text="level.challenge.task" />

            <div class="row items-center q-gutter-sm q-my-md">
              <q-btn
                v-if="shownHints < level.challenge.hints.length" outline rounded no-caps color="secondary" icon="lightbulb"
                :label="t('level.hint', { cost: HINT_COST })" @click="buyHint"
              />
              <q-btn outline rounded no-caps color="grey-5" icon="visibility" :label="t('level.solution', { cost: SOLUTION_COST })" @click="buySolution" />
              <span class="text-caption text-grey-6">{{ t('level.hintNote') }}</span>
            </div>
            <div v-for="(h, i) in level.challenge.hints.slice(0, shownHints)" :key="i" class="hint">💡 {{ h }}</div>

            <CodeRunner
              ref="runner" :initial="level.challenge.starter" :tests="level.challenge.tests"
              :draft-key="`${world.id}/${level.id}`" min-height="280px" @result="onChallenge"
            />
          </div>
          <div v-if="prog.challenge && level.practice?.length" class="text-right q-mt-md">
            <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon="fitness_center" :label="t('level.toPractice')" @click="tab = 'practice'" />
          </div>
        </section>

        <section v-if="tab === 'practice'" class="tab-section">
          <div class="text-body2 text-grey-5 q-mb-md">{{ t('level.practiceIntro') }}</div>
          <div v-for="(p, i) in level.practice" :key="p.id" class="panel-card practice-card q-mb-lg" :class="{ solved: isPracticeSolved(p) }">
            <div class="row items-center no-wrap q-mb-sm">
              <span class="practice-stars" :title="t('level.practiceLevel', { n: p.stars })">{{ '★'.repeat(p.stars) }}</span>
              <div class="text-subtitle1 text-weight-bold q-ml-sm col">{{ p.title }}</div>
              <q-chip v-if="isPracticeSolved(p)" dense color="positive" text-color="dark" icon="check">{{ t('level.practiceSolved') }}</q-chip>
              <q-chip v-else dense outline color="secondary">+{{ practiceXp(p) }} XP</q-chip>
            </div>
            <MdView :text="p.task" />
            <div class="row items-center q-gutter-sm q-my-sm">
              <q-btn v-if="p.hint && !openHints[p.id]" flat rounded no-caps dense color="secondary" icon="lightbulb" :label="t('level.practiceHint')" @click="openHints[p.id] = true" />
              <q-btn v-if="!isPracticeSolved(p)" flat rounded no-caps dense color="grey-5" icon="visibility" :label="t('level.solution', { cost: PRACTICE_SOLUTION_COST })" @click="peekPractice(p, i)" />
            </div>
            <div v-if="p.hint && openHints[p.id]" class="hint">💡 {{ p.hint }}</div>
            <CodeRunner
              :ref="(el) => { practiceRunners[i] = el }" :initial="p.starter" :tests="p.tests"
              :draft-key="`practice/${p.id}`" min-height="200px" @result="(res) => onPractice(p, res)"
            />
          </div>
        </section>
      </div>
    </template>

    <q-dialog v-model="victory" transition-show="scale">
      <q-card class="victory-card text-center">
        <q-card-section>
          <div class="victory-emoji">{{ level.boss ? '🐉' : '🎉' }}</div>
          <div class="text-h5">{{ level.boss ? t('level.bossDown') : t('level.missionDone') }}</div>
          <div class="node-stars huge q-my-md">
            <span v-for="s in 3" :key="s" :class="{ on: prog.stars >= s }" :style="{ animationDelay: s * 0.25 + 's' }">★</span>
          </div>
          <div class="text-left text-body2 star-list">
            <div>{{ prog.challenge ? '✅' : '⬜' }} {{ t('level.starSolved') }}</div>
            <div>{{ prog.quizBest === level.quiz.length ? '✅' : '⬜' }} {{ t('level.starQuiz') }}</div>
            <div>{{ !prog.hintsUsed && !prog.solutionShown ? '✅' : '⬜' }} {{ t('level.starNoHelp') }}</div>
          </div>
        </q-card-section>
        <q-card-actions align="center" class="q-pb-md">
          <q-btn v-if="prog.stars < 3" flat rounded no-caps :label="t('level.stay')" v-close-popup />
          <q-btn v-if="nextLevel" unelevated rounded no-caps color="secondary" text-color="dark" icon-right="arrow_forward" :label="t('level.nextMission')" :to="`/level/${world.id}/${nextLevel.id}`" />
          <q-btn v-else unelevated rounded no-caps color="secondary" text-color="dark" icon="map" :label="t('level.toMap')" to="/" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { getWorld, levelKey, questionId } from '@/content'
import { useGameStore, HINT_COST, SOLUTION_COST, PRACTICE_SOLUTION_COST, PRACTICE_XP } from '@/stores/game'
import { confetti } from '@/services/fx'
import MdView from '@/components/MdView.vue'
import { labsFor } from '@/labs/registry'
import CodeRunner from '@/components/CodeRunner.vue'
import QuizBox from '@/components/QuizBox.vue'

const $q = useQuasar()
const route = useRoute()
const game = useGameStore()

const { t, locale } = useI18n()
const world = computed(() => getWorld(route.params.worldId, locale.value))
const level = computed(() => world.value?.levels.find((l) => l.id === route.params.levelId))
const labs = computed(() => labsFor(route.params.worldId, route.params.levelId))
// the mission to finish first when this one is still locked
const prevLevel = computed(() => {
  const ls = world.value?.levels || []
  const i = ls.findIndex((l) => l.id === route.params.levelId)
  return i > 0 ? ls[i - 1] : null
})
const index = computed(() => world.value.levels.indexOf(level.value))
const nextLevel = computed(() => world.value.levels[index.value + 1])
const prog = computed(() => game.progress[levelKey(world.value.id, level.value.id)] || { stars: 0, quizBest: 0, hintsUsed: 0 })

const tab = ref(prog.value.challenge ? 'challenge' : 'theory')
const shownHints = ref(Math.min(prog.value.hintsUsed || 0, level.value?.challenge.hints.length || 0))
const victory = ref(false)
const quizKey = ref(0)
const runner = ref(null)
const practiceRunners = []
const openHints = reactive({})
const practiceDone = computed(() => (level.value.practice || []).filter((p) => isPracticeSolved(p)).length)

function isPracticeSolved (p) {
  return !!game.practiceSolved[p.id]?.at
}
function practiceXp (p) {
  const xp = PRACTICE_XP[p.stars] || 20
  return game.practiceSolved[p.id]?.peeked ? Math.round(xp / 2) : xp
}
function onPractice (p, res) {
  if (!res.allPassed) return
  if (game.solvePractice(p.id, p.stars)) {
    confetti(60)
    if (practiceDone.value === level.value.practice.length) $q.notify({ message: t('level.practiceAll'), color: 'positive', textColor: 'dark', icon: 'emoji_events' })
  }
}
function peekPractice (p, i) {
  $q.dialog({
    title: t('level.sureTitle'),
    message: t('level.practiceSureMsg', { cost: PRACTICE_SOLUTION_COST }),
    cancel: { label: t('level.tryMore'), flat: true, noCaps: true },
    ok: { label: t('level.show'), color: 'secondary', textColor: 'dark', noCaps: true },
    dark: true
  }).onOk(() => {
    if (!game.spendGems(PRACTICE_SOLUTION_COST)) {
      $q.notify({ message: t('level.noGemsShort'), color: 'negative' })
      return
    }
    game.peekPractice(p.id)
    practiceRunners[i]?.setCode(p.solution)
  })
}

function onAnswer ({ index, correct }) {
  game.recordAnswer(questionId(world.value.id, level.value.id, index), correct)
}

function doneTheory () {
  game.markTheory(world.value.id, level.value.id)
  tab.value = 'example'
}

function onExample (res) {
  if (res.ok) game.markExample(world.value.id, level.value.id)
}

function onQuiz ({ correct, total }) {
  game.markQuiz(world.value.id, level.value.id, correct, total)
}

function buyHint () {
  if (!game.spendGems(HINT_COST)) {
    $q.notify({ message: t('level.noGems'), color: 'negative' })
    return
  }
  game.useHint(world.value.id, level.value.id)
  shownHints.value++
}

function buySolution () {
  $q.dialog({
    title: t('level.sureTitle'),
    message: t('level.sureMsg', { cost: SOLUTION_COST }),
    cancel: { label: t('level.tryMore'), flat: true, noCaps: true },
    ok: { label: t('level.show'), color: 'secondary', textColor: 'dark', noCaps: true },
    dark: true
  }).onOk(() => {
    if (!game.spendGems(SOLUTION_COST)) {
      $q.notify({ message: t('level.noGemsShort'), color: 'negative' })
      return
    }
    game.lp(world.value.id, level.value.id).solutionShown = true
    game.save()
    runner.value?.setCode(level.value.challenge.solution)
    $q.notify({ message: t('level.solutionShown'), color: 'info' })
  })
}

function onChallenge (res) {
  if (!res.allPassed) return
  const wasDone = prog.value.challenge
  game.markChallenge(world.value.id, level.value.id, level.value)
  confetti(level.value.boss ? 220 : 120)
  if (!wasDone || prog.value.stars < 3) victory.value = true
  else $q.notify({ message: t('level.allPass'), color: 'positive', textColor: 'dark' })
}
</script>

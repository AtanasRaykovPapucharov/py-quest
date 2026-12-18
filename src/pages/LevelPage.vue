<template>
  <q-page v-if="level" class="page-wrap level-page" :style="{ '--wc': world.color }">
    <div class="level-top">
      <q-btn flat round icon="arrow_back" :to="`/world/${world.id}`" aria-label="Към картата" />
      <div class="level-emoji" :class="{ boss: level.boss }">{{ level.emoji }}</div>
      <div class="col">
        <div class="text-caption text-grey-5">{{ world.emoji }} {{ world.title }} · Мисия {{ index + 1 }}/{{ world.levels.length }}</div>
        <h1 class="level-h1">{{ level.title }}</h1>
      </div>
      <div class="node-stars big">
        <span v-for="s in 3" :key="s" :class="{ on: prog.stars >= s }">★</span>
      </div>
    </div>

    <div v-if="!game.isLevelUnlocked(world.id, level.id)" class="locked-panel">
      🔒 Първо завърши предишната мисия.
    </div>

    <template v-else>
      <q-tabs v-model="tab" dense no-caps align="left" class="level-tabs" active-color="secondary" indicator-color="secondary" inline-label outside-arrows mobile-arrows>
        <q-tab name="theory" icon="menu_book" :label="'1. Теория' + (prog.theory ? ' ✓' : '')" />
        <q-tab name="example" icon="code" :label="'2. Пример' + (prog.example ? ' ✓' : '')" />
        <q-tab name="quiz" icon="quiz" :label="`3. Тест ${prog.quizBest}/${level.quiz.length}`" />
        <q-tab name="challenge" :icon="level.boss ? 'local_fire_department' : 'flag'" :label="(level.boss ? '4. Бос' : '4. Мисия') + (prog.challenge ? ' ✓' : '')" />
      </q-tabs>

      <q-tab-panels v-model="tab" animated class="bg-transparent q-mt-md">
        <q-tab-panel name="theory" class="q-pa-none">
          <div class="panel-card">
            <MdView :text="level.theory" />
            <div class="source-note">📖 По: {{ level.source }}</div>
          </div>
          <div class="text-right q-mt-md">
            <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon-right="arrow_forward" label="Разбрах — към примера" @click="doneTheory" />
          </div>
        </q-tab-panel>

        <q-tab-panel name="example" class="q-pa-none">
          <div class="panel-card">
            <div class="text-body1 q-mb-sm">Пусни примера, после го <b>промени</b> и виж какво става. Експериментирането е най-бързият начин да научиш.</div>
            <CodeRunner :initial="level.example.code" :stdin="level.example.stdin || ''" min-height="260px" @result="onExample" />
          </div>
          <div class="text-right q-mt-md">
            <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon-right="arrow_forward" label="Към теста" @click="tab = 'quiz'" />
          </div>
        </q-tab-panel>

        <q-tab-panel name="quiz" class="q-pa-none">
          <div class="panel-card">
            <QuizBox :key="quizKey" :questions="level.quiz" @finished="onQuiz" />
          </div>
          <div class="text-right q-mt-md">
            <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon-right="arrow_forward" :label="level.boss ? 'Към боса!' : 'Към мисията'" @click="tab = 'challenge'" />
          </div>
        </q-tab-panel>

        <q-tab-panel name="challenge" class="q-pa-none">
          <div class="panel-card" :class="{ 'boss-card': level.boss }">
            <div v-if="level.boss" class="boss-banner">🔥 БОС БИТКА · +{{ level.xp }} XP</div>
            <MdView :text="level.challenge.task" />

            <div class="row items-center q-gutter-sm q-my-md">
              <q-btn
                v-if="shownHints < level.challenge.hints.length" outline rounded no-caps color="secondary" icon="lightbulb"
                :label="`Подсказка (${HINT_COST} 💎)`" @click="buyHint"
              />
              <q-btn outline rounded no-caps color="grey-5" icon="visibility" :label="`Виж решението (${SOLUTION_COST} 💎)`" @click="buySolution" />
              <span class="text-caption text-grey-6">Подсказките отнемат звездата „без помощ“.</span>
            </div>
            <div v-for="(h, i) in level.challenge.hints.slice(0, shownHints)" :key="i" class="hint">💡 {{ h }}</div>

            <CodeRunner
              ref="runner" :initial="level.challenge.starter" :tests="level.challenge.tests"
              :draft-key="`${world.id}/${level.id}`" min-height="280px" @result="onChallenge"
            />
          </div>
        </q-tab-panel>
      </q-tab-panels>
    </template>

    <q-dialog v-model="victory" transition-show="scale">
      <q-card class="victory-card text-center">
        <q-card-section>
          <div class="victory-emoji">{{ level.boss ? '🐉' : '🎉' }}</div>
          <div class="text-h5">{{ level.boss ? 'Босът е победен!' : 'Мисията е изпълнена!' }}</div>
          <div class="node-stars huge q-my-md">
            <span v-for="s in 3" :key="s" :class="{ on: prog.stars >= s }" :style="{ animationDelay: s * 0.25 + 's' }">★</span>
          </div>
          <div class="text-left text-body2 star-list">
            <div>{{ prog.challenge ? '✅' : '⬜' }} Решена задача</div>
            <div>{{ prog.quizBest === level.quiz.length ? '✅' : '⬜' }} Всички въпроси в теста верни</div>
            <div>{{ !prog.hintsUsed && !prog.solutionShown ? '✅' : '⬜' }} Без подсказки</div>
          </div>
        </q-card-section>
        <q-card-actions align="center" class="q-pb-md">
          <q-btn v-if="prog.stars < 3" flat rounded no-caps label="Остани и подобри" v-close-popup />
          <q-btn v-if="nextLevel" unelevated rounded no-caps color="secondary" text-color="dark" icon-right="arrow_forward" label="Следваща мисия" :to="`/level/${world.id}/${nextLevel.id}`" />
          <q-btn v-else unelevated rounded no-caps color="secondary" text-color="dark" icon="map" label="Към картата" to="/" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useQuasar } from 'quasar'
import { getWorld, levelKey } from '@/content'
import { useGameStore, HINT_COST, SOLUTION_COST } from '@/stores/game'
import { confetti } from '@/services/fx'
import MdView from '@/components/MdView.vue'
import CodeRunner from '@/components/CodeRunner.vue'
import QuizBox from '@/components/QuizBox.vue'

const $q = useQuasar()
const route = useRoute()
const game = useGameStore()

const world = computed(() => getWorld(route.params.worldId))
const level = computed(() => world.value?.levels.find((l) => l.id === route.params.levelId))
const index = computed(() => world.value.levels.indexOf(level.value))
const nextLevel = computed(() => world.value.levels[index.value + 1])
const prog = computed(() => game.progress[levelKey(world.value.id, level.value.id)] || { stars: 0, quizBest: 0, hintsUsed: 0 })

const tab = ref(prog.value.challenge ? 'challenge' : 'theory')
const shownHints = ref(Math.min(prog.value.hintsUsed || 0, level.value?.challenge.hints.length || 0))
const victory = ref(false)
const quizKey = ref(0)
const runner = ref(null)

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
    $q.notify({ message: 'Нямаш достатъчно 💎. Спечели още с мисии, тестове и трофеи.', color: 'negative' })
    return
  }
  game.useHint(world.value.id, level.value.id)
  shownHints.value++
}

function buySolution () {
  $q.dialog({
    title: 'Сигурен ли си?',
    message: `Решението струва ${SOLUTION_COST} 💎 и тази мисия няма да даде звездата „без помощ“. Опита ли всичко?`,
    cancel: { label: 'Ще опитам още', flat: true, noCaps: true },
    ok: { label: 'Покажи', color: 'secondary', textColor: 'dark', noCaps: true },
    dark: true
  }).onOk(() => {
    if (!game.spendGems(SOLUTION_COST)) {
      $q.notify({ message: 'Нямаш достатъчно 💎.', color: 'negative' })
      return
    }
    game.lp(world.value.id, level.value.id).solutionShown = true
    game.save()
    runner.value?.setCode(level.value.challenge.solution)
    $q.notify({ message: 'Решението е в редактора. Прочети го ред по ред и го пусни!', color: 'info' })
  })
}

function onChallenge (res) {
  if (!res.allPassed) return
  const wasDone = prog.value.challenge
  game.markChallenge(world.value.id, level.value.id, level.value)
  confetti(level.value.boss ? 220 : 120)
  if (!wasDone || prog.value.stars < 3) victory.value = true
  else $q.notify({ message: 'Всички тестове минават! 🎯', color: 'positive', textColor: 'dark' })
}
</script>

<template>
  <q-page class="page-wrap">
    <div class="row items-center q-mb-md">
      <div class="col">
        <h1 class="world-h1">{{ t('bugs.title') }}</h1>
        <div class="text-grey-5">{{ t('bugs.intro') }}</div>
      </div>
      <div class="big-num">{{ solvedCount }}<span class="text-grey-6">/{{ bugs.length }}</span></div>
    </div>

    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-4">
        <div class="bug-list">
          <q-item
            v-for="b in bugs" :key="b.id" v-ripple clickable class="bug-item"
            :active="b.id === selectedId" active-class="nav-active" @click="select(b.id)"
          >
            <q-item-section avatar>{{ game.bugsSolved[b.id] ? '✅' : '🐛' }}</q-item-section>
            <q-item-section>
              <q-item-label>{{ b.title }}</q-item-label>
              <q-item-label caption>{{ b.kind }} · +{{ b.xp }} XP</q-item-label>
            </q-item-section>
          </q-item>
        </div>
      </div>

      <div v-if="bug" class="col-12 col-md-8">
        <div class="panel-card">
          <div class="text-h6">{{ bug.title }}</div>
          <q-badge color="grey-9" class="q-my-xs">{{ bug.kind }}</q-badge>
          <p class="q-mt-sm">{{ bug.story }}</p>
          <div class="row q-gutter-sm q-mb-md">
            <q-btn v-if="!hintShown" outline rounded no-caps color="secondary" icon="lightbulb" :label="t('bugs.hint')" @click="hintShown = true" />
            <q-btn v-if="attempts >= 3 && !fixShown" outline rounded no-caps color="grey-5" icon="visibility" :label="t('bugs.showFix')" @click="showFix" />
          </div>
          <div v-if="hintShown" class="hint">💡 {{ bug.hint }}</div>
          <CodeRunner ref="runner" :key="bug.id" :initial="bug.code" :tests="bug.tests" :draft-key="'bug/' + bug.id" @result="onResult" />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/composables/content'
import { useGameStore } from '@/stores/game'
import { confetti } from '@/services/fx'
import CodeRunner from '@/components/CodeRunner.vue'

const game = useGameStore()
const { t } = useI18n()
const content = useContent()
const bugs = computed(() => content.value.bugs)
const firstOpen = bugs.value.find((b) => !game.bugsSolved[b.id]) || bugs.value[0]
const selectedId = ref(firstOpen.id)
const bug = computed(() => bugs.value.find((b) => b.id === selectedId.value))
const solvedCount = computed(() => Object.keys(game.bugsSolved).length)
const hintShown = ref(false)
const fixShown = ref(false)
const attempts = ref(0)
const runner = ref(null)

function select (id) {
  selectedId.value = id
  hintShown.value = false
  fixShown.value = false
  attempts.value = 0
}

function showFix () {
  fixShown.value = true
  runner.value?.setCode(bug.value.fix)
}

function onResult (res) {
  attempts.value++
  if (res.allPassed && !fixShown.value && game.solveBug(bug.value.id)) {
    confetti(80)
  }
}
</script>

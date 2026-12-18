<template>
  <q-page class="page-wrap" :style="{ '--wc': d.world.color }">
    <div class="daily-hero">
      <div class="daily-sun">☀️</div>
      <div class="col">
        <div class="eyebrow">{{ t('daily.eyebrow', { date: dateLabel }) }}</div>
        <h1 class="world-h1">{{ d.level.emoji }} {{ d.level.title }}</h1>
        <div class="text-grey-5">{{ t('daily.from', { world: d.world.emoji + ' ' + d.world.title, xp: d.level.xp * 2 }) }}</div>
      </div>
      <div v-if="game.isDailyDone()" class="done-stamp">{{ t('daily.done') }}</div>
    </div>

    <div class="panel-card q-mt-md">
      <q-expansion-item dense icon="menu_book" :label="t('daily.recall')" header-class="text-grey-4">
        <div class="q-pt-sm"><MdView :text="d.level.theory" /></div>
      </q-expansion-item>
    </div>

    <div class="panel-card q-mt-md">
      <MdView :text="d.level.challenge.task" />
      <CodeRunner :initial="d.level.challenge.starter" :tests="d.level.challenge.tests" :draft-key="'daily/' + d.world.id + '/' + d.level.id" min-height="260px" @result="onResult" />
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores/game'
import { dailyChallenge } from '@/services/daily'
import { confetti } from '@/services/fx'
import MdView from '@/components/MdView.vue'
import CodeRunner from '@/components/CodeRunner.vue'

const game = useGameStore()
const { t, locale } = useI18n()
const d = computed(() => dailyChallenge(locale.value))
const dateLabel = computed(() => new Date().toLocaleDateString(locale.value === 'bg' ? 'bg-BG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }))

function onResult (res) {
  if (res.allPassed && game.completeDaily(d.value.level.xp * 2)) confetti(160)
}
</script>

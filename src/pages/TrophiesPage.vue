<template>
  <q-page class="page-wrap">
    <h1 class="world-h1">{{ t('trophies.title') }}</h1>
    <div class="text-grey-5 q-mb-lg">{{ t('trophies.intro', { n: unlocked, total: ACHIEVEMENTS.length }) }}</div>
    <q-linear-progress :value="unlocked / ACHIEVEMENTS.length" color="secondary" track-color="grey-9" rounded size="10px" class="q-mb-lg" />
    <div class="trophy-grid">
      <div v-for="a in ACHIEVEMENTS" :key="a.id" class="trophy" :class="{ on: game.achievements[a.id] }">
        <div class="trophy-icon">{{ game.achievements[a.id] ? a.icon : '❔' }}</div>
        <div class="text-weight-bold q-mt-xs">{{ achText(a.id).title }}</div>
        <div class="text-caption text-grey-5">{{ achText(a.id).desc }}</div>
        <div v-if="game.achievements[a.id]" class="text-caption text-secondary q-mt-xs">
          {{ new Date(game.achievements[a.id]).toLocaleDateString(locale === 'bg' ? 'bg-BG' : 'en-GB') }}
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore, ACHIEVEMENTS, achText } from '@/stores/game'

const game = useGameStore()
const { t, locale } = useI18n()
const unlocked = computed(() => Object.keys(game.achievements).length)
</script>

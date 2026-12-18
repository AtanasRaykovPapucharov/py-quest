<template>
  <q-page class="page-wrap">
    <h1 class="world-h1">🏆 Трофеи</h1>
    <div class="text-grey-5 q-mb-lg">Отключени {{ unlocked }} от {{ ACHIEVEMENTS.length }}. Всеки трофей носи +5 💎.</div>
    <q-linear-progress :value="unlocked / ACHIEVEMENTS.length" color="secondary" track-color="grey-9" rounded size="10px" class="q-mb-lg" />
    <div class="trophy-grid">
      <div v-for="a in ACHIEVEMENTS" :key="a.id" class="trophy" :class="{ on: game.achievements[a.id] }">
        <div class="trophy-icon">{{ game.achievements[a.id] ? a.icon : '❔' }}</div>
        <div class="text-weight-bold q-mt-xs">{{ a.title }}</div>
        <div class="text-caption text-grey-5">{{ a.desc }}</div>
        <div v-if="game.achievements[a.id]" class="text-caption text-secondary q-mt-xs">
          {{ new Date(game.achievements[a.id]).toLocaleDateString('bg-BG') }}
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useGameStore, ACHIEVEMENTS } from '@/stores/game'

const game = useGameStore()
const unlocked = computed(() => Object.keys(game.achievements).length)
</script>

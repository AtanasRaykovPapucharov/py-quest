<template>
  <q-page v-if="world" class="page-wrap" :style="{ '--wc': world.color }">
    <div class="world-header">
      <q-btn flat round icon="arrow_back" to="/" :aria-label="t('world.back')" />
      <div class="world-header-emoji">{{ world.emoji }}</div>
      <div class="col">
        <h1 class="world-h1">{{ world.title }}</h1>
        <div class="text-grey-5">{{ world.subtitle }}</div>
      </div>
      <div class="text-right gt-xs">
        <div class="big-num">⭐ {{ game.worldStars(world.id) }}<span class="text-grey-6">/{{ world.levels.length * 3 }}</span></div>
        <div class="text-caption text-grey-5">{{ t('world.missionsOf', { done: game.worldCompleted(world.id), total: world.levels.length }) }}</div>
      </div>
    </div>

    <div v-if="!game.isWorldUnlocked(world.id)" class="locked-panel">
      {{ t('world.locked', { need: world.unlockStars, have: game.totalStars }) }}
      <div class="text-caption q-mt-sm">{{ t('world.freeHint') }}</div>
    </div>

    <div v-else class="path">
      <svg class="path-line" :viewBox="`0 0 100 ${world.levels.length * 120}`" preserveAspectRatio="none" aria-hidden="true">
        <path :d="pathD" fill="none" stroke="var(--wc)" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="2 2" vector-effect="non-scaling-stroke" />
      </svg>
      <div
        v-for="(l, i) in world.levels" :key="l.id" class="node-row"
        :style="{ justifyContent: ['center', 'flex-start', 'center', 'flex-end'][i % 4] }"
      >
        <component
          :is="unlocked(l) ? 'router-link' : 'div'" :to="`/level/${world.id}/${l.id}`"
          class="node" :class="{ boss: l.boss, done: state(l)?.challenge, locked: !unlocked(l), current: isCurrent(l) }"
        >
          <div class="node-circle">
            <span>{{ unlocked(l) ? l.emoji : '🔒' }}</span>
          </div>
          <div class="node-stars">
            <span v-for="s in 3" :key="s" :class="{ on: (state(l)?.stars || 0) >= s }">★</span>
          </div>
          <div class="node-label">
            <div class="text-weight-bold">{{ l.title }}</div>
            <div class="text-caption text-grey-5">{{ l.boss ? t('world.boss') : '' }}+{{ l.xp }} XP</div>
          </div>
          <div v-if="isCurrent(l)" class="you-are-here">{{ t('world.youAreHere') }}</div>
        </component>
      </div>
    </div>

    <div class="books q-mt-xl">
      <div class="text-subtitle2">{{ t('world.sources') }}</div>
      <ul class="text-grey-5 text-caption">
        <li v-for="b in world.books" :key="b">{{ b }}</li>
      </ul>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getWorld, levelKey } from '@/content'
import { useGameStore } from '@/stores/game'

const route = useRoute()
const game = useGameStore()
const { t, locale } = useI18n()
const world = computed(() => getWorld(route.params.worldId, locale.value))

const state = (l) => game.progress[levelKey(world.value.id, l.id)]
const unlocked = (l) => game.isLevelUnlocked(world.value.id, l.id)
const isCurrent = (l) => unlocked(l) && !state(l)?.challenge &&
  world.value.levels.find((x) => unlocked(x) && !state(x)?.challenge)?.id === l.id

const pathD = computed(() => {
  const xs = [50, 18, 50, 82]
  return world.value.levels.map((_, i) => `${i ? 'L' : 'M'} ${xs[i % 4]} ${i * 120 + 50}`).join(' ')
})
</script>

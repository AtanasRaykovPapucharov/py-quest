<template>
  <q-page class="page-wrap">
    <section class="hero">
      <div class="hero-text">
        <div class="eyebrow">{{ t('home.welcome', { name: playerName }) }} {{ game.profile.avatar }}</div>
        <h1 class="hero-title">{{ t('home.title') }}</h1>
        <p class="hero-sub">{{ t('home.sub', { n: totalLevels }) }}</p>
        <div class="row q-gutter-sm q-mt-md">
          <q-btn
            v-if="nextLevel" unelevated rounded no-caps size="lg" color="secondary" text-color="dark" icon="play_arrow"
            :label="game.completedCount ? t('home.continue') : t('home.start')"
            :to="`/level/${nextLevel.world.id}/${nextLevel.level.id}`"
          />
          <q-btn outline rounded no-caps size="lg" color="white" icon="bolt" :label="t('home.arena')" to="/arena" />
        </div>
        <div v-if="nextLevel" class="text-caption text-grey-5 q-mt-sm">
          {{ t('home.next', { world: nextLevel.world.emoji + ' ' + nextLevel.world.title, level: nextLevel.level.emoji + ' ' + nextLevel.level.title }) }}
        </div>
      </div>

      <div class="hero-card">
        <div class="rank-icon">{{ game.rank.icon }}</div>
        <div class="text-h6">{{ game.rank.title }}</div>
        <div class="text-caption text-grey-5">{{ t('header.level', { n: game.level }) }}</div>
        <q-linear-progress :value="game.levelProgress.ratio" color="secondary" track-color="grey-9" rounded size="10px" class="q-my-sm" />
        <div class="text-caption">{{ game.levelProgress.current }} / {{ game.levelProgress.needed }} {{ t('home.toLevel', { n: game.level + 1 }) }}</div>
        <div class="row justify-around q-mt-md text-center">
          <div><div class="big-num">{{ game.completedCount }}</div><div class="text-caption text-grey-5">{{ t('home.missions') }}</div></div>
          <div><div class="big-num">{{ game.totalStars }}</div><div class="text-caption text-grey-5">{{ t('home.stars') }}</div></div>
          <div><div class="big-num">{{ Object.keys(game.achievements).length }}</div><div class="text-caption text-grey-5">{{ t('home.trophies') }}</div></div>
        </div>
      </div>
    </section>

    <router-link to="/daily" class="daily-banner" :class="{ done: game.isDailyDone() }">
      <div class="daily-emoji">{{ game.isDailyDone() ? '✅' : '☀️' }}</div>
      <div class="col">
        <div class="text-weight-bold">{{ t('home.daily', { title: daily.level.emoji + ' ' + daily.level.title }) }}</div>
        <div class="text-caption text-grey-4">{{ game.isDailyDone() ? t('home.dailyDone') : t('home.dailyTodo') }}</div>
      </div>
      <q-icon name="chevron_right" size="28px" />
    </router-link>

    <h2 class="section-title">{{ t('home.worlds') }}</h2>
    <div class="worlds-grid">
      <component
        :is="game.isWorldUnlocked(w.id) ? 'router-link' : 'div'"
        v-for="w in content.worlds" :key="w.id" :to="`/world/${w.id}`"
        class="world-card" :class="{ locked: !game.isWorldUnlocked(w.id) }" :style="{ '--wc': w.color }"
      >
        <div class="world-emoji">{{ w.emoji }}</div>
        <div class="world-title">{{ w.title }}</div>
        <div class="world-sub">{{ w.subtitle }}</div>
        <template v-if="game.isWorldUnlocked(w.id)">
          <q-linear-progress :value="game.worldCompleted(w.id) / w.levels.length" :style="{ color: w.color }" track-color="grey-9" rounded size="8px" class="q-mt-md" />
          <div class="row justify-between text-caption q-mt-xs">
            <span>{{ t('home.worldMissions', { done: game.worldCompleted(w.id), total: w.levels.length }) }}</span>
            <span>⭐ {{ game.worldStars(w.id) }} / {{ w.levels.length * 3 }}</span>
          </div>
        </template>
        <div v-else class="lock-note">{{ t('home.needStars', { need: w.unlockStars, have: game.totalStars }) }}</div>
      </component>
    </div>

    <div class="sources q-mt-xl">
      <div class="text-subtitle2 q-mb-xs">{{ t('home.basedOn') }}</div>
      <div class="text-caption text-grey-5">
        M. McGrath — <i>Python in easy steps</i> · M. Inden — <i>Python Challenges</i> · N. McIntyre — <i>Learn Calculus with Python</i> ·
        B. Rayfield — <i>Applied Math with Python</i> · D. Gingrich — <i>Computational Physics Using Python</i> ·
        B. Tuckfield — <i>Dive Into Data Science</i> · K. Dale — <i>Data Visualization with Python and JavaScript</i> ·
        K. Gaurav — <i>Building AI Agents with Python</i> · docs.python.org · numpy.org · pandas.pydata.org · Wikipedia · arXiv
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores/game'
import { totalLevels, levelKey } from '@/content'
import { useContent } from '@/composables/content'
import { dailyChallenge } from '@/services/daily'

const { t, locale } = useI18n()
const game = useGameStore()
const content = useContent()
const daily = computed(() => dailyChallenge(locale.value))
const playerName = computed(() => game.profile.name || t('profile.defaultName'))

const nextLevel = computed(() => {
  for (const w of content.value.worlds) {
    if (!game.isWorldUnlocked(w.id)) continue
    for (const l of w.levels) {
      if (!game.progress[levelKey(w.id, l.id)]?.challenge && game.isLevelUnlocked(w.id, l.id)) return { world: w, level: l }
    }
  }
  return null
})
</script>

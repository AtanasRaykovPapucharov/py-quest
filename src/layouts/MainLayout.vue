<template>
  <q-layout view="hHh lpR fFf" class="game-bg">
    <q-header class="game-header">
      <q-toolbar class="q-py-xs">
        <q-btn flat dense round icon="menu" aria-label="Меню" class="lt-md" @click="drawer = !drawer" />
        <router-link to="/" class="brand row items-center no-wrap">
          <img src="favicon.svg" alt="" width="30" height="30">
          <span class="brand-text q-ml-sm">Py<span class="text-secondary">Quest</span></span>
        </router-link>
        <q-space />

        <div class="stats row items-center no-wrap q-gutter-x-sm">
          <div class="stat-chip gt-xs" :title="`Поредни дни: ${game.streak.count}`">
            🔥 <b>{{ game.streak.count }}</b>
          </div>
          <div class="stat-chip" title="Звезди">
            ⭐ <b>{{ game.totalStars }}</b>
          </div>
          <div class="stat-chip" title="Кристали — плащаш с тях за подсказки">
            💎 <b>{{ game.gems }}</b>
          </div>
          <router-link to="/profile" class="player-chip row items-center no-wrap">
            <div class="avatar">{{ game.profile.avatar }}</div>
            <div class="gt-xs q-ml-sm" style="min-width: 120px">
              <div class="text-caption ellipsis" style="line-height: 1.1">
                Ниво {{ game.level }} · {{ game.rank.title }}
              </div>
              <q-linear-progress :value="game.levelProgress.ratio" color="secondary" track-color="grey-9" rounded size="6px" class="q-mt-xs" />
              <div class="xp-text">{{ game.levelProgress.current }} / {{ game.levelProgress.needed }} XP</div>
            </div>
          </router-link>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above :width="250" :breakpoint="1023" class="game-drawer">
      <q-list padding>
        <q-item v-for="item in nav" :key="item.to" v-ripple clickable :to="item.to" exact active-class="nav-active" class="nav-item">
          <q-item-section avatar><span class="nav-emoji">{{ item.emoji }}</span></q-item-section>
          <q-item-section>
            <q-item-label>{{ item.label }}</q-item-label>
            <q-item-label v-if="item.caption" caption>{{ item.caption }}</q-item-label>
          </q-item-section>
          <q-item-section v-if="item.badge" side>
            <q-badge rounded color="secondary" text-color="dark" :label="item.badge" />
          </q-item-section>
        </q-item>

        <q-separator spaced dark />
        <q-item-label header class="text-grey-6">Светове</q-item-label>
        <q-item
          v-for="w in worlds" :key="w.id" v-ripple clickable :to="`/world/${w.id}`" active-class="nav-active" class="nav-item"
          :disable="!game.isWorldUnlocked(w.id)"
        >
          <q-item-section avatar><span class="nav-emoji">{{ game.isWorldUnlocked(w.id) ? w.emoji : '🔒' }}</span></q-item-section>
          <q-item-section>
            <q-item-label>{{ w.title }}</q-item-label>
            <q-item-label caption>{{ game.worldCompleted(w.id) }} / {{ w.levels.length }} нива</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
      <div class="q-pa-md text-caption text-grey-7">
        <q-icon name="memory" /> Python: {{ pyLabel }}
      </div>
    </q-drawer>

    <q-page-container>
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" :key="$route.fullPath" />
        </transition>
      </router-view>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useGameStore } from '@/stores/game'
import { worlds, bugs } from '@/content'
import { pyState, warmUp } from '@/services/python'

const game = useGameStore()
const drawer = ref(false)

const nav = computed(() => [
  { to: '/', emoji: '🗺️', label: 'Карта на приключението' },
  { to: '/daily', emoji: '☀️', label: 'Дневна мисия', caption: '×2 XP', badge: game.isDailyDone() ? '' : '!' },
  { to: '/arena', emoji: '⚡', label: 'Арена', caption: `Рекорд: ${game.arenaBest}` },
  { to: '/bugs', emoji: '🐞', label: 'Ловец на бъгове', caption: `${Object.keys(game.bugsSolved).length} / ${bugs.length}` },
  { to: '/playground', emoji: '🧪', label: 'Пясъчник' },
  { to: '/trophies', emoji: '🏆', label: 'Трофеи', caption: `${Object.keys(game.achievements).length} отключени` },
  { to: '/profile', emoji: '⚙️', label: 'Профил и настройки' }
])

const pyLabel = computed(() => ({
  idle: 'неактивен',
  loading: 'зарежда се…',
  ready: `готов (${pyState.version})`,
  running: 'изпълнява…',
  error: 'грешка'
})[pyState.status])

onMounted(() => {
  game.touchStreak()
  // Start downloading Python quietly so the first run is quick.
  setTimeout(() => warmUp(), 1500)
})
</script>

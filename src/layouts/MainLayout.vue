<template>
  <q-layout view="hHh LpR fFf" class="game-bg">
    <q-header class="game-header">
      <q-toolbar class="q-py-xs">
        <q-btn flat dense round icon="menu" :aria-label="t('nav.menu')" class="lt-md" @click="drawer = !drawer" />
        <!-- обратно към Game Book Hub (на телефон – само логото) -->
        <gbh-hub-link to="games" class="q-mx-sm" style="--gbh-link-color: var(--yellow); --gbh-link-text: #e8ecff; --gbh-link-bg: rgba(255, 255, 255, 0.06); --gbh-link-border: rgba(255, 255, 255, 0.16)"></gbh-hub-link>
        <router-link to="/" class="brand row items-center no-wrap">
          <img src="favicon.svg" alt="" width="30" height="30">
          <span class="brand-text q-ml-sm">Py<span class="text-secondary">Quest</span></span>
        </router-link>
        <q-btn flat round dense icon="search" color="grey-4" class="q-ml-xs" :aria-label="t('search.open')" @click="openSearch">
          <q-tooltip>{{ t('search.open') }}</q-tooltip>
        </q-btn>
        <q-space />

        <div class="stats row items-center no-wrap q-gutter-x-sm">
          <div class="lang-switch" role="group" :aria-label="t('lang.switch')">
            <button v-for="l in ['bg', 'en']" :key="l" :class="{ on: locale === l }" :aria-pressed="locale === l" @click="setLocale(l)">
              {{ l.toUpperCase() }}
            </button>
          </div>
          <div class="stat-chip gt-xs" :title="t('header.streak', { n: game.streak.count })">
            🔥 <b>{{ game.streak.count }}</b>
          </div>
          <div class="stat-chip gt-xs" :title="t('header.stars')">
            ⭐ <b>{{ game.totalStars }}</b>
          </div>
          <div class="stat-chip" :title="t('header.gems')">
            💎 <b>{{ game.gems }}</b>
          </div>
          <router-link to="/profile" class="player-chip row items-center no-wrap">
            <div class="avatar">{{ game.profile.avatar }}</div>
            <div class="gt-sm q-ml-sm" style="min-width: 130px">
              <div class="text-caption ellipsis" style="line-height: 1.1">
                {{ t('header.level', { n: game.level }) }} · {{ game.rank.title }}
              </div>
              <q-linear-progress :value="game.levelProgress.ratio" color="secondary" track-color="grey-9" rounded size="6px" class="q-mt-xs" />
              <div class="xp-text">{{ game.levelProgress.current }} / {{ game.levelProgress.needed }} XP</div>
            </div>
          </router-link>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above :width="260" :breakpoint="1023" class="game-drawer">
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
        <q-item-label header class="text-grey-6">{{ t('nav.worlds') }}</q-item-label>
        <q-item
          v-for="w in content.worlds" :key="w.id" v-ripple clickable :to="`/world/${w.id}`" active-class="nav-active" class="nav-item"
          :disable="!game.isWorldUnlocked(w.id)"
        >
          <q-item-section avatar><span class="nav-emoji">{{ game.isWorldUnlocked(w.id) ? w.emoji : '🔒' }}</span></q-item-section>
          <q-item-section>
            <q-item-label>{{ w.title }}</q-item-label>
            <q-item-label caption>{{ t('nav.levelsOf', { done: game.worldCompleted(w.id), total: w.levels.length }) }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
      <div class="q-pa-md text-caption text-grey-7">
        <q-icon name="memory" /> {{ t('py.label') }}: {{ pyLabel }}
        <div class="q-mt-xs">PyQuest v1.6 · {{ builtLabel }}</div>
      </div>
    </q-drawer>

    <SearchDialog v-if="searchLoaded" v-model="searchOpen" />

    <q-page-container>
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" :key="$route.fullPath + locale" />
        </transition>
      </router-view>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, defineAsyncComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores/game'
import { bugs, contentBuiltAt } from '@/content'
import { useContent } from '@/composables/content'
import { pyState, warmUp } from '@/services/python'
import { setLocale } from '@/boot/i18n'
import { LAB_META } from '@/labs/registry'
// the search dialog is downloaded only when it is first opened

const { t, locale } = useI18n()
const game = useGameStore()
const content = useContent()
const drawer = ref(false)

const LAB_COUNT = Object.keys(LAB_META).length
const SearchDialog = defineAsyncComponent(() => import('@/components/SearchDialog.vue'))
const searchOpen = ref(false)
const searchLoaded = ref(false)
function openSearch () {
  searchLoaded.value = true
  searchOpen.value = true
}
// Ctrl+K / ⌘K or “/” opens the search from anywhere (not while typing in a field or the code editor)
function onSearchKey (e) {
  const typing = /input|textarea/i.test(e.target?.tagName) || e.target?.isContentEditable
  if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
    e.preventDefault()
    if (searchOpen.value) searchOpen.value = false
    else openSearch()
  }
}
window.addEventListener('keydown', onSearchKey)
onBeforeUnmount(() => window.removeEventListener('keydown', onSearchKey))

const nav = computed(() => [
  { to: '/', emoji: '🗺️', label: t('nav.map') },
  { to: '/daily', emoji: '☀️', label: t('nav.daily'), caption: t('nav.dailyCaption'), badge: game.isDailyDone() ? '' : '!' },
  { to: '/arena', emoji: '⚡', label: t('nav.arena'), caption: t('nav.arenaCaption', { n: game.arenaBest }) },
  { to: '/bugs', emoji: '🐞', label: t('nav.bugs'), caption: `${Object.keys(game.bugsSolved).length} / ${bugs.length}` },
  { to: '/playground', emoji: '🧪', label: t('nav.playground') },
  { to: '/cheatsheet', emoji: '📜', label: t('cheat.nav') },
  { to: '/labs', emoji: '🔬', label: t('labs.nav'), caption: t('labs.navCaption', { n: LAB_COUNT }) },
  { to: '/trophies', emoji: '🏆', label: t('nav.trophies'), caption: t('nav.trophiesCaption', { n: Object.keys(game.achievements).length }) },
  { to: '/profile', emoji: '⚙️', label: t('nav.profile') }
])

const builtLabel = contentBuiltAt ? new Date(contentBuiltAt).toLocaleString(locale.value === 'bg' ? 'bg-BG' : 'en-GB', { dateStyle: 'short', timeStyle: 'short' }) : ''
const pyLabel = computed(() => pyState.status === 'ready' ? t('py.ready', { v: pyState.version }) : t('py.' + pyState.status))

// Run a task once the page has fully loaded and the browser is idle,
// so background downloads never compete with the first screen.
function whenIdle (fn, delay) {
  const go = () => setTimeout(() => (window.requestIdleCallback || ((cb) => setTimeout(cb, 1)))(fn, { timeout: 5000 }), delay)
  if (document.readyState === 'complete') go()
  else window.addEventListener('load', go, { once: true })
}

onMounted(() => {
  game.touchStreak()
  const conn = navigator.connection || {}
  const slowNet = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '')
  // The code editor is ~0.5 MB — fetch it in the background so the first mission opens instantly.
  whenIdle(() => { import('@/pages/LevelPage.vue').catch(() => {}) }, 1500)
  // Python (Pyodide, ~6 MB) is started early only on a good connection; otherwise
  // it loads when a page with a code editor opens (CodeRunner calls warmUp itself).
  if (!slowNet) whenIdle(() => warmUp(), 4000)
})
</script>

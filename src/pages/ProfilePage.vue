<template>
  <q-page class="page-wrap" style="max-width: 760px">
    <h1 class="world-h1">{{ t('profile.title') }}</h1>

    <div class="panel-card q-mt-md">
      <div class="row items-center q-gutter-md">
        <div class="avatar big">{{ game.profile.avatar }}</div>
        <div class="col">
          <q-input v-model="name" filled dark dense :label="t('profile.name')" :placeholder="t('profile.defaultName')" maxlength="24" @update:model-value="saveName" />
        </div>
      </div>
      <div class="text-caption text-grey-5 q-mt-md q-mb-xs">{{ t('profile.avatar') }}</div>
      <div class="row q-gutter-xs">
        <q-btn
          v-for="a in avatars" :key="a" flat round size="lg" :class="{ 'avatar-picked': a === game.profile.avatar }"
          @click="setAvatar(a)"
        >{{ a }}</q-btn>
      </div>
    </div>

    <div class="panel-card q-mt-md">
      <div class="text-subtitle1 q-mb-sm">{{ t('profile.language') }}</div>
      <q-btn-toggle
        :model-value="locale" no-caps rounded unelevated toggle-color="secondary" toggle-text-color="dark" color="grey-9"
        :options="[{ label: '🇧🇬 ' + t('lang.bg'), value: 'bg' }, { label: '🇬🇧 ' + t('lang.en'), value: 'en' }]"
        @update:model-value="setLocale"
      />
    </div>

    <div class="panel-card q-mt-md">
      <div class="text-subtitle1 q-mb-sm">{{ t('profile.stats') }}</div>
      <div class="stats-grid">
        <div><b>{{ game.xp }}</b><span>{{ t('profile.xpTotal') }}</span></div>
        <div><b>{{ game.level }}</b><span>{{ t('profile.level') }}</span></div>
        <div><b>{{ game.completedCount }}/{{ game.totalLevels }}</b><span>{{ t('profile.missions') }}</span></div>
        <div><b>{{ game.practiceCount }}/{{ game.totalPractice }}</b><span>{{ t('profile.practice') }}</span></div>
        <div><b>{{ game.stats.runs }}</b><span>{{ t('profile.runs') }}</span></div>
        <div><b>{{ game.stats.errors }}</b><span>{{ t('profile.errors') }}</span></div>
        <div><b>{{ game.streak.count }}</b><span>{{ t('profile.streak') }}</span></div>
      </div>
    </div>

    <div class="panel-card q-mt-md">
      <div class="text-subtitle1">{{ t('profile.settings') }}</div>
      <q-toggle v-model="game.settings.sound" :label="t('profile.sound')" color="secondary" @update:model-value="game.save()" />
      <div>
        <q-toggle v-model="game.settings.freeMode" :label="t('profile.free')" color="secondary" @update:model-value="game.save()" />
        <div class="text-caption text-grey-6 q-ml-xl">{{ t('profile.freeHint') }}</div>
      </div>
    </div>

    <div class="panel-card q-mt-md">
      <div class="text-subtitle1 q-mb-sm">{{ t('profile.progress') }}</div>
      <div class="text-caption text-grey-5 q-mb-sm">{{ t('profile.progressHint') }}</div>
      <div class="row q-gutter-sm">
        <q-btn outline rounded no-caps icon="download" :label="t('profile.export')" @click="exportSave" />
        <q-btn outline rounded no-caps icon="upload" :label="t('profile.import')" @click="fileInput.click()" />
        <q-btn flat rounded no-caps color="negative" icon="delete_forever" :label="t('profile.reset')" @click="reset" />
      </div>
      <input ref="fileInput" type="file" accept="application/json" class="hidden" @change="importSave">
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores/game'
import { setLocale } from '@/boot/i18n'

const $q = useQuasar()
const { t, locale } = useI18n()
const game = useGameStore()
const name = ref(game.profile.name)
const fileInput = ref(null)
const avatars = ['🐍', '🦊', '🐼', '🦉', '🐙', '🦄', '🐉', '🤖', '🚀', '🧙', '🐱', '🦖']

function saveName (v) {
  game.profile.name = (v || '').trim()
  game.save()
}
function setAvatar (a) {
  game.profile.avatar = a
  game.save()
}

function exportSave () {
  const blob = new Blob([game.exportSave()], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `pyquest-progress-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(a.href)
}

function importSave (ev) {
  const file = ev.target.files?.[0]
  if (!file) return
  file.text().then((text) => {
    try {
      game.importSave(text)
      name.value = game.profile.name
      $q.notify({ message: t('profile.imported'), color: 'positive', textColor: 'dark' })
    } catch (e) {
      $q.notify({ message: t('profile.invalid'), color: 'negative' })
    }
  })
  ev.target.value = ''
}

function reset () {
  $q.dialog({
    title: t('profile.resetTitle'),
    message: t('profile.resetMsg'),
    cancel: { label: t('profile.cancel'), flat: true, noCaps: true },
    ok: { label: t('profile.delete'), color: 'negative', noCaps: true },
    dark: true
  }).onOk(() => {
    game.resetAll()
    name.value = game.profile.name
  })
}
</script>

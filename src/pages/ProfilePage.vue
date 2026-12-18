<template>
  <q-page class="page-wrap" style="max-width: 760px">
    <h1 class="world-h1">⚙️ Профил</h1>

    <div class="panel-card q-mt-md">
      <div class="row items-center q-gutter-md">
        <div class="avatar big">{{ game.profile.avatar }}</div>
        <div class="col">
          <q-input v-model="name" filled dark dense label="Име на героя" maxlength="24" @update:model-value="saveName" />
        </div>
      </div>
      <div class="text-caption text-grey-5 q-mt-md q-mb-xs">Аватар</div>
      <div class="row q-gutter-xs">
        <q-btn
          v-for="a in avatars" :key="a" flat round size="lg" :class="{ 'avatar-picked': a === game.profile.avatar }"
          @click="setAvatar(a)"
        >{{ a }}</q-btn>
      </div>
    </div>

    <div class="panel-card q-mt-md">
      <div class="text-subtitle1 q-mb-sm">Статистика</div>
      <div class="stats-grid">
        <div><b>{{ game.xp }}</b><span>XP общо</span></div>
        <div><b>{{ game.level }}</b><span>ниво</span></div>
        <div><b>{{ game.completedCount }}/{{ game.totalLevels }}</b><span>мисии</span></div>
        <div><b>{{ game.stats.runs }}</b><span>пускания на код</span></div>
        <div><b>{{ game.stats.errors }}</b><span>грешки (и поуки)</span></div>
        <div><b>{{ game.streak.count }}</b><span>поредни дни</span></div>
      </div>
    </div>

    <div class="panel-card q-mt-md">
      <div class="text-subtitle1">Настройки</div>
      <q-toggle v-model="game.settings.sound" label="Звукови ефекти" color="secondary" @update:model-value="game.save()" />
      <div>
        <q-toggle v-model="game.settings.freeMode" label="Свободен режим — отключи всички светове и нива" color="secondary" @update:model-value="game.save()" />
        <div class="text-caption text-grey-6 q-ml-xl">За учители и напреднали, които искат да скачат директно към AI или физика.</div>
      </div>
    </div>

    <div class="panel-card q-mt-md">
      <div class="text-subtitle1 q-mb-sm">Прогрес</div>
      <div class="text-caption text-grey-5 q-mb-sm">Прогресът се пази само в този браузър. Изтегли файл, за да го пренесеш на друго устройство.</div>
      <div class="row q-gutter-sm">
        <q-btn outline rounded no-caps icon="download" label="Изтегли прогреса" @click="exportSave" />
        <q-btn outline rounded no-caps icon="upload" label="Зареди прогрес" @click="fileInput.click()" />
        <q-btn flat rounded no-caps color="negative" icon="delete_forever" label="Започни отначало" @click="reset" />
      </div>
      <input ref="fileInput" type="file" accept="application/json" class="hidden" @change="importSave">
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useGameStore } from '@/stores/game'

const $q = useQuasar()
const game = useGameStore()
const name = ref(game.profile.name)
const fileInput = ref(null)
const avatars = ['🐍', '🦊', '🐼', '🦉', '🐙', '🦄', '🐉', '🤖', '👩‍🚀', '🧙', '🐱', '🦖']

function saveName (v) {
  game.profile.name = (v || '').trim() || 'Питонче'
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
  file.text().then((t) => {
    try {
      game.importSave(t)
      name.value = game.profile.name
      $q.notify({ message: 'Прогресът е зареден!', color: 'positive', textColor: 'dark' })
    } catch (e) {
      $q.notify({ message: 'Файлът не е валиден.', color: 'negative' })
    }
  })
  ev.target.value = ''
}

function reset () {
  $q.dialog({
    title: 'Изтриване на прогреса',
    message: 'Всички XP, звезди, трофеи и чернови ще бъдат изтрити. Това не може да се върне.',
    cancel: { label: 'Отказ', flat: true, noCaps: true },
    ok: { label: 'Изтрий', color: 'negative', noCaps: true },
    dark: true
  }).onOk(() => {
    game.resetAll()
    name.value = game.profile.name
  })
}
</script>

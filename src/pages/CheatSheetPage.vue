<template>
  <q-page class="page-wrap">
    <h1 class="world-h1">📜 {{ t('cheat.title') }}</h1>
    <div class="text-grey-5 q-mb-lg">{{ t('cheat.intro') }}</div>
    <div class="cheat-grid">
      <div v-for="c in sheet" :id="`cheat-${c.id}`" :key="c.id" class="panel-card cheat-card">
        <div class="row items-center no-wrap q-mb-xs">
          <div class="text-subtitle1 text-weight-bold col">{{ c.title }}</div>
          <q-btn flat round dense size="sm" icon="content_copy" color="grey-5" :aria-label="t('cheat.copy')" @click="copy(c.code)" />
          <q-btn flat round dense size="sm" icon="play_circle" color="secondary" :aria-label="t('cheat.open')" @click="open(c.code)" />
        </div>
        <div class="text-caption text-grey-5 q-mb-sm">{{ c.note }}</div>
        <pre class="md-pre cheat-code"><code>{{ c.code }}</code></pre>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar, copyToClipboard } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/composables/content'

const { t } = useI18n()
const $q = useQuasar()
const router = useRouter()
const content = useContent()
const sheet = computed(() => content.value.cheatsheet || [])

function copy (code) {
  copyToClipboard(code)
    .then(() => $q.notify({ message: t('cheat.copied'), color: 'positive', textColor: 'dark', icon: 'check', timeout: 1200 }))
    .catch(() => {})
}
function open (code) {
  router.push({ path: '/playground', query: { code } })
}
</script>

<template>
  <q-page class="page-wrap">
    <div class="row items-end q-mb-md q-col-gutter-md">
      <div class="col-12 col-md">
        <h1 class="world-h1">{{ t('playground.title') }}</h1>
        <div class="text-grey-5">{{ t('playground.intro') }}</div>
      </div>
      <div class="col-12 col-md-4">
        <q-select v-model="pick" :options="examples" option-label="label" filled dense dark :label="t('playground.load')" emit-value map-options @update:model-value="load" />
      </div>
    </div>
    <div class="panel-card">
      <CodeRunner ref="runner" :initial="examples[0].value" draft-key="playground" min-height="360px" where="playground" />
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import CodeRunner from '@/components/CodeRunner.vue'
import { useGameStore } from '@/stores/game'
import { useContent } from '@/composables/content'

const { t } = useI18n()


const content = useContent()
const examples = computed(() => content.value.playground)
const pick = ref(null)
const runner = ref(null)

function load (code) {
  runner.value?.setCode(code)
}

// the cheat sheet (and other pages) can open a snippet here: /playground?code=…
const route = useRoute()
const router = useRouter()
const game = useGameStore()
const { locale } = useI18n()
onMounted(() => {
  const code = route.query.code
  if (typeof code === 'string' && code.trim()) {
    // the page is re-created when the query is removed, so keep the snippet as the playground draft
    game.saveDraft(`playground@${locale.value}`, code)
    load(code)
    router.replace({ path: '/playground' })
  }
})
</script>

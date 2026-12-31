<template>
  <q-page class="page-wrap">
    <h1 class="world-h1">🔬 {{ t('labs.pageTitle') }}</h1>
    <div class="text-grey-5 q-mb-md">{{ t('labs.pageSub') }}</div>
    <div class="row q-gutter-sm q-mb-lg">
      <q-btn
        v-for="f in filters" :key="f.id" rounded no-caps unelevated dense class="q-px-sm"
        :color="filter === f.id ? 'secondary' : 'grey-9'" :text-color="filter === f.id ? 'dark' : 'white'"
        :label="f.label" @click="filter = f.id"
      />
    </div>
    <div class="labs-grid">
      <div v-for="lab in shown" :key="lab.name">
        <LabView :name="lab.name" />
        <div class="lab-card-foot">
          <q-btn flat dense rounded no-caps color="secondary" icon-right="arrow_forward" :to="`/level/${lab.world.id}/${lab.level.id}`">
            {{ lab.world.emoji }} {{ lab.level.title }}
          </q-btn>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/composables/content'
import { LAB_META } from '@/labs/registry'
import LabView from '@/labs/LabView.vue'

const { t } = useI18n()
const content = useContent()
const filter = ref('all')

const labs = computed(() => Object.entries(LAB_META).map(([name, m]) => {
  const [wid, lid] = m.at.split('/')
  const world = content.value.worlds.find((w) => w.id === wid)
  return { name, world, level: world?.levels.find((l) => l.id === lid) }
}).filter((l) => l.world && l.level))

const filters = computed(() => [
  { id: 'all', label: t('labs.all') },
  ...content.value.worlds.filter((w) => labs.value.some((l) => l.world.id === w.id)).map((w) => ({ id: w.id, label: `${w.emoji} ${w.title}` }))
])
const shown = computed(() => labs.value.filter((l) => filter.value === 'all' || l.world.id === filter.value))
</script>

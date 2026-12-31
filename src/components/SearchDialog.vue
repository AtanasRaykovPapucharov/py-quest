<template>
  <q-dialog :model-value="modelValue" position="top" @update:model-value="(v) => emit('update:modelValue', v)" @show="onShow">
    <q-card class="search-card q-mt-lg" dark>
      <q-card-section class="q-pb-sm">
        <q-input
          ref="input" v-model="q" dark outlined rounded dense autofocus clearable :placeholder="t('search.placeholder')"
          @keydown.down.prevent="move(1)" @keydown.up.prevent="move(-1)" @keydown.enter.prevent="go(results[active])"
        >
          <template #prepend><q-icon name="search" /></template>
        </q-input>
      </q-card-section>
      <q-card-section class="search-results q-pt-none">
        <div v-if="!q.trim()" class="text-grey-6 text-caption q-pa-sm">{{ t('search.hint') }}</div>
        <div v-else-if="!results.length" class="text-grey-5 q-pa-sm">{{ t('search.empty', { q }) }}</div>
        <q-list v-else dense>
          <q-item
            v-for="(r, i) in results" :key="r.key" v-ripple clickable class="search-hit q-py-sm" :active="i === active" active-class="bg-grey-9"
            @click="go(r)" @mouseenter="active = i"
          >
            <q-item-section avatar><span style="font-size: 22px">{{ r.emoji }}</span></q-item-section>
            <q-item-section>
              <q-item-label class="text-weight-bold">{{ r.title }}</q-item-label>
              <q-item-label caption class="text-grey-5">{{ r.where }}</q-item-label>
              <!-- the snippet is our own lesson text, escaped before the <mark> tags are added -->
              <q-item-label v-if="r.snip" class="snip" v-html="r.snip" />
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/composables/content'
import { LAB_META } from '@/labs/registry'

defineProps({ modelValue: { type: Boolean, default: false } })
const emit = defineEmits(['update:modelValue'])
const { t, locale } = useI18n()
const router = useRouter()
const content = useContent()
const q = ref('')
const active = ref(0)
const input = ref(null)

const norm = (s) => (s || '').toLowerCase()
const plain = (md) => (md || '').replace(/~~~[\s\S]*?~~~|```[\s\S]*?```/g, ' ').replace(/[#*_`>|[\]()]/g, ' ').replace(/https?:\/\/\S+/g, ' ').replace(/\s+/g, ' ')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// a flat index of the current language: every lesson (title, theory, mission, quiz) and every lab
const index = computed(() => {
  void locale.value
  const out = []
  for (const w of content.value.worlds) {
    w.levels.forEach((l, i) => {
      const theory = plain(l.theory)
      out.push({
        key: `${w.id}/${l.id}`,
        emoji: l.emoji,
        title: l.title,
        where: `${w.emoji} ${w.title} · ${t('search.mission')} ${i + 1}`,
        to: `/level/${w.id}/${l.id}`,
        head: norm(`${l.title} ${w.title} ${l.id}`),
        body: norm(`${theory} ${plain(l.challenge?.task)} ${l.quiz.map((x) => x.q).join(' ')}`),
        text: theory
      })
    })
  }
  for (const [name, m] of Object.entries(LAB_META)) {
    const [wid, lid] = m.at.split('/')
    out.push({
      key: `lab:${name}`,
      emoji: m.emoji,
      title: t(`labs.${name}.title`),
      where: `🔬 ${t('search.lab')}`,
      to: `/level/${wid}/${lid}`,
      head: norm(`${t(`labs.${name}.title`)} ${name}`),
      body: norm(t(`labs.${name}.hint`)),
      text: ''
    })
  }
  return out
})

const results = computed(() => {
  const words = norm(q.value).split(/\s+/).filter((x) => x.length > 1 || /\d/.test(x))
  if (!words.length) return []
  const hits = []
  for (const it of index.value) {
    if (!words.every((w) => it.head.includes(w) || it.body.includes(w))) continue
    const score = words.reduce((s, w) => s + (it.head.includes(w) ? 10 : 0) + Math.min(5, it.body.split(w).length - 1), 0)
    let snip = ''
    if (it.text) {
      const pos = norm(it.text).indexOf(words[0])
      if (pos >= 0) {
        const from = Math.max(0, pos - 50)
        const raw = (from ? '…' : '') + it.text.slice(from, pos + 90) + '…'
        const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
        // split on the matches, escape every piece, then wrap the matches
        snip = raw.split(re).map((part, k) => (k % 2 ? `<mark>${esc(part)}</mark>` : esc(part))).join('')
      }
    }
    hits.push({ ...it, score, snip })
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 20)
})
watch(q, () => { active.value = 0 })

function move (d) {
  if (!results.value.length) return
  active.value = (active.value + d + results.value.length) % results.value.length
}
function go (r) {
  if (!r) return
  emit('update:modelValue', false)
  router.push(r.to)
}
function onShow () {
  input.value?.focus()
  input.value?.select?.()
}

</script>

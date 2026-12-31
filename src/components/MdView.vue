<template>
  <div class="lesson-text" v-html="parts.main" />
  <template v-if="labs.length">
    <h5 class="lab-section-title">🧪 {{ t('labs.section') }}</h5>
    <LabView v-for="name in labs" :key="name" :name="name" />
  </template>
  <div v-if="parts.more" class="lesson-text" v-html="parts.more" />
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { renderMarkdown } from '@/services/markdown'

// the lab machinery is only downloaded for lessons that have a lab
const LabView = defineAsyncComponent(() => import('@/labs/LabView.vue'))

const props = defineProps({
  text: { type: String, default: '' },
  /** interactive labs to show before the “Learn more” links */
  labs: { type: Array, default: () => [] }
})
const { t } = useI18n()

function esc (s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
function render (src) {
  try {
    const out = renderMarkdown(src)
    if (out.trim()) return out
  } catch (e) {
    console.error('[PyQuest] markdown render failed', e)
  }
  return `<pre class="md-plain">${esc(src)}</pre>`
}

// Lesson text is our own content, escaped by the renderer. If rendering ever fails
// in some browser, fall back to the plain text so the lesson is never blank.
const parts = computed(() => {
  const src = props.text || ''
  if (!src.trim()) return { main: `<p class="md-missing">${esc(t('level.noTheory'))}</p>`, more: '' }
  if (!props.labs.length) return { main: render(src), more: '' }
  // labs go right before the closing “Learn more / Научи повече” section
  const m = /^#{2,4}\s*(Научи повече|Learn more)(\s.*)?$/m.exec(src)
  if (!m) return { main: render(src), more: '' }
  return { main: render(src.slice(0, m.index)), more: render(src.slice(m.index)) }
})
</script>

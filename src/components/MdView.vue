<template>
  <div class="lesson-text" v-html="html" />
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { renderMarkdown } from '@/services/markdown'

const props = defineProps({ text: { type: String, default: '' } })
const { t } = useI18n()

function esc (s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// Lesson text is our own content, escaped by the renderer. If rendering ever fails
// in some browser, fall back to the plain text so the lesson is never blank.
const html = computed(() => {
  const src = props.text || ''
  if (!src.trim()) return `<p class="md-missing">${esc(t('level.noTheory'))}</p>`
  try {
    const out = renderMarkdown(src)
    if (out.trim()) return out
  } catch (e) {
    console.error('[PyQuest] markdown render failed', e)
  }
  return `<pre class="md-plain">${esc(src)}</pre>`
})
</script>

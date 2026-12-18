<template>
  <!-- eslint-disable-next-line vue/no-v-html — content is our own lesson text, escaped by the renderer -->
  <div class="md" v-html="html" />
</template>

<script setup>
import { computed } from 'vue'
import { renderMarkdown } from '@/services/markdown'

const props = defineProps({ text: { type: String, required: true } })
const html = computed(() => renderMarkdown(props.text))
</script>

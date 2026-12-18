<template>
  <div ref="host" class="code-editor" :style="{ minHeight }" />
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { EditorView, basicSetup } from 'codemirror'
import { keymap } from '@codemirror/view'
import { indentWithTab } from '@codemirror/commands'
import { EditorState } from '@codemirror/state'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'

const props = defineProps({
  modelValue: { type: String, default: '' },
  minHeight: { type: String, default: '180px' },
  readonly: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue', 'run'])

const host = ref(null)
let view = null

onMounted(() => {
  view = new EditorView({
    parent: host.value,
    state: EditorState.create({
      doc: props.modelValue,
      extensions: [
        basicSetup,
        keymap.of([
          { key: 'Mod-Enter', run: () => { emit('run'); return true } },
          { key: 'Shift-Enter', run: () => { emit('run'); return true } },
          indentWithTab
        ]),
        python(),
        oneDark,
        EditorState.tabSize.of(4),
        EditorState.readOnly.of(props.readonly),
        EditorView.lineWrapping,
        EditorView.updateListener.of((u) => {
          if (u.docChanged) emit('update:modelValue', u.state.doc.toString())
        }),
        EditorView.theme({
          '&': { fontSize: '14px', borderRadius: '12px' },
          '.cm-scroller': { fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace, 'Apple Color Emoji', 'PyQuest Emoji', 'Segoe UI Emoji', 'Noto Color Emoji'", minHeight: props.minHeight },
          '.cm-gutters': { borderRadius: '12px 0 0 12px' }
        })
      ]
    })
  })
})

watch(() => props.modelValue, (v) => {
  if (view && v !== view.state.doc.toString()) {
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: v } })
  }
})

onBeforeUnmount(() => view?.destroy())
</script>

<style scoped>
.code-editor {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: #282c34;
}
</style>

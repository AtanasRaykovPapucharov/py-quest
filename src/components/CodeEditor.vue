<template>
  <div ref="host" class="code-editor" :style="{ minHeight }" />
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
// A lean editor setup (instead of codemirror's basicSetup): no search panel, lint or folding,
// which learners do not need here — the editor chunk is noticeably smaller.
import {
  EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter,
  highlightSpecialChars, drawSelection
} from '@codemirror/view'
import { EditorState } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { indentOnInput, bracketMatching } from '@codemirror/language'
import { closeBrackets, closeBracketsKeymap, autocompletion, completionKeymap } from '@codemirror/autocomplete'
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
        // first = highest priority: Ctrl/⌘+Enter and Shift+Enter run the code
        keymap.of([
          { key: 'Mod-Enter', run: () => { emit('run'); return true } },
          { key: 'Shift-Enter', run: () => { emit('run'); return true } },
          indentWithTab
        ]),
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightSpecialChars(),
        history(),
        drawSelection(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        autocompletion(),
        highlightActiveLine(),
        keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, ...completionKeymap]),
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

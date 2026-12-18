<template>
  <div class="code-runner">
    <CodeEditor v-model="code" :min-height="minHeight" @run="run" />

    <div class="row items-center q-gutter-sm q-mt-sm">
      <q-btn
        unelevated rounded no-caps color="positive" text-color="dark" icon="play_arrow"
        :label="tests?.length ? 'Пусни и провери' : 'Пусни'"
        :loading="busy" @click="run"
      >
        <template #loading>
          <q-spinner-dots class="q-mr-sm" /> {{ pyState.status === 'loading' ? 'Зареждам Python…' : 'Изпълнявам…' }}
        </template>
      </q-btn>
      <q-btn v-if="busy" flat rounded no-caps color="negative" icon="stop" label="Стоп" @click="stopRun" />
      <q-btn flat rounded no-caps icon="restart_alt" label="Нулирай" @click="reset">
        <q-tooltip>Върни началния код</q-tooltip>
      </q-btn>
      <q-btn flat rounded no-caps :icon="showInput ? 'keyboard_hide' : 'keyboard'" :label="`Вход${stdinText ? ' ✓' : ''}`" @click="showInput = !showInput">
        <q-tooltip>Текст, който input() ще прочете — по един ред на извикване</q-tooltip>
      </q-btn>
      <q-space />
      <span class="text-caption text-grey-6 gt-xs">Ctrl + Enter = пусни</span>
    </div>

    <q-slide-transition>
      <q-input
        v-show="showInput" v-model="stdinText" type="textarea" autogrow filled dense class="q-mt-sm mono"
        label="Вход за input() — всеки ред е един отговор"
      />
    </q-slide-transition>

    <div v-if="pyState.status === 'loading' && busy" class="text-caption text-grey-5 q-mt-sm">
      ⏳ Първото пускане сваля Python в браузъра (~12 MB). След това е мигновено.
    </div>

    <div v-if="hasOutput" class="console q-mt-md">
      <div class="console-title">
        <q-icon name="terminal" /> Изход
        <q-space />
        <q-btn flat dense round size="sm" icon="close" @click="clearOutput" />
      </div>
      <pre v-if="output" class="console-body">{{ output }}</pre>
      <pre v-if="result?.error" class="console-body console-error">{{ result.error }}</pre>
      <div v-if="result?.error && friendly" class="error-tip">
        <q-icon name="lightbulb" color="secondary" /> {{ friendly }}
      </div>
      <div v-for="(img, i) in result?.images || []" :key="i" class="q-pa-sm">
        <img :src="'data:image/png;base64,' + img" class="plot-img" alt="Графика от Python">
      </div>
    </div>

    <div v-if="result?.tests?.length" class="tests q-mt-md">
      <div class="text-subtitle2 q-mb-xs">
        Тестове: {{ passedCount }} / {{ result.tests.length }}
        <q-linear-progress
          :value="passedCount / result.tests.length" rounded size="8px" class="q-mt-xs"
          :color="passedCount === result.tests.length ? 'positive' : 'warning'"
        />
      </div>
      <div v-for="t in result.tests" :key="t.name" class="test-row" :class="t.passed ? 'ok' : 'fail'">
        <q-icon :name="t.passed ? 'check_circle' : 'cancel'" size="20px" />
        <span class="mono">{{ t.name }}</span>
        <span v-if="!t.passed && t.msg" class="test-msg">— {{ t.msg }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import CodeEditor from './CodeEditor.vue'
import { runPython, stop, pyState, warmUp } from '@/services/python'
import { useGameStore } from '@/stores/game'
import { playSound } from '@/services/fx'

const props = defineProps({
  initial: { type: String, required: true },
  draftKey: { type: String, default: '' },
  tests: { type: Array, default: () => [] },
  stdin: { type: String, default: '' },
  minHeight: { type: String, default: '200px' },
  where: { type: String, default: 'level' }
})
const emit = defineEmits(['result'])
const game = useGameStore()

const code = ref(props.draftKey && game.drafts[props.draftKey] ? game.drafts[props.draftKey] : props.initial)
const stdinText = ref(props.stdin)
const showInput = ref(!!props.stdin)
const output = ref('')
const result = ref(null)
const busy = ref(false)

watch(() => props.initial, (v) => { code.value = (props.draftKey && game.drafts[props.draftKey]) || v; clearOutput() })
watch(() => props.stdin, (v) => { stdinText.value = v; showInput.value = !!v })

let saveTimer = null
watch(code, (v) => {
  if (!props.draftKey) return
  clearTimeout(saveTimer)
  saveTimer = setTimeout(() => game.saveDraft(props.draftKey, v), 600)
})

onMounted(() => { warmUp() })

const hasOutput = computed(() => output.value || result.value?.error || result.value?.images?.length)
const passedCount = computed(() => (result.value?.tests || []).filter((t) => t.passed).length)

const FRIENDLY = {
  NameError: 'Python не познава това име. Провери за правописна грешка или дали променливата е създадена преди да я ползваш.',
  SyntaxError: 'Синтактична грешка — липсва скоба, кавичка или двоеточие? Виж реда в съобщението.',
  IndentationError: 'Проблем с отстъпа. Блоковете след „:“ трябва да са с еднакъв отстъп (4 интервала).',
  TypeError: 'Операция с неподходящ тип — например сбор на низ и число. Използвай int(), float() или str().',
  ZeroDivisionError: 'Деление на нула! Провери знаменателя.',
  IndexError: 'Индексът е извън списъка. Помни: индексите започват от 0, последният е len - 1.',
  KeyError: 'Такъв ключ няма в речника. Опитай с d.get(ключ, стойност_по_подразбиране).',
  ValueError: 'Функцията получи стойност с правилен тип, но неподходяща (напр. int("абв")).',
  AttributeError: 'Обектът няма такъв метод или атрибут. Провери името.',
  RecursionError: 'Твърде дълбока рекурсия — липсва ли базов случай?',
  EOFError: 'Програмата чака input(). Отвори „Вход“ и напиши отговорите — по един на ред.',
  ModuleNotFoundError: 'Модулът не е наличен. Пакети като numpy, pandas и matplotlib се свалят от интернет при първия import — провери връзката. Модули като tkinter и flask не работят в браузъра.',
  TimeoutError: 'Изглежда като безкраен цикъл — увери се, че условието на while се променя.',
  UnboundLocalError: 'Присвояваш на променлива във функция, преди да е създадена локално. Ако е глобална — използвай global.'
}
const friendly = computed(() => FRIENDLY[result.value?.errorType] || '')

function clearOutput () {
  output.value = ''
  result.value = null
}

async function run () {
  if (busy.value) return
  busy.value = true
  clearOutput()
  const res = await runPython(code.value, {
    tests: props.tests,
    stdin: stdinText.value,
    onOut: (o) => {
      if (o.kind === 'status') return
      output.value += o.text
    }
  })
  result.value = res
  busy.value = false
  const allPassed = res.ok && res.tests.length > 0 && res.tests.every((t) => t.passed)
  game.recordRun(res.ok, props.where)
  if (props.tests.length) playSound(game.settings.sound, allPassed ? 'win' : 'wrong')
  else if (!res.ok) playSound(game.settings.sound, 'wrong')
  emit('result', { ...res, allPassed, code: code.value })
}

function stopRun () {
  stop()
  busy.value = false
}

function reset () {
  code.value = props.initial
  if (props.draftKey) game.saveDraft(props.draftKey, props.initial)
  clearOutput()
}

defineExpose({ setCode: (c) => { code.value = c }, run })
</script>

<style scoped>
.console {
  border-radius: 12px;
  background: #070b16;
  border: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;
}
.console-title {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8a96b8;
  background: rgba(255, 255, 255, 0.03);
}
.console-body {
  margin: 0;
  padding: 10px 14px;
  font-family: 'JetBrains Mono', Consolas, monospace;
  font-size: 13.5px;
  white-space: pre-wrap;
  word-break: break-word;
  color: #d7e1ff;
  max-height: 340px;
  overflow: auto;
}
.console-error { color: #ff8fa3; border-top: 1px dashed rgba(255, 92, 122, 0.3); }
.error-tip {
  padding: 8px 14px 12px;
  font-size: 13.5px;
  color: #ffe9a6;
}
.plot-img { max-width: 100%; border-radius: 8px; background: white; }
.test-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  margin-bottom: 4px;
  font-size: 14px;
}
.test-row.ok { background: rgba(61, 220, 151, 0.1); color: #7cf0bd; }
.test-row.fail { background: rgba(255, 92, 122, 0.1); color: #ff9db0; }
.test-msg { color: #c9cfe0; font-size: 13px; }
</style>

<template>
  <div class="quiz">
    <template v-if="!done">
      <div class="row items-center q-mb-md">
        <div class="text-caption text-grey-5">{{ t('quiz.progress', { n: idx + 1, total: questions.length }) }}</div>
        <q-space />
        <div class="dots">
          <span v-for="(a, i) in answers" :key="i" class="dot" :class="a === null ? '' : (a ? 'ok' : 'bad')" />
          <span v-for="i in questions.length - answers.length" :key="'e' + i" class="dot" />
        </div>
      </div>
      <div class="text-h6 q-mb-md question">{{ q.q }}</div>
      <div class="column q-gutter-sm">
        <q-btn
          v-for="(opt, i) in q.options" :key="i"
          no-caps unelevated align="left" class="option"
          :class="optionClass(i)" :disable="picked !== null"
          @click="pick(i)"
        >
          <span class="opt-letter">{{ t('quiz.letters')[i] }}</span>
          <span class="mono-ish">{{ opt }}</span>
        </q-btn>
      </div>
      <q-slide-transition>
        <div v-if="picked !== null" class="explain q-mt-md" :class="picked === q.answer ? 'ok' : 'bad'">
          <strong>{{ picked === q.answer ? t('quiz.correct') : t('quiz.wrong') }}</strong> {{ q.explain }}
          <div class="q-mt-sm text-right">
            <q-btn unelevated rounded no-caps color="primary" :label="idx + 1 < questions.length ? t('quiz.next') : t('quiz.result')" icon-right="arrow_forward" @click="next" />
          </div>
        </div>
      </q-slide-transition>
    </template>

    <div v-else class="text-center q-pa-lg">
      <div class="text-h3">{{ score === questions.length ? '🏆' : score > 0 ? '👍' : '📚' }}</div>
      <div class="text-h5 q-mt-sm">{{ t('quiz.score', { n: score, total: questions.length }) }}</div>
      <div class="text-grey-5 q-mt-xs">{{ score === questions.length ? t('quiz.perfect') : t('quiz.again') }}</div>
      <q-btn class="q-mt-md" flat rounded no-caps icon="replay" :label="t('quiz.retry')" @click="restart" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores/game'
import { playSound } from '@/services/fx'

const props = defineProps({ questions: { type: Array, required: true } })
const emit = defineEmits(['finished', 'answered'])
const game = useGameStore()
const { t } = useI18n()

const idx = ref(0)
const picked = ref(null)
const answers = ref([])
const done = ref(false)
const q = computed(() => props.questions[idx.value])
const score = computed(() => answers.value.filter(Boolean).length)

function pick (i) {
  picked.value = i
  const ok = i === q.value.answer
  answers.value.push(ok)
  emit('answered', { index: idx.value, correct: ok })
  playSound(game.settings.sound, ok ? 'correct' : 'wrong')
}

function optionClass (i) {
  if (picked.value === null) return ''
  if (i === q.value.answer) return 'correct'
  if (i === picked.value) return 'wrong'
  return 'dim'
}

function next () {
  if (idx.value + 1 < props.questions.length) {
    idx.value++
    picked.value = null
  } else {
    done.value = true
    emit('finished', { correct: score.value, total: props.questions.length })
  }
}

function restart () {
  idx.value = 0
  picked.value = null
  answers.value = []
  done.value = false
}
</script>

<style scoped>
.question { line-height: 1.35; }
.option {
  justify-content: flex-start;
  text-align: left;
  padding: 10px 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 15px;
  transition: transform 0.12s;
}
.option:hover { transform: translateX(4px); }
.option.correct { background: rgba(61, 220, 151, 0.18) !important; border-color: #3ddc97; opacity: 1 !important; }
.option.wrong { background: rgba(255, 92, 122, 0.18) !important; border-color: #ff5c7a; opacity: 1 !important; animation: shake 0.35s; }
.option.dim { opacity: 0.45 !important; }
.opt-letter {
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  margin-right: 12px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.08);
  font-weight: 700;
  flex-shrink: 0;
}
.explain { padding: 12px 16px; border-radius: 12px; line-height: 1.5; }
.explain.ok { background: rgba(61, 220, 151, 0.1); }
.explain.bad { background: rgba(255, 92, 122, 0.1); }
.dots { display: flex; gap: 6px; }
.dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255, 255, 255, 0.15); }
.dot.ok { background: #3ddc97; }
.dot.bad { background: #ff5c7a; }
@keyframes shake { 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
</style>

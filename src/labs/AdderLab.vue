<template>
  <div>
    <svg class="lab-svg" viewBox="0 0 440 230" role="img" :aria-label="`${x} + ${y} = ${sum}`">
      <g v-for="i in 4" :key="i" :transform="`translate(${(4 - i) * 100 + 20}, 0)`">
        <!-- input bits (click to flip) -->
        <g class="bitbtn" tabindex="0" role="switch" :aria-checked="!!xb[i - 1]" @click="flip('x', i - 1)" @keydown.enter.space.prevent="flip('x', i - 1)">
          <rect x="6" y="8" width="30" height="30" rx="8" :class="{ on: xb[i - 1] }" /><text x="21" y="29" text-anchor="middle">{{ xb[i - 1] }}</text>
        </g>
        <g class="bitbtn" tabindex="0" role="switch" :aria-checked="!!yb[i - 1]" @click="flip('y', i - 1)" @keydown.enter.space.prevent="flip('y', i - 1)">
          <rect x="44" y="8" width="30" height="30" rx="8" :class="{ on: yb[i - 1] }" /><text x="59" y="29" text-anchor="middle">{{ yb[i - 1] }}</text>
        </g>
        <path d="M21 38 V70 M59 38 V70" :class="['wire', { on: step > i - 1 && (xb[i - 1] || yb[i - 1]) }]" />
        <!-- full adder -->
        <rect x="4" y="70" width="72" height="62" rx="12" :class="['gate', { active: step === i }]" />
        <text x="40" y="98" text-anchor="middle" class="gate-name small">FA</text>
        <text x="40" y="118" text-anchor="middle" class="gate-sub">2<tspan baseline-shift="super" font-size="8">{{ i - 1 }}</tspan></text>
        <!-- sum bit -->
        <path d="M40 132 V170" :class="['wire', { on: step >= i && sb[i - 1] }]" />
        <rect x="25" y="170" width="30" height="30" rx="8" :class="['out', { on: step >= i && sb[i - 1] }]" />
        <text x="40" y="191" text-anchor="middle">{{ step >= i ? sb[i - 1] : '·' }}</text>
        <!-- carry to the next (left) adder -->
        <path v-if="i < 4" d="M4 101 H-24" :class="['wire', 'carry', { on: step >= i && cb[i] }]" />
      </g>
      <path d="M24 101 H6 V185 H8" :class="['wire', 'carry', { on: step >= 4 && cb[4] }]" fill="none" />
      <rect x="-6" y="170" width="30" height="30" rx="8" :class="['out', { on: step >= 4 && cb[4] }]" transform="translate(10,0)" />
      <text x="19" y="191" text-anchor="middle">{{ step >= 4 ? cb[4] : '·' }}</text>
      <text x="220" y="224" text-anchor="middle" class="caption">{{ x }} + {{ y }} = {{ step >= 4 ? sum : '…' }}</text>
    </svg>
    <div class="lab-controls">
      <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon="play_arrow" :label="t('labs.adder.run')" @click="run" />
      <q-btn flat rounded no-caps color="grey-4" icon="skip_next" :label="t('labs.step')" @click="next" />
      <q-btn flat rounded no-caps color="grey-4" icon="casino" :label="t('labs.random')" @click="random" />
    </div>
    <div class="lab-readout">{{ t('labs.adder.note') }}</div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { reducedMotion } from './stage'

const { t } = useI18n()
const x = ref(6)
const y = ref(7)
const step = ref(4) // how many full adders (from the right) have finished
const bits = (n) => [0, 1, 2, 3].map((k) => (n >> k) & 1)
const xb = computed(() => bits(x.value))
const yb = computed(() => bits(y.value))
// ripple-carry: cb[i] is the carry INTO adder i (cb[0] = 0), sb[i] its sum bit
const adder = computed(() => {
  const sb = []; const cb = [0]
  for (let i = 0; i < 4; i++) {
    const s = xb.value[i] + yb.value[i] + cb[i]
    sb.push(s & 1); cb.push(s >> 1)
  }
  return { sb, cb }
})
const sb = computed(() => adder.value.sb)
const cb = computed(() => adder.value.cb)
const sum = computed(() => x.value + y.value)
let timer = 0

function flip (which, k) {
  if (which === 'x') x.value ^= 1 << k
  else y.value ^= 1 << k
  step.value = 4
}
function next () {
  step.value = step.value >= 4 ? 1 : step.value + 1
}
function run () {
  clearInterval(timer)
  if (reducedMotion) { step.value = 4; return }
  step.value = 0
  timer = setInterval(() => {
    step.value++
    if (step.value >= 4) clearInterval(timer)
  }, 650)
}
function random () {
  x.value = Math.floor(Math.random() * 16)
  y.value = Math.floor(Math.random() * 16)
  run()
}
onBeforeUnmount(() => clearInterval(timer))
</script>

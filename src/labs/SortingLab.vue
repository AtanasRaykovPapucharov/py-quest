<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" /></div>
    <div class="lab-controls">
      <q-btn-toggle
        v-model="algo" no-caps rounded unelevated dense toggle-color="secondary" toggle-text-color="dark" color="grey-9"
        :options="ALGOS.map((a) => ({ label: t(`labs.sorting.${a}`), value: a }))" @update:model-value="reset"
      />
    </div>
    <div class="lab-controls">
      <q-btn round unelevated color="secondary" text-color="dark" :icon="loop.running.value ? 'pause' : 'play_arrow'" :aria-label="t('labs.play')" @click="toggle" />
      <q-btn round flat color="grey-4" icon="skip_next" :aria-label="t('labs.step')" @click="tick" />
      <q-btn round flat color="grey-4" icon="shuffle" :aria-label="t('labs.random')" @click="reset" />
      <div class="lab-slider">
        <span>n = {{ n }}</span>
        <q-slider v-model="n" :min="8" :max="80" :step="4" color="secondary" @change="reset" />
      </div>
    </div>
    <div class="lab-readout">
      {{ t('labs.sorting.stats', { cmp: stats.cmp, sw: stats.sw }) }}
      <span v-if="done"> · ✅ {{ t('labs.sorting.done') }}</span>
      · <i>{{ t(`labs.sorting.${algo}O`) }}</i>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, useLoop, clear, COLORS, rng } from './stage'

const { t } = useI18n()
const ALGOS = ['bubble', 'insertion', 'merge', 'quick']
const algo = ref('insertion')
const n = ref(32)
const stats = reactive({ cmp: 0, sw: 0 })
const done = ref(false)
let arr = []
let hi = { a: -1, b: -1 }
let gen = null
let seed = 7
let acc = 0

// Each algorithm is a generator: it yields after every comparison so the animation can show it.
function * bubble (a) {
  for (let i = a.length - 1; i > 0; i--) {
    for (let j = 0; j < i; j++) {
      hi = { a: j, b: j + 1 }; stats.cmp++; yield
      if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; stats.sw++ }
    }
  }
}
function * insertion (a) {
  for (let i = 1; i < a.length; i++) {
    let j = i
    while (j > 0) {
      hi = { a: j - 1, b: j }; stats.cmp++; yield
      if (a[j - 1] <= a[j]) break
      ;[a[j - 1], a[j]] = [a[j], a[j - 1]]; stats.sw++; j--
    }
  }
}
function * merge (a, lo = 0, hiIdx = a.length) {
  if (hiIdx - lo < 2) return
  const mid = (lo + hiIdx) >> 1
  yield * merge(a, lo, mid)
  yield * merge(a, mid, hiIdx)
  const left = a.slice(lo, mid); const right = a.slice(mid, hiIdx)
  let i = 0; let j = 0; let k = lo
  while (i < left.length && j < right.length) {
    hi = { a: lo + i, b: mid + j }; stats.cmp++; yield
    a[k++] = left[i] <= right[j] ? left[i++] : right[j++]; stats.sw++
  }
  while (i < left.length) { a[k++] = left[i++]; stats.sw++ }
  while (j < right.length) { a[k++] = right[j++]; stats.sw++ }
}
function * quick (a, lo = 0, hiIdx = a.length - 1) {
  if (lo >= hiIdx) return
  const pivot = a[hiIdx]
  let i = lo
  for (let j = lo; j < hiIdx; j++) {
    hi = { a: j, b: hiIdx }; stats.cmp++; yield
    if (a[j] < pivot) { [a[i], a[j]] = [a[j], a[i]]; i++; stats.sw++ }
  }
  ;[a[i], a[hiIdx]] = [a[hiIdx], a[i]]; stats.sw++
  yield * quick(a, lo, i - 1)
  yield * quick(a, i + 1, hiIdx)
}
const GENS = { bubble, insertion, merge, quick }

const { canvas, redraw } = useCanvas({
  ratio: 0.45,
  maxH: 260,
  draw (ctx, w, h) {
    clear(ctx, w, h)
    const bw = w / arr.length
    const max = arr.length
    arr.forEach((v, i) => {
      const bh = (v / max) * (h - 16)
      ctx.fillStyle = done.value ? COLORS.green : i === hi.a || i === hi.b ? COLORS.yellow : COLORS.blue
      ctx.fillRect(i * bw + 1, h - bh, Math.max(1, bw - 2), bh)
    })
  }
})

function reset () {
  const r = rng(seed++)
  arr = Array.from({ length: n.value }, (_, i) => i + 1)
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]] }
  stats.cmp = 0; stats.sw = 0; done.value = false
  hi = { a: -1, b: -1 }
  gen = GENS[algo.value](arr)
  redraw()
}
function tick () {
  if (!gen) reset()
  const r = gen.next()
  if (r.done) { done.value = true; hi = { a: -1, b: -1 }; loop.stop() }
  redraw()
}
const loop = useLoop(canvas, (dt) => {
  // about 60 comparisons per second for small arrays, faster for big ones
  acc += dt * Math.max(30, n.value * 3)
  while (acc >= 1 && !done.value) { acc--; tick() }
}, { autostart: false })
function toggle () {
  if (done.value) reset()
  if (loop.running.value) loop.stop()
  else loop.start()
}
reset()
</script>

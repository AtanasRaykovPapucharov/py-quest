<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" /></div>
    <div class="lab-controls">
      <q-btn round unelevated color="secondary" text-color="dark" :icon="loop.running.value ? 'pause' : 'play_arrow'" :aria-label="t('labs.play')" @click="loop.running.value ? loop.stop() : loop.start()" />
      <q-btn round flat color="grey-4" icon="restart_alt" :aria-label="t('labs.reset')" @click="reset" />
      <div class="lab-slider">
        <span>p = {{ p.toFixed(2) }}</span>
        <q-slider v-model="p" :min="0.1" :max="0.9" :step="0.05" color="secondary" @change="reset" />
      </div>
    </div>
    <div class="lab-readout">{{ t('labs.galton.count', { n: total }) }} · {{ t('labs.galton.note', { rows: ROWS }) }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, useLoop, clear, COLORS, rng } from './stage'

const { t } = useI18n()
const ROWS = 12
const p = ref(0.5)
const total = ref(0)
let bins = new Array(ROWS + 1).fill(0)
let balls = [] // { row, pos, t }
let spawn = 0
const rand = rng(42)

function binom (k) {
  let c = 1
  for (let i = 0; i < k; i++) c = (c * (ROWS - i)) / (i + 1)
  return c * p.value ** k * (1 - p.value) ** (ROWS - k)
}

const { canvas, redraw } = useCanvas({
  ratio: 0.72,
  maxH: 420,
  draw (ctx, w, h) {
    clear(ctx, w, h)
    const top = 18
    const pegH = h * 0.5
    const gap = Math.min(w / (ROWS + 3), pegH / ROWS)
    const cx = w / 2
    const px = (row, pos) => cx + (pos - row / 2) * gap
    const py = (row) => top + row * gap
    ctx.fillStyle = 'rgba(255,255,255,0.35)'
    for (let r = 0; r < ROWS; r++) for (let i = 0; i <= r; i++) { ctx.beginPath(); ctx.arc(px(r, i), py(r) + gap * 0.6, 2.2, 0, 7); ctx.fill() }
    // histogram + binomial curve
    const binTop = py(ROWS) + 6
    const maxH = h - binTop - 4
    const peak = Math.max(1, ...bins)
    for (let k = 0; k <= ROWS; k++) {
      const bh = (bins[k] / peak) * maxH
      ctx.fillStyle = COLORS.blue
      ctx.fillRect(px(ROWS, k) - gap * 0.42, h - 4 - bh, gap * 0.84, bh)
    }
    if (total.value > 30) {
      ctx.strokeStyle = COLORS.yellow; ctx.lineWidth = 2; ctx.beginPath()
      for (let k = 0; k <= ROWS; k++) {
        // expected count in bin k = C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ · balls, on the same scale as the bars
        const y = h - 4 - Math.min(maxH * 1.1, ((binom(k) * total.value) / peak) * maxH)
        k ? ctx.lineTo(px(ROWS, k), y) : ctx.moveTo(px(ROWS, k), y)
      }
      ctx.stroke()
    }
    ctx.fillStyle = COLORS.yellow
    balls.forEach((b) => {
      const r0 = Math.floor(b.row)
      const f = b.row - r0
      const x = px(r0, b.pos) * (1 - f) + px(r0 + 1, b.pos + (b.next ? 1 : 0)) * f
      ctx.beginPath(); ctx.arc(x, py(b.row) + gap * 0.3, 4, 0, 7); ctx.fill()
    })
  }
})

function reset () {
  bins = new Array(ROWS + 1).fill(0); balls = []; total.value = 0
  redraw()
}
const loop = useLoop(canvas, (dt) => {
  spawn += dt
  while (spawn > 0.06) { spawn -= 0.06; balls.push({ row: 0, pos: 0, next: rand() < p.value }) }
  for (const b of balls) {
    const before = Math.floor(b.row)
    b.row += dt * 9
    if (Math.floor(b.row) > before) { b.pos += b.next ? 1 : 0; b.next = rand() < p.value }
  }
  balls = balls.filter((b) => {
    if (b.row < ROWS) return true
    bins[Math.min(ROWS, b.pos)]++; total.value++
    return false
  })
  if (total.value > 3000) reset()
  redraw()
})
</script>

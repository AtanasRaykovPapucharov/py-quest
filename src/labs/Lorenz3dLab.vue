<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" class="grab" /></div>
    <div class="lab-controls">
      <q-btn round unelevated color="secondary" text-color="dark" :icon="loop.running.value ? 'pause' : 'play_arrow'" :aria-label="t('labs.play')" @click="loop.running.value ? loop.stop() : loop.start()" />
      <q-btn round flat color="grey-4" icon="restart_alt" :aria-label="t('labs.reset')" @click="reset" />
      <div class="lab-slider">
        <span>ρ = {{ rho }}</span>
        <q-slider v-model="rho" :min="10" :max="40" color="secondary" @change="reset" />
      </div>
    </div>
    <div class="lab-readout">
      {{ t('labs.lorenz3d.read', { d: dist.toExponential(1), t: time.toFixed(1) }) }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, useLoop, useOrbitDrag, makeCamera, clear, COLORS, reducedMotion } from './stage'

const { t } = useI18n()
const rho = ref(28)
const dist = ref(1e-6)
const time = ref(0)
const cam = makeCamera()
cam.pitch = 0.25
cam.scale = 1.05
let A = []
let B = []
let a = [1, 1, 1]
let b = [1, 1, 1.000001] // a difference in the 6th decimal place
const MAX = 1400

function deriv ([x, y, z]) {
  return [10 * (y - x), x * (rho.value - z) - y, x * y - (8 / 3) * z]
}
function rk4 (s, h) {
  const k1 = deriv(s)
  const k2 = deriv(s.map((v, i) => v + (h / 2) * k1[i]))
  const k3 = deriv(s.map((v, i) => v + (h / 2) * k2[i]))
  const k4 = deriv(s.map((v, i) => v + h * k3[i]))
  return s.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]))
}
const P = ([x, y, z], w, h) => cam.project(x / 22, (z - 25) / 22, y / 22, w, h)

const { canvas, redraw } = useCanvas({
  ratio: 0.72,
  maxH: 430,
  draw (ctx, w, h) {
    clear(ctx, w, h)
    const line = (pts, color) => {
      ctx.strokeStyle = color; ctx.lineWidth = 1.4; ctx.beginPath()
      pts.forEach((p, i) => { const q = P(p, w, h); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y) })
      ctx.stroke()
    }
    line(A, 'rgba(79,195,247,0.85)')
    line(B, 'rgba(255,212,59,0.85)')
    const qa = P(a, w, h); const qb = P(b, w, h)
    ctx.fillStyle = COLORS.cyan; ctx.beginPath(); ctx.arc(qa.x, qa.y, 5, 0, 7); ctx.fill()
    ctx.fillStyle = COLORS.yellow; ctx.beginPath(); ctx.arc(qb.x, qb.y, 5, 0, 7); ctx.fill()
  }
})

function reset () {
  a = [1, 1, 1]; b = [1, 1, 1.000001]; A = []; B = []; time.value = 0; dist.value = 1e-6
  redraw()
}
const dragging = useOrbitDrag(canvas, cam, () => redraw())
const loop = useLoop(canvas, (dt) => {
  if (!dragging.value && !reducedMotion) cam.yaw += dt * 0.2
  for (let i = 0; i < 6; i++) {
    a = rk4(a, 0.006); b = rk4(b, 0.006)
    A.push(a); B.push(b)
  }
  time.value += 0.036
  if (A.length > MAX) { A.splice(0, A.length - MAX); B.splice(0, B.length - MAX) }
  dist.value = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
  redraw()
})
</script>

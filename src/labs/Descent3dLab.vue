<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" class="grab" /></div>
    <div class="lab-controls">
      <q-btn-toggle
        v-model="surf" no-caps rounded unelevated dense toggle-color="secondary" toggle-text-color="dark" color="grey-9"
        :options="Object.keys(SURF).map((k) => ({ label: t(`labs.descent3d.${k}`), value: k }))" @update:model-value="drop()"
      />
      <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon="sports_baseball" :label="t('labs.descent3d.drop')" @click="drop()" />
    </div>
    <div class="lab-controls">
      <div class="lab-slider wide">
        <span>α = {{ lr.toFixed(2) }}</span>
        <q-slider v-model="lr" :min="0.02" :max="1.2" :step="0.02" color="secondary" @change="drop(start)" />
      </div>
    </div>
    <div class="lab-readout">
      {{ t('labs.descent3d.read', { steps: path.length - 1, f: fval.toFixed(4) }) }}
      <span v-if="diverged" class="text-negative"> · {{ t('labs.descent3d.diverged') }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, useLoop, useOrbitDrag, makeCamera, clear, COLORS, reducedMotion } from './stage'

const { t } = useI18n()
const SURF = {
  bowl: (x, y) => 0.25 * x * x + 0.9 * y * y,
  valleys: (x, y) => 0.55 * Math.sin(1.7 * x) * Math.cos(1.7 * y) + 0.12 * (x * x + y * y)
}
const surf = ref('valleys')
const lr = ref(0.3)
const fval = ref(0)
const diverged = ref(false)
const path = ref([])
let start = [1.6, 1.4]
let acc = 0
const cam = makeCamera()
const f = (x, y) => SURF[surf.value](x, y)
const grad = (x, y) => {
  const e = 1e-4
  return [(f(x + e, y) - f(x - e, y)) / (2 * e), (f(x, y + e) - f(x, y - e)) / (2 * e)]
}
const P = (x, y, w, h) => cam.project(x / 2, f(x, y) * 0.9 - 0.3, y / 2, w, h)
const heat = (z) => {
  const tt = Math.max(0, Math.min(1, (z + 0.6) / 1.8))
  return `hsl(${220 - tt * 180}, 80%, ${45 + tt * 15}%)`
}

const { canvas, redraw } = useCanvas({
  ratio: 0.7,
  maxH: 430,
  draw (ctx, w, h) {
    clear(ctx, w, h)
    const N = 26
    ctx.lineWidth = 1
    for (let dir = 0; dir < 2; dir++) {
      for (let i = 0; i <= N; i++) {
        const a = -2 + (4 * i) / N
        let prev = null
        for (let j = 0; j <= N; j++) {
          const b = -2 + (4 * j) / N
          const [x, y] = dir ? [a, b] : [b, a]
          const p = P(x, y, w, h)
          if (prev) {
            ctx.strokeStyle = heat(f(x, y)); ctx.globalAlpha = 0.75
            ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(p.x, p.y); ctx.stroke()
          }
          prev = p
        }
      }
    }
    ctx.globalAlpha = 1
    // the path of the ball
    const pts = path.value.map(([x, y]) => P(x, y, w, h))
    ctx.strokeStyle = COLORS.yellow; ctx.lineWidth = 2.5; ctx.beginPath()
    pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y - 3) : ctx.moveTo(p.x, p.y - 3)))
    ctx.stroke()
    const last = pts[pts.length - 1]
    if (last) {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(last.x, last.y - 6, 7, 0, 7); ctx.fill()
      ctx.fillStyle = COLORS.red; ctx.beginPath(); ctx.arc(last.x, last.y - 6, 4.5, 0, 7); ctx.fill()
    }
  }
})

function drop (from) {
  start = from || [(Math.random() * 3.6) - 1.8, (Math.random() * 3.6) - 1.8]
  path.value = [start.slice()]
  diverged.value = false
  fval.value = f(...start)
  redraw()
}
function stepDescent () {
  const [x, y] = path.value[path.value.length - 1]
  const [gx, gy] = grad(x, y)
  if (Math.hypot(gx, gy) < 1e-4 || path.value.length > 200 || diverged.value) return
  const nx = x - lr.value * gx
  const ny = y - lr.value * gy
  if (Math.abs(nx) > 2.2 || Math.abs(ny) > 2.2 || !isFinite(nx)) { diverged.value = true; return }
  path.value = [...path.value, [nx, ny]]
  fval.value = f(nx, ny)
}
const dragging = useOrbitDrag(canvas, cam, () => redraw())
useLoop(canvas, (dt) => {
  if (!dragging.value && !reducedMotion) cam.yaw += dt * 0.25
  acc += dt
  if (acc > 0.12) { acc = 0; stepDescent() }
  redraw()
})
drop([1.6, 1.4])
</script>

<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" class="grab" /></div>
    <div class="lab-controls">
      <q-btn flat rounded no-caps color="grey-4" icon="trip_origin" :label="t('labs.orbit.circle')" @click="setV(2 * Math.PI)" />
      <q-btn flat rounded no-caps color="grey-4" icon="logout" :label="t('labs.orbit.escape')" @click="setV(2 * Math.PI * Math.SQRT2 * 1.01)" />
      <q-btn flat rounded no-caps color="grey-4" icon="restart_alt" :label="t('labs.reset')" @click="setV(5)" />
    </div>
    <div class="lab-readout">
      v₀ = <b>{{ v0.toFixed(2) }}</b> AU/{{ t('labs.orbit.year') }} ·
      E = <b>{{ energy.toFixed(2) }}</b> → <b :class="energy < 0 ? 'text-positive' : 'text-negative'">{{ energy < 0 ? t('labs.orbit.bound') : t('labs.orbit.free') }}</b>
      <span v-if="period"> · T ≈ {{ period.toFixed(2) }} {{ t('labs.orbit.years') }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, useLoop, usePointer, clear, arrow, dot, COLORS } from './stage'

const { t } = useI18n()
const GM = 4 * Math.PI * Math.PI // AU³/year²: Earth's orbit has v = 2π AU/year
const v0 = ref(5)
const energy = computed(() => v0.value ** 2 / 2 - GM / 1)
// Kepler's third law: T² = a³ with a from the energy (vis-viva)
const period = computed(() => (energy.value < 0 ? Math.pow(-GM / (2 * energy.value), 1.5) : 0))
let s = null
let trail = []
let aim = false
let scale = 1
let tip = null // pixel position of the arrow tip
let toV = null // pixel y → launch speed

function reset () {
  s = { x: 1, y: 0, vx: 0, vy: v0.value }
  trail = []
}
function setV (v) { v0.value = v; reset() }
const acc = (x, y) => { const r3 = Math.pow(x * x + y * y, 1.5); return [-GM * x / r3, -GM * y / r3] }

const { canvas, redraw } = useCanvas({
  ratio: 0.7,
  maxH: 420,
  draw (ctx, w, h) {
    clear(ctx, w, h)
    scale = Math.min(w, h) / 6
    const cx = w * 0.4; const cy = h / 2
    const X = (x) => cx + x * scale; const Y = (y) => cy - y * scale
    // star glow
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 26)
    g.addColorStop(0, '#fff6c2'); g.addColorStop(0.4, COLORS.yellow); g.addColorStop(1, 'rgba(255,212,59,0)')
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 26, 0, 7); ctx.fill()
    ctx.strokeStyle = 'rgba(79,195,247,0.8)'; ctx.lineWidth = 1.6; ctx.beginPath()
    trail.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))))
    ctx.stroke()
    // velocity arrow at the start point (drag its tip)
    const k = 0.12
    arrow(ctx, X(1), Y(0), X(1), Y(v0.value * k), COLORS.green, 2.5)
    dot(ctx, X(1), Y(v0.value * k), 8, COLORS.green, '#fff')
    if (s) dot(ctx, X(s.x), Y(s.y), 6, COLORS.cyan, '#fff')
    toV = (py) => (cy - py) / scale / k
    tip = [X(1), Y(v0.value * k)]
  }
})

useLoop(canvas, (dt) => {
  if (!s) reset()
  // velocity Verlet: energy-conserving, so orbits close on themselves
  const steps = 40; const h = (dt * 0.6) / steps
  for (let i = 0; i < steps; i++) {
    let [ax, ay] = acc(s.x, s.y)
    s.vx += ax * h / 2; s.vy += ay * h / 2
    s.x += s.vx * h; s.y += s.vy * h
    ;[ax, ay] = acc(s.x, s.y)
    s.vx += ax * h / 2; s.vy += ay * h / 2
  }
  trail.push([s.x, s.y])
  if (trail.length > 900) trail.shift()
  if (Math.hypot(s.x, s.y) > 12 || Math.hypot(s.x, s.y) < 0.04) reset()
  redraw()
})

usePointer(canvas, {
  down: ({ x, y }) => {
    aim = !!tip && Math.hypot(tip[0] - x, tip[1] - y) < 44
    if (!aim) return false
  },
  move: ({ y }) => { v0.value = Math.max(1, Math.min(12, toV(y))); reset() },
  up: () => { aim = false }
})
</script>

<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" class="grab" /></div>
    <div class="lab-controls">
      <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon="rocket_launch" :label="t('labs.projectile.fire')" @click="fire" />
      <q-toggle v-model="drag" color="secondary" :label="t('labs.projectile.air')" @update:model-value="redraw" />
      <q-btn flat rounded no-caps color="grey-4" icon="delete_sweep" :label="t('labs.clear')" @click="trails = []; redraw()" />
    </div>
    <div class="lab-readout">
      {{ t('labs.projectile.read', { v: speed.toFixed(1), a: angleDeg.toFixed(0) }) }}
      <span v-if="lastRange !== null"> · {{ t('labs.projectile.range', { r: lastRange.toFixed(1) }) }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, useLoop, usePointer, makeView, clear, drawAxes, arrow, dot, COLORS } from './stage'

const { t } = useI18n()
const G = 9.81
const vel = ref([14, 12]) // launch velocity (m/s), set by dragging the arrow
const drag = ref(false)
const speed = computed(() => Math.hypot(...vel.value))
const angleDeg = computed(() => (Math.atan2(vel.value[1], vel.value[0]) * 180) / Math.PI)
const lastRange = ref(null)
let trails = []
let ball = null
let view = null
let grabbing = false
const K = 0.08 // quadratic air drag per unit mass

const { canvas, redraw } = useCanvas({
  ratio: 0.55,
  maxH: 360,
  draw (ctx, w, h) {
    view = makeView(-2, 42, -2, 24, w, h, 26)
    const v = view
    clear(ctx, w, h)
    drawAxes(ctx, v, { xStep: 5, yStep: 5 })
    trails.forEach((tr, i) => {
      ctx.strokeStyle = i === trails.length - 1 ? COLORS.yellow : 'rgba(255,212,59,0.3)'
      ctx.lineWidth = 2; ctx.beginPath()
      tr.forEach(([x, y], j) => (j ? ctx.lineTo(v.X(x), v.Y(y)) : ctx.moveTo(v.X(x), v.Y(y))))
      ctx.stroke()
    })
    // launch arrow (drag its tip)
    const s = 0.9
    arrow(ctx, v.X(0), v.Y(0), v.X(vel.value[0] * s), v.Y(vel.value[1] * s), COLORS.green, 3)
    dot(ctx, v.X(vel.value[0] * s), v.Y(vel.value[1] * s), 8, COLORS.green, '#fff')
    if (ball) dot(ctx, v.X(ball.x), v.Y(ball.y), 7, COLORS.red, '#fff')
  }
})

function fire () {
  ball = { x: 0, y: 0, vx: vel.value[0], vy: vel.value[1] }
  trails.push([[0, 0]])
  if (trails.length > 6) trails.shift()
  loop.start()
}
const loop = useLoop(canvas, (dt) => {
  if (!ball) { loop.stop(); return }
  // small RK-free substeps (semi-implicit Euler) are plenty for a picture
  for (let i = 0; i < 4; i++) {
    const h = dt / 4
    const sp = Math.hypot(ball.vx, ball.vy)
    const ax = drag.value ? -K * sp * ball.vx : 0
    const ay = -G - (drag.value ? K * sp * ball.vy : 0)
    ball.vx += ax * h; ball.vy += ay * h
    ball.x += ball.vx * h; ball.y += ball.vy * h
  }
  trails[trails.length - 1].push([ball.x, Math.max(0, ball.y)])
  if (ball.y < 0 || ball.x > 60) { lastRange.value = ball.x; ball = null }
  redraw()
}, { autostart: false })

usePointer(canvas, {
  down: ({ x, y }) => {
    if (!view) return false
    const tipX = view.X(vel.value[0] * 0.9); const tipY = view.Y(vel.value[1] * 0.9)
    grabbing = Math.hypot(tipX - x, tipY - y) < 44
    if (!grabbing) return false
  },
  move: ({ x, y }) => {
    const vx = Math.max(0.5, Math.min(30, view.ix(x) / 0.9))
    const vy = Math.max(0, Math.min(25, view.iy(y) / 0.9))
    vel.value = [vx, vy]; redraw()
  },
  up: () => { if (grabbing) fire(); grabbing = false }
})
</script>

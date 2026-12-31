<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" class="grab" /></div>
    <div class="lab-controls">
      <q-btn v-for="(m, k) in PRESETS" :key="k" flat rounded dense no-caps color="grey-4" :label="t(`labs.matrix2d.${k}`)" @click="set(m)" />
    </div>
    <div class="lab-readout matrix-read">
      <span class="mat">[ <b style="color: #4b8bbe">{{ f(M[0]) }}</b> <b style="color: #ff5c7a">{{ f(M[1]) }}</b> ; <b style="color: #4b8bbe">{{ f(M[2]) }}</b> <b style="color: #ff5c7a">{{ f(M[3]) }}</b> ]</span>
      · det = <b :class="det < 0 ? 'text-negative' : ''">{{ det.toFixed(2) }}</b>
      · {{ t('labs.matrix2d.det') }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, usePointer, makeView, clear, arrow, dot, COLORS } from './stage'

const { t } = useI18n()
// M = [a b; c d]; the columns are where î = (1,0) and ĵ = (0,1) land
const M = ref([1, 0.5, 0, 1])
const PRESETS = { identity: [1, 0, 0, 1], rotate: [0, -1, 1, 0], shear: [1, 1, 0, 1], scale: [2, 0, 0, 0.5], flip: [-1, 0, 0, 1], squash: [1, 2, 0.5, 1] }
const det = computed(() => M.value[0] * M.value[3] - M.value[1] * M.value[2])
const f = (v) => (Math.round(v * 100) / 100).toFixed(2)
let view = null
let dragging = null

const { canvas, redraw } = useCanvas({
  ratio: 0.7,
  maxH: 420,
  draw (ctx, w, h) {
    const xr = (3.2 * w) / h // same scale on both axes
    view = makeView(-xr, xr, -3.2, 3.2, w, h, 10)
    const v = view
    const [a, b, c, d] = M.value
    const T = (x, y) => [a * x + b * y, c * x + d * y]
    clear(ctx, w, h)
    // original grid (faint) and transformed grid
    ctx.lineWidth = 1
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'
    ctx.beginPath()
    for (let i = -8; i <= 8; i++) { ctx.moveTo(v.X(i), v.Y(-8)); ctx.lineTo(v.X(i), v.Y(8)); ctx.moveTo(v.X(-8), v.Y(i)); ctx.lineTo(v.X(8), v.Y(i)) }
    ctx.stroke()
    ctx.strokeStyle = 'rgba(79,195,247,0.35)'
    ctx.beginPath()
    for (let i = -8; i <= 8; i++) {
      let p = T(i, -8); ctx.moveTo(v.X(p[0]), v.Y(p[1])); p = T(i, 8); ctx.lineTo(v.X(p[0]), v.Y(p[1]))
      p = T(-8, i); ctx.moveTo(v.X(p[0]), v.Y(p[1])); p = T(8, i); ctx.lineTo(v.X(p[0]), v.Y(p[1]))
    }
    ctx.stroke()
    // unit square → parallelogram (its area is |det|)
    const sq = [T(0, 0), T(1, 0), T(1, 1), T(0, 1)]
    ctx.fillStyle = det.value < 0 ? 'rgba(255,92,122,0.25)' : 'rgba(255,212,59,0.25)'
    ctx.beginPath(); sq.forEach((p, i) => (i ? ctx.lineTo(v.X(p[0]), v.Y(p[1])) : ctx.moveTo(v.X(p[0]), v.Y(p[1])))); ctx.closePath(); ctx.fill()
    arrow(ctx, v.X(0), v.Y(0), v.X(a), v.Y(c), COLORS.blue, 3.5)
    arrow(ctx, v.X(0), v.Y(0), v.X(b), v.Y(d), COLORS.red, 3.5)
    dot(ctx, v.X(a), v.Y(c), 8, COLORS.blue, '#fff')
    dot(ctx, v.X(b), v.Y(d), 8, COLORS.red, '#fff')
    ctx.fillStyle = COLORS.text; ctx.font = 'bold 14px system-ui'
    ctx.fillText('î', v.X(a) + 10, v.Y(c) - 10); ctx.fillText('ĵ', v.X(b) + 10, v.Y(d) - 10)
  }
})

function set (m) { M.value = m.slice(); redraw() }
const snap = (x) => Math.round(x * 4) / 4
// drag the tips of î (blue) and ĵ (red)
usePointer(canvas, {
  down: ({ x, y }) => {
    if (!view) return false
    const [a, b, c, d] = M.value
    const di = Math.hypot(view.X(a) - x, view.Y(c) - y)
    const dj = Math.hypot(view.X(b) - x, view.Y(d) - y)
    if (Math.min(di, dj) > 40) return false
    dragging = di <= dj ? 'i' : 'j'
  },
  move: ({ x, y }) => {
    const nx = snap(view.ix(x)); const ny = snap(view.iy(y))
    const m = M.value.slice()
    if (dragging === 'i') { m[0] = nx; m[2] = ny } else { m[1] = nx; m[3] = ny }
    M.value = m; redraw()
  },
  up: () => { dragging = null }
})
</script>

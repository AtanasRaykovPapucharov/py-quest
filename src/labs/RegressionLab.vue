<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" class="grab" /></div>
    <div class="lab-controls">
      <q-btn flat rounded no-caps color="grey-4" icon="casino" :label="t('labs.random')" @click="randomize" />
      <q-toggle v-model="showRes" color="secondary" :label="t('labs.regression.residuals')" @update:model-value="redraw" />
      <q-btn flat rounded no-caps color="grey-4" icon="delete_sweep" :label="t('labs.clear')" @click="pts = []; redraw()" />
    </div>
    <div class="lab-readout">
      <template v-if="fit">
        ŷ = <b>{{ fit.a.toFixed(2) }}</b>·x {{ fit.b >= 0 ? '+' : '−' }} <b>{{ Math.abs(fit.b).toFixed(2) }}</b> ·
        r = <b>{{ fit.r.toFixed(3) }}</b> · R² = <b>{{ (fit.r * fit.r).toFixed(3) }}</b> · n = {{ pts.length }}
      </template>
      <template v-else>{{ t('labs.regression.need') }}</template>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, usePointer, makeView, clear, drawAxes, dot, COLORS, rng, gauss } from './stage'

const { t } = useI18n()
const pts = ref([])
const showRes = ref(true)
let view = null
let dragIdx = -1
let seed = 3

// least squares: a = cov(x,y)/var(x), b = ȳ − a·x̄
const fit = computed(() => {
  const n = pts.value.length
  if (n < 2) return null
  const mx = pts.value.reduce((s, p) => s + p[0], 0) / n
  const my = pts.value.reduce((s, p) => s + p[1], 0) / n
  let sxy = 0; let sxx = 0; let syy = 0
  for (const [x, y] of pts.value) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2 }
  if (sxx < 1e-9) return null
  const a = sxy / sxx
  return { a, b: my - a * mx, r: syy > 1e-12 ? sxy / Math.sqrt(sxx * syy) : 0 }
})

const { canvas, redraw } = useCanvas({
  ratio: 0.62,
  draw (ctx, w, h) {
    view = makeView(0, 10, 0, 10, w, h)
    const v = view
    clear(ctx, w, h)
    drawAxes(ctx, v, { xStep: 2, yStep: 2 })
    const F = fit.value
    if (F) {
      if (showRes.value) {
        ctx.strokeStyle = 'rgba(255,92,122,0.7)'; ctx.lineWidth = 1.5
        for (const [x, y] of pts.value) { ctx.beginPath(); ctx.moveTo(v.X(x), v.Y(y)); ctx.lineTo(v.X(x), v.Y(F.a * x + F.b)); ctx.stroke() }
      }
      ctx.strokeStyle = COLORS.yellow; ctx.lineWidth = 3; ctx.beginPath()
      ctx.moveTo(v.X(0), v.Y(F.b)); ctx.lineTo(v.X(10), v.Y(F.a * 10 + F.b)); ctx.stroke()
    }
    pts.value.forEach(([x, y], i) => dot(ctx, v.X(x), v.Y(y), i === dragIdx ? 9 : 7, COLORS.blue, '#fff'))
  }
})

function randomize () {
  const r = rng(seed++)
  const slope = 0.3 + r() * 0.8
  pts.value = Array.from({ length: 12 }, () => {
    const x = 0.5 + r() * 9
    return [x, Math.max(0.2, Math.min(9.8, 1 + slope * x + gauss(r) * 1.1))]
  })
  redraw()
}

// drag a point to move it; tap on empty space to add one
usePointer(canvas, {
  down: ({ x, y }) => {
    if (!view) return false
    dragIdx = pts.value.findIndex(([px, py]) => Math.hypot(view.X(px) - x, view.Y(py) - y) < 22)
    if (dragIdx < 0) {
      pts.value = [...pts.value, [Math.max(0, Math.min(10, view.ix(x))), Math.max(0, Math.min(10, view.iy(y)))]]
      dragIdx = pts.value.length - 1
    }
    redraw()
  },
  move: ({ x, y }) => {
    if (dragIdx < 0) return
    const next = pts.value.slice()
    next[dragIdx] = [Math.max(0, Math.min(10, view.ix(x))), Math.max(0, Math.min(10, view.iy(y)))]
    pts.value = next; redraw()
  },
  up: () => { dragIdx = -1; redraw() }
})
randomize()
</script>

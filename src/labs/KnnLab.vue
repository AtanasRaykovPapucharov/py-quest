<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" class="grab" /></div>
    <div class="lab-controls">
      <div class="lab-slider">
        <span>k = {{ k }}</span>
        <q-slider v-model="k" :min="1" :max="15" :step="2" color="secondary" @update:model-value="redraw" />
      </div>
      <q-toggle v-model="map" color="secondary" :label="t('labs.knn.map')" @update:model-value="redraw" />
      <q-btn flat round color="grey-4" icon="casino" :aria-label="t('labs.random')" @click="newData" />
    </div>
    <div class="lab-readout">
      {{ t('labs.knn.vote') }}: <b style="color: #4fc3f7">● {{ votes[0] }}</b> · <b style="color: #ff5c7a">● {{ votes[1] }}</b>
      → <b :style="{ color: votes[0] >= votes[1] ? '#4fc3f7' : '#ff5c7a' }">{{ votes[0] >= votes[1] ? t('labs.knn.blue') : t('labs.knn.red') }}</b>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, usePointer, makeView, clear, dot, COLORS, rng, gauss } from './stage'

const { t } = useI18n()
const k = ref(5)
const map = ref(true)
const votes = ref([0, 0])
let q = [5, 5] // the query point (drag it)
let data = []
let view = null
let seed = 5

function classify (p, kk) {
  const near = data.map((d) => [Math.hypot(d[0] - p[0], d[1] - p[1]), d]).sort((a, b) => a[0] - b[0]).slice(0, kk)
  const v = [0, 0]
  near.forEach(([, d]) => v[d[2]]++)
  return { v, near }
}
function newData () {
  const r = rng(seed++)
  data = []
  for (let i = 0; i < 26; i++) data.push([3 + gauss(r) * 1.4, 6 + gauss(r) * 1.4, 0])
  for (let i = 0; i < 26; i++) data.push([7 + gauss(r) * 1.4, 4 + gauss(r) * 1.4, 1])
  redraw()
}

const { canvas, redraw } = useCanvas({
  ratio: 0.62,
  draw (ctx, w, h) {
    view = makeView(0, 10, 0, 10, w, h, 10)
    const v = view
    clear(ctx, w, h)
    if (map.value) {
      // decision map: colour every cell by the k-NN vote
      const cell = 12
      for (let px = 0; px < w; px += cell) {
        for (let py = 0; py < h; py += cell) {
          const { v: vv } = classify([v.ix(px + cell / 2), v.iy(py + cell / 2)], k.value)
          ctx.fillStyle = vv[0] >= vv[1] ? 'rgba(79,195,247,0.10)' : 'rgba(255,92,122,0.10)'
          ctx.fillRect(px, py, cell, cell)
        }
      }
    }
    const { v: vv, near } = classify(q, k.value)
    votes.value = vv
    const R = near.length ? near[near.length - 1][0] : 0
    ctx.strokeStyle = 'rgba(255,212,59,0.6)'; ctx.setLineDash([5, 5]); ctx.lineWidth = 1.5
    ctx.beginPath(); ctx.arc(v.X(q[0]), v.Y(q[1]), R * v.sx, 0, 7); ctx.stroke(); ctx.setLineDash([])
    near.forEach(([, d]) => { ctx.strokeStyle = 'rgba(255,212,59,0.5)'; ctx.beginPath(); ctx.moveTo(v.X(q[0]), v.Y(q[1])); ctx.lineTo(v.X(d[0]), v.Y(d[1])); ctx.stroke() })
    data.forEach((d) => dot(ctx, v.X(d[0]), v.Y(d[1]), 5, d[2] ? COLORS.red : COLORS.cyan, near.some((n) => n[1] === d) ? '#fff' : null))
    dot(ctx, v.X(q[0]), v.Y(q[1]), 10, COLORS.yellow, '#0b1020')
  }
})

usePointer(canvas, {
  down: ({ x, y }) => { if (!view) return false; q = [view.ix(x), view.iy(y)]; redraw() },
  move: ({ x, y }) => { q = [Math.max(0, Math.min(10, view.ix(x))), Math.max(0, Math.min(10, view.iy(y)))]; redraw() }
})
newData()
</script>

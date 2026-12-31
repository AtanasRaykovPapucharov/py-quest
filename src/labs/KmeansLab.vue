<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" class="grab" /></div>
    <div class="lab-controls">
      <q-btn round unelevated color="secondary" text-color="dark" icon="skip_next" :aria-label="t('labs.step')" @click="step" />
      <q-btn round flat color="grey-4" :icon="loop.running.value ? 'pause' : 'play_arrow'" :aria-label="t('labs.play')" @click="loop.running.value ? loop.stop() : loop.start()" />
      <q-btn round flat color="grey-4" icon="casino" :aria-label="t('labs.random')" @click="newData" />
      <div class="lab-slider">
        <span>k = {{ k }}</span>
        <q-slider v-model="k" :min="1" :max="6" color="secondary" @change="restart" />
      </div>
    </div>
    <div class="lab-readout">
      {{ t('labs.kmeans.read', { it: iter, inertia: inertia.toFixed(1) }) }}
      <b v-if="converged"> · ✅ {{ t('labs.kmeans.converged') }}</b>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, useLoop, usePointer, makeView, clear, dot, COLORS, rng, gauss } from './stage'

const { t } = useI18n()
const PAL = [COLORS.yellow, COLORS.cyan, COLORS.red, COLORS.green, COLORS.purple, COLORS.orange]
const k = ref(3)
const iter = ref(0)
const inertia = ref(0)
const converged = ref(false)
let pts = []
let labels = []
let cent = []
let view = null
let seed = 11
let acc = 0

const d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2
function assign () {
  const old = labels.join()
  labels = pts.map((p) => cent.reduce((best, c, j) => (d2(p, c) < d2(p, cent[best]) ? j : best), 0))
  inertia.value = pts.reduce((s, p, i) => s + d2(p, cent[labels[i]]), 0)
  return old !== labels.join()
}
function update () {
  cent = cent.map((c, j) => {
    const mine = pts.filter((_, i) => labels[i] === j)
    return mine.length ? [mine.reduce((s, p) => s + p[0], 0) / mine.length, mine.reduce((s, p) => s + p[1], 0) / mine.length] : c
  })
}
function restart () {
  const r = rng(seed)
  cent = Array.from({ length: k.value }, () => pts[Math.floor(r() * pts.length)].slice())
  iter.value = 0; converged.value = false
  assign(); redraw()
}
function step () {
  if (converged.value) { loop.stop(); return }
  update()
  const changed = assign()
  iter.value++
  if (!changed) { converged.value = true; loop.stop() }
  redraw()
}
function newData () {
  const r = rng(++seed)
  const blobs = Array.from({ length: 3 + Math.floor(r() * 2) }, () => [1.5 + r() * 7, 1.5 + r() * 7])
  pts = []
  blobs.forEach(([cx, cy]) => { for (let i = 0; i < 28; i++) pts.push([cx + gauss(r) * 0.8, cy + gauss(r) * 0.8]) })
  restart()
}

const { canvas, redraw } = useCanvas({
  ratio: 0.62,
  draw (ctx, w, h) {
    view = makeView(0, 10, 0, 10, w, h, 12)
    const v = view
    clear(ctx, w, h)
    pts.forEach((p, i) => {
      const c = cent[labels[i]]
      ctx.strokeStyle = 'rgba(255,255,255,0.06)'
      if (c) { ctx.beginPath(); ctx.moveTo(v.X(p[0]), v.Y(p[1])); ctx.lineTo(v.X(c[0]), v.Y(c[1])); ctx.stroke() }
      dot(ctx, v.X(p[0]), v.Y(p[1]), 4, PAL[labels[i] % PAL.length])
    })
    cent.forEach((c, j) => {
      ctx.save(); ctx.translate(v.X(c[0]), v.Y(c[1])); ctx.rotate(Math.PI / 4)
      ctx.fillStyle = PAL[j % PAL.length]; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2
      ctx.fillRect(-8, -8, 16, 16); ctx.strokeRect(-8, -8, 16, 16)
      ctx.restore()
    })
  }
})

const loop = useLoop(canvas, (dt) => { acc += dt; if (acc > 0.7) { acc = 0; step() } }, { autostart: false })
// tap to add a point
usePointer(canvas, {
  down: ({ x, y }) => {
    if (!view) return false
    pts.push([view.ix(x), view.iy(y)])
    converged.value = false
    assign(); redraw()
  }
})
newData()
</script>

<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" class="grab" /></div>
    <div class="lab-controls">
      <q-btn-toggle
        v-model="fname" no-caps rounded unelevated dense toggle-color="secondary" toggle-text-color="dark" color="grey-9"
        :options="Object.keys(FUNCS).map((k) => ({ label: k, value: k }))" @update:model-value="redraw"
      />
      <div class="lab-slider">
        <span>h = {{ h.toFixed(2) }}</span>
        <q-slider v-model="h" :min="0.01" :max="2" :step="0.01" color="secondary" @update:model-value="redraw" />
      </div>
    </div>
    <div class="lab-readout">
      x = <b>{{ x0.toFixed(2) }}</b> · f(x) = {{ f(x0).toFixed(3) }} ·
      <span style="color: #ffb74d">{{ t('labs.tangent.secant') }} = {{ secant.toFixed(4) }}</span> ·
      <span style="color: #3ddc97">f′(x) = {{ exact.toFixed(4) }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, usePointer, makeView, clear, drawAxes, dot, COLORS } from './stage'

const { t } = useI18n()
const FUNCS = {
  'x²': { f: (x) => x * x, d: (x) => 2 * x },
  'x³ − 3x': { f: (x) => x ** 3 - 3 * x, d: (x) => 3 * x * x - 3 },
  'sin x': { f: Math.sin, d: Math.cos },
  'eˣ': { f: Math.exp, d: Math.exp }
}
const fname = ref('x³ − 3x')
const x0 = ref(0.8)
const h = ref(0.8)
const f = (x) => FUNCS[fname.value].f(x)
const exact = computed(() => FUNCS[fname.value].d(x0.value))
const secant = computed(() => (f(x0.value + h.value) - f(x0.value)) / h.value)
let view = null

const { canvas, redraw } = useCanvas({
  ratio: 0.6,
  draw (ctx, w, hh) {
    view = makeView(-3, 3, -4, 4, w, hh)
    const v = view
    clear(ctx, w, hh)
    drawAxes(ctx, v)
    // the curve
    ctx.strokeStyle = COLORS.blue; ctx.lineWidth = 3; ctx.beginPath()
    for (let px = v.pad; px <= w - v.pad; px += 2) {
      const y = f(v.ix(px))
      const py = Math.max(-50, Math.min(hh + 50, v.Y(y)))
      px === v.pad ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
    }
    ctx.stroke()
    const line = (slope, color, dash) => {
      ctx.setLineDash(dash); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath()
      const y0 = f(x0.value)
      ctx.moveTo(v.X(-3), v.Y(y0 + slope * (-3 - x0.value)))
      ctx.lineTo(v.X(3), v.Y(y0 + slope * (3 - x0.value)))
      ctx.stroke(); ctx.setLineDash([])
    }
    line(secant.value, COLORS.orange, [6, 5])
    line(exact.value, COLORS.green, [])
    dot(ctx, v.X(x0.value + h.value), v.Y(f(x0.value + h.value)), 5, COLORS.orange)
    dot(ctx, v.X(x0.value), v.Y(f(x0.value)), 9, COLORS.yellow, '#0b1020')
  }
})

// drag the yellow point along the curve
usePointer(canvas, {
  down: ({ x }) => { if (view) { x0.value = Math.max(-2.9, Math.min(2.9, view.ix(x))); redraw() } },
  move: ({ x }) => { if (view) { x0.value = Math.max(-2.9, Math.min(2.9, view.ix(x))); redraw() } }
})
</script>

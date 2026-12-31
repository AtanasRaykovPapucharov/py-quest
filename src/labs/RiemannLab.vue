<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" /></div>
    <div class="lab-controls">
      <q-btn-toggle
        v-model="rule" no-caps rounded unelevated dense toggle-color="secondary" toggle-text-color="dark" color="grey-9"
        :options="RULES.map((r) => ({ label: t(`labs.riemann.${r}`), value: r }))" @update:model-value="redraw"
      />
      <div class="lab-slider">
        <span>n = {{ n }}</span>
        <q-slider v-model="n" :min="1" :max="60" color="secondary" @update:model-value="redraw" />
      </div>
    </div>
    <div class="lab-readout">
      ∫₀^π sin x dx ≈ <b>{{ approx.toFixed(5) }}</b> · {{ t('labs.riemann.exact') }} = 2 ·
      {{ t('labs.riemann.error') }} = <b :class="Math.abs(approx - 2) < 0.01 ? 'text-positive' : 'text-warning'">{{ (approx - 2).toExponential(2) }}</b>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, makeView, clear, drawAxes, COLORS } from './stage'

const { t } = useI18n()
const RULES = ['left', 'mid', 'right', 'trap']
const rule = ref('left')
const n = ref(6)
const A = 0
const B = Math.PI
const f = Math.sin
const approx = computed(() => {
  const dx = (B - A) / n.value
  let s = 0
  for (let i = 0; i < n.value; i++) {
    const a = A + i * dx
    s += rule.value === 'left' ? f(a) : rule.value === 'right' ? f(a + dx) : rule.value === 'mid' ? f(a + dx / 2) : (f(a) + f(a + dx)) / 2
  }
  return s * dx
})

const { canvas, redraw } = useCanvas({
  ratio: 0.5,
  maxH: 320,
  draw (ctx, w, h) {
    const v = makeView(-0.2, 3.4, -0.15, 1.15, w, h)
    clear(ctx, w, h)
    drawAxes(ctx, v, { xStep: 0.5, yStep: 0.5 })
    const dx = (B - A) / n.value
    ctx.fillStyle = 'rgba(255,212,59,0.28)'; ctx.strokeStyle = COLORS.yellow; ctx.lineWidth = 1
    for (let i = 0; i < n.value; i++) {
      const a = A + i * dx
      ctx.beginPath()
      if (rule.value === 'trap') {
        ctx.moveTo(v.X(a), v.Y(0)); ctx.lineTo(v.X(a), v.Y(f(a))); ctx.lineTo(v.X(a + dx), v.Y(f(a + dx))); ctx.lineTo(v.X(a + dx), v.Y(0))
      } else {
        const y = rule.value === 'left' ? f(a) : rule.value === 'right' ? f(a + dx) : f(a + dx / 2)
        ctx.rect(v.X(a), v.Y(y), v.X(a + dx) - v.X(a), v.Y(0) - v.Y(y))
      }
      ctx.closePath(); ctx.fill(); ctx.stroke()
    }
    ctx.strokeStyle = COLORS.blue; ctx.lineWidth = 3; ctx.beginPath()
    for (let i = 0; i <= 200; i++) { const x = A + (B - A) * i / 200; i ? ctx.lineTo(v.X(x), v.Y(f(x))) : ctx.moveTo(v.X(x), v.Y(f(x))) }
    ctx.stroke()
  }
})
</script>

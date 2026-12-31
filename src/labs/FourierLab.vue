<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" /></div>
    <div class="lab-controls">
      <q-btn-toggle
        v-model="wave" no-caps rounded unelevated dense toggle-color="secondary" toggle-text-color="dark" color="grey-9"
        :options="WAVES.map((k) => ({ label: t(`labs.fourier.${k}`), value: k }))" @update:model-value="trace = []"
      />
      <div class="lab-slider">
        <span>{{ t('labs.fourier.terms', { n: terms }) }}</span>
        <q-slider v-model="terms" :min="1" :max="30" color="secondary" @update:model-value="trace = []" />
      </div>
    </div>
    <div class="lab-readout">{{ t(`labs.fourier.${wave}Formula`) }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, useLoop, clear, COLORS } from './stage'

const { t } = useI18n()
const WAVES = ['square', 'saw', 'triangle']
const wave = ref('square')
const terms = ref(4)
let trace = []
let time = 0

// the k-th circle: [frequency n, amplitude] of the Fourier series of each wave
function harmonics () {
  const out = []
  for (let k = 0; k < terms.value; k++) {
    if (wave.value === 'square') { const n = 2 * k + 1; out.push([n, 4 / (Math.PI * n)]) }
    if (wave.value === 'saw') { const n = k + 1; out.push([n, (2 / (Math.PI * n)) * (n % 2 ? 1 : -1)]) }
    if (wave.value === 'triangle') { const n = 2 * k + 1; out.push([n, ((8 / (Math.PI * Math.PI * n * n)) * (k % 2 ? -1 : 1))]) }
  }
  return out
}

const { canvas, redraw } = useCanvas({
  ratio: 0.5,
  maxH: 320,
  draw (ctx, w, h) {
    clear(ctx, w, h)
    const R = Math.min(h * 0.3, w * 0.14)
    let x = w * 0.22; let y = h / 2
    ctx.lineWidth = 1
    // circles riding on circles (epicycles)
    for (const [n, amp] of harmonics()) {
      const r = R * Math.abs(amp) * (Math.PI / 4) * 1.15
      const ang = n * time + (amp < 0 ? Math.PI : 0)
      ctx.strokeStyle = 'rgba(255,255,255,0.16)'
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke()
      const nx = x + r * Math.cos(ang); const ny = y - r * Math.sin(ang)
      ctx.strokeStyle = COLORS.cyan; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke()
      x = nx; y = ny
    }
    const x0 = w * 0.48
    ctx.strokeStyle = 'rgba(255,212,59,0.5)'; ctx.setLineDash([4, 4])
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x0, trace[0] ?? y); ctx.stroke(); ctx.setLineDash([])
    ctx.fillStyle = COLORS.yellow; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 7); ctx.fill()
    ctx.strokeStyle = COLORS.yellow; ctx.lineWidth = 2.2; ctx.beginPath()
    trace.forEach((ty, i) => (i ? ctx.lineTo(x0 + i * 1.6, ty) : ctx.moveTo(x0, ty)))
    ctx.stroke()
    trace.unshift(y)
    if (trace.length > (w - x0) / 1.6) trace.pop()
  }
})

useLoop(canvas, (dt) => { time += dt * 1.6; redraw() })
</script>

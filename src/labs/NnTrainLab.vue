<template>
  <div>
    <div class="lab-stage nn-stage"><canvas ref="canvas" /></div>
    <div class="lab-controls">
      <q-btn-toggle
        v-model="task" no-caps rounded unelevated dense toggle-color="secondary" toggle-text-color="dark" color="grey-9"
        :options="TASKS.map((k) => ({ label: t(`labs.nn-train.${k}`), value: k }))" @update:model-value="restart"
      />
      <q-btn round unelevated color="secondary" text-color="dark" :icon="loop.running.value ? 'pause' : 'play_arrow'" :aria-label="t('labs.play')" @click="loop.running.value ? loop.stop() : loop.start()" />
      <q-btn round flat color="grey-4" icon="restart_alt" :aria-label="t('labs.reset')" @click="restart" />
    </div>
    <div class="lab-controls">
      <div class="lab-slider">
        <span>{{ t('labs.nn-train.hidden', { n: hidden }) }}</span>
        <q-slider v-model="hidden" :min="1" :max="8" color="secondary" @change="restart" />
      </div>
      <div class="lab-slider">
        <span>lr = {{ lr.toFixed(2) }}</span>
        <q-slider v-model="lr" :min="0.05" :max="2" :step="0.05" color="secondary" />
      </div>
    </div>
    <div class="lab-readout">{{ t('labs.nn-train.read', { e: epoch, loss: loss.toFixed(4), acc: (accuracy * 100).toFixed(0) }) }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, useLoop, clear, COLORS, rng } from './stage'

const { t } = useI18n()
const TASKS = ['xor', 'circle', 'spiral']
const task = ref('xor')
const hidden = ref(4)
const lr = ref(0.8)
const epoch = ref(0)
const loss = ref(0)
const accuracy = ref(0)
let data = []
let net = null
let history = []
const sig = (z) => 1 / (1 + Math.exp(-z))

function makeData () {
  const r = rng(9)
  const out = []
  if (task.value === 'xor') {
    for (let i = 0; i < 80; i++) { const x = r() * 2 - 1; const y = r() * 2 - 1; out.push([x, y, (x > 0) !== (y > 0) ? 1 : 0]) }
  } else if (task.value === 'circle') {
    for (let i = 0; i < 100; i++) { const x = r() * 2 - 1; const y = r() * 2 - 1; out.push([x, y, x * x + y * y < 0.4 ? 1 : 0]) }
  } else {
    for (let i = 0; i < 60; i++) {
      const tt = (i / 60) * 2.6 * Math.PI; const rr = 0.15 + (i / 60) * 0.8
      out.push([rr * Math.cos(tt), rr * Math.sin(tt), 0], [-rr * Math.cos(tt), -rr * Math.sin(tt), 1])
    }
  }
  return out
}
// a 2-H-1 network: tanh hidden units, a sigmoid output. Only x and y go in —
// the hidden layer has to discover the shape of the classes by itself.
function restart () {
  const r = rng(1)
  const H = hidden.value
  net = {
    W1: Array.from({ length: H }, () => [r() * 2 - 1, r() * 2 - 1]),
    b1: Array.from({ length: H }, () => r() * 2 - 1),
    W2: Array.from({ length: H }, () => r() * 2 - 1),
    b2: 0
  }
  data = makeData(); history = []; epoch.value = 0
  evaluate(); redraw()
}
function forward (x, y) {
  const h = net.W1.map((w, j) => Math.tanh(w[0] * x + w[1] * y + net.b1[j]))
  return { h, o: sig(h.reduce((s, v, j) => s + v * net.W2[j], net.b2)) }
}
function trainEpoch () {
  for (const [x, y, lbl] of data) {
    const { h, o } = forward(x, y)
    const dOut = o - lbl // cross-entropy + sigmoid
    for (let j = 0; j < h.length; j++) {
      const dH = dOut * net.W2[j] * (1 - h[j] * h[j])
      net.W2[j] -= lr.value * 0.1 * dOut * h[j]
      net.W1[j][0] -= lr.value * 0.1 * dH * x
      net.W1[j][1] -= lr.value * 0.1 * dH * y
      net.b1[j] -= lr.value * 0.1 * dH
    }
    net.b2 -= lr.value * 0.1 * dOut
  }
  epoch.value++
}
function evaluate () {
  let L = 0; let ok = 0
  for (const [x, y, lbl] of data) {
    const o = Math.min(1 - 1e-9, Math.max(1e-9, forward(x, y).o))
    L -= lbl * Math.log(o) + (1 - lbl) * Math.log(1 - o)
    ok += (o > 0.5) === (lbl === 1)
  }
  loss.value = L / data.length; accuracy.value = ok / data.length
  history.push(loss.value); if (history.length > 300) history.shift()
}

const { canvas, redraw } = useCanvas({
  ratio: 0.55,
  maxH: 340,
  draw (ctx, w, h) {
    clear(ctx, w, h)
    if (!net) return
    const S = Math.min(h - 16, w * 0.6)
    const ox = 8; const oy = (h - S) / 2
    const cell = Math.max(4, Math.round(S / 46))
    for (let px = 0; px < S; px += cell) {
      for (let py = 0; py < S; py += cell) {
        const o = forward((px / S) * 2 - 1, 1 - (py / S) * 2).o
        ctx.fillStyle = `rgba(${Math.round(79 + (255 - 79) * o)},${Math.round(195 - 103 * o)},${Math.round(247 - 125 * o)},0.55)`
        ctx.fillRect(ox + px, oy + py, cell, cell)
      }
    }
    data.forEach(([x, y, lbl]) => {
      ctx.beginPath(); ctx.arc(ox + ((x + 1) / 2) * S, oy + ((1 - y) / 2) * S, 3.5, 0, 7)
      ctx.fillStyle = lbl ? COLORS.red : COLORS.cyan; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.stroke()
    })
    // loss curve
    const gx = ox + S + 16; const gw = w - gx - 8
    if (gw > 60) {
      ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.strokeRect(gx, oy, gw, S)
      ctx.fillStyle = COLORS.dim; ctx.font = '11px system-ui'; ctx.fillText('loss', gx + 6, oy + 14)
      const max = Math.max(0.8, ...history)
      ctx.strokeStyle = COLORS.yellow; ctx.lineWidth = 2; ctx.beginPath()
      history.forEach((L, i) => { const x = gx + (i / 299) * gw; const y = oy + S - (L / max) * S; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y) })
      ctx.stroke()
    }
  }
})

const loop = useLoop(canvas, () => {
  if (epoch.value >= 3000) { loop.stop(); return }
  for (let i = 0; i < 5; i++) trainEpoch()
  evaluate(); redraw()
})
restart()
</script>

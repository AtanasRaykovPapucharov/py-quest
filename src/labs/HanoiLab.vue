<template>
  <div>
    <div class="lab-stage"><canvas ref="canvas" class="grab" /></div>
    <div class="lab-controls">
      <q-btn unelevated rounded no-caps color="secondary" text-color="dark" icon="auto_fix_high" :label="t('labs.hanoi.solve')" @click="solve" />
      <q-btn flat rounded no-caps color="grey-4" icon="restart_alt" :label="t('labs.reset')" @click="reset()" />
      <div class="lab-slider">
        <span>{{ t('labs.hanoi.disks', { n: disks }) }}</span>
        <q-slider v-model="disks" :min="3" :max="7" color="secondary" @change="reset()" />
      </div>
    </div>
    <div class="lab-readout">
      {{ t('labs.hanoi.moves', { m: moves, min: 2 ** disks - 1 }) }}
      <b v-if="won"> · 🎉 {{ t('labs.hanoi.won') }}</b>
      <span v-else-if="msg" class="text-negative"> · {{ msg }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCanvas, usePointer, clear, COLORS } from './stage'

const { t } = useI18n()
const disks = ref(4)
const moves = ref(0)
const won = ref(false)
const msg = ref('')
const PALETTE = [COLORS.yellow, COLORS.orange, COLORS.red, COLORS.purple, COLORS.blue, COLORS.cyan, COLORS.green]
let pegs = [[], [], []]
let drag = null // { disk, from, x, y }
let timer = 0

const geo = (w, h) => ({ base: h - 22, pegX: [w / 6, w / 2, (5 * w) / 6], dh: Math.min(26, (h - 70) / disks.value), maxW: w / 3 - 16 })
const diskW = (d, g) => 30 + ((g.maxW - 30) * d) / disks.value

const { canvas, size, redraw } = useCanvas({
  ratio: 0.5,
  maxH: 280,
  draw (ctx, w, h) {
    clear(ctx, w, h)
    const g = geo(w, h)
    ctx.fillStyle = 'rgba(255,255,255,0.12)'
    ctx.fillRect(10, g.base, w - 20, 8)
    g.pegX.forEach((x) => ctx.fillRect(x - 3, g.base - g.dh * (disks.value + 1), 6, g.dh * (disks.value + 1)))
    const drawDisk = (d, cx, cy) => {
      const dw = diskW(d, g)
      ctx.fillStyle = PALETTE[(d - 1) % PALETTE.length]
      ctx.beginPath()
      ctx.roundRect(cx - dw / 2, cy - g.dh + 2, dw, g.dh - 4, 8)
      ctx.fill()
    }
    pegs.forEach((peg, p) => peg.forEach((d, i) => drawDisk(d, g.pegX[p], g.base - i * g.dh)))
    if (drag) drawDisk(drag.disk, drag.x, drag.y + g.dh / 2)
  }
})

function reset (keepTimer = false) {
  if (!keepTimer) clearInterval(timer)
  pegs = [Array.from({ length: disks.value }, (_, i) => disks.value - i), [], []]
  moves.value = 0; won.value = false; msg.value = ''; drag = null
  redraw()
}
function pegAt (x) {
  const g = geo(size.w, size.h)
  let best = 0
  g.pegX.forEach((px, i) => { if (Math.abs(px - x) < Math.abs(g.pegX[best] - x)) best = i })
  return best
}
function move (from, to) {
  const d = pegs[from][pegs[from].length - 1]
  const top = pegs[to][pegs[to].length - 1]
  if (d === undefined || from === to) return false
  if (top !== undefined && top < d) { msg.value = t('labs.hanoi.illegal'); return false }
  pegs[from].pop(); pegs[to].push(d); moves.value++; msg.value = ''
  won.value = pegs[2].length === disks.value
  return true
}

// drag & drop: grab the top disk of a peg and drop it on another
usePointer(canvas, {
  down: ({ x, y }) => {
    clearInterval(timer)
    const from = pegAt(x)
    if (!pegs[from].length || won.value) return false
    drag = { disk: pegs[from][pegs[from].length - 1], from, x, y }
    pegs[from].pop()
    redraw()
  },
  move: ({ x, y }) => { if (drag) { drag.x = x; drag.y = y; redraw() } },
  up: ({ x }) => {
    if (!drag) return
    pegs[drag.from].push(drag.disk)
    move(drag.from, pegAt(x))
    drag = null
    redraw()
  }
})

// the classic recursive solution, animated one move at a time
function solve () {
  reset()
  const plan = []
  const hanoi = (n, a, b, c) => { if (!n) return; hanoi(n - 1, a, c, b); plan.push([a, c]); hanoi(n - 1, b, a, c) }
  hanoi(disks.value, 0, 1, 2)
  timer = setInterval(() => {
    const m = plan.shift()
    if (!m) { clearInterval(timer); return }
    move(m[0], m[1]); redraw()
  }, Math.max(120, 2400 / plan.length))
}
onBeforeUnmount(() => clearInterval(timer))
reset()
</script>

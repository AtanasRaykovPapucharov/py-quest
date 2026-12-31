<template>
  <div>
    <svg class="lab-svg" viewBox="0 0 420 200" role="img" :aria-label="`${a ? 1 : 0} ${gate} ${b ? 1 : 0} = ${out ? 1 : 0}`">
      <!-- wires -->
      <path d="M70 60 H150" :class="['wire', { on: a }]" />
      <path d="M70 140 H150" :class="['wire', { on: b }]" />
      <path d="M150 60 V80 H175" :class="['wire', { on: a }]" fill="none" />
      <path d="M150 140 V120 H175" :class="['wire', { on: b }]" fill="none" />
      <path d="M265 100 H330" :class="['wire', { on: out }]" />
      <!-- switches -->
      <g class="switch" tabindex="0" role="switch" :aria-checked="a" @click="a = !a" @keydown.enter.space.prevent="a = !a">
        <rect x="14" y="40" width="56" height="40" rx="20" :class="{ on: a }" />
        <circle :cx="a ? 50 : 34" cy="60" r="14" />
        <text x="42" y="30" text-anchor="middle">A = {{ a ? 1 : 0 }}</text>
      </g>
      <g class="switch" tabindex="0" role="switch" :aria-checked="b" @click="b = !b" @keydown.enter.space.prevent="b = !b">
        <rect x="14" y="120" width="56" height="40" rx="20" :class="{ on: b }" />
        <circle :cx="b ? 50 : 34" cy="140" r="14" />
        <text x="42" y="186" text-anchor="middle">B = {{ b ? 1 : 0 }}</text>
      </g>
      <!-- gate -->
      <rect x="175" y="62" width="90" height="76" rx="18" class="gate" />
      <text x="220" y="106" text-anchor="middle" class="gate-name">{{ gate }}</text>
      <!-- lamp -->
      <circle cx="360" cy="100" r="30" :class="['lamp', { on: out }]" />
      <text x="360" y="106" text-anchor="middle" class="lamp-text">{{ out ? 1 : 0 }}</text>
    </svg>
    <div class="lab-controls">
      <q-btn-toggle
        v-model="gate" no-caps rounded unelevated dense toggle-color="secondary" toggle-text-color="dark" color="grey-9"
        :options="GATES.map((g) => ({ label: g, value: g }))"
      />
    </div>
    <table class="lab-table">
      <thead><tr><th>A</th><th>B</th><th>{{ gate }}</th><th>Python</th></tr></thead>
      <tbody>
        <tr v-for="r in rows" :key="r.join()" :class="{ current: r[0] === +a && r[1] === +b }">
          <td>{{ r[0] }}</td><td>{{ r[1] }}</td><td><b>{{ fn(r[0], r[1]) ? 1 : 0 }}</b></td><td><code>{{ PY[gate] }}</code></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const GATES = ['AND', 'OR', 'XOR', 'NAND', 'NOR', 'XNOR']
const F = {
  AND: (x, y) => x && y,
  OR: (x, y) => x || y,
  XOR: (x, y) => x !== y,
  NAND: (x, y) => !(x && y),
  NOR: (x, y) => !(x || y),
  XNOR: (x, y) => x === y
}
const PY = { AND: 'a and b', OR: 'a or b', XOR: 'a != b', NAND: 'not (a and b)', NOR: 'not (a or b)', XNOR: 'a == b' }
const a = ref(false)
const b = ref(true)
const gate = ref('AND')
const rows = [[0, 0], [0, 1], [1, 0], [1, 1]]
const fn = (x, y) => F[gate.value](!!x, !!y)
const out = computed(() => fn(a.value, b.value))
</script>

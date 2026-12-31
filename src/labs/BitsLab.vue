<template>
  <div>
    <div v-for="(row, ri) in [a, b]" :key="ri" class="bits-row">
      <span class="bits-label">{{ ri ? 'b' : 'a' }}</span>
      <button
        v-for="k in 8" :key="k" type="button" class="bit" :class="{ on: bit(row, 8 - k) }"
        :aria-label="`${ri ? 'b' : 'a'} bit ${8 - k}`" :aria-pressed="!!bit(row, 8 - k)"
        @click="flip(ri, 8 - k)"
      >
        <span class="bit-v">{{ bit(row, 8 - k) }}</span>
        <span class="bit-w">{{ 2 ** (8 - k) }}</span>
      </button>
      <span class="bits-num">= {{ row }}</span>
    </div>
    <div class="lab-controls">
      <q-btn-toggle
        v-model="op" no-caps rounded unelevated dense toggle-color="secondary" toggle-text-color="dark" color="grey-9"
        :options="OPS.map((o) => ({ label: o, value: o }))"
      />
    </div>
    <div class="bits-row result">
      <span class="bits-label">=</span>
      <span v-for="k in 8" :key="k" class="bit res" :class="{ on: bit(res, 8 - k) }"><span class="bit-v">{{ bit(res, 8 - k) }}</span></span>
      <span class="bits-num">= {{ res }}</span>
    </div>
    <div class="lab-readout">
      <code>{{ expr }}</code> → <b>{{ res }}</b> · hex <code>0x{{ res.toString(16).toUpperCase().padStart(2, '0') }}</code>
      <span v-if="res >= 32 && res < 127"> · chr → <code>'{{ String.fromCharCode(res) }}'</code></span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const OPS = ['&', '|', '^', '~a', 'a << 1', 'a >> 1']
const a = ref(50)
const b = ref(27)
const op = ref('&')
const bit = (n, k) => (n >> k) & 1
function flip (ri, k) {
  if (ri === 0) a.value ^= 1 << k
  else b.value ^= 1 << k
}
// results are shown as one byte (8 bits), like an unsigned char
const res = computed(() => {
  const x = a.value; const y = b.value
  const v = { '&': x & y, '|': x | y, '^': x ^ y, '~a': ~x, 'a << 1': x << 1, 'a >> 1': x >> 1 }[op.value]
  return v & 0xff
})
const expr = computed(() => {
  if (op.value === '~a') return `~${a.value} & 0xFF`
  if (op.value.startsWith('a ')) return `${a.value} ${op.value.slice(2)}${op.value === 'a << 1' ? ' & 0xFF' : ''}`
  return `${a.value} ${op.value} ${b.value}`
})
</script>

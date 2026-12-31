<template>
  <figure ref="root" class="lab-frame" :class="{ 'lab-locked': isLocked, 'lab-touch': touch }">
    <figcaption class="lab-head">
      <span class="lab-emoji" aria-hidden="true">{{ meta.emoji }}</span>
      <div class="col">
        <div class="lab-title">{{ t(`labs.${name}.title`) }}</div>
        <div class="lab-hint">{{ t(`labs.${name}.hint`) }}</div>
      </div>
      <!-- On a phone / touch screen the lab is locked so swiping scrolls the page; icons only. -->
      <q-btn
        v-if="touch" round unelevated size="md" class="lab-lock" :class="{ pulse }"
        :color="isLocked ? 'grey-9' : 'secondary'" :text-color="isLocked ? 'grey-3' : 'dark'"
        :icon="isLocked ? 'lock' : 'lock_open'"
        :aria-label="isLocked ? t('labs.unlock') : t('labs.lock')" :aria-pressed="!isLocked"
        @click="toggle"
      >
      </q-btn>
    </figcaption>
    <div class="lab-body">
      <slot />
      <!-- while locked: lets the page scroll and tells the player where the lock is -->
      <div v-if="isLocked" class="lab-shield" @click="nudge" />
    </div>
  </figure>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, provide } from 'vue'
import { useI18n } from 'vue-i18n'
import { LAB_META } from './registry'

const props = defineProps({ name: { type: String, required: true } })
const { t } = useI18n()
const meta = computed(() => LAB_META[props.name] || { emoji: '🧪' })

// touch screens (phones, tablets) start locked; mouse users never see the lock
const touch = typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches
const locked = ref(touch)
const isLocked = computed(() => touch && locked.value)
const pulse = ref(false)
const root = ref(null)
let io = null
let pulseTimer = 0

provide('labLocked', isLocked)

function toggle () {
  locked.value = !locked.value
}
function nudge () {
  pulse.value = false
  clearTimeout(pulseTimer)
  requestAnimationFrame(() => { pulse.value = true })
  pulseTimer = setTimeout(() => { pulse.value = false }, 900)
}

onMounted(() => {
  if (!touch) return
  // lock again when the lab scrolls out of view, so the next swipe over it scrolls the page
  io = new IntersectionObserver((entries) => {
    if (entries.every((e) => !e.isIntersecting)) locked.value = true
  })
  io.observe(root.value)
})
onBeforeUnmount(() => {
  io?.disconnect()
  clearTimeout(pulseTimer)
})
</script>

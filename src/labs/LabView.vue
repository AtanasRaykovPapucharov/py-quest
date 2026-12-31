<template>
  <div ref="host" class="lab-slot">
    <LabFrame v-if="near" :name="name">
      <component :is="comp" v-if="comp" />
      <div v-else-if="failed" class="lab-fail">{{ t('labs.failed') }}</div>
      <div v-else class="lab-wait"><q-spinner-dots color="secondary" size="32px" /></div>
    </LabFrame>
    <div v-else class="lab-placeholder" />
  </div>
</template>

<script setup>
import { ref, shallowRef, onMounted, onBeforeUnmount, markRaw } from 'vue'
import { useI18n } from 'vue-i18n'
import LabFrame from './LabFrame.vue'
import { LAB_LOADERS } from './registry'

const props = defineProps({ name: { type: String, required: true } })
const { t } = useI18n()
const host = ref(null)
const near = ref(false)
const comp = shallowRef(null)
const failed = ref(false)
let io = null

function load () {
  near.value = true
  const loader = LAB_LOADERS[props.name]
  if (!loader) { failed.value = true; return }
  loader()
    .then((m) => { comp.value = markRaw(m.default) })
    .catch(() => { failed.value = true })
}

onMounted(() => {
  // download the lab's code only when it is about to scroll into view
  io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect()
      load()
    }
  }, { rootMargin: '400px 0px' })
  io.observe(host.value)
})
onBeforeUnmount(() => io?.disconnect())
</script>

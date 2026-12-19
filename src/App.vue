<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

defineOptions({ name: 'App' })

const router = useRouter()

// Fade out the loading screen from index.html once the first page is ready.
onMounted(() => {
  router.isReady().finally(() => {
    requestAnimationFrame(() => {
      const el = document.getElementById('pq-splash')
      if (!el) return
      clearTimeout(window.__pqSlowTimer)
      el.classList.add('pq-hide')
      setTimeout(() => el.remove(), 400)
    })
  })
})
</script>

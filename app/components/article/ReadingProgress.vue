<script setup lang="ts">
// Barre de progression de lecture (3px en haut de page)
const progression = ref(0)

onMounted(() => {
  const onScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    if (docHeight <= 0) { progression.value = 0; return }
    progression.value = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onUnmounted(() => window.removeEventListener('scroll', onScroll))
})
</script>

<template>
  <div class="reading-progress" role="progressbar" :aria-valuenow="Math.round(progression)" aria-valuemin="0" aria-valuemax="100">
    <div class="reading-progress__bar" :style="{ width: `${progression}%` }" />
  </div>
</template>

<style scoped>
.reading-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 100;
  background: transparent;
}

.reading-progress__bar {
  height: 100%;
  background: linear-gradient(90deg, #1E6EB5, #00B386);
  transition: width 80ms linear;
  will-change: width;
}
</style>

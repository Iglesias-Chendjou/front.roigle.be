<script setup lang="ts">
const colorMode = useColorMode()

const toggleMode = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

const isDark = computed(() => colorMode.value === 'dark')
</script>

<template>
  <button
    class="dark-toggle"
    :aria-label="isDark ? 'Passer en mode clair' : 'Passer en mode sombre'"
    @click="toggleMode"
  >
    <!-- Soleil (mode clair) -->
    <svg v-if="!isDark" class="dark-toggle__icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
    </svg>
    <!-- Lune (mode sombre) -->
    <svg v-else class="dark-toggle__icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
    </svg>
  </button>
</template>

<style scoped>
.dark-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  color: #0F1923;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: background-color 150ms ease, color 150ms ease;
}

.dark-toggle:hover {
  background-color: #F5F5F5;
  color: #1E6EB5;
}

.dark-toggle__icon {
  width: 20px;
  height: 20px;
}

/* Mode sombre */
:global(.dark) .dark-toggle {
  color: #E5E5E5;
}

:global(.dark) .dark-toggle:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: #EE9D24;
}
</style>

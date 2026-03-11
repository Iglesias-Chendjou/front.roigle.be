<script setup lang="ts">
const { locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

// L'autre locale disponible (celle vers laquelle on peut basculer)
const autreLocale = computed(() =>
  locales.value.find((l: any) => l.code !== locale.value)
)
</script>

<template>
  <NuxtLink
    v-if="autreLocale"
    :to="switchLocalePath(autreLocale.code)"
    class="lang-switcher"
    :aria-label="`Switch to ${autreLocale.name}`"
  >
    {{ autreLocale.code.toUpperCase() }}
  </NuxtLink>
</template>

<style scoped>
.lang-switcher {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.125rem 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  letter-spacing: 0.05em;
  transition: border-color 150ms ease, color 150ms ease, background-color 150ms ease;
}

.lang-switcher:hover {
  border-color: #EE9D24;
  color: #EE9D24;
  background-color: rgba(252, 209, 22, 0.08);
}
</style>

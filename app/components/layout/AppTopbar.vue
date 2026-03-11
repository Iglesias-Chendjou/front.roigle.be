<script setup lang="ts">
const { locale, t } = useI18n()
const localePath = useLocalePath()

// Date dans la langue active
const dateFormatee = computed(() => {
  const localeCode = locale.value === 'en' ? 'en-GB' : 'fr-FR'
  return new Date().toLocaleDateString(localeCode, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
})
</script>

<template>
  <!-- Topbar verte — cachée sur mobile, visible desktop -->
  <div class="topbar hidden md:block">
    <div class="container-roigle h-full flex items-center justify-between">

      <!-- Gauche : date du jour + météo -->
      <div class="flex items-center gap-4">
        <span class="topbar__date capitalize">
          {{ dateFormatee }}
        </span>
        <span class="topbar__sep" aria-hidden="true">|</span>
        <WeatherWidget />
      </div>

      <!-- Droite : liens utiles + sélecteur de langue -->
      <nav class="flex items-center gap-5">
        <NuxtLink :to="localePath('/newsletters')" class="topbar__lien">
          <svg class="w-3.5 h-3.5 mr-1 inline" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
          </svg>
          {{ t('topbar.newsletter') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/contact')" class="topbar__lien">
          <svg class="w-3.5 h-3.5 mr-1 inline" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"/>
          </svg>
          {{ t('topbar.contact') }}
        </NuxtLink>
        <!-- Sélecteur de langue -->
        <LangSwitcher />
      </nav>
    </div>
  </div>
</template>

<style scoped>
.topbar {
  background-color: #1E6EB5;
  height: 40px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.8125rem;
  font-weight: 400;
}

.topbar__date {
  letter-spacing: 0.01em;
}

.topbar__lien {
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  transition: color 150ms ease;
  font-size: 0.8125rem;
}

.topbar__lien:hover {
  color: #EE9D24;
}

.topbar__sep {
  color: rgba(255, 255, 255, 0.3);
  font-size: 0.75rem;
}
</style>

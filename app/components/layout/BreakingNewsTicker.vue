<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

// Breaking news items avec liens
const newsItems = computed(() => [
  {
    titre: t('breaking.news1'),
    slug: 'plan-investissement-immobilier-diaspora',
  },
  {
    titre: t('breaking.news2'),
    slug: 'wave-reduction-frais-transfert-cameroun',
  },
  {
    titre: t('breaking.news3'),
    slug: 'nouvelle-procedure-visa-schengen-cameroun',
  },
  {
    titre: t('breaking.news4'),
    slug: 'orange-money-transfert-international',
  },
  {
    titre: t('breaking.news5'),
    slug: 'forum-diaspora-investisseurs-douala',
  },
])

// Index courant pour mobile (un seul item visible)
const indexMobile = ref(0)
let timerMobile: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  timerMobile = setInterval(() => {
    indexMobile.value = (indexMobile.value + 1) % newsItems.value.length
  }, 5000)
})

onUnmounted(() => {
  if (timerMobile) clearInterval(timerMobile)
})

const precedent = () => {
  indexMobile.value = (indexMobile.value - 1 + newsItems.value.length) % newsItems.value.length
}

const suivant = () => {
  indexMobile.value = (indexMobile.value + 1) % newsItems.value.length
}

const itemMobile = computed(() => newsItems.value[indexMobile.value]!)
</script>

<template>
  <!-- Bandeau breaking news rouge -->
  <div class="ticker-wrapper">
    <div class="container-roigle h-full flex items-center gap-0">

      <!-- Badge BREAKING avec pulse -->
      <span class="ticker__badge shrink-0">
        <span class="ticker__pulse" />
        BREAKING
      </span>

      <!-- Desktop : défilement CSS -->
      <div class="ticker__piste ticker__piste--desktop" aria-live="polite" aria-label="Breaking news">
        <div class="ticker__contenu">
          <NuxtLink
            v-for="(item, i) in newsItems"
            :key="'a-' + i"
            :to="localePath(`/article/${item.slug}`)"
            class="ticker__item"
          >
            {{ item.titre }}
          </NuxtLink>
          <!-- Duplication pour boucle fluide -->
          <NuxtLink
            v-for="(item, i) in newsItems"
            :key="'b-' + i"
            :to="localePath(`/article/${item.slug}`)"
            class="ticker__item"
            aria-hidden="true"
          >
            {{ item.titre }}
          </NuxtLink>
        </div>
      </div>

      <!-- Mobile : un item + flèches -->
      <div class="ticker__piste ticker__piste--mobile" aria-live="polite">
        <button class="ticker__arrow" aria-label="Précédent" @click="precedent">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <NuxtLink
          :to="localePath(`/article/${itemMobile.slug}`)"
          class="ticker__item-mobile"
        >
          {{ itemMobile.titre }}
        </NuxtLink>
        <button class="ticker__arrow" aria-label="Suivant" @click="suivant">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ticker-wrapper {
  background-color: #BD3617;
  height: 36px;
  overflow: hidden;
  position: relative;
  z-index: 40;
}

/* Badge jaune "BREAKING" avec point rouge animé */
.ticker__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  background-color: #ffffff;
  color: #BD3617;
  font-size: 0.6875rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  padding: 0.2rem 0.6rem;
  border-radius: 2px;
  margin-right: 1rem;
  text-transform: uppercase;
  white-space: nowrap;
  flex-shrink: 0;
}

.ticker__pulse {
  width: 6px;
  height: 6px;
  background: #BD3617;
  border-radius: 50%;
  animation: ticker-pulse 1.5s ease-in-out infinite;
}

@keyframes ticker-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.3; transform: scale(0.6); }
}

/* ── Desktop : défilement continu ── */
.ticker__piste--desktop {
  overflow: hidden;
  flex: 1;
  height: 100%;
  display: none;
  align-items: center;
  mask-image: linear-gradient(to right, transparent 0%, black 2%, black 98%, transparent 100%);
}

@media (min-width: 768px) {
  .ticker__piste--desktop { display: flex; }
  .ticker__piste--mobile { display: none !important; }
}

.ticker__contenu {
  display: flex;
  white-space: nowrap;
  animation: ticker-defilement 60s linear infinite;
}

.ticker__contenu:hover {
  animation-play-state: paused;
}

.ticker__item {
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 500;
  text-decoration: none;
  padding-right: 3rem;
  position: relative;
  transition: color 150ms ease;
}

.ticker__item::after {
  content: '·';
  position: absolute;
  right: 1.25rem;
  color: rgba(255, 255, 255, 0.4);
  font-weight: 800;
}

.ticker__item:hover {
  color: #EE9D24;
  text-decoration: underline;
}

@keyframes ticker-defilement {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* ── Mobile : un seul item + flèches ── */
.ticker__piste--mobile {
  display: flex;
  align-items: center;
  flex: 1;
  gap: 0.5rem;
  overflow: hidden;
}

@media (min-width: 768px) {
  .ticker__piste--mobile { display: none; }
}

.ticker__arrow {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  transition: color 150ms ease;
}

.ticker__arrow:hover {
  color: #EE9D24;
}

.ticker__arrow svg {
  width: 100%;
  height: 100%;
}

.ticker__item-mobile {
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.ticker__item-mobile:hover {
  color: #EE9D24;
}
</style>

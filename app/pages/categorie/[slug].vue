<script setup lang="ts">
const route = useRoute()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { CATEGORIES, fetchArticlesByCategory } = useArticles()

const slug = computed(() => route.params.slug as string)

// Catégorie depuis les références locales, avec fallback dynamique
const categorie = computed(() => {
  const found = Object.values(CATEGORIES).find(c => c.slug === slug.value)
  if (found) return found
  // Fallback : catégorie dynamique à partir du slug
  const nom = slug.value.charAt(0).toUpperCase() + slug.value.slice(1).replace(/-/g, ' ')
  return { nom, slug: slug.value, couleur: '#1E6EB5', description: '', icon: '📰' }
})

// Fetch SSR des articles de cette catégorie (locale-aware)
const { data: tousLesArticles } = await useAsyncData(
  `cat-articles-${slug.value}-${locale.value}`,
  () => fetchArticlesByCategory(slug.value, 100),
  { watch: [slug, locale] }
)

// "Charger plus" — 12 articles à la fois
const ARTICLES_PAR_BATCH = 12
const nombreAffiche = ref(ARTICLES_PAR_BATCH)
const chargementPlus = ref(false)

const totalArticles = computed(() => tousLesArticles.value?.length ?? 0)

const articlesVisibles = computed(() =>
  (tousLesArticles.value ?? []).slice(0, nombreAffiche.value)
)

const encoreDesArticles = computed(() => nombreAffiche.value < totalArticles.value)

const chargerPlus = () => {
  chargementPlus.value = true
  // Simuler un léger délai pour montrer les skeletons
  setTimeout(() => {
    nombreAffiche.value += ARTICLES_PAR_BATCH
    chargementPlus.value = false
  }, 600)
}

// Couleur badge texte
const texteBadge = computed(() =>
  categorie.value!.couleur === '#EE9D24' ? '#0F1923' : '#ffffff'
)

// SEO dynamique complet
useSeoMeta({
  title:              () => `${categorie.value?.icon} ${categorie.value?.nom} | Roigle`,
  description:        () => categorie.value?.description ?? '',
  ogTitle:            () => `${categorie.value?.nom} | Roigle`,
  ogDescription:      () => categorie.value?.description ?? '',
  ogType:             'website',
  ogUrl:              () => `https://roigle.com/categorie/${slug.value}`,
  twitterCard:        'summary_large_image',
  twitterTitle:       () => `${categorie.value?.nom} | Roigle`,
  twitterDescription: () => categorie.value?.description ?? '',
})
useHead({
  link: [{ rel: 'canonical', href: () => `https://roigle.com/categorie/${slug.value}` }],
})
</script>

<template>
  <div v-if="categorie" class="page-categorie">

    <!-- ─── Hero catégorie ─── -->
    <div
      class="categorie-hero"
      :style="{ backgroundColor: categorie.couleur }"
    >
      <div class="container-roigle py-8">
        <div class="categorie-hero__inner">
          <span class="categorie-hero__icon">{{ categorie.icon }}</span>
          <div>
            <h1 class="categorie-hero__titre" :style="{ color: texteBadge === '#0F1923' ? '#0F1923' : '#ffffff' }">
              {{ categorie.nom }}
            </h1>
            <p class="categorie-hero__description" :style="{ color: texteBadge === '#0F1923' ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.85)' }">
              {{ categorie.description }}
            </p>
            <div class="categorie-hero__stats" :style="{ color: texteBadge === '#0F1923' ? 'rgba(0,0,0,0.55)' : 'rgba(255,255,255,0.65)' }">
              <span>{{ totalArticles }} article{{ totalArticles > 1 ? 's' : '' }}</span>
              <span class="mx-2">·</span>
              <span>{{ t('category.updatedWeekly') }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ─── Breadcrumb ─── -->
    <div class="bg-gray-50 border-b border-gray-200">
      <div class="container-roigle py-2">
        <nav aria-label="Fil d'Ariane">
          <ol class="breadcrumb__liste">
            <li><NuxtLink :to="localePath('/')" class="breadcrumb__lien">{{ t('nav.home') }}</NuxtLink></li>
            <li aria-hidden="true" class="breadcrumb__sep">›</li>
            <li class="breadcrumb__courant" aria-current="page">{{ categorie.nom }}</li>
          </ol>
        </nav>
      </div>
    </div>

    <!-- ─── Contenu ─── -->
    <div class="container-roigle py-8">

      <!-- Sous-titre de section -->
      <div class="categorie-section-header">
        <h2 class="categorie-section-titre" :style="{ borderLeftColor: categorie.couleur }">
          {{ t('category.allArticles') }}
          <span class="categorie-section-count">({{ totalArticles }})</span>
        </h2>
      </div>

      <!-- Grille d'articles -->
      <div v-if="articlesVisibles.length > 0" class="categorie-grille">
        <ArticleCard
          v-for="article in articlesVisibles"
          :key="article.slug"
          :article="article"
        />

        <!-- Skeleton cards pendant le chargement -->
        <template v-if="chargementPlus">
          <SkeletonCard v-for="n in 6" :key="'skeleton-' + n" />
        </template>
      </div>

      <!-- État vide -->
      <div v-else class="categorie-vide">
        <p class="text-5xl mb-4">📭</p>
        <p class="text-gray-500 text-lg">{{ t('category.noArticles') }}</p>
        <NuxtLink :to="localePath('/')" class="btn-primaire mt-6">{{ t('category.backHome') }}</NuxtLink>
      </div>

      <!-- ─── Bouton "Charger plus" ─── -->
      <div v-if="encoreDesArticles" class="categorie-charger-plus">
        <button
          class="categorie-charger-plus__btn"
          :style="{ borderColor: categorie.couleur, color: categorie.couleur }"
          :disabled="chargementPlus"
          @click="chargerPlus"
        >
          <template v-if="chargementPlus">
            <svg class="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" opacity="0.3"/>
              <path d="M12 2a10 10 0 0110 10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            </svg>
            {{ t('category.loading') }}
          </template>
          <template v-else>
            {{ t('category.loadMore') }}
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
            </svg>
          </template>
        </button>
        <p class="categorie-charger-plus__compteur">
          {{ articlesVisibles.length }} / {{ totalArticles }} articles
        </p>
      </div>

    </div>
  </div>
</template>

<style scoped>
.page-categorie { background: #ffffff; }

/* ── Hero catégorie ── */
.categorie-hero {
  position: relative;
  overflow: hidden;
}

.categorie-hero::after {
  content: '';
  position: absolute;
  top: -40px;
  right: -40px;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  pointer-events: none;
}

.categorie-hero__inner {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  position: relative;
  z-index: 1;
}

.categorie-hero__icon {
  font-size: 3rem;
  line-height: 1;
  flex-shrink: 0;
}

.categorie-hero__titre {
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.15;
  margin: 0 0 0.625rem;
}

@media (min-width: 768px) {
  .categorie-hero__titre { font-size: 2.5rem; }
}

.categorie-hero__description {
  font-size: 1rem;
  line-height: 1.6;
  margin: 0 0 0.5rem;
  max-width: 640px;
}

.categorie-hero__stats {
  font-size: 0.875rem;
  font-weight: 500;
}

/* ── Breadcrumb ── */
.breadcrumb__liste {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 0.8125rem;
}

.breadcrumb__lien {
  color: #666666;
  text-decoration: none;
  transition: color 150ms ease;
}

.breadcrumb__lien:hover { color: #1E6EB5; }
.breadcrumb__sep { color: #BBBBBB; }
.breadcrumb__courant { color: #0F1923; font-weight: 500; }

/* ── Section header ── */
.categorie-section-header {
  margin-bottom: 1.5rem;
}

.categorie-section-titre {
  font-size: 1.375rem;
  font-weight: 800;
  color: #0F1923;
  margin: 0;
  border-left: 4px solid;
  padding-left: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.categorie-section-count {
  font-size: 1rem;
  font-weight: 500;
  color: #888888;
}

/* ── Grille ── */
.categorie-grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-bottom: 2rem;
}

@media (min-width: 640px) {
  .categorie-grille { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .categorie-grille { grid-template-columns: repeat(3, 1fr); }
}

/* ── Vide ── */
.categorie-vide {
  text-align: center;
  padding: 4rem 0;
}

/* ── Charger plus ── */
.categorie-charger-plus {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem 0;
  border-top: 1px solid #E5E5E5;
}

.categorie-charger-plus__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 2rem;
  font-size: 0.9375rem;
  font-weight: 700;
  background: #ffffff;
  border: 2px solid;
  border-radius: 8px;
  cursor: pointer;
  transition: background 150ms ease, transform 150ms ease;
}

.categorie-charger-plus__btn:hover:not(:disabled) {
  background: #F5F5F5;
  transform: translateY(-1px);
}

.categorie-charger-plus__btn:disabled {
  opacity: 0.7;
  cursor: wait;
}

.categorie-charger-plus__compteur {
  font-size: 0.8125rem;
  color: #999999;
  margin: 0;
}
</style>

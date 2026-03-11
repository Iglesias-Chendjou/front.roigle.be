<script setup lang="ts">
const { locale } = useI18n()
const { fetchArticlesByCategory } = useArticles()

// Fetch SSR — tous les appels Strapi en parallèle pour la homepage
// La locale est incluse dans la clé de cache et watchée pour refetch auto
const [
  { data: articlesActualite },
  { data: articlesEconomie },
  { data: articlesDiaspora },
  { data: articlesSport },
] = await Promise.all([
  useAsyncData(`home-actualite-${locale.value}`, () => fetchArticlesByCategory('actualite', 6), { watch: [locale] }),
  useAsyncData(`home-economie-${locale.value}`,  () => fetchArticlesByCategory('economie', 6), { watch: [locale] }),
  useAsyncData(`home-diaspora-${locale.value}`,  () => fetchArticlesByCategory('diaspora', 3), { watch: [locale] }),
  useAsyncData(`home-sport-${locale.value}`,     () => fetchArticlesByCategory('sport', 3), { watch: [locale] }),
])

// SEO Homepage
useSeoMeta({
  title: 'Roigle — Business & Investissement Diaspora Camerounaise',
  description: 'Le premier média business de la diaspora camerounaise. Transfert d\'argent, investissement immobilier, visa, emploi en Europe.',
  ogTitle: 'Roigle — Business & Investissement Diaspora Camerounaise',
  ogDescription: 'Le premier média business de la diaspora camerounaise. Transfert d\'argent, investissement immobilier, visa, emploi en Europe.',
  ogType: 'website',
  ogUrl: 'https://roigle.com/',
  ogImage: 'https://roigle.com/og-default.jpg',
  twitterTitle: 'Roigle — Business & Investissement Diaspora Camerounaise',
  twitterDescription: 'Le premier média business de la diaspora camerounaise. Transfert d\'argent, investissement immobilier, visa, emploi en Europe.',
})
useHead({
  link: [{ rel: 'canonical', href: 'https://roigle.com/' }],
})
</script>

<template>
  <div>
    <StatsBar />

    <!-- Tags tendance -->
    <TrendingTags />

    <!-- Articles avec onglets (style RTBF) -->
    <TabbedArticles />

    <!-- Grille 2 colonnes : contenu + sidebar avec widgets -->
    <div class="homepage-grid">
      <div class="container-roigle">
        <div class="homepage-grid__inner">
          <!-- Colonne principale -->
          <div class="homepage-grid__main">
            <ArticleSection
              v-if="articlesActualite?.length"
              titre="🗞️ Actualité"
              categorie-slug="actualite"
              couleur="#BD3617"
              :articles="articlesActualite"
            />
            <ArticleSection
              v-if="articlesEconomie?.length"
              titre="💰 Économie"
              categorie-slug="economie"
              couleur="#F59E0B"
              :articles="articlesEconomie"
            />
          </div>

          <!-- Sidebar widgets -->
          <aside class="homepage-grid__sidebar">
            <LiveScoreWidget />
            <ExchangeRateWidget />
          </aside>
        </div>
      </div>
    </div>

    <NewsletterBanner />

    <ArticleSection
      v-if="articlesDiaspora?.length"
      titre="🌍 Diaspora"
      categorie-slug="diaspora"
      couleur="#4A90E2"
      :articles="articlesDiaspora"
    />
    <ArticleSection
      v-if="articlesSport?.length"
      titre="⚽ Sport"
      categorie-slug="sport"
      couleur="#1E6EB5"
      :articles="articlesSport"
    />
  </div>
</template>

<style scoped>
.homepage-grid {
  padding: 0 0 1rem;
}

.homepage-grid__inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 1024px) {
  .homepage-grid__inner {
    grid-template-columns: 1fr 320px;
  }
}

.homepage-grid__sidebar {
  display: none;
  flex-direction: column;
  gap: 1.5rem;
}

@media (min-width: 1024px) {
  .homepage-grid__sidebar {
    display: flex;
  }
}
</style>

<script setup lang="ts">
import type { Article } from '~/composables/useArticles'

defineProps<{
  titre: string
  categorieSlug: string
  couleur: string
  articles: Article[]
}>()
</script>

<template>
  <section class="article-section">
    <div class="container-roigle py-8">

      <!-- En-tête de section : titre + lien "Voir tout" -->
      <div class="article-section__header">
        <h2
          class="article-section__titre"
          :style="{ borderLeftColor: couleur }"
        >
          {{ titre }}
        </h2>
        <NuxtLink
          :to="`/categorie/${categorieSlug}`"
          class="article-section__voir-tout"
          :style="{ color: couleur }"
          :aria-label="`Voir tous les articles : ${titre}`"
        >
          Voir tout
          <svg class="inline w-4 h-4 ml-1" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>
          </svg>
        </NuxtLink>
      </div>

      <!-- Grille d'articles -->
      <div class="article-section__grille">
        <ArticleCard
          v-for="article in articles"
          :key="article.slug"
          :article="article"
        />
      </div>

    </div>
  </section>
</template>

<style scoped>
.article-section {
  background: #ffffff;
  border-bottom: 1px solid #F0F0F0;
}

.article-section + .article-section {
  background: #FAFAFA;
}

/* En-tête */
.article-section__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  gap: 1rem;
}

.article-section__titre {
  font-size: 1.375rem;
  font-weight: 800;
  color: #0F1923;
  margin: 0;
  border-left: 4px solid;
  padding-left: 0.75rem;
  line-height: 1.2;
}

@media (min-width: 768px) {
  .article-section__titre { font-size: 1.5rem; }
}

.article-section__voir-tout {
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  transition: opacity 150ms ease;
  flex-shrink: 0;
}

.article-section__voir-tout:hover {
  opacity: 0.75;
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* Grille responsive */
.article-section__grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .article-section__grille { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .article-section__grille { grid-template-columns: repeat(3, 1fr); }
}
</style>

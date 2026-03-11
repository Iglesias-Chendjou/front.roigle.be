<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const onglets = computed(() => [
  { id: 'une', label: t('tabs.featured') },
  { id: 'pluslus', label: t('tabs.mostRead') },
  { id: 'videos', label: t('tabs.videos') },
  { id: 'recents', label: t('tabs.recent') },
])

const ongletActif = ref('une')

// Fetch SSR — derniers articles et plus lus
const { data: articlesUne } = await useLatestArticles(6)
const { data: articlesPlusLus } = await useMostReadArticles(6)

// Articles vidéo (mock — ajout durée)
const articlesVideos = computed(() =>
  (articlesUne.value ?? []).map((a, i) => ({
    ...a,
    hasVideo: true,
    duree: `${2 + i}:${String((30 + i * 7) % 60).padStart(2, '0')}`,
  }))
)

const articlesActifs = computed(() => {
  switch (ongletActif.value) {
    case 'pluslus': return articlesPlusLus.value ?? []
    case 'videos': return articlesVideos.value
    case 'recents': return articlesUne.value ?? []
    default: return articlesUne.value ?? []
  }
})
</script>

<template>
  <section class="tabbed-articles">
    <div class="container-roigle">
      <!-- En-tête avec onglets -->
      <div class="tabbed-articles__header">
        <div class="tabbed-articles__tabs" role="tablist">
          <button
            v-for="tab in onglets"
            :key="tab.id"
            role="tab"
            :aria-selected="ongletActif === tab.id"
            class="tabbed-articles__tab"
            :class="{ 'tabbed-articles__tab--actif': ongletActif === tab.id }"
            @click="ongletActif = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <!-- Grille d'articles -->
      <div class="tabbed-articles__grille" role="tabpanel">
        <article
          v-for="(article, index) in articlesActifs"
          :key="article.slug"
          class="tab-card"
          :class="{ 'tab-card--hero': index === 0 }"
        >
          <NuxtLink :to="localePath(`/article/${article.slug}`)" class="tab-card__lien">
            <div class="tab-card__image-wrap">
              <img
                :src="article.image"
                :alt="article.titre"
                class="tab-card__image"
                loading="lazy"
              />
              <!-- Badge vidéo -->
              <span v-if="ongletActif === 'videos'" class="tab-card__video-badge">
                <svg class="tab-card__play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                {{ (article as any).duree }}
              </span>
              <!-- Badge catégorie -->
              <span
                class="tab-card__badge"
                :style="{ backgroundColor: article.categorie.couleur }"
              >
                {{ article.categorie.nom }}
              </span>
            </div>
            <div class="tab-card__corps">
              <h3 class="tab-card__titre">{{ article.titre }}</h3>
              <p v-if="index === 0" class="tab-card__excerpt">{{ article.excerpt }}</p>
              <div class="tab-card__meta">
                <span>{{ article.auteur.nom }}</span>
                <span class="tab-card__sep">·</span>
                <span>{{ article.lu_en }} min</span>
              </div>
            </div>
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tabbed-articles {
  padding: 2.5rem 0;
  background: #ffffff;
}

.tabbed-articles__header {
  margin-bottom: 1.5rem;
}

.tabbed-articles__tabs {
  display: flex;
  gap: 0;
  border-bottom: 2px solid #E5E5E5;
  overflow-x: auto;
  scrollbar-width: none;
}

.tabbed-articles__tabs::-webkit-scrollbar { display: none; }

.tabbed-articles__tab {
  padding: 0.75rem 1.25rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #666666;
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
  cursor: pointer;
  white-space: nowrap;
  transition: color 150ms ease, border-color 200ms ease;
}

.tabbed-articles__tab:hover {
  color: #0F1923;
}

.tabbed-articles__tab--actif {
  color: #1E6EB5;
  border-bottom-color: #1E6EB5;
}

/* Grille : 1 hero + 5 petits */
.tabbed-articles__grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 768px) {
  .tabbed-articles__grille {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .tabbed-articles__grille {
    grid-template-columns: repeat(3, 1fr);
  }
  .tab-card--hero {
    grid-column: span 2;
    grid-row: span 2;
  }
}

/* Card article */
.tab-card__lien {
  text-decoration: none;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.tab-card__image-wrap {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
}

.tab-card__image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
  transition: transform 300ms ease;
}

.tab-card__lien:hover .tab-card__image {
  transform: scale(1.03);
}

.tab-card--hero .tab-card__image {
  aspect-ratio: 16 / 10;
}

.tab-card__video-badge {
  position: absolute;
  bottom: 0.5rem;
  right: 0.5rem;
  background: rgba(0, 0, 0, 0.8);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.tab-card__play {
  width: 14px;
  height: 14px;
}

.tab-card__badge {
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  color: #ffffff;
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.2rem 0.5rem;
  border-radius: 3px;
}

.tab-card__corps {
  padding: 0.75rem 0 0;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.tab-card__titre {
  font-size: 1rem;
  font-weight: 700;
  color: #0F1923;
  line-height: 1.35;
  margin: 0 0 0.375rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tab-card--hero .tab-card__titre {
  font-size: 1.5rem;
  -webkit-line-clamp: 4;
}

.tab-card__excerpt {
  font-size: 0.875rem;
  color: #666666;
  line-height: 1.5;
  margin: 0 0 0.5rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tab-card__meta {
  font-size: 0.75rem;
  color: #999999;
  margin-top: auto;
}

.tab-card__sep {
  margin: 0 0.25rem;
}
</style>

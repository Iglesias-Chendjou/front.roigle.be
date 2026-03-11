<script setup lang="ts">
const { t } = useI18n()
const { fetchLatestArticles } = useArticles()

// Récupérer les articles pour les images (mock galerie)
const { data: articles } = await useAsyncData('photos-gallery', () => fetchLatestArticles(24))

// Filtres par rubrique
const filtreActif = ref('tous')
const filtres = computed(() => [
  { id: 'tous', label: t('photos.filterAll') },
  { id: 'actu-diaspora', label: t('photos.filterDiaspora') },
  { id: 'investir-cameroun', label: t('photos.filterInvestir') },
  { id: 'transfert-argent', label: t('photos.filterTransfert') },
])

const photosFiltrees = computed(() => {
  const all = (articles.value ?? []).map((a, i) => ({
    src: a.image,
    alt: a.titre,
    legende: a.titre,
    categorie: a.categorie.slug,
    id: i,
  }))
  if (filtreActif.value === 'tous') return all
  return all.filter(p => p.categorie === filtreActif.value)
})

// Lightbox
const lightboxOuvert = ref(false)
const lightboxIndex = ref(0)

const ouvrirLightbox = (index: number) => {
  lightboxIndex.value = index
  lightboxOuvert.value = true
}

const fermerLightbox = () => { lightboxOuvert.value = false }

// SEO
useSeoMeta({
  title: () => t('photos.seoTitle'),
  description: () => t('photos.seoDescription'),
})
</script>

<template>
  <div class="page-photos">
    <div class="container-roigle py-8">

      <!-- En-tête -->
      <header class="photos-header">
        <h1 class="photos-header__titre">{{ t('photos.title') }}</h1>
        <p class="photos-header__subtitle">{{ t('photos.subtitle') }}</p>
      </header>

      <!-- Filtres -->
      <div class="photos-filtres">
        <button
          v-for="f in filtres"
          :key="f.id"
          class="photos-filtre"
          :class="{ 'photos-filtre--actif': filtreActif === f.id }"
          @click="filtreActif = f.id"
        >
          {{ f.label }}
        </button>
      </div>

      <!-- Grille masonry -->
      <div class="photos-grille">
        <button
          v-for="(photo, i) in photosFiltrees"
          :key="photo.id"
          class="photos-item"
          :class="{ 'photos-item--tall': i % 5 === 0, 'photos-item--wide': i % 7 === 3 }"
          @click="ouvrirLightbox(i)"
        >
          <img :src="photo.src" :alt="photo.alt" class="photos-item__img" loading="lazy" />
          <div class="photos-item__overlay">
            <svg class="photos-item__zoom" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"/>
            </svg>
          </div>
        </button>
      </div>

      <!-- Lightbox -->
      <LightboxModal
        v-if="lightboxOuvert"
        :photos="photosFiltrees"
        :index="lightboxIndex"
        @close="fermerLightbox"
        @navigate="(i) => lightboxIndex = i"
      />

    </div>
  </div>
</template>

<style scoped>
.page-photos { background: #ffffff; min-height: 60vh; }

.photos-header {
  margin-bottom: 2rem;
}

.photos-header__titre {
  font-size: 2rem;
  font-weight: 800;
  color: #0F1923;
  margin: 0 0 0.5rem;
}

.photos-header__subtitle {
  font-size: 1.0625rem;
  color: #666666;
  margin: 0;
}

/* Filtres */
.photos-filtres {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2rem;
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: 0.25rem;
}

.photos-filtres::-webkit-scrollbar { display: none; }

.photos-filtre {
  padding: 0.5rem 1.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #666666;
  background: #F5F5F5;
  border: 1px solid #E5E5E5;
  border-radius: 100px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 150ms ease;
}

.photos-filtre:hover { border-color: #1E6EB5; color: #1E6EB5; }

.photos-filtre--actif {
  background: #1E6EB5;
  border-color: #1E6EB5;
  color: #ffffff;
}

/* Grille masonry CSS */
.photos-grille {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
  grid-auto-flow: dense;
}

@media (min-width: 640px) {
  .photos-grille { grid-template-columns: repeat(3, 1fr); }
}

@media (min-width: 1024px) {
  .photos-grille { grid-template-columns: repeat(4, 1fr); gap: 0.75rem; }
}

.photos-item {
  position: relative;
  overflow: hidden;
  border-radius: 6px;
  cursor: pointer;
  background: #F0F0F0;
  border: none;
  padding: 0;
}

.photos-item--tall {
  grid-row: span 2;
}

.photos-item--wide {
  grid-column: span 2;
}

.photos-item__img {
  width: 100%;
  height: 100%;
  min-height: 150px;
  object-fit: cover;
  display: block;
  transition: transform 300ms ease;
}

.photos-item:hover .photos-item__img {
  transform: scale(1.05);
}

.photos-item__overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 200ms ease;
}

.photos-item:hover .photos-item__overlay {
  background: rgba(0, 0, 0, 0.3);
}

.photos-item__zoom {
  width: 32px;
  height: 32px;
  color: #ffffff;
  opacity: 0;
  transform: scale(0.8);
  transition: opacity 200ms ease, transform 200ms ease;
}

.photos-item:hover .photos-item__zoom {
  opacity: 1;
  transform: scale(1);
}
</style>

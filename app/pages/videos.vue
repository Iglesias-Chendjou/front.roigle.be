<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: t('videos.seoTitle'),
  meta: [{ name: 'description', content: t('videos.seoDescription') }],
})

// Filtres par rubrique
const filtreActif = ref('tous')
const filtres = computed(() => [
  { label: t('videos.filterAll'), slug: 'tous' },
  { label: t('videos.filterActu'), slug: 'actualite' },
  { label: t('videos.filterSport'), slug: 'sport' },
  { label: t('videos.filterCulture'), slug: 'culture' },
  { label: t('videos.filterEco'), slug: 'economie' },
  { label: t('videos.filterTech'), slug: 'tech' },
])

// Vidéos mock pour le design
const videosMock = [
  {
    id: 1,
    titre: 'CAN 2026 : Les Lions Indomptables en préparation intensive',
    thumbnail: 'https://picsum.photos/seed/vid1/640/360',
    duree: '12:34',
    date: '10 mars 2026',
    categorie: 'Sport',
    couleur: '#BD3617',
    cat: 'sport',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 2,
    titre: 'Comment envoyer de l\'argent au Cameroun en 2026 : comparatif complet',
    thumbnail: 'https://picsum.photos/seed/vid2/640/360',
    duree: '18:22',
    date: '9 mars 2026',
    categorie: 'Actualité',
    couleur: '#1E6EB5',
    cat: 'actualite',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 3,
    titre: 'Investir dans l\'immobilier à Douala : guide pratique 2026',
    thumbnail: 'https://picsum.photos/seed/vid3/640/360',
    duree: '24:15',
    date: '8 mars 2026',
    categorie: 'Économie',
    couleur: '#1E6EB5',
    cat: 'economie',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 4,
    titre: 'Interview exclusive : artiste camerounais en tournée européenne',
    thumbnail: 'https://picsum.photos/seed/vid4/640/360',
    duree: '15:48',
    date: '7 mars 2026',
    categorie: 'Culture',
    couleur: '#7B68EE',
    cat: 'culture',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 5,
    titre: 'Les startups tech camerounaises qui cartonnent en 2026',
    thumbnail: 'https://picsum.photos/seed/vid5/640/360',
    duree: '20:10',
    date: '6 mars 2026',
    categorie: 'Tech',
    couleur: '#4A90E2',
    cat: 'tech',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 6,
    titre: 'Visa Schengen 2026 : toutes les nouvelles règles expliquées',
    thumbnail: 'https://picsum.photos/seed/vid6/640/360',
    duree: '16:33',
    date: '5 mars 2026',
    categorie: 'Actualité',
    couleur: '#1E6EB5',
    cat: 'actualite',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
]

const videosFiltrees = computed(() => {
  if (filtreActif.value === 'tous') return videosMock
  return videosMock.filter(v => v.cat === filtreActif.value)
})
</script>

<template>
  <div class="videos-page">
    <!-- En-tête -->
    <section class="videos-hero">
      <div class="container-roigle">
        <h1 class="videos-hero__titre">{{ t('videos.title') }}</h1>
        <p class="videos-hero__sous">{{ t('videos.subtitle') }}</p>
      </div>
    </section>

    <!-- Filtres -->
    <section class="videos-filtres">
      <div class="container-roigle">
        <div class="videos-filtres__scroll">
          <button
            v-for="f in filtres"
            :key="f.slug"
            class="videos-filtres__btn"
            :class="{ 'videos-filtres__btn--actif': filtreActif === f.slug }"
            @click="filtreActif = f.slug"
          >
            {{ f.label }}
          </button>
        </div>
      </div>
    </section>

    <!-- Grille vidéos -->
    <section class="videos-grille-section">
      <div class="container-roigle">
        <div class="videos-grille">
          <VideoCard
            v-for="video in videosFiltrees"
            :key="video.id"
            :titre="video.titre"
            :thumbnail="video.thumbnail"
            :duree="video.duree"
            :date="video.date"
            :categorie="video.categorie"
            :couleur="video.couleur"
            :embed-url="video.embedUrl"
          />
        </div>

        <div v-if="videosFiltrees.length === 0" class="videos-vide">
          <p>{{ t('videos.noVideos') }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.videos-hero {
  background: #F5F5F5;
  padding: 2.5rem 0 2rem;
}

.videos-hero__titre {
  font-size: 2rem;
  font-weight: 800;
  color: #0F1923;
  margin: 0 0 0.375rem;
}

.videos-hero__sous {
  font-size: 1rem;
  color: #666666;
  margin: 0;
}

.videos-filtres {
  background: #ffffff;
  border-bottom: 1px solid #E5E5E5;
  padding: 0.75rem 0;
}

.videos-filtres__scroll {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.videos-filtres__scroll::-webkit-scrollbar { display: none; }

.videos-filtres__btn {
  padding: 0.4rem 1rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #666666;
  background: #F5F5F5;
  border: 1px solid #E5E5E5;
  border-radius: 20px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 150ms ease;
}

.videos-filtres__btn:hover {
  background: #EEEEEE;
  color: #0F1923;
}

.videos-filtres__btn--actif {
  background: #1E6EB5;
  color: #ffffff;
  border-color: #1E6EB5;
}

.videos-grille-section {
  padding: 2rem 0 3rem;
}

.videos-grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .videos-grille { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .videos-grille { grid-template-columns: repeat(3, 1fr); }
}

.videos-vide {
  text-align: center;
  padding: 3rem 0;
  color: #999999;
}
</style>

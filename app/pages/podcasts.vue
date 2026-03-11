<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: t('podcasts.seoTitle'),
  meta: [{ name: 'description', content: t('podcasts.seoDescription') }],
})

// Podcasts fictifs pour le design
const podcasts = [
  {
    id: 1,
    nom: 'Diaspora Talk',
    description: 'Le podcast qui donne la parole à la diaspora camerounaise. Chaque semaine, un invité partage son parcours, ses défis et ses réussites en Europe.',
    cover: 'https://picsum.photos/seed/pod1/400/400',
    episodes: 47,
    frequence: 'Chaque mardi',
    couleur: '#1E6EB5',
    dernierEpisode: {
      titre: 'Ep. 47 — Marie Ngono : De Yaoundé à Berlin, parcours d\'une entrepreneure',
      duree: '42:15',
      audioUrl: '',
    },
  },
  {
    id: 2,
    nom: 'Économie 237',
    description: 'Décryptage de l\'économie camerounaise et de la zone CEMAC. Investissements, Mobile Money, marchés financiers : tout comprendre en 30 minutes.',
    cover: 'https://picsum.photos/seed/pod2/400/400',
    episodes: 32,
    frequence: 'Chaque jeudi',
    couleur: '#BD3617',
    dernierEpisode: {
      titre: 'Ep. 32 — Mobile Money : la révolution financière qui change l\'Afrique',
      duree: '35:08',
      audioUrl: '',
    },
  },
  {
    id: 3,
    nom: 'Culture Camer',
    description: 'Musique, cinéma, littérature, gastronomie… Plongée dans la richesse culturelle camerounaise avec des artistes et créateurs inspirants.',
    cover: 'https://picsum.photos/seed/pod3/400/400',
    episodes: 21,
    frequence: 'Chaque samedi',
    couleur: '#7B68EE',
    dernierEpisode: {
      titre: 'Ep. 21 — La scène afrobeats camerounaise explose en Europe',
      duree: '28:44',
      audioUrl: '',
    },
  },
]

// Player sticky
const playerVisible = ref(false)
const playerData = ref({
  titre: '',
  podcast: '',
  audioUrl: '',
  cover: '',
})

const jouerEpisode = (podcast: typeof podcasts[0]) => {
  playerData.value = {
    titre: podcast.dernierEpisode.titre,
    podcast: podcast.nom,
    audioUrl: podcast.dernierEpisode.audioUrl,
    cover: podcast.cover,
  }
  playerVisible.value = true
}

const fermerPlayer = () => {
  playerVisible.value = false
}
</script>

<template>
  <div class="podcasts-page">
    <!-- En-tête -->
    <section class="podcasts-hero">
      <div class="container-roigle">
        <h1 class="podcasts-hero__titre">{{ t('podcasts.title') }}</h1>
        <p class="podcasts-hero__sous">{{ t('podcasts.subtitle') }}</p>
      </div>
    </section>

    <!-- Grille podcasts -->
    <section class="podcasts-grille-section">
      <div class="container-roigle">
        <div class="podcasts-grille">
          <article
            v-for="pod in podcasts"
            :key="pod.id"
            class="podcast-card"
          >
            <img :src="pod.cover" :alt="pod.nom" class="podcast-card__cover" loading="lazy" />
            <div class="podcast-card__body">
              <div class="podcast-card__meta">
                <span class="podcast-card__episodes" :style="{ color: pod.couleur }">{{ pod.episodes }} {{ t('podcasts.episodes') }}</span>
                <span class="podcast-card__freq">{{ pod.frequence }}</span>
              </div>
              <h2 class="podcast-card__nom">{{ pod.nom }}</h2>
              <p class="podcast-card__desc">{{ pod.description }}</p>

              <!-- Dernier épisode -->
              <div class="podcast-card__dernier">
                <span class="podcast-card__dernier-label">{{ t('podcasts.latestEpisode') }}</span>
                <p class="podcast-card__dernier-titre">{{ pod.dernierEpisode.titre }}</p>
                <div class="podcast-card__dernier-actions">
                  <button class="podcast-card__play" :style="{ backgroundColor: pod.couleur }" @click="jouerEpisode(pod)">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    {{ t('podcasts.listen') }}
                  </button>
                  <span class="podcast-card__duree">{{ pod.dernierEpisode.duree }}</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Player sticky -->
    <Transition name="player">
      <AudioPlayer
        v-if="playerVisible"
        :titre="playerData.titre"
        :podcast="playerData.podcast"
        :audio-url="playerData.audioUrl"
        :cover="playerData.cover"
        @close="fermerPlayer"
      />
    </Transition>
  </div>
</template>

<style scoped>
.podcasts-hero {
  background: linear-gradient(135deg, #1E6EB5 0%, #1557A0 100%);
  padding: 2.5rem 0 2rem;
}

.podcasts-hero__titre {
  font-size: 2rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 0.375rem;
}

.podcasts-hero__sous {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.75);
  margin: 0;
}

.podcasts-grille-section {
  padding: 2.5rem 0 3rem;
}

.podcasts-grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .podcasts-grille { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .podcasts-grille { grid-template-columns: repeat(3, 1fr); }
}

.podcast-card {
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: box-shadow 250ms ease, transform 250ms ease;
}

.podcast-card:hover {
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.14);
  transform: translateY(-3px);
}

.podcast-card__cover {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.podcast-card__body {
  padding: 1.25rem;
}

.podcast-card__meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.podcast-card__episodes {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.podcast-card__freq {
  font-size: 0.75rem;
  color: #999999;
}

.podcast-card__nom {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0F1923;
  margin: 0 0 0.5rem;
}

.podcast-card__desc {
  font-size: 0.875rem;
  color: #666666;
  line-height: 1.5;
  margin: 0 0 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.podcast-card__dernier {
  background: #F8F8F8;
  border-radius: 8px;
  padding: 0.875rem;
}

.podcast-card__dernier-label {
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #999999;
  letter-spacing: 0.04em;
}

.podcast-card__dernier-titre {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #0F1923;
  margin: 0.25rem 0 0.75rem;
  line-height: 1.4;
}

.podcast-card__dernier-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.podcast-card__play {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.875rem;
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 600;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  transition: opacity 150ms ease;
}

.podcast-card__play:hover { opacity: 0.85; }

.podcast-card__duree {
  font-size: 0.75rem;
  color: #999999;
}

/* Transition player */
.player-enter-active { transition: transform 300ms ease, opacity 200ms ease; }
.player-leave-active { transition: transform 250ms ease, opacity 200ms ease; }
.player-enter-from, .player-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>

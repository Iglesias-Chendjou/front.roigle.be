<script setup lang="ts">
interface Props {
  titre: string
  thumbnail: string
  duree: string
  date: string
  categorie: string
  couleur?: string
  embedUrl: string
}

const props = withDefaults(defineProps<Props>(), {
  couleur: '#1E6EB5',
})

const ouvert = ref(false)
</script>

<template>
  <div class="video-card">
    <!-- Thumbnail avec bouton play -->
    <div v-if="!ouvert" class="video-card__thumb" @click="ouvert = true">
      <img :src="thumbnail" :alt="titre" class="video-card__img" loading="lazy" />
      <div class="video-card__overlay">
        <svg class="video-card__play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8 5v14l11-7z"/>
        </svg>
      </div>
      <span class="video-card__duree">{{ duree }}</span>
    </div>

    <!-- Iframe embed (affiché au clic) -->
    <div v-else class="video-card__embed">
      <iframe
        :src="embedUrl"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
        loading="lazy"
      />
    </div>

    <!-- Infos -->
    <div class="video-card__body">
      <span class="video-card__cat" :style="{ color: couleur }">{{ categorie }}</span>
      <h3 class="video-card__titre">{{ titre }}</h3>
      <span class="video-card__date">{{ date }}</span>
    </div>
  </div>
</template>

<style scoped>
.video-card {
  background: #ffffff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: box-shadow 200ms ease, transform 200ms ease;
}

.video-card:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.video-card__thumb {
  position: relative;
  cursor: pointer;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.video-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 300ms ease;
}

.video-card__thumb:hover .video-card__img {
  transform: scale(1.05);
}

.video-card__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.3);
  transition: background 200ms ease;
}

.video-card__thumb:hover .video-card__overlay {
  background: rgba(0, 0, 0, 0.5);
}

.video-card__play {
  width: 48px;
  height: 48px;
  color: #ffffff;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.3));
}

.video-card__duree {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.8);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.125rem 0.5rem;
  border-radius: 4px;
}

.video-card__embed {
  aspect-ratio: 16 / 9;
}

.video-card__embed iframe {
  width: 100%;
  height: 100%;
}

.video-card__body {
  padding: 0.875rem 1rem;
}

.video-card__cat {
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.video-card__titre {
  font-size: 0.9375rem;
  font-weight: 600;
  color: #0F1923;
  margin: 0.25rem 0 0.375rem;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.video-card__date {
  font-size: 0.75rem;
  color: #999999;
}
</style>

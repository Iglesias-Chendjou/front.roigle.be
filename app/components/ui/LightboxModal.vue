<script setup lang="ts">
interface Photo {
  src: string
  alt: string
  legende?: string
}

const props = defineProps<{
  photos: Photo[]
  index: number
}>()

const emit = defineEmits<{
  close: []
  navigate: [index: number]
}>()

const currentIndex = ref(props.index)

watch(() => props.index, (val) => { currentIndex.value = val })

const photo = computed(() => props.photos[currentIndex.value]!)

const precedent = () => {
  currentIndex.value = (currentIndex.value - 1 + props.photos.length) % props.photos.length
  emit('navigate', currentIndex.value)
}

const suivant = () => {
  currentIndex.value = (currentIndex.value + 1) % props.photos.length
  emit('navigate', currentIndex.value)
}

// Navigation clavier
onMounted(() => {
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') emit('close')
    if (e.key === 'ArrowLeft') precedent()
    if (e.key === 'ArrowRight') suivant()
  }
  window.addEventListener('keydown', onKey)
  onUnmounted(() => window.removeEventListener('keydown', onKey))
})
</script>

<template>
  <Teleport to="body">
    <Transition name="lightbox">
      <div class="lightbox" role="dialog" aria-modal="true" aria-label="Galerie photo">
        <!-- Fond sombre -->
        <div class="lightbox__fond" @click="emit('close')" />

        <!-- Contenu -->
        <div class="lightbox__contenu">
          <!-- Bouton fermer -->
          <button class="lightbox__fermer" aria-label="Fermer" @click="emit('close')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>

          <!-- Navigation gauche -->
          <button v-if="photos.length > 1" class="lightbox__nav lightbox__nav--prev" aria-label="Photo précédente" @click="precedent">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
          </button>

          <!-- Image -->
          <div class="lightbox__image-wrap">
            <img :src="photo.src" :alt="photo.alt" class="lightbox__image" />
            <p v-if="photo.legende" class="lightbox__legende">{{ photo.legende }}</p>
            <p class="lightbox__compteur">{{ currentIndex + 1 }} / {{ photos.length }}</p>
          </div>

          <!-- Navigation droite -->
          <button v-if="photos.length > 1" class="lightbox__nav lightbox__nav--next" aria-label="Photo suivante" @click="suivant">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 500;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox__fond {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.92);
  backdrop-filter: blur(4px);
}

.lightbox__contenu {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 2rem;
}

.lightbox__fermer {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 50%;
  color: #ffffff;
  cursor: pointer;
  transition: background 150ms ease;
  z-index: 2;
}

.lightbox__fermer:hover { background: rgba(255, 255, 255, 0.2); }

.lightbox__fermer svg { width: 24px; height: 24px; }

.lightbox__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 50%;
  color: #ffffff;
  cursor: pointer;
  transition: background 150ms ease;
  z-index: 2;
}

.lightbox__nav:hover { background: rgba(255, 255, 255, 0.25); }
.lightbox__nav svg { width: 24px; height: 24px; }
.lightbox__nav--prev { left: 1rem; }
.lightbox__nav--next { right: 1rem; }

.lightbox__image-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 90vw;
  max-height: 85vh;
}

.lightbox__image {
  max-width: 100%;
  max-height: 75vh;
  object-fit: contain;
  border-radius: 4px;
}

.lightbox__legende {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9375rem;
  text-align: center;
  margin: 1rem 0 0;
  max-width: 600px;
}

.lightbox__compteur {
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.8125rem;
  margin: 0.5rem 0 0;
}

/* Transitions */
.lightbox-enter-active { transition: opacity 250ms ease; }
.lightbox-leave-active { transition: opacity 200ms ease; }
.lightbox-enter-from, .lightbox-leave-to { opacity: 0; }
</style>

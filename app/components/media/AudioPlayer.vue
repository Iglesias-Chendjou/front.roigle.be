<script setup lang="ts">
interface Props {
  titre: string
  podcast: string
  audioUrl: string
  cover: string
}

const props = defineProps<Props>()
const emit = defineEmits<{ close: [] }>()

const audioRef = ref<HTMLAudioElement | null>(null)
const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const progress = computed(() => duration.value > 0 ? (currentTime.value / duration.value) * 100 : 0)

const togglePlay = () => {
  if (!audioRef.value) return
  if (isPlaying.value) {
    audioRef.value.pause()
  } else {
    audioRef.value.play()
  }
  isPlaying.value = !isPlaying.value
}

const onTimeUpdate = () => {
  if (audioRef.value) currentTime.value = audioRef.value.currentTime
}

const onLoadedMetadata = () => {
  if (audioRef.value) duration.value = audioRef.value.duration
}

const onEnded = () => {
  isPlaying.value = false
  currentTime.value = 0
}

const seekTo = (e: MouseEvent) => {
  if (!audioRef.value) return
  const bar = e.currentTarget as HTMLElement
  const rect = bar.getBoundingClientRect()
  const pct = (e.clientX - rect.left) / rect.width
  audioRef.value.currentTime = pct * duration.value
}

// Formater temps mm:ss
const formatTime = (sec: number) => {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}
</script>

<template>
  <div class="audio-player">
    <audio
      ref="audioRef"
      :src="audioUrl"
      preload="metadata"
      @timeupdate="onTimeUpdate"
      @loadedmetadata="onLoadedMetadata"
      @ended="onEnded"
    />

    <div class="audio-player__inner">
      <!-- Cover art -->
      <img :src="cover" :alt="titre" class="audio-player__cover" />

      <!-- Infos -->
      <div class="audio-player__info">
        <span class="audio-player__podcast">{{ podcast }}</span>
        <span class="audio-player__titre">{{ titre }}</span>
      </div>

      <!-- Contrôles -->
      <div class="audio-player__controls">
        <!-- Play/Pause -->
        <button class="audio-player__btn" :aria-label="isPlaying ? 'Pause' : 'Play'" @click="togglePlay">
          <!-- Play -->
          <svg v-if="!isPlaying" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
          <!-- Pause -->
          <svg v-else class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
          </svg>
        </button>

        <!-- Barre de progression -->
        <div class="audio-player__progress-wrap" @click="seekTo">
          <div class="audio-player__progress-bg">
            <div class="audio-player__progress" :style="{ width: progress + '%' }" />
          </div>
        </div>

        <!-- Temps -->
        <span class="audio-player__time">
          {{ formatTime(currentTime) }} / {{ formatTime(duration) }}
        </span>
      </div>

      <!-- Fermer -->
      <button class="audio-player__close" aria-label="Fermer le lecteur" @click="emit('close')">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.audio-player {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 150;
  background: #111111;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.3);
}

.audio-player__inner {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.625rem 1rem;
}

.audio-player__cover {
  width: 44px;
  height: 44px;
  border-radius: 6px;
  object-fit: cover;
  flex-shrink: 0;
}

.audio-player__info {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex-shrink: 0;
  max-width: 180px;
}

.audio-player__podcast {
  font-size: 0.6875rem;
  font-weight: 700;
  color: #1E6EB5;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.audio-player__titre {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.audio-player__controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
}

.audio-player__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #1E6EB5;
  color: #ffffff;
  border: none;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 150ms ease;
}

.audio-player__btn:hover {
  background: #1557A0;
}

.audio-player__progress-wrap {
  flex: 1;
  cursor: pointer;
  padding: 8px 0;
  display: none;
}

@media (min-width: 640px) {
  .audio-player__progress-wrap { display: block; }
}

.audio-player__progress-bg {
  height: 4px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
  overflow: hidden;
}

.audio-player__progress {
  height: 100%;
  background: #1E6EB5;
  border-radius: 2px;
  transition: width 100ms linear;
}

.audio-player__time {
  font-size: 0.6875rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  white-space: nowrap;
  flex-shrink: 0;
  display: none;
}

@media (min-width: 640px) {
  .audio-player__time { display: block; }
}

.audio-player__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  flex-shrink: 0;
  border-radius: 50%;
  transition: color 150ms ease, background 150ms ease;
}

.audio-player__close:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
}
</style>

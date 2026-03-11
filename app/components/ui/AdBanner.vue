<script setup lang="ts">
const props = defineProps<{
  slot?: string
  format?: 'banner' | 'rectangle' | 'leaderboard'
}>()

// Dimensions selon le format AdSense standard
const dimensions = computed(() => {
  switch (props.format) {
    case 'leaderboard': return { width: '728px', height: '90px', label: '728 × 90' }
    case 'rectangle':   return { width: '336px', height: '280px', label: '336 × 280' }
    default:            return { width: '300px', height: '250px', label: '300 × 250' }
  }
})

const isDev = process.dev

// Initialise AdSense en production
onMounted(() => {
  if (!isDev && typeof window !== 'undefined') {
    try {
      ;(window as any).adsbygoogle = (window as any).adsbygoogle || []
      ;(window as any).adsbygoogle.push({})
    } catch {}
  }
})
</script>

<template>
  <div class="ad-wrapper" :class="`ad-wrapper--${format ?? 'banner'}`" aria-label="Publicité" role="complementary">
    <!-- Placeholder développement -->
    <div
      v-if="isDev"
      class="ad-placeholder"
      :style="{ width: dimensions.width, height: dimensions.height }"
    >
      <span class="ad-placeholder__icone" aria-hidden="true">📢</span>
      <span class="ad-placeholder__label">Publicité</span>
      <span class="ad-placeholder__size">{{ dimensions.label }}</span>
    </div>

    <!-- Bloc AdSense production -->
    <ins
      v-else
      class="adsbygoogle"
      :style="{ display: 'block', width: dimensions.width, height: dimensions.height }"
      data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
      :data-ad-slot="slot"
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  </div>
</template>

<style scoped>
.ad-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

/* Leaderboard : masqué sur mobile */
.ad-wrapper--leaderboard {
  display: none;
}

@media (min-width: 768px) {
  .ad-wrapper--leaderboard {
    display: flex;
  }
}

/* Placeholder dev */
.ad-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  background: #f9f9f9;
  border: 2px dashed #E5E5E5;
  border-radius: 6px;
  max-width: 100%;
}

.ad-placeholder__icone {
  font-size: 1.25rem;
  line-height: 1;
}

.ad-placeholder__label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #BBBBBB;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.ad-placeholder__size {
  font-size: 0.6875rem;
  color: #CCCCCC;
}
</style>

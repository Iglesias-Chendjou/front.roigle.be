<script setup lang="ts">
// Bannières publicitaires latérales (side rails / wallpaper)
// Visibles uniquement sur les écrans ≥ 1680px (assez large pour laisser 160px de chaque côté)
// Format standard : 160×600 (half page skyscraper)

const isDev = process.dev

onMounted(() => {
  if (!isDev && typeof window !== 'undefined') {
    try {
      const ads = (window as any).adsbygoogle = (window as any).adsbygoogle || []
      ads.push({})
      ads.push({})
    } catch {}
  }
})
</script>

<template>
  <!-- Gauche -->
  <div class="side-rail side-rail--gauche" aria-label="Publicité" role="complementary">
    <div v-if="isDev" class="side-rail__placeholder">
      <span class="side-rail__label">Pub</span>
      <span class="side-rail__size">160×600</span>
    </div>
    <ins
      v-else
      class="adsbygoogle"
      style="display:block;width:160px;height:600px"
      data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
      data-ad-slot="2233445566"
      data-ad-format="auto"
    />
  </div>

  <!-- Droite -->
  <div class="side-rail side-rail--droite" aria-label="Publicité" role="complementary">
    <div v-if="isDev" class="side-rail__placeholder">
      <span class="side-rail__label">Pub</span>
      <span class="side-rail__size">160×600</span>
    </div>
    <ins
      v-else
      class="adsbygoogle"
      style="display:block;width:160px;height:600px"
      data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
      data-ad-slot="3344556677"
      data-ad-format="auto"
    />
  </div>
</template>

<style scoped>
.side-rail {
  position: fixed;
  top: 180px; /* sous topbar + header + leaderboard */
  z-index: 40;
  width: 160px;

  /* Masqué par défaut — visible seulement si assez de place */
  display: none;
}

/* Visible uniquement quand l'écran dépasse 1280px + 2×(20px gap + 160px ad) = 1640px */
@media (min-width: 1660px) {
  .side-rail { display: block; }

  .side-rail--gauche {
    left: max(8px, calc(50% - 640px - 180px));
  }

  .side-rail--droite {
    right: max(8px, calc(50% - 640px - 180px));
  }
}

/* Placeholder dev */
.side-rail__placeholder {
  width: 160px;
  height: 600px;
  background: #f9f9f9;
  border: 2px dashed #E5E5E5;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
}

.side-rail__label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #CCCCCC;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.side-rail__size {
  font-size: 0.6875rem;
  color: #DDDDDD;
}
</style>

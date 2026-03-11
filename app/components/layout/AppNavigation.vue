<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

// Rubriques éditoriales avec libellés traduits
const categories = computed(() => [
  { label: t('categories.transfertArgent'), slug: 'transfert-argent', couleur: '#1E6EB5' },
  { label: t('categories.investirCameroun'), slug: 'investir-cameroun', couleur: '#BD3617' },
  { label: t('categories.visaImmigration'), slug: 'visa-immigration', couleur: '#4A90E2' },
  { label: t('categories.emploiCarriere'), slug: 'emploi-carriere', couleur: '#7B68EE' },
  { label: t('categories.actuDiaspora'), slug: 'actu-diaspora', couleur: '#EE9D24' },
])

// Vérifie si la catégorie est active
const estActive = (slug: string) =>
  route.path.includes(`/categorie/${slug}`)
</script>

<template>
  <!-- Barre de navigation secondaire — catégories -->
  <nav class="nav-categories" aria-label="Navigation par rubrique">
    <div class="container-roigle">
      <ul class="nav-categories__liste">
        <li
          v-for="cat in categories"
          :key="cat.slug"
          class="nav-categories__item"
        >
          <NuxtLink
            :to="localePath(`/categorie/${cat.slug}`)"
            class="nav-categories__lien"
            :class="{ 'nav-categories__lien--actif': estActive(cat.slug) }"
            :style="estActive(cat.slug) ? { borderBottomColor: cat.couleur, color: cat.couleur } : {}"
          >
            {{ cat.label }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.nav-categories {
  background-color: #F5F5F5;
  border-bottom: 1px solid #E5E5E5;
  overflow-x: auto;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE */
}

.nav-categories::-webkit-scrollbar {
  display: none; /* Chrome/Safari */
}

.nav-categories__liste {
  display: flex;
  align-items: center;
  gap: 0;
  list-style: none;
  margin: 0;
  padding: 0;
  white-space: nowrap;
}

.nav-categories__lien {
  display: inline-block;
  padding: 0.625rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #666666;
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: color 150ms ease, border-color 150ms ease;
  white-space: nowrap;
}

.nav-categories__lien:hover {
  color: #0F1923;
  background-color: rgba(0, 0, 0, 0.03);
}

.nav-categories__lien--actif {
  font-weight: 600;
  /* couleur et border-bottom appliqués via :style inline dynamique */
}
</style>

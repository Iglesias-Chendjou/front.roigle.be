<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

// Tags tendance (mock — en prod, Strapi agrège les tags populaires)
const tags = computed(() => [
  { label: 'Lions Indomptables', slug: 'lions-indomptables', couleur: '#BD3617' },
  { label: 'CAN 2026', slug: 'can-2026', couleur: '#BD3617' },
  { label: 'Transfert d\'argent', slug: 'transfert-argent', couleur: '#1E6EB5' },
  { label: 'Diaspora', slug: 'diaspora', couleur: '#7B68EE' },
  { label: 'Immobilier Cameroun', slug: 'immobilier-cameroun', couleur: '#EE9D24' },
  { label: 'Paul Biya', slug: 'paul-biya', couleur: '#1E6EB5' },
  { label: 'CEMAC', slug: 'cemac', couleur: '#4A90E2' },
  { label: 'Mobile Money', slug: 'mobile-money', couleur: '#1E6EB5' },
  { label: 'Visa Schengen', slug: 'visa-schengen', couleur: '#4A90E2' },
  { label: 'Startups Cameroun', slug: 'startups-cameroun', couleur: '#EE9D24' },
])
</script>

<template>
  <section class="trending-tags">
    <div class="container-roigle">
      <div class="trending-tags__inner">
        <span class="trending-tags__label">
          <svg class="trending-tags__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
          </svg>
          {{ t('trending.label') }}
        </span>
        <div class="trending-tags__list">
          <NuxtLink
            v-for="tag in tags"
            :key="tag.slug"
            :to="localePath(`/recherche?q=${encodeURIComponent(tag.slug)}`)"
            class="trending-tags__tag"
          >
            #{{ tag.label }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trending-tags {
  padding: 1.25rem 0;
  background: #F8F8F8;
  border-top: 1px solid #E5E5E5;
  border-bottom: 1px solid #E5E5E5;
}

.trending-tags__inner {
  display: flex;
  align-items: center;
  gap: 1rem;
  overflow-x: auto;
  scrollbar-width: none;
}

.trending-tags__inner::-webkit-scrollbar { display: none; }

.trending-tags__label {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.8125rem;
  font-weight: 700;
  color: #0F1923;
  white-space: nowrap;
  flex-shrink: 0;
}

.trending-tags__icon {
  width: 16px;
  height: 16px;
  color: #BD3617;
}

.trending-tags__list {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  scrollbar-width: none;
}

.trending-tags__list::-webkit-scrollbar { display: none; }

.trending-tags__tag {
  display: inline-block;
  padding: 0.3rem 0.75rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #1E6EB5;
  background: rgba(0, 122, 94, 0.08);
  border-radius: 100px;
  text-decoration: none;
  white-space: nowrap;
  transition: background 150ms ease, color 150ms ease;
}

.trending-tags__tag:hover {
  background: #1E6EB5;
  color: #ffffff;
}
</style>

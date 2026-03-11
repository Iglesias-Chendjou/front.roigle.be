<script setup lang="ts">
import type { NuxtError } from '#app'

const { t } = useI18n()
const localePath = useLocalePath()

const props = defineProps<{ error: NuxtError }>()

const { data: articlesSuggeres } = await useLatestArticles(3)

const handleError = () => clearError({ redirect: localePath('/') })

// SEO
useSeoMeta({
  title: `${props.error.statusCode} — Roigle`,
  description: 'Page introuvable sur Roigle.',
  robots: 'noindex',
})
</script>

<template>
  <div class="page-erreur">
    <div class="container-roigle py-16">

      <!-- Illustration drapeau camerounais -->
      <div class="erreur__illustration">
        <div class="erreur__drapeau">
          <span class="erreur__bande" style="background: #1E6EB5" />
          <span class="erreur__bande erreur__bande--etoile" style="background: #BD3617">
            <svg class="erreur__etoile" viewBox="0 0 24 24" fill="#EE9D24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          </span>
          <span class="erreur__bande" style="background: #EE9D24" />
        </div>
      </div>

      <!-- Code erreur -->
      <h1 class="erreur__code">{{ error.statusCode }}</h1>
      <p class="erreur__titre">{{ t('error.title') }}</p>
      <p class="erreur__description">{{ t('error.description') }}</p>

      <!-- Boutons -->
      <div class="erreur__actions">
        <button class="btn-primaire" @click="handleError">
          {{ t('error.backHome') }}
        </button>
        <NuxtLink :to="localePath('/recherche')" class="btn-secondaire">
          {{ t('error.search') }}
        </NuxtLink>
      </div>

      <!-- Articles suggérés -->
      <section v-if="articlesSuggeres?.length" class="erreur__suggestions">
        <h2 class="erreur__suggestions-titre">{{ t('error.suggested') }}</h2>
        <div class="erreur__grille">
          <ArticleCard
            v-for="art in articlesSuggeres"
            :key="art.slug"
            :article="art"
          />
        </div>
      </section>

    </div>
  </div>
</template>

<style scoped>
.page-erreur {
  background: #ffffff;
  min-height: 80vh;
  text-align: center;
}

/* Illustration drapeau */
.erreur__illustration {
  margin-bottom: 2rem;
  display: flex;
  justify-content: center;
}

.erreur__drapeau {
  display: flex;
  gap: 0;
  width: 120px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
}

.erreur__bande {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.erreur__bande--etoile {
  position: relative;
}

.erreur__etoile {
  width: 28px;
  height: 28px;
}

/* Textes */
.erreur__code {
  font-size: 6rem;
  font-weight: 900;
  color: #E5E5E5;
  line-height: 1;
  margin: 0 0 0.5rem;
}

.erreur__titre {
  font-size: 1.75rem;
  font-weight: 800;
  color: #0F1923;
  margin: 0 0 0.75rem;
}

.erreur__description {
  font-size: 1.0625rem;
  color: #666666;
  max-width: 480px;
  margin: 0 auto 2rem;
  line-height: 1.6;
}

/* Boutons */
.erreur__actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 4rem;
}

/* Suggestions */
.erreur__suggestions {
  border-top: 1px solid #E5E5E5;
  padding-top: 3rem;
  text-align: left;
}

.erreur__suggestions-titre {
  font-size: 1.375rem;
  font-weight: 800;
  color: #0F1923;
  margin: 0 0 1.5rem;
  border-left: 4px solid #1E6EB5;
  padding-left: 0.75rem;
}

.erreur__grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .erreur__grille { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .erreur__grille { grid-template-columns: repeat(3, 1fr); }
}
</style>

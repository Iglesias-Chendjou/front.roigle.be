<script setup lang="ts">
import type { Article } from '~/composables/useArticles'

const props = defineProps<{
  articlePrincipal: Article
  articlesSecondaires: Article[]
}>()

const dateFormatee = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

const texteBadge = (couleur: string) =>
  couleur === '#EE9D24' ? '#0F1923' : '#ffffff'
</script>

<template>
  <section class="hero" aria-label="À la une">
    <div class="container-roigle py-6">
      <div class="hero__grille">

        <!-- Colonne gauche : article principal (60%) -->
        <article class="hero__principal">
          <NuxtLink :to="`/article/${articlePrincipal.slug}`" class="hero__principal-lien" tabindex="-1" aria-hidden="true">
            <!-- Grande image (lien décoratif — le titre ci-dessous est le lien principal) -->
            <div class="hero__principal-image-wrapper">
              <img
                :src="articlePrincipal.image"
                :alt="articlePrincipal.titre"
                class="hero__principal-image"
                loading="eager"
                fetchpriority="high"
                decoding="async"
              />
              <!-- Badge catégorie -->
              <span
                class="hero__badge"
                :style="{ backgroundColor: articlePrincipal.categorie.couleur, color: texteBadge(articlePrincipal.categorie.couleur) }"
              >
                {{ articlePrincipal.categorie.nom }}
              </span>
            </div>
          </NuxtLink>

          <!-- Contenu texte -->
          <div class="hero__principal-corps">
            <h1 class="hero__principal-titre">
              <NuxtLink
                :to="`/article/${articlePrincipal.slug}`"
                class="hero__principal-titre-lien"
              >
                {{ articlePrincipal.titre }}
              </NuxtLink>
            </h1>
            <p class="hero__principal-excerpt">{{ articlePrincipal.excerpt }}</p>
            <div class="hero__meta">
              <span class="hero__auteur">{{ articlePrincipal.auteur.nom }}</span>
              <span class="hero__separateur" aria-hidden="true">·</span>
              <time :datetime="articlePrincipal.publie_le">
                {{ dateFormatee(articlePrincipal.publie_le) }}
              </time>
              <span class="hero__separateur" aria-hidden="true">·</span>
              <span>{{ articlePrincipal.lu_en }} min de lecture</span>
            </div>
          </div>
        </article>

        <!-- Colonne droite : 3 articles secondaires (40%) -->
        <div class="hero__secondaires">
          <article
            v-for="art in articlesSecondaires.slice(0, 3)"
            :key="art.slug"
            class="hero__secondaire"
          >
            <NuxtLink :to="`/article/${art.slug}`" class="hero__secondaire-lien">
              <!-- Miniature -->
              <div class="hero__secondaire-image-wrapper">
                <img
                  :src="art.image"
                  :alt="art.titre"
                  class="hero__secondaire-image"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <!-- Texte -->
              <div class="hero__secondaire-corps">
                <span
                  class="hero__secondaire-badge"
                  :style="{ color: art.categorie.couleur, borderColor: art.categorie.couleur }"
                >
                  {{ art.categorie.nom }}
                </span>
                <h2 class="hero__secondaire-titre">{{ art.titre }}</h2>
                <div class="hero__meta hero__meta--small">
                  <time :datetime="art.publie_le">{{ dateFormatee(art.publie_le) }}</time>
                  <span class="hero__separateur" aria-hidden="true">·</span>
                  <span>{{ art.lu_en }} min</span>
                </div>
              </div>
            </NuxtLink>
          </article>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---- Grille hero 60/40 ---- */
.hero {
  background: #ffffff;
  border-bottom: 1px solid #E5E5E5;
}

.hero__grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 1024px) {
  .hero__grille {
    grid-template-columns: 3fr 2fr;
    gap: 2rem;
  }
}

/* ---- Article principal ---- */
.hero__principal {
  display: flex;
  flex-direction: column;
}

.hero__principal-lien {
  display: block;
  text-decoration: none;
}

.hero__principal-image-wrapper {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  overflow: hidden;
  background: #E5E5E5;
}

.hero__principal-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 400ms ease;
}

.hero__principal:hover .hero__principal-image {
  transform: scale(1.02);
}

.hero__badge {
  position: absolute;
  top: 12px;
  left: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.25rem 0.65rem;
  border-radius: 3px;
}

.hero__principal-corps {
  padding-top: 1.125rem;
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}

.hero__principal-titre {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 800;
  line-height: 1.25;
  color: #0F1923;
}

@media (min-width: 1024px) {
  .hero__principal-titre { font-size: 2rem; }
}

.hero__principal-titre-lien {
  color: inherit;
  text-decoration: none;
  transition: color 150ms ease;
}

.hero__principal-titre-lien:hover {
  color: #1E6EB5;
}

.hero__principal-excerpt {
  margin: 0;
  font-size: 1rem;
  color: #555555;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ---- Articles secondaires ---- */
.hero__secondaires {
  display: flex;
  flex-direction: column;
  gap: 0;
  border-top: 1px solid #E5E5E5;
}

@media (min-width: 768px) {
  .hero__secondaires {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    border-top: none;
  }
}

@media (min-width: 1024px) {
  .hero__secondaires {
    display: flex;
    flex-direction: column;
    gap: 0;
    border-top: 1px solid #E5E5E5;
  }
}

.hero__secondaire {
  border-bottom: 1px solid #F0F0F0;
}

.hero__secondaire:last-child {
  border-bottom: none;
}

.hero__secondaire-lien {
  display: flex;
  align-items: flex-start;
  gap: 0.875rem;
  padding: 1rem 0;
  text-decoration: none;
  transition: opacity 150ms ease;
}

.hero__secondaire-lien:hover {
  opacity: 0.82;
}

@media (min-width: 768px) and (max-width: 1023px) {
  .hero__secondaire-lien {
    flex-direction: column;
    padding: 0;
  }
}

/* Miniature */
.hero__secondaire-image-wrapper {
  flex-shrink: 0;
  width: 110px;
  aspect-ratio: 16 / 9;
  border-radius: 5px;
  overflow: hidden;
  background: #E5E5E5;
}

@media (min-width: 768px) and (max-width: 1023px) {
  .hero__secondaire-image-wrapper {
    width: 100%;
  }
}

.hero__secondaire-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 300ms ease;
}

.hero__secondaire-lien:hover .hero__secondaire-image {
  transform: scale(1.04);
}

.hero__secondaire-corps {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1;
}

.hero__secondaire-badge {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-left: 2px solid;
  padding-left: 0.4rem;
}

.hero__secondaire-titre {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.35;
  color: #0F1923;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ---- Meta ---- */
.hero__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.35rem;
  font-size: 0.85rem;
  color: #888888;
}

.hero__meta--small {
  font-size: 0.775rem;
}

.hero__auteur { font-weight: 500; color: #555; }
.hero__separateur { color: #CCCCCC; }
</style>

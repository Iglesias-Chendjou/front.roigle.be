<script setup lang="ts">
interface Article {
  slug: string
  titre: string
  excerpt: string
  image: string
  categorie: { nom: string; slug: string; couleur: string }
  auteur: { nom: string; avatar: string; role: string }
  publie_le: string
  lu_en: number
}

const props = defineProps<{ article: Article }>()

// Formatage de la date en français
const dateFormatee = computed(() => {
  const d = new Date(props.article.publie_le)
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
})

// Couleur de texte selon luminosité du badge (jaune → texte sombre)
const texteBadge = computed(() =>
  props.article.categorie.couleur === '#EE9D24' ? '#0F1923' : '#ffffff'
)
</script>

<template>
  <article class="card">
    <NuxtLink :to="`/article/${article.slug}`" class="card__lien" tabindex="-1" aria-hidden="true">
      <!-- Image 16/9 avec lazy loading -->
      <div class="card__image-wrapper">
        <img
          :src="article.image"
          :alt="article.titre"
          class="card__image"
          loading="lazy"
          decoding="async"
        />
        <!-- Badge catégorie sur l'image -->
        <span
          class="card__badge"
          :style="{ backgroundColor: article.categorie.couleur, color: texteBadge }"
        >
          {{ article.categorie.nom }}
        </span>
      </div>
    </NuxtLink>

    <div class="card__corps">
      <!-- Titre -->
      <h3 class="card__titre">
        <NuxtLink :to="`/article/${article.slug}`" class="card__titre-lien">
          {{ article.titre }}
        </NuxtLink>
      </h3>

      <!-- Meta : auteur + date + lecture -->
      <div class="card__meta">
        <span class="card__auteur">{{ article.auteur.nom }}</span>
        <span class="card__separateur" aria-hidden="true">·</span>
        <time :datetime="article.publie_le">{{ dateFormatee }}</time>
        <span class="card__separateur" aria-hidden="true">·</span>
        <span>{{ article.lu_en }} min</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  background: #ffffff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0,0,0,0.07);
  transition: box-shadow 200ms ease, transform 200ms ease;
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* Hover desktop uniquement (pas de hover sur tactile) */
@media (hover: hover) {
  .card:hover {
    box-shadow: 0 6px 20px rgba(0,0,0,0.11);
    transform: translateY(-2px);
  }
}

/* Feedback tactile mobile */
.card:active {
  transform: scale(0.985);
  box-shadow: 0 2px 8px rgba(0,0,0,0.09);
}

/* ---- Image ---- */
.card__lien {
  display: block;
  text-decoration: none;
}

.card__image-wrapper {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #E5E5E5;
}

.card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 300ms ease;
}

@media (hover: hover) {
  .card:hover .card__image {
    transform: scale(1.03);
  }
}

/* ---- Badge catégorie ---- */
.card__badge {
  position: absolute;
  top: 10px;
  left: 10px;
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.2rem 0.55rem;
  border-radius: 3px;
  line-height: 1.4;
}

/* ---- Corps ---- */
.card__corps {
  padding: 0.875rem 1rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

/* ---- Titre ---- */
.card__titre {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.4;
  /* 2 lignes max */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card__titre-lien {
  color: #0F1923;
  text-decoration: none;
  transition: color 150ms ease;
}

.card__titre-lien:hover,
.card:hover .card__titre-lien {
  color: #1E6EB5;
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* ---- Meta ---- */
.card__meta {
  font-size: 0.8rem;
  color: #888888;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: auto;
}

.card__auteur {
  font-weight: 500;
  color: #666666;
}

.card__separateur {
  color: #CCCCCC;
}
</style>

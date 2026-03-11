<script setup lang="ts">
const route  = useRoute()
const router = useRouter()
const { fetchSearch, CATEGORIES } = useArticles()
const { t } = useI18n()
const localePath = useLocalePath()

const query = computed(() => (route.query.q as string) ?? '')
const inputLocal = ref(query.value)

// Filtres
const filtreRubrique = ref((route.query.cat as string) ?? '')
const filtreTri = ref((route.query.tri as string) ?? 'pertinence')

// Options de tri
const optionsTri = computed(() => [
  { value: 'pertinence', label: t('search.sortRelevance') },
  { value: 'recent', label: t('search.sortRecent') },
  { value: 'ancien', label: t('search.sortOldest') },
])

// Rubriques pour filtre
const rubriques = computed(() =>
  Object.values(CATEGORIES).map(c => ({ slug: c.slug, nom: c.nom }))
)

// Pagination
const ARTICLES_PAR_PAGE = 20
const pageCourante = ref(1)

// Fetch SSR + réactif au changement de query
const { data: tousResultats, pending } = await useAsyncData(
  `recherche-${query.value}`,
  () => fetchSearch(query.value, 100),
  { watch: [query] }
)

// Résultats filtrés + triés
const resultatsTraites = computed(() => {
  let items = [...(tousResultats.value ?? [])]

  // Filtre par rubrique
  if (filtreRubrique.value) {
    items = items.filter(a => a.categorie.slug === filtreRubrique.value)
  }

  // Tri
  if (filtreTri.value === 'recent') {
    items.sort((a, b) => new Date(b.publie_le).getTime() - new Date(a.publie_le).getTime())
  } else if (filtreTri.value === 'ancien') {
    items.sort((a, b) => new Date(a.publie_le).getTime() - new Date(b.publie_le).getTime())
  }

  return items
})

// Pagination des résultats
const totalResultats = computed(() => resultatsTraites.value.length)
const totalPages = computed(() => Math.ceil(totalResultats.value / ARTICLES_PAR_PAGE))

const resultatsPagines = computed(() => {
  const debut = (pageCourante.value - 1) * ARTICLES_PAR_PAGE
  return resultatsTraites.value.slice(debut, debut + ARTICLES_PAR_PAGE)
})

// Reset pagination quand filtre change
watch([filtreRubrique, filtreTri], () => { pageCourante.value = 1 })

// Soumettre une nouvelle recherche
const soumettre = () => {
  const q = inputLocal.value.trim()
  if (!q || q === query.value) return
  pageCourante.value = 1
  router.push(localePath(`/recherche?q=${encodeURIComponent(q)}`))
}

// Sync input si l'URL change
watch(query, (val) => { inputLocal.value = val })

// Scroll en haut de page
const scrollHaut = () => { globalThis.window?.scrollTo({ top: 0, behavior: 'smooth' }) }

// SEO
useSeoMeta({
  title: () => query.value ? `"${query.value}" — ${t('search.submit')} | Roigle` : `${t('search.submit')} | Roigle`,
  description: () => `${t('search.seoDesc')} "${query.value}"`,
  robots: 'noindex, follow',
})
</script>

<template>
  <div class="page-recherche">
    <div class="container-roigle py-8">

      <!-- ─── Barre de recherche ─── -->
      <form class="recherche-form" @submit.prevent="soumettre">
        <label for="champ-recherche" class="recherche-label">
          {{ t('search.pageTitle') }}
        </label>
        <div class="recherche-input-groupe">
          <svg class="recherche-input-icone" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input
            id="champ-recherche"
            v-model="inputLocal"
            type="search"
            :placeholder="t('search.placeholder')"
            class="recherche-input"
            autocomplete="off"
          />
          <button type="submit" class="recherche-btn">
            {{ t('search.submit') }}
          </button>
        </div>
      </form>

      <!-- ─── Filtres et tri ─── -->
      <div v-if="query" class="recherche-filtres">
        <!-- Filtre par rubrique -->
        <select v-model="filtreRubrique" class="recherche-select">
          <option value="">{{ t('search.allCategories') }}</option>
          <option v-for="cat in rubriques" :key="cat.slug" :value="cat.slug">
            {{ cat.nom }}
          </option>
        </select>

        <!-- Tri -->
        <select v-model="filtreTri" class="recherche-select">
          <option v-for="opt in optionsTri" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>
      </div>

      <!-- ─── Résultats ─── -->
      <div class="recherche-corps">

        <!-- En-tête résultats -->
        <div v-if="query" class="recherche-entete">
          <h1 class="recherche-titre">
            <template v-if="pending">{{ t('search.searching') }}</template>
            <template v-else-if="totalResultats > 0">
              <span class="recherche-nombre">{{ totalResultats }}</span>
              {{ t('search.resultsFor') }}
              <span class="recherche-query">« {{ query }} »</span>
            </template>
            <template v-else>
              {{ t('search.noResults') }} <span class="recherche-query">« {{ query }} »</span>
            </template>
          </h1>
        </div>

        <!-- Chargement -->
        <div v-if="pending" class="recherche-chargement">
          <svg class="w-8 h-8 animate-spin" viewBox="0 0 24 24" fill="none" aria-label="Chargement">
            <circle cx="12" cy="12" r="10" stroke="#E5E5E5" stroke-width="3"/>
            <path d="M12 2a10 10 0 0110 10" stroke="#1E6EB5" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </div>

        <!-- Grille de résultats -->
        <div v-else-if="resultatsPagines.length > 0" class="recherche-grille">
          <ArticleCard
            v-for="article in resultatsPagines"
            :key="article.slug"
            :article="article"
          />
        </div>

        <!-- Aucun résultat -->
        <div v-else-if="query" class="recherche-vide">
          <p class="text-5xl mb-4">🔍</p>
          <p class="recherche-vide__texte">
            {{ t('search.noResults') }} <strong>« {{ query }} »</strong>
          </p>
          <p class="recherche-vide__suggestion">{{ t('search.trySuggestion') }}</p>
          <div class="recherche-suggestions">
            <NuxtLink :to="localePath('/categorie/transfert-argent')" class="recherche-tag">💸 Transfert</NuxtLink>
            <NuxtLink :to="localePath('/categorie/investir-cameroun')" class="recherche-tag">🏠 Investir</NuxtLink>
            <NuxtLink :to="localePath('/categorie/visa-immigration')" class="recherche-tag">🛂 Visa</NuxtLink>
            <NuxtLink :to="localePath('/categorie/emploi-carriere')" class="recherche-tag">💼 Emploi</NuxtLink>
            <NuxtLink :to="localePath('/categorie/actu-diaspora')" class="recherche-tag">📰 Diaspora</NuxtLink>
          </div>
        </div>

        <!-- État initial sans query -->
        <div v-else class="recherche-vide">
          <p class="text-5xl mb-4">💡</p>
          <p class="recherche-vide__texte">{{ t('search.whatLooking') }}</p>
          <p class="recherche-vide__suggestion">{{ t('search.exploreCategories') }}</p>
          <div class="recherche-suggestions">
            <NuxtLink :to="localePath('/categorie/transfert-argent')" class="recherche-tag">💸 Transfert & Argent</NuxtLink>
            <NuxtLink :to="localePath('/categorie/investir-cameroun')" class="recherche-tag">🏠 Investir au Cameroun</NuxtLink>
            <NuxtLink :to="localePath('/categorie/visa-immigration')" class="recherche-tag">🛂 Visa & Immigration</NuxtLink>
            <NuxtLink :to="localePath('/categorie/emploi-carriere')" class="recherche-tag">💼 Emploi & Carrière</NuxtLink>
            <NuxtLink :to="localePath('/categorie/actu-diaspora')" class="recherche-tag">📰 Actu Diaspora</NuxtLink>
          </div>
        </div>

        <!-- ─── Pagination ─── -->
        <nav v-if="totalPages > 1" class="recherche-pagination" aria-label="Pagination">
          <button
            class="recherche-pagination__btn"
            :disabled="pageCourante <= 1"
            @click="pageCourante--; scrollHaut()"
          >
            ← {{ t('search.prev') }}
          </button>
          <span class="recherche-pagination__info">
            {{ pageCourante }} / {{ totalPages }}
          </span>
          <button
            class="recherche-pagination__btn"
            :disabled="pageCourante >= totalPages"
            @click="pageCourante++; scrollHaut()"
          >
            {{ t('search.next') }} →
          </button>
        </nav>

      </div>
    </div>
  </div>
</template>

<style scoped>
.page-recherche { background: #ffffff; min-height: 60vh; }

/* ── Formulaire ── */
.recherche-form {
  margin-bottom: 1.5rem;
}

.recherche-label {
  display: block;
  font-size: 1.5rem;
  font-weight: 800;
  color: #0F1923;
  margin-bottom: 1rem;
}

.recherche-input-groupe {
  display: flex;
  align-items: center;
  gap: 0;
  border: 2px solid #E5E5E5;
  border-radius: 12px;
  overflow: hidden;
  transition: border-color 150ms ease, box-shadow 150ms ease;
  background: #ffffff;
}

.recherche-input-groupe:focus-within {
  border-color: #1E6EB5;
  box-shadow: 0 0 0 3px rgba(0, 122, 94, 0.12);
}

.recherche-input-icone {
  width: 20px;
  height: 20px;
  color: #888888;
  flex-shrink: 0;
  margin-left: 1rem;
}

.recherche-input {
  flex: 1;
  padding: 0.875rem 0.75rem;
  font-size: 1rem;
  color: #0F1923;
  border: none;
  outline: none;
  background: transparent;
  min-width: 0;
}

.recherche-input::placeholder { color: #BBBBBB; }
.recherche-input::-webkit-search-cancel-button { display: none; }

.recherche-btn {
  padding: 0.875rem 1.5rem;
  background: #1E6EB5;
  color: #ffffff;
  font-size: 0.9375rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms ease;
  flex-shrink: 0;
}

.recherche-btn:hover { background: #1557A0; }

/* ── Filtres ── */
.recherche-filtres {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.recherche-select {
  padding: 0.5rem 0.875rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #0F1923;
  background: #F5F5F5;
  border: 1px solid #E5E5E5;
  border-radius: 8px;
  cursor: pointer;
  outline: none;
  transition: border-color 150ms ease;
}

.recherche-select:focus { border-color: #1E6EB5; }

/* ── En-tête résultats ── */
.recherche-entete { margin-bottom: 1.5rem; }

.recherche-titre {
  font-size: 1.125rem;
  font-weight: 500;
  color: #666666;
}

.recherche-nombre {
  font-size: 1.375rem;
  font-weight: 800;
  color: #0F1923;
}

.recherche-query {
  color: #1E6EB5;
  font-weight: 700;
}

/* ── Chargement ── */
.recherche-chargement {
  display: flex;
  justify-content: center;
  padding: 4rem 0;
}

/* ── Grille ── */
.recherche-grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .recherche-grille { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .recherche-grille { grid-template-columns: repeat(3, 1fr); }
}

/* ── Vide ── */
.recherche-vide {
  text-align: center;
  padding: 3rem 0;
}

.recherche-vide__texte {
  font-size: 1.125rem;
  font-weight: 600;
  color: #0F1923;
  margin: 0 0 0.375rem;
}

.recherche-vide__suggestion {
  font-size: 0.9375rem;
  color: #888888;
  margin: 0 0 1.5rem;
}

/* ── Tags suggestions ── */
.recherche-suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
  justify-content: center;
}

.recherche-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  background: #F5F5F5;
  color: #0F1923;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 20px;
  text-decoration: none;
  border: 1px solid #E5E5E5;
  transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
}

.recherche-tag:hover {
  background: #1E6EB5;
  border-color: #1E6EB5;
  color: #ffffff;
}

/* ── Pagination ── */
.recherche-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding-top: 2rem;
  border-top: 1px solid #E5E5E5;
  margin-top: 2rem;
}

.recherche-pagination__btn {
  padding: 0.5rem 1.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #1E6EB5;
  background: #ffffff;
  border: 1px solid #E5E5E5;
  border-radius: 8px;
  cursor: pointer;
  transition: background 150ms ease;
}

.recherche-pagination__btn:hover:not(:disabled) { background: #F5F5F5; }
.recherche-pagination__btn:disabled { opacity: 0.4; cursor: not-allowed; }

.recherche-pagination__info {
  font-size: 0.875rem;
  color: #888888;
  font-weight: 500;
}
</style>

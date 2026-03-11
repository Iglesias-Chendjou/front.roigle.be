// composables/useArticles.ts
// Fetch des articles depuis l'API Strapi v5 (SSR-safe avec useAsyncData)
// Gère automatiquement la locale active (FR/EN) via useI18n()

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export interface Categorie {
  documentId?: string
  nom: string
  slug: string
  couleur: string
  description: string
  icon: string
}

export interface Auteur {
  documentId?: string
  nom: string
  avatar: string
  role: string
  bio: string
}

export interface Article {
  documentId?: string
  slug: string
  titre: string
  excerpt: string
  contenu: string
  chapeau?: string
  image: string
  image_legende?: string
  categorie: Categorie
  auteur: Auteur
  publie_le: string
  lu_en: number
  vues: number
  en_une: boolean
  breaking: boolean
  tags: string[]
}

export interface ArticleWithFallback {
  article: Article
  isFallback: boolean
  fallbackLocale: string | null
}

// ─────────────────────────────────────────────────────────────────────────────
// CATÉGORIES DE RÉFÉRENCE (pour les pages statiques, fallback, et couleurs)
// ─────────────────────────────────────────────────────────────────────────────

export const CATEGORIES: Record<string, Categorie> = {
  actualite: {
    nom: 'Actualité',
    slug: 'actualite',
    couleur: '#BD3617',
    description: 'L\'actualité camerounaise et internationale en continu.',
    icon: '🗞️',
  },
  sport: {
    nom: 'Sport',
    slug: 'sport',
    couleur: '#1F9249',
    description: 'Football, Lions Indomptables, CAN et toutes les compétitions sportives.',
    icon: '⚽',
  },
  economie: {
    nom: 'Économie',
    slug: 'economie',
    couleur: '#EE9D24',
    description: 'Entreprises, marchés, banques, immobilier et économie camerounaise.',
    icon: '💰',
  },
  diaspora: {
    nom: 'Diaspora',
    slug: 'diaspora',
    couleur: '#1E6EB5',
    description: 'L\'actualité de la diaspora camerounaise en Europe et dans le monde.',
    icon: '🌍',
  },
  culture: {
    nom: 'Culture',
    slug: 'culture',
    couleur: '#7B68EE',
    description: 'Musique, cinéma, people, mode et gastronomie camerounaise.',
    icon: '🎬',
  },
  sante: {
    nom: 'Santé',
    slug: 'sante',
    couleur: '#10B981',
    description: 'Médecine, bien-être, nutrition et santé publique au Cameroun.',
    icon: '🏥',
  },
  tech: {
    nom: 'Tech',
    slug: 'tech',
    couleur: '#D3671C',
    description: 'Startups, innovation, télécoms et IA au Cameroun.',
    icon: '💻',
  },
  monde: {
    nom: 'Monde',
    slug: 'monde',
    couleur: '#1557A0',
    description: 'L\'actualité internationale vue depuis le Cameroun.',
    icon: '🌐',
  },
}

// ─────────────────────────────────────────────────────────────────────────────
// UTILITAIRES — Conversion réponse Strapi v5 → Article interne
// ─────────────────────────────────────────────────────────────────────────────

const STRAPI_URL = 'http://localhost:1337/api'

// Paramètres de populate communs (rubrique + auteur + image) — sans locale
const POPULATE = 'populate[rubrique][fields][0]=nom&populate[rubrique][fields][1]=slug&populate[rubrique][fields][2]=couleur&populate[rubrique][fields][3]=icone&populate[auteur][fields][0]=nom&populate[auteur][fields][1]=role&populate[auteur][fields][2]=bio&populate[image_principale][fields][0]=url&populate[image_principale][fields][1]=caption'

function normaliserArticle(raw: any): Article {
  const cat = raw.rubrique ?? raw.categorie ?? {}
  const aut = raw.auteur ?? {}

  const categorieRef = Object.values(CATEGORIES).find(c => c.slug === cat.slug)

  return {
    documentId: raw.documentId,
    slug: raw.slug ?? '',
    titre: raw.titre ?? '',
    excerpt: raw.excerpt ?? '',
    contenu: raw.contenu ?? '',
    chapeau: raw.chapeau ?? undefined,
    image: raw.image_principale?.url
      ? (raw.image_principale.url.startsWith('http')
          ? raw.image_principale.url
          : `${STRAPI_URL.replace('/api', '')}${raw.image_principale.url}`)
      : `https://picsum.photos/seed/roigle${raw.id ?? 1}/800/450`,
    image_legende: raw.image_principale?.caption ?? undefined,
    categorie: {
      documentId: cat.documentId,
      nom: cat.nom ?? 'Non classé',
      slug: cat.slug ?? '',
      couleur: cat.couleur ?? categorieRef?.couleur ?? '#1E6EB5',
      description: cat.description ?? '',
      icon: cat.icone ?? categorieRef?.icon ?? '📰',
    },
    auteur: {
      documentId: aut.documentId,
      nom: aut.nom ?? 'Rédaction Roigle',
      avatar: aut.avatar?.url
        ? (aut.avatar.url.startsWith('http') ? aut.avatar.url : `${STRAPI_URL.replace('/api', '')}${aut.avatar.url}`)
        : `https://i.pravatar.cc/80?img=${raw.id ?? 1}`,
      role: aut.role ?? 'Journaliste',
      bio: aut.bio ?? '',
    },
    publie_le: raw.publie_le ?? raw.publishedAt ?? new Date().toISOString(),
    lu_en: raw.temps_lecture ?? 5,
    vues: raw.vues ?? 0,
    en_une: raw.en_une ?? false,
    breaking: raw.breaking ?? false,
    tags: [],
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPOSABLE PRINCIPAL — utilise la locale active de useI18n()
// ─────────────────────────────────────────────────────────────────────────────

export const useArticles = () => {
  const { locale } = useI18n()

  // Construit l'URL avec la locale active
  const withLocale = (base: string, extraParams = '') => {
    const sep = base.includes('?') ? '&' : '?'
    return `${base}${sep}locale=${locale.value}&${extraParams}`
  }

  // ── Tous les articles (avec pagination) ──
  const fetchArticles = async (params = '') => {
    try {
      const response = await $fetch<{ data: any[] }>(
        withLocale(`${STRAPI_URL}/articles?${POPULATE}&sort=publie_le:desc`, params)
      )
      return (response?.data ?? []).map(normaliserArticle)
    } catch {
      return []
    }
  }

  // ── Un article par slug (avec fallback FR si pas trouvé) ──
  const fetchArticleBySlug = async (slug: string): Promise<ArticleWithFallback | null> => {
    try {
      // 1. Essayer dans la langue active
      const response = await $fetch<{ data: any[] }>(
        withLocale(`${STRAPI_URL}/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&${POPULATE}`)
      )
      const data = response?.data ?? []
      if (data.length > 0) {
        return { article: normaliserArticle(data[0]), isFallback: false, fallbackLocale: null }
      }

      // 2. Si pas trouvé et locale != fr → fallback FR
      if (locale.value !== 'fr') {
        const fallback = await $fetch<{ data: any[] }>(
          `${STRAPI_URL}/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&${POPULATE}&locale=fr`
        )
        const fallbackData = fallback?.data ?? []
        if (fallbackData.length > 0) {
          return { article: normaliserArticle(fallbackData[0]), isFallback: true, fallbackLocale: 'fr' }
        }
      }

      return null
    } catch {
      return null
    }
  }

  // ── Articles par rubrique ──
  const fetchArticlesByCategory = async (rubriqueSlug: string, limit = 10): Promise<Article[]> => {
    try {
      const response = await $fetch<{ data: any[] }>(
        withLocale(`${STRAPI_URL}/articles?filters[rubrique][slug][$eq]=${encodeURIComponent(rubriqueSlug)}&pagination[limit]=${limit}&sort=publie_le:desc&${POPULATE}`)
      )
      return (response?.data ?? []).map(normaliserArticle)
    } catch {
      return []
    }
  }

  // ── Derniers articles ──
  const fetchLatestArticles = async (limit = 6): Promise<Article[]> => {
    try {
      const response = await $fetch<{ data: any[] }>(
        withLocale(`${STRAPI_URL}/articles?pagination[limit]=${limit}&sort=publie_le:desc&${POPULATE}`)
      )
      return (response?.data ?? []).map(normaliserArticle)
    } catch {
      return []
    }
  }

  // ── Articles les plus lus ──
  const fetchMostReadArticles = async (limit = 5): Promise<Article[]> => {
    try {
      const response = await $fetch<{ data: any[] }>(
        withLocale(`${STRAPI_URL}/articles?pagination[limit]=${limit}&sort=vues:desc&${POPULATE}`)
      )
      return (response?.data ?? []).map(normaliserArticle)
    } catch {
      return []
    }
  }

  // ── Articles similaires (même rubrique, excluant le courant) ──
  const fetchSimilarArticles = async (slug: string, rubriqueSlug: string, limit = 3): Promise<Article[]> => {
    try {
      const response = await $fetch<{ data: any[] }>(
        withLocale(`${STRAPI_URL}/articles?filters[rubrique][slug][$eq]=${encodeURIComponent(rubriqueSlug)}&filters[slug][$ne]=${encodeURIComponent(slug)}&pagination[limit]=${limit}&sort=publie_le:desc&${POPULATE}`)
      )
      return (response?.data ?? []).map(normaliserArticle)
    } catch {
      return []
    }
  }

  // ── Articles hero (4 derniers) ──
  const fetchHeroArticles = async (): Promise<Article[]> => {
    try {
      const response = await $fetch<{ data: any[] }>(
        withLocale(`${STRAPI_URL}/articles?pagination[limit]=4&sort=publie_le:desc&${POPULATE}`)
      )
      return (response?.data ?? []).map(normaliserArticle)
    } catch {
      return []
    }
  }

  // ── Homepage (endpoint custom Strapi) ──
  const fetchHomepage = async () => {
    try {
      const response = await $fetch<{ data: any }>(
        `${STRAPI_URL}/articles/homepage?locale=${locale.value}`
      )
      const d = response?.data
      if (!d) return null
      return {
        hero: (d.hero ?? []).map(normaliserArticle),
        breaking: (d.breaking ?? []).map(normaliserArticle),
        trending: (d.trending ?? []).map(normaliserArticle),
        sections: Object.fromEntries(
          Object.entries(d.sections ?? {}).map(([k, v]) => [k, (v as any[]).map(normaliserArticle)])
        ),
      }
    } catch {
      return null
    }
  }

  // ── Recherche plein texte (titre + excerpt) ──
  const fetchSearch = async (query: string, limit = 20): Promise<Article[]> => {
    if (!query.trim()) return []
    try {
      const q = encodeURIComponent(query.trim())
      const response = await $fetch<{ data: any[] }>(
        withLocale(`${STRAPI_URL}/articles?filters[$or][0][titre][$containsi]=${q}&filters[$or][1][excerpt][$containsi]=${q}&pagination[limit]=${limit}&sort=publie_le:desc&${POPULATE}`)
      )
      return (response?.data ?? []).map(normaliserArticle)
    } catch {
      return []
    }
  }

  // ── Catégories depuis Strapi ──
  const fetchCategories = async () => {
    try {
      const response = await $fetch<{ data: any[] }>(
        withLocale(`${STRAPI_URL}/categories?sort=nom:asc`)
      )
      return response?.data ?? []
    } catch {
      return Object.values(CATEGORIES)
    }
  }

  return {
    fetchArticles,
    fetchArticleBySlug,
    fetchArticlesByCategory,
    fetchLatestArticles,
    fetchMostReadArticles,
    fetchSimilarArticles,
    fetchHeroArticles,
    fetchCategories,
    fetchSearch,
    fetchHomepage,
    CATEGORIES,
    locale,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// HOOKS SSR — wrappers useAsyncData pour les pages
// Chaque hook inclut la locale dans la clé de cache et la watche
// ─────────────────────────────────────────────────────────────────────────────

export const useArticleBySlug = (slug: Ref<string> | string) => {
  const { locale } = useI18n()
  const { fetchArticleBySlug } = useArticles()
  const slugVal = isRef(slug) ? slug : ref(slug)

  return useAsyncData(
    `article-${slugVal.value}-${locale.value}`,
    () => fetchArticleBySlug(slugVal.value),
    { watch: [slugVal, locale] }
  )
}

export const useArticlesByCategory = (categorieSlug: Ref<string> | string, limit = 9) => {
  const { locale } = useI18n()
  const { fetchArticlesByCategory } = useArticles()
  const slugVal = isRef(categorieSlug) ? categorieSlug : ref(categorieSlug)

  return useAsyncData(
    `cat-${slugVal.value}-${limit}-${locale.value}`,
    () => fetchArticlesByCategory(slugVal.value, limit),
    { watch: [slugVal, locale] }
  )
}

export const useHeroArticles = () => {
  const { locale } = useI18n()
  const { fetchHeroArticles } = useArticles()
  return useAsyncData(`hero-articles-${locale.value}`, () => fetchHeroArticles(), { watch: [locale] })
}

export const useLatestArticles = (limit = 6) => {
  const { locale } = useI18n()
  const { fetchLatestArticles } = useArticles()
  return useAsyncData(`latest-${limit}-${locale.value}`, () => fetchLatestArticles(limit), { watch: [locale] })
}

export const useMostReadArticles = (limit = 5) => {
  const { locale } = useI18n()
  const { fetchMostReadArticles } = useArticles()
  return useAsyncData(`most-read-${limit}-${locale.value}`, () => fetchMostReadArticles(limit), { watch: [locale] })
}

export const useSimilarArticles = (slug: Ref<string> | string, rubriqueSlug: Ref<string> | string, limit = 3) => {
  const { locale } = useI18n()
  const { fetchSimilarArticles } = useArticles()
  const slugVal = isRef(slug) ? slug : ref(slug)
  const rubVal = isRef(rubriqueSlug) ? rubriqueSlug : ref(rubriqueSlug)

  return useAsyncData(
    `similar-${slugVal.value}-${locale.value}`,
    () => fetchSimilarArticles(slugVal.value, rubVal.value, limit),
    { watch: [slugVal, locale] }
  )
}

export const useHomepage = () => {
  const { locale } = useI18n()
  const { fetchHomepage } = useArticles()
  return useAsyncData(`homepage-${locale.value}`, () => fetchHomepage(), { watch: [locale] })
}

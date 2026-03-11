<script setup lang="ts">
const route = useRoute()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const slug = computed(() => route.params.slug as string)

// Fetch SSR — article avec fallback locale
const { data: articleData } = await useArticleBySlug(slug)

// Redirection 404 si article introuvable
if (!articleData.value) {
  throw createError({ statusCode: 404, message: 'Article introuvable' })
}

// Unwrap ArticleWithFallback → Article direct
const article = computed(() => articleData.value?.article ?? null)
const isFallback = computed(() => articleData.value?.isFallback ?? false)
const fallbackLocale = computed(() => articleData.value?.fallbackLocale ?? null)

// Fetch articles similaires (même rubrique) — dépend de l'article chargé
const rubriqueSlug = computed(() => article.value?.categorie.slug ?? '')
const { data: articlesSimilaires } = await useSimilarArticles(slug, rubriqueSlug, 3)

const articlesAlirePlusLus = articlesSimilaires

// Formatage date
const dateFormatee = computed(() => {
  if (!article.value) return ''
  const loc = locale.value === 'en' ? 'en-GB' : 'fr-FR'
  return new Date(article.value.publie_le).toLocaleDateString(loc, {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })
})

// Couleur badge : jaune → texte sombre
const texteBadge = computed(() =>
  article.value?.categorie.couleur === '#EE9D24' ? '#0F1923' : '#ffffff'
)

// Partage réseaux sociaux
const siteUrl = 'https://roigle.com'
const urlArticle = computed(() => `${siteUrl}/article/${slug.value}`)

const lienFacebook  = computed(() => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(urlArticle.value)}`)
const lienWhatsApp  = computed(() => `https://wa.me/?text=${encodeURIComponent((article.value?.titre ?? '') + ' ' + urlArticle.value)}`)
const lienLinkedIn  = computed(() => `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(urlArticle.value)}&title=${encodeURIComponent(article.value?.titre ?? '')}`)
const lienX         = computed(() => `https://x.com/intent/tweet?url=${encodeURIComponent(urlArticle.value)}&text=${encodeURIComponent(article.value?.titre ?? '')}&via=roigle_media`)

const copierLien = async () => {
  await navigator.clipboard.writeText(urlArticle.value)
  lienCopie.value = true
  setTimeout(() => { lienCopie.value = false }, 2500)
}
const lienCopie = ref(false)

// Web Share API (mobile natif) — fallback vers boutons classiques
const webShareDisponible = ref(false)
onMounted(() => {
  webShareDisponible.value = !!navigator.share
})

const partagerNatif = async () => {
  if (!navigator.share) return
  try {
    await navigator.share({
      title: article.value?.titre ?? '',
      text:  article.value?.excerpt ?? '',
      url:   urlArticle.value,
    })
  } catch {} // L'utilisateur a annulé = pas d'erreur
}

// Compteur de vues (incrémente côté client)
const vues = ref(article.value?.vues ?? 0)
onMounted(async () => {
  vues.value += 1
  // TODO: Envoyer le compteur de vues au backend Strapi
  // await $fetch(`/api/articles/${slug.value}/views`, { method: 'PUT' })
})

// SEO dynamique complet
useSeoMeta({
  title:              () => `${article.value?.titre} | Roigle`,
  description:        () => article.value?.excerpt ?? '',
  ogTitle:            () => article.value?.titre ?? '',
  ogDescription:      () => article.value?.excerpt ?? '',
  ogImage:            () => article.value?.image ?? 'https://roigle.com/og-default.jpg',
  ogImageAlt:         () => article.value?.titre ?? '',
  ogImageWidth:       1200,
  ogImageHeight:      630,
  ogType:             'article',
  ogUrl:              () => urlArticle.value,
  articlePublishedTime: () => article.value?.publie_le ?? '',
  articleSection:     () => article.value?.categorie.nom ?? '',
  articleAuthor:      () => [article.value?.auteur.nom ?? ''],
  twitterCard:        'summary_large_image',
  twitterTitle:       () => article.value?.titre ?? '',
  twitterDescription: () => article.value?.excerpt ?? '',
  twitterImage:       () => article.value?.image ?? 'https://roigle.com/og-default.jpg',
})

// Schema.org BreadcrumbList (structured data)
useHead({
  link: [{ rel: 'canonical', href: () => urlArticle.value }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: () => JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: article.value?.categorie.nom, item: `${siteUrl}/categorie/${article.value?.categorie.slug}` },
          { '@type': 'ListItem', position: 3, name: article.value?.titre },
        ],
      }),
    },
  ],
})
</script>

<template>
  <div v-if="article" class="page-article">

    <!-- Barre de progression de lecture -->
    <ReadingProgress />

    <div class="container-roigle">

      <!-- ─── Breadcrumb ─── -->
      <nav class="breadcrumb" aria-label="Fil d'Ariane">
        <ol class="breadcrumb__liste">
          <li><NuxtLink :to="localePath('/')" class="breadcrumb__lien">{{ t('nav.home') }}</NuxtLink></li>
          <li aria-hidden="true" class="breadcrumb__sep">›</li>
          <li>
            <NuxtLink
              :to="localePath(`/categorie/${article.categorie.slug}`)"
              class="breadcrumb__lien"
              :style="{ color: article.categorie.couleur }"
            >
              {{ article.categorie.nom }}
            </NuxtLink>
          </li>
          <li aria-hidden="true" class="breadcrumb__sep">›</li>
          <li class="breadcrumb__courant" aria-current="page">{{ article.titre }}</li>
        </ol>
      </nav>

      <!-- ─── Avertissement fallback langue ─── -->
      <div v-if="isFallback" class="article-fallback-notice">
        <svg class="article-fallback-notice__icon" viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
        </svg>
        <span>{{ t('ui.fallbackNotice', { locale: fallbackLocale === 'fr' ? 'français' : 'English' }) }}</span>
      </div>

      <!-- ─── Layout 2 colonnes ─── -->
      <div class="article-layout">

        <!-- ════ COLONNE PRINCIPALE (70%) ════ -->
        <article class="article-corps">

          <!-- Header article -->
          <header class="article-header">
            <!-- Badge catégorie -->
            <span
              class="article-badge"
              :style="{ backgroundColor: article.categorie.couleur, color: texteBadge }"
            >
              {{ article.categorie.nom }}
            </span>

            <!-- Titre H1 -->
            <h1 class="article-titre">{{ article.titre }}</h1>

            <!-- Excerpt -->
            <p class="article-excerpt">{{ article.excerpt }}</p>

            <!-- Auteur + meta -->
            <div class="article-meta">
              <img
                :src="article.auteur.avatar"
                :alt="article.auteur.nom"
                class="article-meta__avatar"
                loading="lazy"
                width="40"
                height="40"
              />
              <div class="article-meta__infos">
                <span class="article-meta__auteur">{{ article.auteur.nom }}</span>
                <span class="article-meta__role">{{ article.auteur.role }}</span>
              </div>
              <div class="article-meta__droite">
                <time :datetime="article.publie_le" class="article-meta__date">
                  {{ dateFormatee }}
                </time>
                <span class="article-meta__lecture">
                  <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  {{ article.lu_en }} min · {{ vues }} {{ t('article.views') }}
                </span>
              </div>
            </div>

            <!-- Boutons partage -->
            <div class="article-partage" aria-label="Partager l'article">
              <span class="article-partage__label">{{ t('article.share') }} :</span>

              <!-- Bouton natif Web Share API (mobile) -->
              <button
                v-if="webShareDisponible"
                class="btn-partage btn-partage--natif"
                aria-label="Partager via l'application mobile"
                @click="partagerNatif"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
                </svg>
                {{ t('article.share') }}
              </button>

              <!-- Boutons classiques (desktop + fallback) -->
              <template v-if="!webShareDisponible">
                <a :href="lienFacebook" target="_blank" rel="noopener noreferrer" class="btn-partage btn-partage--fb" aria-label="Partager sur Facebook">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  Facebook
                </a>
                <!-- Bouton X (Twitter) -->
                <a :href="lienX" target="_blank" rel="noopener noreferrer" class="btn-partage btn-partage--x" aria-label="Partager sur X">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  X
                </a>
                <a :href="lienWhatsApp" target="_blank" rel="noopener noreferrer" class="btn-partage btn-partage--wa" aria-label="Partager sur WhatsApp">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp
                </a>
                <a :href="lienLinkedIn" target="_blank" rel="noopener noreferrer" class="btn-partage btn-partage--li" aria-label="Partager sur LinkedIn">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  LinkedIn
                </a>
              </template>

              <!-- Copier lien (toujours visible) -->
              <button class="btn-partage btn-partage--copy" :class="{ 'btn-partage--copied': lienCopie }" @click="copierLien" aria-label="Copier le lien">
                <svg v-if="!lienCopie" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                {{ lienCopie ? t('article.copied') : t('article.copyLink') }}
              </button>
            </div>
          </header>

          <!-- Image principale -->
          <figure class="article-figure">
            <img
              :src="article.image"
              :alt="article.titre"
              class="article-image"
              loading="eager"
              fetchpriority="high"
            />
            <figcaption v-if="article.image_legende" class="article-legende">
              {{ article.image_legende }}
            </figcaption>
          </figure>

          <!-- Table des matières (inline, visible sur mobile) -->
          <TableOfContents class="toc-inline" />

          <!-- Contenu HTML riche -->
          <div class="article-contenu prose" v-html="article.contenu" />

          <!-- Pub in-article (336×280) après le contenu -->
          <div class="article-pub-inline">
            <AdBanner format="rectangle" slot="0987654321" />
          </div>

          <!-- Boutons affiliation (uniquement pour Transfert & Argent) -->
          <AffiliateButton
            v-if="article.categorie.slug === 'transfert-argent'"
          />

          <!-- Tags -->
          <div class="article-tags">
            <span class="article-tags__label">Tags :</span>
            <NuxtLink
              v-for="tag in article.tags"
              :key="tag"
              :to="localePath(`/recherche?q=${encodeURIComponent(tag)}`)"
              class="article-tag"
            >
              #{{ tag }}
            </NuxtLink>
          </div>

          <!-- Auteur bio -->
          <div class="article-auteur-bio">
            <img
              :src="article.auteur.avatar"
              :alt="article.auteur.nom"
              class="article-auteur-bio__avatar"
              width="64"
              height="64"
              loading="lazy"
            />
            <div>
              <p class="article-auteur-bio__nom">{{ article.auteur.nom }}</p>
              <p class="article-auteur-bio__role">{{ article.auteur.role }}</p>
              <p class="article-auteur-bio__bio">{{ article.auteur.bio }}</p>
            </div>
          </div>

        </article>

        <!-- ════ SIDEBAR (30%) ════ -->
        <div class="article-sidebar-wrap">
          <!-- Table des matières (desktop, sticky) -->
          <TableOfContents class="toc-desktop" />
          <AppSidebar />
        </div>
      </div>

      <!-- ─── Section "À lire aussi" ─── -->
      <section class="a-lire-aussi" aria-labelledby="a-lire-aussi-titre">
        <div class="article-section__header">
          <h2
            id="a-lire-aussi-titre"
            class="article-section__titre"
            :style="{ borderLeftColor: article.categorie.couleur }"
          >
            {{ t('article.readAlso') }}
          </h2>
          <NuxtLink
            :to="localePath(`/categorie/${article.categorie.slug}`)"
            class="article-section__voir-tout"
            :style="{ color: article.categorie.couleur }"
            :aria-label="`Voir tous les articles : ${article.categorie.nom}`"
          >
            {{ t('article.seeAll') }}
            <svg class="inline w-4 h-4 ml-1" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>
            </svg>
          </NuxtLink>
        </div>
        <div class="article-section__grille">
          <ArticleCard
            v-for="art in articlesAlirePlusLus"
            :key="art.slug"
            :article="art"
          />
        </div>
      </section>

    </div>
  </div>
</template>

<style scoped>
.page-article {
  background: #ffffff;
  padding: 1.5rem 0 3rem;
}

/* ── Breadcrumb ── */
.breadcrumb { margin-bottom: 1.5rem; }

.breadcrumb__liste {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.25rem;
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 0.8125rem;
}

.breadcrumb__lien {
  color: #666666;
  text-decoration: none;
  transition: color 150ms ease;
}

.breadcrumb__lien:hover { color: #1E6EB5; }
.breadcrumb__sep { color: #BBBBBB; }
.breadcrumb__courant {
  color: #0F1923;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 280px;
}

/* ── Layout 2 colonnes ── */
.article-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  margin-bottom: 3rem;
}

@media (min-width: 1024px) {
  .article-layout { grid-template-columns: 1fr 300px; }
}

.article-sidebar-wrap {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* TOC — inline visible < 1024px, desktop visible >= 1024px */
.toc-inline { display: block; margin-bottom: 1.5rem; }
.toc-desktop { display: none; }

@media (min-width: 1024px) {
  .toc-inline { display: none; }
  .toc-desktop { display: block; }
}

/* ── Header article ── */
.article-header { margin-bottom: 1.5rem; }

.article-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  padding: 0.25rem 0.75rem;
  border-radius: 3px;
  margin-bottom: 1rem;
}

.article-titre {
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.2;
  color: #0F1923;
  margin: 0 0 0.875rem;
}

@media (min-width: 768px) {
  .article-titre { font-size: 2.5rem; }
}

.article-excerpt {
  font-size: 1.125rem;
  color: #555555;
  line-height: 1.65;
  margin: 0 0 1.25rem;
  border-left: 3px solid #E5E5E5;
  padding-left: 1rem;
}

/* ── Meta auteur ── */
.article-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 0;
  border-top: 1px solid #F0F0F0;
  border-bottom: 1px solid #F0F0F0;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.article-meta__avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.article-meta__infos {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  flex: 1;
}

.article-meta__auteur {
  font-size: 0.9375rem;
  font-weight: 600;
  color: #0F1923;
}

.article-meta__role {
  font-size: 0.8rem;
  color: #888888;
}

.article-meta__droite {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.2rem;
  margin-left: auto;
}

.article-meta__date {
  font-size: 0.8125rem;
  color: #666666;
}

.article-meta__lecture {
  font-size: 0.8125rem;
  color: #888888;
}

/* ── Boutons partage ── */
.article-partage {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.article-partage__label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #666666;
  margin-right: 0.25rem;
}

.btn-partage {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.875rem;
  border-radius: 6px;
  font-size: 0.8125rem;
  font-weight: 600;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: opacity 150ms ease, transform 150ms ease;
  color: #ffffff;
}

@media (hover: hover) {
  .btn-partage:hover { opacity: 0.85; transform: translateY(-1px); }
}

.btn-partage:active { opacity: 0.7; transform: scale(0.97); }

.btn-partage--natif { background: #1E6EB5; }
.btn-partage--fb    { background: #1877F2; }
.btn-partage--x     { background: #000000; }
.btn-partage--wa    { background: #25D366; }
.btn-partage--li    { background: #0A66C2; }
.btn-partage--copy  { background: #0F1923; }
.btn-partage--copied { background: #1E6EB5; }

/* ── Image principale ── */
.article-figure {
  margin: 0 0 2rem;
}

.article-image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 8px;
  display: block;
}

.article-legende {
  font-size: 0.8125rem;
  color: #888888;
  text-align: center;
  margin-top: 0.5rem;
  font-style: italic;
}

/* ── Contenu article (prose) ── */
.article-contenu :deep(p) {
  font-size: 1.0625rem;
  line-height: 1.75;
  color: #2A2A2A;
  margin-bottom: 1.25rem;
}

.article-contenu :deep(h2) {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0F1923;
  margin: 2rem 0 0.875rem;
  padding-top: 0.5rem;
  border-top: 2px solid #F0F0F0;
  scroll-margin-top: 100px;
}

.article-contenu :deep(h3) {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0F1923;
  margin: 1.5rem 0 0.75rem;
  scroll-margin-top: 100px;
}

.article-contenu :deep(ul),
.article-contenu :deep(ol) {
  padding-left: 1.5rem;
  margin-bottom: 1.25rem;
}

.article-contenu :deep(li) {
  font-size: 1.0625rem;
  line-height: 1.7;
  color: #2A2A2A;
  margin-bottom: 0.4rem;
}

.article-contenu :deep(blockquote) {
  border-left: 4px solid #1E6EB5;
  padding: 1rem 1.25rem;
  background: #F5FBF9;
  margin: 1.5rem 0;
  border-radius: 0 6px 6px 0;
}

.article-contenu :deep(blockquote p) {
  font-style: italic;
  font-size: 1.0625rem;
  color: #333333;
  margin-bottom: 0.5rem;
}

.article-contenu :deep(blockquote cite) {
  font-size: 0.875rem;
  color: #666666;
  font-style: normal;
  font-weight: 500;
}

.article-contenu :deep(strong) {
  font-weight: 700;
  color: #0F1923;
}

/* ── Pub inline ── */
.article-pub-inline {
  display: flex;
  justify-content: center;
  margin: 2rem 0;
  padding: 1rem 0;
  border-top: 1px solid #E5E5E5;
  border-bottom: 1px solid #E5E5E5;
}

/* ── Tags ── */
.article-tags {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 2rem;
  padding-top: 1.25rem;
  border-top: 1px solid #E5E5E5;
}

.article-tags__label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #666666;
}

.article-tag {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border: 1px solid #E5E5E5;
  border-radius: 100px;
  font-size: 0.8125rem;
  color: #555555;
  text-decoration: none;
  transition: border-color 150ms ease, color 150ms ease;
}

.article-tag:hover {
  border-color: #1E6EB5;
  color: #1E6EB5;
}

/* ── Bio auteur ── */
.article-auteur-bio {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  background: #F9F9F9;
  border: 1px solid #EEEEEE;
  border-radius: 10px;
  padding: 1.25rem;
  margin-top: 2rem;
}

.article-auteur-bio__avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.article-auteur-bio__nom {
  font-size: 1rem;
  font-weight: 700;
  color: #0F1923;
  margin: 0 0 0.15rem;
}

.article-auteur-bio__role {
  font-size: 0.8125rem;
  color: #1E6EB5;
  font-weight: 600;
  margin: 0 0 0.5rem;
}

.article-auteur-bio__bio {
  font-size: 0.875rem;
  color: #555555;
  line-height: 1.6;
  margin: 0;
}

/* ── Section "À lire aussi" ── */
.a-lire-aussi {
  padding: 2.5rem 0 1rem;
  border-top: 1px solid #E5E5E5;
}

.article-section__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.article-section__titre {
  font-size: 1.375rem;
  font-weight: 800;
  color: #0F1923;
  margin: 0;
  border-left: 4px solid;
  padding-left: 0.75rem;
}

.article-section__voir-tout {
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  transition: opacity 150ms ease;
}

.article-section__voir-tout:hover { opacity: 0.75; text-decoration: underline; }

.article-section__grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .article-section__grille { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .article-section__grille { grid-template-columns: repeat(3, 1fr); }
}

/* ── Fallback notice ── */
.article-fallback-notice {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  margin-bottom: 1.5rem;
  background: #FEF9E7;
  border: 1px solid #F0E0A0;
  border-radius: 6px;
  font-size: 0.875rem;
  color: #7A6C1E;
}

.article-fallback-notice__icon {
  flex-shrink: 0;
  color: #C9A800;
}
</style>

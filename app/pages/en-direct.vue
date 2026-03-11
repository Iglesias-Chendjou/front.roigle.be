<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { fetchLatestArticles } = useArticles()

// SEO
useHead({
  title: t('live.seoTitle'),
  meta: [
    { name: 'description', content: t('live.seoDescription') },
  ],
})

// Dernières infos en temps réel
const { data: dernieresInfos, refresh } = await useAsyncData(
  'live-articles',
  () => fetchLatestArticles(12)
)

// Auto-refresh toutes les 60s
let intervalId: ReturnType<typeof setInterval>
onMounted(() => {
  intervalId = setInterval(() => refresh(), 60000)
})
onUnmounted(() => {
  if (intervalId) clearInterval(intervalId)
})

// Formater la date relative
const formatDateRelative = (dateStr: string) => {
  const diff = Date.now() - new Date(dateStr).getTime()
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return t('live.justNow')
  if (minutes < 60) return t('live.minutesAgo', { n: minutes })
  const heures = Math.floor(minutes / 60)
  if (heures < 24) return t('live.hoursAgo', { n: heures })
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

// Réseaux sociaux
const reseaux = [
  { nom: 'Facebook', url: 'https://facebook.com/roigle', icon: 'facebook' },
  { nom: 'Instagram', url: 'https://instagram.com/roigle', icon: 'instagram' },
  { nom: 'YouTube', url: 'https://youtube.com/@roigle', icon: 'youtube' },
  { nom: 'TikTok', url: 'https://tiktok.com/@roigle', icon: 'tiktok' },
  { nom: 'X (Twitter)', url: 'https://x.com/roigle_media', icon: 'twitter' },
]
</script>

<template>
  <div class="live-page">
    <!-- ── En-tête Live ── -->
    <section class="live-hero">
      <div class="container-roigle">
        <div class="live-hero__badge">
          <span class="live-hero__dot" />
          <span>{{ t('live.badge') }}</span>
        </div>
        <h1 class="live-hero__titre">{{ t('live.title') }}</h1>
        <p class="live-hero__sous">{{ t('live.subtitle') }}</p>
      </div>
    </section>

    <!-- ── Livestream placeholder ── -->
    <section class="live-stream">
      <div class="container-roigle">
        <div class="live-stream__player">
          <div class="live-stream__placeholder">
            <svg class="live-stream__play-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z"/>
            </svg>
            <p class="live-stream__msg">{{ t('live.comingSoon') }}</p>
            <p class="live-stream__sub-msg">{{ t('live.comingSoonSub') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Dernières infos en temps réel ── -->
    <section class="live-infos">
      <div class="container-roigle">
        <h2 class="section-titre">{{ t('live.latestNews') }}</h2>

        <div class="live-infos__timeline" v-if="dernieresInfos && dernieresInfos.length">
          <article
            v-for="(article, i) in dernieresInfos"
            :key="article.slug"
            class="live-infos__item"
            :class="{ 'live-infos__item--first': i === 0 }"
          >
            <div class="live-infos__time">
              <span class="live-infos__dot" :class="{ 'live-infos__dot--pulse': i === 0 }" />
              <span class="live-infos__heure">{{ formatDateRelative(article.publie_le) }}</span>
            </div>
            <div class="live-infos__contenu">
              <span
                class="live-infos__cat"
                :style="{ color: article.categorie.couleur }"
              >{{ article.categorie.nom }}</span>
              <NuxtLink :to="localePath(`/article/${article.slug}`)" class="live-infos__titre">
                {{ article.titre }}
              </NuxtLink>
              <p class="live-infos__excerpt">{{ article.excerpt }}</p>
            </div>
            <NuxtLink
              v-if="article.image"
              :to="localePath(`/article/${article.slug}`)"
              class="live-infos__img-wrap"
            >
              <img :src="article.image" :alt="article.titre" class="live-infos__img" loading="lazy" />
            </NuxtLink>
          </article>
        </div>

        <div v-else class="live-infos__vide">
          <p>{{ t('live.noNews') }}</p>
        </div>
      </div>
    </section>

    <!-- ── Réseaux sociaux ── -->
    <section class="live-social">
      <div class="container-roigle">
        <h2 class="section-titre">{{ t('live.followUs') }}</h2>
        <div class="live-social__grille">
          <a
            v-for="rs in reseaux"
            :key="rs.nom"
            :href="rs.url"
            target="_blank"
            rel="noopener noreferrer"
            class="live-social__card"
          >
            <span class="live-social__icon">
              <!-- Facebook -->
              <svg v-if="rs.icon === 'facebook'" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              <!-- Instagram -->
              <svg v-if="rs.icon === 'instagram'" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              <!-- YouTube -->
              <svg v-if="rs.icon === 'youtube'" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              <!-- TikTok -->
              <svg v-if="rs.icon === 'tiktok'" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
              <!-- Twitter/X -->
              <svg v-if="rs.icon === 'twitter'" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </span>
            <span class="live-social__nom">{{ rs.nom }}</span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ── Hero Live ── */
.live-hero {
  background: linear-gradient(135deg, #111111 0%, #1a1a2e 100%);
  padding: 3rem 0 2.5rem;
  text-align: center;
}

.live-hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #BD3617;
  color: #ffffff;
  padding: 0.375rem 1rem;
  border-radius: 20px;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 1rem;
}

.live-hero__dot {
  width: 8px;
  height: 8px;
  background: #ffffff;
  border-radius: 50%;
  animation: pulse-live 1.5s ease-in-out infinite;
}

@keyframes pulse-live {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.live-hero__titre {
  color: #ffffff;
  font-size: 2.25rem;
  font-weight: 800;
  margin: 0 0 0.5rem;
}

.live-hero__sous {
  color: rgba(255, 255, 255, 0.6);
  font-size: 1.0625rem;
  margin: 0;
}

/* ── Livestream player ── */
.live-stream {
  background: #0a0a0a;
  padding: 2rem 0;
}

.live-stream__player {
  max-width: 900px;
  margin: 0 auto;
}

.live-stream__placeholder {
  aspect-ratio: 16 / 9;
  background: linear-gradient(145deg, #1a1a1a 0%, #222222 100%);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.live-stream__play-icon {
  width: 64px;
  height: 64px;
  color: rgba(255, 255, 255, 0.3);
}

.live-stream__msg {
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.125rem;
  font-weight: 600;
  margin: 0;
}

.live-stream__sub-msg {
  color: rgba(255, 255, 255, 0.4);
  font-size: 0.875rem;
  margin: 0;
}

/* ── Timeline dernières infos ── */
.live-infos {
  padding: 3rem 0;
  background: #ffffff;
}

.live-infos__timeline {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.live-infos__item {
  display: flex;
  gap: 1rem;
  padding: 1.25rem 0;
  border-bottom: 1px solid #F0F0F0;
  align-items: flex-start;
}

.live-infos__item--first {
  background: rgba(0, 122, 94, 0.03);
  margin: 0 -1rem;
  padding: 1.25rem 1rem;
  border-radius: 8px;
  border-bottom: none;
}

.live-infos__time {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
  min-width: 100px;
}

.live-infos__dot {
  width: 8px;
  height: 8px;
  background: #E5E5E5;
  border-radius: 50%;
  flex-shrink: 0;
}

.live-infos__dot--pulse {
  background: #BD3617;
  animation: pulse-live 1.5s ease-in-out infinite;
}

.live-infos__heure {
  font-size: 0.75rem;
  font-weight: 600;
  color: #999999;
  white-space: nowrap;
}

.live-infos__contenu {
  flex: 1;
  min-width: 0;
}

.live-infos__cat {
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.live-infos__titre {
  display: block;
  font-size: 1rem;
  font-weight: 600;
  color: #0F1923;
  text-decoration: none;
  margin-top: 0.25rem;
  line-height: 1.4;
  transition: color 150ms ease;
}

.live-infos__titre:hover {
  color: #1E6EB5;
}

.live-infos__excerpt {
  font-size: 0.875rem;
  color: #666666;
  margin: 0.375rem 0 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.live-infos__img-wrap {
  flex-shrink: 0;
  display: none;
}

@media (min-width: 640px) {
  .live-infos__img-wrap {
    display: block;
  }
}

.live-infos__img {
  width: 120px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  background: #F5F5F5;
}

.live-infos__vide {
  text-align: center;
  padding: 3rem 0;
  color: #999999;
}

/* ── Réseaux sociaux ── */
.live-social {
  padding: 3rem 0;
  background: #F5F5F5;
}

.live-social__grille {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

@media (min-width: 640px) {
  .live-social__grille { grid-template-columns: repeat(3, 1fr); }
}
@media (min-width: 1024px) {
  .live-social__grille { grid-template-columns: repeat(5, 1fr); }
}

.live-social__card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem 1rem;
  background: #ffffff;
  border-radius: 12px;
  text-decoration: none;
  transition: box-shadow 200ms ease, transform 200ms ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.live-social__card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.live-social__icon svg {
  width: 32px;
  height: 32px;
  color: #0F1923;
}

.live-social__nom {
  font-size: 0.875rem;
  font-weight: 600;
  color: #0F1923;
}
</style>

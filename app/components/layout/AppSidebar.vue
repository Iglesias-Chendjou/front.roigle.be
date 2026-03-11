<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const { data: articlesLesPlusLus } = await useMostReadArticles(5)

// Réseaux sociaux
const reseaux = [
  { nom: 'Facebook', url: 'https://facebook.com/roigle', icon: 'fb' },
  { nom: 'Instagram', url: 'https://instagram.com/roigle', icon: 'ig' },
  { nom: 'YouTube', url: 'https://youtube.com/@roigle', icon: 'yt' },
  { nom: 'TikTok', url: 'https://tiktok.com/@roigle', icon: 'tt' },
  { nom: 'X', url: 'https://x.com/roigle_media', icon: 'x' },
]

// Newsletter
const emailNl = ref('')
const inscritNl = ref(false)
const inscrireNewsletter = () => {
  if (!emailNl.value) return
  inscritNl.value = true
}
</script>

<template>
  <aside class="app-sidebar">
    <!-- Pub top -->
    <div class="sidebar-bloc">
      <AdBanner format="banner" slot="1122334455" />
    </div>

    <!-- Les plus lus -->
    <div class="sidebar-bloc">
      <h3 class="sidebar-titre" style="border-left-color: #BD3617;">
        {{ t('sidebar.mostRead') }}
      </h3>
      <ol class="sidebar-pluslus">
        <li
          v-for="(art, i) in (articlesLesPlusLus ?? [])"
          :key="art.slug"
          class="sidebar-pluslu"
        >
          <span class="sidebar-pluslu__rang" aria-hidden="true">{{ i + 1 }}</span>
          <NuxtLink :to="localePath(`/article/${art.slug}`)" class="sidebar-pluslu__titre">
            {{ art.titre }}
          </NuxtLink>
        </li>
      </ol>
    </div>

    <!-- Taux de change -->
    <ExchangeRateWidget />

    <!-- Newsletter mini -->
    <div class="sidebar-bloc sidebar-bloc--nl">
      <h3 class="sidebar-titre" style="border-left-color: #1E6EB5;">
        {{ t('sidebar.newsletter') }}
      </h3>
      <p class="sidebar-nl__text">{{ t('sidebar.newsletterText') }}</p>
      <div v-if="!inscritNl" class="sidebar-nl__form">
        <input
          v-model="emailNl"
          type="email"
          :placeholder="t('sidebar.emailPlaceholder')"
          class="sidebar-nl__input"
        />
        <button class="sidebar-nl__btn" @click="inscrireNewsletter">
          {{ t('sidebar.subscribe') }}
        </button>
      </div>
      <p v-else class="sidebar-nl__succes">{{ t('sidebar.subscribed') }}</p>
    </div>

    <!-- Réseaux sociaux -->
    <div class="sidebar-bloc">
      <h3 class="sidebar-titre" style="border-left-color: #7B68EE;">
        {{ t('sidebar.followUs') }}
      </h3>
      <div class="sidebar-social">
        <a
          v-for="rs in reseaux"
          :key="rs.nom"
          :href="rs.url"
          target="_blank"
          rel="noopener noreferrer"
          class="sidebar-social__lien"
        >
          {{ rs.nom }}
        </a>
      </div>
    </div>

    <!-- Pub bottom -->
    <div class="sidebar-bloc sidebar-bloc--sticky">
      <AdBanner format="leaderboard" slot="5566778899" />
    </div>
  </aside>
</template>

<style scoped>
.app-sidebar {
  display: none;
  flex-direction: column;
  gap: 1.5rem;
}

@media (min-width: 1024px) {
  .app-sidebar { display: flex; }
}

.sidebar-bloc {
  background: #FAFAFA;
  border: 1px solid #EEEEEE;
  border-radius: 8px;
  padding: 1.25rem;
}

.sidebar-bloc--sticky {
  position: sticky;
  top: 120px;
}

.sidebar-titre {
  font-size: 1rem;
  font-weight: 700;
  color: #0F1923;
  border-left: 3px solid;
  padding-left: 0.625rem;
  margin: 0 0 1rem;
}

/* Les plus lus */
.sidebar-pluslus {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.sidebar-pluslu {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.sidebar-pluslu__rang {
  font-size: 1.5rem;
  font-weight: 800;
  color: #E5E5E5;
  line-height: 1;
  flex-shrink: 0;
  width: 1.75rem;
  text-align: right;
}

.sidebar-pluslu__titre {
  font-size: 0.875rem;
  font-weight: 600;
  color: #0F1923;
  line-height: 1.4;
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 150ms ease;
}

.sidebar-pluslu__titre:hover { color: #1E6EB5; }

/* Newsletter */
.sidebar-nl__text {
  font-size: 0.8125rem;
  color: #666666;
  line-height: 1.5;
  margin: 0 0 0.75rem;
}

.sidebar-nl__form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.sidebar-nl__input {
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  border: 1px solid #E5E5E5;
  border-radius: 6px;
  width: 100%;
}

.sidebar-nl__input:focus {
  outline: none;
  border-color: #1E6EB5;
  box-shadow: 0 0 0 3px rgba(0, 122, 94, 0.1);
}

.sidebar-nl__btn {
  padding: 0.5rem;
  background: #1E6EB5;
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 700;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: opacity 150ms ease;
}

.sidebar-nl__btn:hover { opacity: 0.85; }

.sidebar-nl__succes {
  font-size: 0.875rem;
  color: #1E6EB5;
  font-weight: 600;
  margin: 0;
}

/* Réseaux sociaux */
.sidebar-social {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.sidebar-social__lien {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #1E6EB5;
  text-decoration: none;
  padding: 0.3rem 0.75rem;
  background: rgba(0, 122, 94, 0.08);
  border-radius: 4px;
  transition: background 150ms ease;
}

.sidebar-social__lien:hover {
  background: rgba(0, 122, 94, 0.15);
}
</style>

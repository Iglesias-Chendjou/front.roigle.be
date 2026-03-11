<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: t('newsletters.seoTitle'),
  meta: [{ name: 'description', content: t('newsletters.seoDescription') }],
})

const newslettersList = computed(() => [
  {
    id: 'quotidienne',
    nom: t('newsletters.daily.name'),
    description: t('newsletters.daily.description'),
    frequence: t('newsletters.daily.frequency'),
    icon: '📰',
    couleur: '#1E6EB5',
  },
  {
    id: 'sport',
    nom: t('newsletters.sport.name'),
    description: t('newsletters.sport.description'),
    frequence: t('newsletters.sport.frequency'),
    icon: '⚽',
    couleur: '#BD3617',
  },
  {
    id: 'diaspora',
    nom: t('newsletters.diaspora.name'),
    description: t('newsletters.diaspora.description'),
    frequence: t('newsletters.diaspora.frequency'),
    icon: '🌍',
    couleur: '#7B68EE',
  },
])

// Formulaires (un par newsletter)
const emails = reactive<Record<string, string>>({
  quotidienne: '',
  sport: '',
  diaspora: '',
})
const inscrits = reactive<Record<string, boolean>>({
  quotidienne: false,
  sport: false,
  diaspora: false,
})

const inscrire = (id: string) => {
  if (!emails[id]) return
  // En prod : intégration Mailchimp embed via $fetch
  inscrits[id] = true
}
</script>

<template>
  <div class="newsletters-page">
    <!-- En-tête -->
    <section class="nl-hero">
      <div class="container-roigle">
        <h1 class="nl-hero__titre">{{ t('newsletters.title') }}</h1>
        <p class="nl-hero__sous">{{ t('newsletters.subtitle') }}</p>
      </div>
    </section>

    <!-- Grille newsletters -->
    <section class="nl-grille-section">
      <div class="container-roigle">
        <div class="nl-grille">
          <article
            v-for="nl in newslettersList"
            :key="nl.id"
            class="nl-card"
          >
            <div class="nl-card__header" :style="{ backgroundColor: nl.couleur }">
              <span class="nl-card__icon">{{ nl.icon }}</span>
              <h2 class="nl-card__nom">{{ nl.nom }}</h2>
              <span class="nl-card__freq">{{ nl.frequence }}</span>
            </div>

            <div class="nl-card__body">
              <p class="nl-card__desc">{{ nl.description }}</p>

              <!-- Formulaire d'inscription -->
              <div v-if="!inscrits[nl.id]" class="nl-card__form">
                <input
                  v-model="emails[nl.id]"
                  type="email"
                  :placeholder="t('newsletters.emailPlaceholder')"
                  class="nl-card__input"
                  required
                />
                <button
                  class="nl-card__btn"
                  :style="{ backgroundColor: nl.couleur }"
                  @click="inscrire(nl.id)"
                >
                  {{ t('newsletters.subscribe') }}
                </button>
              </div>

              <!-- Succès -->
              <div v-else class="nl-card__succes">
                <svg class="nl-card__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                </svg>
                <span>{{ t('newsletters.subscribed') }}</span>
              </div>
            </div>
          </article>
        </div>

        <!-- Info RGPD -->
        <p class="nl-rgpd">{{ t('newsletters.rgpd') }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.nl-hero {
  background: linear-gradient(135deg, #1E6EB5 0%, #1557A0 100%);
  padding: 2.5rem 0 2rem;
  text-align: center;
}

.nl-hero__titre {
  font-size: 2rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 0.375rem;
}

.nl-hero__sous {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.75);
  margin: 0;
}

.nl-grille-section {
  padding: 2.5rem 0 3rem;
}

.nl-grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .nl-grille { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .nl-grille { grid-template-columns: repeat(3, 1fr); }
}

.nl-card {
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: box-shadow 250ms ease, transform 250ms ease;
}

.nl-card:hover {
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.14);
  transform: translateY(-3px);
}

.nl-card__header {
  padding: 1.5rem;
  text-align: center;
  color: #ffffff;
}

.nl-card__icon {
  font-size: 2rem;
  display: block;
  margin-bottom: 0.5rem;
}

.nl-card__nom {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 0.25rem;
}

.nl-card__freq {
  font-size: 0.8125rem;
  opacity: 0.85;
}

.nl-card__body {
  padding: 1.25rem;
}

.nl-card__desc {
  font-size: 0.875rem;
  color: #666666;
  line-height: 1.6;
  margin: 0 0 1.25rem;
}

.nl-card__form {
  display: flex;
  gap: 0.5rem;
}

.nl-card__input {
  flex: 1;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  border: 1px solid #E5E5E5;
  border-radius: 8px;
  min-width: 0;
}

.nl-card__input:focus {
  outline: none;
  border-color: #1E6EB5;
  box-shadow: 0 0 0 3px rgba(0, 122, 94, 0.1);
}

.nl-card__btn {
  padding: 0.5rem 1rem;
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 700;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 150ms ease;
}

.nl-card__btn:hover { opacity: 0.85; }

.nl-card__succes {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #1E6EB5;
  font-size: 0.875rem;
  font-weight: 600;
}

.nl-card__check {
  width: 20px;
  height: 20px;
  color: #1E6EB5;
}

.nl-rgpd {
  text-align: center;
  font-size: 0.75rem;
  color: #999999;
  margin-top: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.5;
}
</style>

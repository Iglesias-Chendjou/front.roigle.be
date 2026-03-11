<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: t('about.seoTitle'),
  meta: [{ name: 'description', content: t('about.seoDescription') }],
})

// Équipe
const equipe = [
  {
    nom: 'Jean-Claude Nkoulou',
    role: 'Fondateur & Directeur',
    localisation: 'Bruxelles, Belgique',
    avatar: 'https://i.pravatar.cc/200?img=3',
    bio: 'Entrepreneur camerounais basé en Belgique, passionné par les médias et la diaspora africaine.',
  },
  {
    nom: 'Marie Ngono',
    role: 'Rédactrice en chef',
    localisation: 'Paris, France',
    avatar: 'https://i.pravatar.cc/200?img=5',
    bio: 'Journaliste avec 10 ans d\'expérience dans les médias africains et européens.',
  },
  {
    nom: 'Samuel Etundi',
    role: 'Responsable Sport',
    localisation: 'Douala, Cameroun',
    avatar: 'https://i.pravatar.cc/200?img=8',
    bio: 'Ancien journaliste sportif, spécialiste du football camerounais et de la CAN.',
  },
  {
    nom: 'Amina Njoya',
    role: 'Responsable Culture',
    localisation: 'Berlin, Allemagne',
    avatar: 'https://i.pravatar.cc/200?img=9',
    bio: 'Passionnée de culture camerounaise, arts et musique afro-contemporaine.',
  },
]

// Chiffres clés
const chiffres = [
  { valeur: '2026', label: t('about.stats.founded') },
  { valeur: '2', label: t('about.stats.languages') },
  { valeur: '5+', label: t('about.stats.countries') },
  { valeur: '7j/7', label: t('about.stats.publication') },
]

// Bureaux
const bureaux = [
  { ville: 'Bruxelles', pays: 'Belgique', type: t('about.hq') },
  { ville: 'Yaoundé', pays: 'Cameroun', type: t('about.bureau') },
  { ville: 'Douala', pays: 'Cameroun', type: t('about.bureau') },
]
</script>

<template>
  <div class="about-page">
    <!-- En-tête -->
    <section class="about-hero">
      <div class="container-roigle">
        <h1 class="about-hero__titre">{{ t('about.title') }}</h1>
        <p class="about-hero__sous">{{ t('about.subtitle') }}</p>
      </div>
    </section>

    <!-- Mission -->
    <section class="about-mission">
      <div class="container-roigle">
        <div class="about-mission__inner">
          <h2 class="section-titre">{{ t('about.missionTitle') }}</h2>
          <p class="about-mission__text">{{ t('about.missionText1') }}</p>
          <p class="about-mission__text">{{ t('about.missionText2') }}</p>
        </div>
      </div>
    </section>

    <!-- Chiffres clés -->
    <section class="about-chiffres">
      <div class="container-roigle">
        <div class="about-chiffres__grille">
          <div v-for="c in chiffres" :key="c.label" class="about-chiffre">
            <span class="about-chiffre__valeur">{{ c.valeur }}</span>
            <span class="about-chiffre__label">{{ c.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Équipe -->
    <section class="about-equipe">
      <div class="container-roigle">
        <h2 class="section-titre">{{ t('about.teamTitle') }}</h2>
        <div class="about-equipe__grille">
          <article v-for="membre in equipe" :key="membre.nom" class="membre-card">
            <img :src="membre.avatar" :alt="membre.nom" class="membre-card__avatar" loading="lazy" />
            <h3 class="membre-card__nom">{{ membre.nom }}</h3>
            <span class="membre-card__role">{{ membre.role }}</span>
            <span class="membre-card__loc">{{ membre.localisation }}</span>
            <p class="membre-card__bio">{{ membre.bio }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Bureaux -->
    <section class="about-bureaux">
      <div class="container-roigle">
        <h2 class="section-titre">{{ t('about.officesTitle') }}</h2>
        <div class="about-bureaux__grille">
          <div v-for="b in bureaux" :key="b.ville" class="bureau-card">
            <span class="bureau-card__ville">{{ b.ville }}</span>
            <span class="bureau-card__pays">{{ b.pays }}</span>
            <span class="bureau-card__type">{{ b.type }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-hero {
  background: linear-gradient(135deg, #1E6EB5 0%, #1557A0 100%);
  padding: 3rem 0 2.5rem;
  text-align: center;
}

.about-hero__titre {
  font-size: 2.25rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 0.5rem;
}

.about-hero__sous {
  font-size: 1.0625rem;
  color: rgba(255, 255, 255, 0.75);
  margin: 0;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

/* Mission */
.about-mission {
  padding: 3rem 0;
}

.about-mission__inner {
  max-width: 720px;
}

.about-mission__text {
  font-size: 1.0625rem;
  color: #444444;
  line-height: 1.7;
  margin: 0 0 1rem;
}

/* Chiffres */
.about-chiffres {
  background: #F5F5F5;
  padding: 2.5rem 0;
}

.about-chiffres__grille {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .about-chiffres__grille { grid-template-columns: repeat(4, 1fr); }
}

.about-chiffre {
  text-align: center;
}

.about-chiffre__valeur {
  display: block;
  font-size: 2.5rem;
  font-weight: 800;
  color: #1E6EB5;
  line-height: 1;
}

.about-chiffre__label {
  font-size: 0.875rem;
  color: #666666;
  margin-top: 0.375rem;
  display: block;
}

/* Équipe */
.about-equipe {
  padding: 3rem 0;
}

.about-equipe__grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .about-equipe__grille { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .about-equipe__grille { grid-template-columns: repeat(4, 1fr); }
}

.membre-card {
  text-align: center;
  padding: 1.5rem;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.membre-card__avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto 1rem;
  border: 3px solid #F0F0F0;
}

.membre-card__nom {
  font-size: 1rem;
  font-weight: 700;
  color: #0F1923;
  margin: 0 0 0.25rem;
}

.membre-card__role {
  display: block;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #1E6EB5;
}

.membre-card__loc {
  display: block;
  font-size: 0.75rem;
  color: #999999;
  margin-bottom: 0.75rem;
}

.membre-card__bio {
  font-size: 0.8125rem;
  color: #666666;
  line-height: 1.5;
  margin: 0;
}

/* Bureaux */
.about-bureaux {
  padding: 3rem 0;
  background: #F5F5F5;
}

.about-bureaux__grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .about-bureaux__grille { grid-template-columns: repeat(3, 1fr); }
}

.bureau-card {
  background: #ffffff;
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.bureau-card__ville {
  display: block;
  font-size: 1.25rem;
  font-weight: 700;
  color: #0F1923;
}

.bureau-card__pays {
  display: block;
  font-size: 0.875rem;
  color: #666666;
  margin-bottom: 0.5rem;
}

.bureau-card__type {
  display: inline-block;
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #1E6EB5;
  background: rgba(0, 122, 94, 0.08);
  padding: 0.25rem 0.625rem;
  border-radius: 4px;
}
</style>

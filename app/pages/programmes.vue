<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: t('programmes.seoTitle'),
  meta: [{ name: 'description', content: t('programmes.seoDescription') }],
})

// Émissions régulières de Roigle
const emissions = [
  {
    id: 1,
    nom: 'Le Journal du Soir',
    description: 'L\'essentiel de l\'actualité camerounaise et de la diaspora, chaque soir à 19h. Décryptage, analyses et reportages.',
    image: 'https://picsum.photos/seed/prog1/600/400',
    frequence: 'Du lundi au vendredi • 19h',
    presentateur: 'Paul Kamga',
    couleur: '#1E6EB5',
  },
  {
    id: 2,
    nom: 'Sport Hebdo',
    description: 'Tous les résultats, analyses et interviews du sport camerounais. Football, basket, athlétisme et les Lions Indomptables.',
    image: 'https://picsum.photos/seed/prog2/600/400',
    frequence: 'Chaque dimanche • 18h',
    presentateur: 'Samuel Etundi',
    couleur: '#BD3617',
  },
  {
    id: 3,
    nom: 'Économie 237',
    description: 'Le magazine économique de Roigle. Investissements, entrepreneuriat, Mobile Money et opportunités business au Cameroun.',
    image: 'https://picsum.photos/seed/prog3/600/400',
    frequence: 'Chaque jeudi • 20h',
    presentateur: 'Claire Mbarga',
    couleur: '#1E6EB5',
  },
  {
    id: 4,
    nom: 'Culture Camer',
    description: 'Plongée dans la richesse culturelle camerounaise : musique, cinéma, littérature, gastronomie et mode.',
    image: 'https://picsum.photos/seed/prog4/600/400',
    frequence: 'Chaque samedi • 15h',
    presentateur: 'Amina Njoya',
    couleur: '#7B68EE',
  },
  {
    id: 5,
    nom: 'Diaspora Stories',
    description: 'Portraits et témoignages inspirants de la diaspora camerounaise en Europe. Parcours, défis et réussites.',
    image: 'https://picsum.photos/seed/prog5/600/400',
    frequence: 'Chaque mercredi • 20h',
    presentateur: 'Jean-Marc Fouda',
    couleur: '#EE9D24',
  },
  {
    id: 6,
    nom: 'Tech & Innovation',
    description: 'Les startups camerounaises, l\'écosystème tech africain, l\'IA et le numérique. Le futur se construit maintenant.',
    image: 'https://picsum.photos/seed/prog6/600/400',
    frequence: 'Chaque mardi • 21h',
    presentateur: 'Patrick Nkoudou',
    couleur: '#4A90E2',
  },
]
</script>

<template>
  <div class="programmes-page">
    <!-- En-tête -->
    <section class="programmes-hero">
      <div class="container-roigle">
        <h1 class="programmes-hero__titre">{{ t('programmes.title') }}</h1>
        <p class="programmes-hero__sous">{{ t('programmes.subtitle') }}</p>
      </div>
    </section>

    <!-- Grille émissions -->
    <section class="programmes-grille-section">
      <div class="container-roigle">
        <div class="programmes-grille">
          <article
            v-for="em in emissions"
            :key="em.id"
            class="emission-card"
          >
            <div class="emission-card__img-wrap">
              <img :src="em.image" :alt="em.nom" class="emission-card__img" loading="lazy" />
              <span class="emission-card__freq-badge" :style="{ backgroundColor: em.couleur }">
                {{ em.frequence }}
              </span>
            </div>
            <div class="emission-card__body">
              <h2 class="emission-card__nom">{{ em.nom }}</h2>
              <p class="emission-card__desc">{{ em.description }}</p>
              <div class="emission-card__footer">
                <span class="emission-card__presentateur">
                  {{ t('programmes.presentedBy') }} <strong>{{ em.presentateur }}</strong>
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.programmes-hero {
  background: linear-gradient(135deg, #0F1923 0%, #2a2a3e 100%);
  padding: 2.5rem 0 2rem;
}

.programmes-hero__titre {
  font-size: 2rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 0.375rem;
}

.programmes-hero__sous {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.programmes-grille-section {
  padding: 2.5rem 0 3rem;
}

.programmes-grille {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .programmes-grille { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .programmes-grille { grid-template-columns: repeat(3, 1fr); }
}

.emission-card {
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: box-shadow 250ms ease, transform 250ms ease;
}

.emission-card:hover {
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.14);
  transform: translateY(-3px);
}

.emission-card__img-wrap {
  position: relative;
  overflow: hidden;
}

.emission-card__img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  transition: transform 300ms ease;
}

.emission-card:hover .emission-card__img {
  transform: scale(1.05);
}

.emission-card__freq-badge {
  position: absolute;
  bottom: 10px;
  left: 10px;
  color: #ffffff;
  font-size: 0.6875rem;
  font-weight: 700;
  padding: 0.25rem 0.625rem;
  border-radius: 4px;
}

.emission-card__body {
  padding: 1.25rem;
}

.emission-card__nom {
  font-size: 1.125rem;
  font-weight: 700;
  color: #0F1923;
  margin: 0 0 0.5rem;
}

.emission-card__desc {
  font-size: 0.875rem;
  color: #666666;
  line-height: 1.5;
  margin: 0 0 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.emission-card__footer {
  border-top: 1px solid #F0F0F0;
  padding-top: 0.75rem;
}

.emission-card__presentateur {
  font-size: 0.8125rem;
  color: #999999;
}

.emission-card__presentateur strong {
  color: #0F1923;
}
</style>

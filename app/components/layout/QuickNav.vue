<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

// Définition des rubriques avec leurs sous-catégories
// (même structure que le MegaMenu pour cohérence)
const rubriques = computed(() => [
  {
    slug: 'cameroun',
    label: t('quicknav.cameroun'),
    icon: '📍',
    couleur: '#1E6EB5',
    subs: [
      { label: t('megamenu.cameroun.politique'), tag: 'politique' },
      { label: t('megamenu.cameroun.societe'), tag: 'societe' },
      { label: t('megamenu.cameroun.regions'), tag: 'regions' },
      { label: t('megamenu.cameroun.justice'), tag: 'justice' },
      { label: t('megamenu.cameroun.education'), tag: 'education' },
      { label: t('megamenu.cameroun.environnement'), tag: 'environnement' },
    ],
  },
  {
    slug: 'monde',
    label: t('quicknav.monde'),
    icon: '🌍',
    couleur: '#0F1923',
    subs: [
      { label: t('megamenu.monde.afrique'), tag: 'afrique' },
      { label: t('megamenu.monde.europe'), tag: 'europe' },
      { label: t('megamenu.monde.ameriques'), tag: 'ameriques' },
      { label: t('megamenu.monde.asie'), tag: 'asie' },
      { label: t('megamenu.monde.moyenOrient'), tag: 'moyen-orient' },
      { label: t('megamenu.monde.international'), tag: 'international' },
    ],
  },
  {
    slug: 'sport',
    label: t('quicknav.sport'),
    icon: '⚽',
    couleur: '#BD3617',
    subs: [
      { label: t('megamenu.sport.football'), tag: 'football' },
      { label: t('megamenu.sport.lions'), tag: 'lions-indomptables' },
      { label: t('megamenu.sport.can'), tag: 'can' },
      { label: t('megamenu.sport.basketball'), tag: 'basketball' },
      { label: t('megamenu.sport.tennis'), tag: 'tennis' },
      { label: t('megamenu.sport.athletisme'), tag: 'athletisme' },
      { label: t('megamenu.sport.rugby'), tag: 'rugby' },
      { label: t('megamenu.sport.cyclisme'), tag: 'cyclisme' },
      { label: t('megamenu.sport.feminins'), tag: 'sports-feminins' },
    ],
  },
  {
    slug: 'economie',
    label: t('quicknav.eco'),
    icon: '💰',
    couleur: '#1E6EB5',
    subs: [
      { label: t('megamenu.economie.entreprises'), tag: 'entreprises' },
      { label: t('megamenu.economie.marches'), tag: 'marches' },
      { label: t('megamenu.economie.banques'), tag: 'banques' },
      { label: t('megamenu.economie.immobilier'), tag: 'immobilier' },
      { label: t('megamenu.economie.mobileMoney'), tag: 'mobile-money' },
      { label: t('megamenu.economie.emploi'), tag: 'emploi' },
      { label: t('megamenu.economie.agriculture'), tag: 'agriculture' },
      { label: t('megamenu.economie.energie'), tag: 'energie' },
      { label: t('megamenu.economie.cemac'), tag: 'cemac' },
    ],
  },
  {
    slug: 'culture',
    label: t('quicknav.culture'),
    icon: '🎬',
    couleur: '#7B68EE',
    subs: [
      { label: t('megamenu.culture.musique'), tag: 'musique' },
      { label: t('megamenu.culture.cinema'), tag: 'cinema' },
      { label: t('megamenu.culture.television'), tag: 'television' },
      { label: t('megamenu.culture.people'), tag: 'people' },
      { label: t('megamenu.culture.mode'), tag: 'mode-beaute' },
      { label: t('megamenu.culture.livres'), tag: 'livres' },
      { label: t('megamenu.culture.humour'), tag: 'humour' },
      { label: t('megamenu.culture.art'), tag: 'art' },
      { label: t('megamenu.culture.gastronomie'), tag: 'gastronomie' },
    ],
  },
  {
    slug: 'tech',
    label: t('quicknav.tech'),
    icon: '💻',
    couleur: '#4A90E2',
    subs: [
      { label: t('megamenu.tech.startups'), tag: 'startups' },
      { label: t('megamenu.tech.innovation'), tag: 'innovation' },
      { label: t('megamenu.tech.telecom'), tag: 'telecom' },
      { label: t('megamenu.tech.ia'), tag: 'intelligence-artificielle' },
      { label: t('megamenu.tech.gaming'), tag: 'gaming' },
      { label: t('megamenu.tech.reseaux'), tag: 'reseaux-sociaux' },
    ],
  },
  {
    slug: 'sante',
    label: t('quicknav.sante'),
    icon: '🏥',
    couleur: '#BD3617',
    subs: [
      { label: t('megamenu.sante.bienEtre'), tag: 'bien-etre' },
      { label: t('megamenu.sante.medecine'), tag: 'medecine' },
      { label: t('megamenu.sante.nutrition'), tag: 'nutrition' },
      { label: t('megamenu.sante.psycho'), tag: 'psychologie' },
      { label: t('megamenu.sante.famille'), tag: 'famille' },
      { label: t('megamenu.sante.prevention'), tag: 'prevention' },
    ],
  },
])

// Détecte la rubrique active depuis l'URL (/categorie/sport → "sport")
const rubriqueActive = computed(() => {
  const match = route.path.match(/\/categorie\/([^/]+)/)
  if (!match) return null
  return rubriques.value.find(r => r.slug === match[1]) || null
})

// Tag actif depuis le query string (?tag=football)
const tagActif = computed(() => (route.query.tag as string) || '')

// Liens par défaut quand aucune rubrique n'est active
const liensParDefaut = computed(() => [
  { label: t('quicknav.enDirect'), href: localePath('/en-direct'), icon: '🔴', pulse: true },
  { label: t('quicknav.aLaUne'), href: localePath('/'), icon: '📰' },
  ...rubriques.value.map(r => ({
    label: r.label,
    href: localePath(`/categorie/${r.slug}`),
    icon: r.icon,
  })),
])

const estActifDefaut = (href: string) => {
  if (href === localePath('/')) return route.path === href
  return route.path.startsWith(href)
}
</script>

<template>
  <nav class="quicknav" aria-label="Navigation rapide">
    <div class="quicknav__scroll">

      <!-- MODE 1 : Rubrique active → affiche ses sous-catégories -->
      <template v-if="rubriqueActive">
        <!-- Lien "Tout" (rubrique sans filtre) -->
        <NuxtLink
          :to="localePath(`/categorie/${rubriqueActive.slug}`)"
          class="quicknav__lien"
          :class="{ 'quicknav__lien--actif': !tagActif }"
          :style="!tagActif ? { borderBottomColor: rubriqueActive.couleur, color: rubriqueActive.couleur } : {}"
        >
          <span class="quicknav__icon" aria-hidden="true">{{ rubriqueActive.icon }}</span>
          <span class="quicknav__label">{{ t('quicknav.all') }}</span>
        </NuxtLink>

        <!-- Sous-catégories -->
        <NuxtLink
          v-for="sub in rubriqueActive.subs"
          :key="sub.tag"
          :to="localePath(`/categorie/${rubriqueActive.slug}?tag=${sub.tag}`)"
          class="quicknav__lien"
          :class="{ 'quicknav__lien--actif': tagActif === sub.tag }"
          :style="tagActif === sub.tag ? { borderBottomColor: rubriqueActive.couleur, color: rubriqueActive.couleur } : {}"
        >
          <span class="quicknav__label">{{ sub.label }}</span>
        </NuxtLink>
      </template>

      <!-- MODE 2 : Pas de rubrique active → affiche les rubriques principales -->
      <template v-else>
        <NuxtLink
          v-for="lien in liensParDefaut"
          :key="lien.href"
          :to="lien.href"
          class="quicknav__lien"
          :class="{ 'quicknav__lien--actif': estActifDefaut(lien.href) }"
          :style="estActifDefaut(lien.href) ? { borderBottomColor: '#1E6EB5', color: '#1E6EB5' } : {}"
        >
          <span v-if="lien.pulse" class="quicknav__pulse" />
          <span class="quicknav__icon" aria-hidden="true">{{ lien.icon }}</span>
          <span class="quicknav__label">{{ lien.label }}</span>
        </NuxtLink>
      </template>

    </div>
  </nav>
</template>

<style scoped>
.quicknav {
  background: #ffffff;
  border-bottom: 1px solid #E5E5E5;
  overflow: hidden;
}

.quicknav__scroll {
  display: flex;
  align-items: center;
  gap: 0;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 0.5rem;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.quicknav__scroll::-webkit-scrollbar {
  display: none;
}

.quicknav__lien {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.625rem 0.75rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #555555;
  text-decoration: none;
  white-space: nowrap;
  border-bottom: 2px solid transparent;
  transition: color 150ms ease, border-color 150ms ease, background 150ms ease;
  position: relative;
}

.quicknav__lien:hover {
  color: #1E6EB5;
  background: rgba(0, 122, 94, 0.04);
}

.quicknav__lien--actif {
  font-weight: 700;
}

.quicknav__icon {
  font-size: 0.875rem;
  line-height: 1;
}

.quicknav__label {
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

/* Point rouge clignotant pour "En direct" */
.quicknav__pulse {
  width: 6px;
  height: 6px;
  background: #BD3617;
  border-radius: 50%;
  animation: pulse-live 1.5s ease-in-out infinite;
  flex-shrink: 0;
}

@keyframes pulse-live {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.7); }
}
</style>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

// Définition des rubriques avec sous-catégories
const rubriques = computed(() => [
  {
    label: t('megamenu.cameroun.title'),
    slug: 'cameroun',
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
    allLabel: t('megamenu.cameroun.all'),
  },
  {
    label: t('megamenu.monde.title'),
    slug: 'monde',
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
    allLabel: t('megamenu.monde.all'),
  },
  {
    label: t('megamenu.sport.title'),
    slug: 'sport',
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
    allLabel: t('megamenu.sport.all'),
  },
  {
    label: t('megamenu.economie.title'),
    slug: 'economie',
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
    allLabel: t('megamenu.economie.all'),
  },
  {
    label: t('megamenu.culture.title'),
    slug: 'culture',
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
    allLabel: t('megamenu.culture.all'),
  },
  {
    label: t('megamenu.tech.title'),
    slug: 'tech',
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
    allLabel: t('megamenu.tech.all'),
  },
  {
    label: t('megamenu.sante.title'),
    slug: 'sante',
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
    allLabel: t('megamenu.sante.all'),
  },
])

// ── Desktop : panneau ouvert au hover ──
const panneauOuvert = ref<string | null>(null)
let fermetureTimer: ReturnType<typeof setTimeout> | null = null

const ouvrirPanneau = (slug: string) => {
  if (fermetureTimer) { clearTimeout(fermetureTimer); fermetureTimer = null }
  panneauOuvert.value = slug
}

const fermerPanneauDelai = () => {
  fermetureTimer = setTimeout(() => { panneauOuvert.value = null }, 150)
}

const garderOuvert = () => {
  if (fermetureTimer) { clearTimeout(fermetureTimer); fermetureTimer = null }
}

// ── Mobile : accordéon ──
const accordeonOuvert = ref<string | null>(null)

const toggleAccordeon = (slug: string) => {
  accordeonOuvert.value = accordeonOuvert.value === slug ? null : slug
}

// Fermer au changement de route
watch(() => route.path, () => {
  panneauOuvert.value = null
  accordeonOuvert.value = null
})

// Fermer au clic en dehors (desktop)
const megamenuRef = ref<HTMLElement | null>(null)

const onClickOutside = (e: MouseEvent) => {
  if (megamenuRef.value && !megamenuRef.value.contains(e.target as Node)) {
    panneauOuvert.value = null
  }
}

onMounted(() => {
  document.addEventListener('click', onClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', onClickOutside)
})
</script>

<template>
  <!-- ── DESKTOP Mega Menu ── -->
  <nav ref="megamenuRef" class="megamenu-desktop" aria-label="Navigation principale étendue">
    <ul class="megamenu-desktop__liste">
      <li
        v-for="rub in rubriques"
        :key="rub.slug"
        class="megamenu-desktop__item"
        @mouseenter="ouvrirPanneau(rub.slug)"
        @mouseleave="fermerPanneauDelai"
      >
        <!-- Lien rubrique principale -->
        <NuxtLink
          :to="localePath(`/categorie/${rub.slug}`)"
          class="megamenu-desktop__lien"
          :class="{ 'megamenu-desktop__lien--actif': route.path.includes(`/categorie/${rub.slug}`) }"
          :style="route.path.includes(`/categorie/${rub.slug}`) ? { color: rub.couleur } : {}"
        >
          {{ rub.label }}
          <!-- Chevron indiquant sous-menu -->
          <svg class="megamenu-desktop__chevron" :class="{ 'megamenu-desktop__chevron--open': panneauOuvert === rub.slug }" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/>
          </svg>
        </NuxtLink>

        <!-- Panneau déroulant -->
        <Transition name="megapanel">
          <div
            v-if="panneauOuvert === rub.slug"
            class="megamenu-desktop__panneau"
            @mouseenter="garderOuvert"
            @mouseleave="fermerPanneauDelai"
          >
            <!-- En-tête du panneau -->
            <div class="megapanneau__header">
              <span class="megapanneau__icon">{{ rub.icon }}</span>
              <span class="megapanneau__titre" :style="{ color: rub.couleur }">{{ rub.label }}</span>
            </div>
            <div class="megapanneau__sep" :style="{ backgroundColor: rub.couleur }" />

            <!-- Grille sous-catégories (3 colonnes) -->
            <div class="megapanneau__grille">
              <NuxtLink
                v-for="sub in rub.subs"
                :key="sub.tag"
                :to="localePath(`/categorie/${rub.slug}?tag=${sub.tag}`)"
                class="megapanneau__sub"
              >
                {{ sub.label }}
              </NuxtLink>
            </div>

            <!-- Lien voir tout -->
            <NuxtLink
              :to="localePath(`/categorie/${rub.slug}`)"
              class="megapanneau__tout"
              :style="{ color: rub.couleur }"
            >
              {{ rub.allLabel }}
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
            </NuxtLink>
          </div>
        </Transition>
      </li>
    </ul>
  </nav>

  <!-- ── MOBILE Accordéon (injecté dans le drawer via slot) ── -->
  <nav class="megamenu-mobile" aria-label="Navigation rubriques">
    <ul class="megamenu-mobile__liste">
      <li v-for="rub in rubriques" :key="rub.slug" class="megamenu-mobile__item">
        <!-- En-tête rubrique (clic = déplie) -->
        <button
          class="megamenu-mobile__btn"
          :class="{ 'megamenu-mobile__btn--open': accordeonOuvert === rub.slug }"
          :aria-expanded="accordeonOuvert === rub.slug"
          @click="toggleAccordeon(rub.slug)"
        >
          <span class="megamenu-mobile__icon">{{ rub.icon }}</span>
          <span class="megamenu-mobile__label">{{ rub.label }}</span>
          <svg
            class="megamenu-mobile__chevron"
            :class="{ 'megamenu-mobile__chevron--open': accordeonOuvert === rub.slug }"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/>
          </svg>
        </button>

        <!-- Sous-catégories dépliées -->
        <Transition name="accordion">
          <div v-if="accordeonOuvert === rub.slug" class="megamenu-mobile__subs">
            <NuxtLink
              v-for="sub in rub.subs"
              :key="sub.tag"
              :to="localePath(`/categorie/${rub.slug}?tag=${sub.tag}`)"
              class="megamenu-mobile__sub"
            >
              {{ sub.label }}
            </NuxtLink>
            <NuxtLink
              :to="localePath(`/categorie/${rub.slug}`)"
              class="megamenu-mobile__sub megamenu-mobile__sub--all"
              :style="{ color: rub.couleur }"
            >
              {{ rub.allLabel }} →
            </NuxtLink>
          </div>
        </Transition>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
/* ══════════════════════════════════════════
   DESKTOP MEGA MENU
   ══════════════════════════════════════════ */
.megamenu-desktop {
  display: none;
}

@media (min-width: 1024px) {
  .megamenu-desktop {
    display: flex;
    flex: 1;
    justify-content: center;
  }
}

.megamenu-desktop__liste {
  display: flex;
  align-items: center;
  gap: 0;
  list-style: none;
  margin: 0;
  padding: 0;
}

.megamenu-desktop__item {
  position: relative;
}

.megamenu-desktop__lien {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 0.375rem 0.625rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: #0F1923;
  text-decoration: none;
  border-radius: 6px;
  white-space: nowrap;
  transition: color 150ms ease, background-color 150ms ease;
}

.megamenu-desktop__lien:hover {
  color: #1E6EB5;
  background-color: #F5F5F5;
}

.megamenu-desktop__lien--actif {
  font-weight: 600;
}

.megamenu-desktop__chevron {
  width: 14px;
  height: 14px;
  opacity: 0.5;
  transition: transform 200ms ease;
}

.megamenu-desktop__chevron--open {
  transform: rotate(180deg);
}

/* ── Panneau déroulant ── */
.megamenu-desktop__panneau {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  min-width: 460px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05);
  padding: 1.25rem 1.5rem;
  z-index: 100;
  margin-top: 4px;
}

.megapanneau__header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.megapanneau__icon {
  font-size: 1.25rem;
}

.megapanneau__titre {
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.megapanneau__sep {
  height: 2px;
  border-radius: 1px;
  margin-bottom: 1rem;
  opacity: 0.6;
}

.megapanneau__grille {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.25rem 1rem;
}

.megapanneau__sub {
  padding: 0.4rem 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #444444;
  text-decoration: none;
  border-radius: 6px;
  transition: background 120ms ease, color 120ms ease;
  white-space: nowrap;
}

.megapanneau__sub:hover {
  background: #F5F5F5;
  color: #1E6EB5;
}

.megapanneau__tout {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid #F0F0F0;
  font-size: 0.8125rem;
  font-weight: 600;
  text-decoration: none;
  transition: opacity 150ms ease;
  width: 100%;
}

.megapanneau__tout:hover {
  opacity: 0.8;
}

/* ── Animation panneau ── */
.megapanel-enter-active {
  transition: opacity 200ms ease, transform 200ms ease;
}
.megapanel-leave-active {
  transition: opacity 150ms ease, transform 150ms ease;
}
.megapanel-enter-from,
.megapanel-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-6px);
}
.megapanel-enter-to,
.megapanel-leave-from {
  transform: translateX(-50%) translateY(0);
}

/* ══════════════════════════════════════════
   MOBILE ACCORDÉON
   ══════════════════════════════════════════ */
.megamenu-mobile {
  display: block;
}

@media (min-width: 1024px) {
  .megamenu-mobile {
    display: none;
  }
}

.megamenu-mobile__liste {
  list-style: none;
  margin: 0;
  padding: 0;
}

.megamenu-mobile__item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.megamenu-mobile__btn {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
  padding: 0.875rem 1.5rem;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms ease;
}

.megamenu-mobile__btn:hover,
.megamenu-mobile__btn--open {
  background: rgba(255, 255, 255, 0.04);
}

.megamenu-mobile__icon {
  font-size: 1.1rem;
  flex-shrink: 0;
}

.megamenu-mobile__label {
  flex: 1;
  text-align: left;
}

.megamenu-mobile__chevron {
  width: 16px;
  height: 16px;
  opacity: 0.5;
  transition: transform 250ms ease;
}

.megamenu-mobile__chevron--open {
  transform: rotate(180deg);
}

.megamenu-mobile__subs {
  display: flex;
  flex-direction: column;
  padding: 0 1.5rem 0.75rem 3.25rem;
}

.megamenu-mobile__sub {
  padding: 0.4rem 0;
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  transition: color 150ms ease;
}

.megamenu-mobile__sub:hover {
  color: rgba(255, 255, 255, 0.95);
}

.megamenu-mobile__sub--all {
  font-weight: 600;
  margin-top: 0.375rem;
}

/* ── Animation accordéon ── */
.accordion-enter-active {
  transition: max-height 250ms ease, opacity 200ms ease;
  max-height: 400px;
  overflow: hidden;
}
.accordion-leave-active {
  transition: max-height 200ms ease, opacity 150ms ease;
  max-height: 400px;
  overflow: hidden;
}
.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>

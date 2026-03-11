<script setup lang="ts">
const router = useRouter()
const route = useRoute()
const { fetchSearch } = useArticles()
const { t } = useI18n()
const localePath = useLocalePath()

// Navigation principale — gérée par le MegaMenu intégré dans le template

// ── Menu mobile ──
const menuOuvert = ref(false)
const toggleMenu = () => { menuOuvert.value = !menuOuvert.value }
const fermerMenu = () => { menuOuvert.value = false }

// ── Overlay recherche ──
const rechercheOuverte = ref(false)
const queryRecherche   = ref('')
const resultats        = ref<any[]>([])
const chargement       = ref(false)
const inputRef         = ref<HTMLInputElement | null>(null)

const ouvrirRecherche = () => {
  rechercheOuverte.value = true
  nextTick(() => inputRef.value?.focus())
}

const fermerRecherche = () => {
  rechercheOuverte.value = false
  queryRecherche.value = ''
  resultats.value = []
}

// Recherche avec debounce 300ms
let debounceTimer: ReturnType<typeof setTimeout>
const onInput = () => {
  clearTimeout(debounceTimer)
  if (!queryRecherche.value.trim()) { resultats.value = []; return }
  chargement.value = true
  debounceTimer = setTimeout(async () => {
    resultats.value = await fetchSearch(queryRecherche.value, 6)
    chargement.value = false
  }, 300)
}

// Soumission → page recherche
const soumettre = () => {
  if (!queryRecherche.value.trim()) return
  router.push(localePath(`/recherche?q=${encodeURIComponent(queryRecherche.value.trim())}`))
  fermerRecherche()
}

// Fermer avec Escape
onMounted(() => {
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') fermerRecherche() }
  window.addEventListener('keydown', onKey)
  onUnmounted(() => window.removeEventListener('keydown', onKey))
})

// ── Sticky header ──
const estColle = ref(false)
onMounted(() => {
  const onScroll = () => { estColle.value = window.scrollY > 8 }
  window.addEventListener('scroll', onScroll, { passive: true })
  onUnmounted(() => window.removeEventListener('scroll', onScroll))
})

// Fermer menu + recherche au changement de route
watch(() => route.path, () => { fermerMenu(); fermerRecherche() })
</script>

<template>
  <!-- Header sticky blanc -->
  <header
    class="header"
    :class="{ 'header--colle': estColle }"
    role="banner"
  >
    <div class="container-roigle h-full flex items-center justify-between gap-6">

      <!-- Logo Roigle -->
      <NuxtLink :to="localePath('/')" class="logo" aria-label="Roigle — Accueil" @click="fermerMenu">
        <img src="/logo.png" alt="Roigle" class="logo__img" width="40" height="40" />
        <span class="logo__nom">ROIGLE</span>
      </NuxtLink>

      <!-- Navigation desktop — Mega Menu -->
      <MegaMenu />

      <!-- Actions droite -->
      <div class="flex items-center gap-3">
        <!-- Toggle mode sombre -->
        <DarkModeToggle />

        <!-- Bouton recherche → ouvre l'overlay -->
        <button class="btn-icone" aria-label="Rechercher" @click="ouvrirRecherche">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </button>

        <!-- Bouton hamburger (mobile + tablette uniquement) -->
        <button
          class="btn-hamburger"
          :aria-expanded="menuOuvert"
          aria-controls="menu-mobile"
          :aria-label="menuOuvert ? t('menu.close') : t('menu.open')"
          @click="toggleMenu"
        >
          <!-- Icône animée hamburger → croix -->
          <span class="hamburger__ligne" :class="{ 'hamburger__ligne--top-open': menuOuvert }" />
          <span class="hamburger__ligne hamburger__ligne--mid" :class="{ 'hamburger__ligne--mid-open': menuOuvert }" />
          <span class="hamburger__ligne" :class="{ 'hamburger__ligne--bot-open': menuOuvert }" />
        </button>
      </div>
    </div>

  </header>

  <!-- ── Drawer menu mobile (téléport hors du header) ── -->
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="menuOuvert" class="drawer" role="dialog" aria-modal="true" aria-label="Menu principal" id="menu-mobile">

        <!-- Fond sombre cliquable -->
        <div class="drawer__fond" aria-hidden="true" @click="fermerMenu" />

        <!-- Panneau latéral -->
        <nav class="drawer__panneau" aria-label="Navigation principale">

          <!-- En-tête du drawer -->
          <div class="drawer__header">
            <!-- Logo -->
            <NuxtLink :to="localePath('/')" class="logo" aria-label="Roigle — Accueil" @click="fermerMenu">
              <img src="/logo.png" alt="Roigle" class="logo__img" width="36" height="36" />
              <span class="logo__nom logo__nom--blanc">ROIGLE</span>
            </NuxtLink>
            <!-- Bouton fermer -->
            <button class="drawer__fermer" :aria-label="t('menu.close')" @click="fermerMenu">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <!-- Rubriques avec sous-catégories (accordéon mobile) -->
          <MegaMenu />

          <!-- Séparateur -->
          <div class="drawer__separateur" />

          <!-- Liens secondaires -->
          <ul class="drawer__liste drawer__liste--secondaire">
            <li>
              <NuxtLink :to="localePath('/newsletters')" class="drawer__lien drawer__lien--sec" @click="fermerMenu">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                {{ t('menu.newsletter') }}
              </NuxtLink>
            </li>
            <li>
              <button class="drawer__lien drawer__lien--sec" @click="() => { ouvrirRecherche(); fermerMenu() }">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                {{ t('menu.search') }}
              </button>
            </li>
          </ul>

          <!-- Footer drawer -->
          <div class="drawer__footer">
            <p class="drawer__footer-texte">{{ t('menu.tagline') }}</p>
            <div class="drawer__bandes">
              <span style="background:#1E6EB5" />
              <span style="background:#D3671C" />
              <span style="background:#EE9D24" />
              <span style="background:#1F9249" />
              <span style="background:#BD3617" />
            </div>
          </div>

        </nav>
      </div>
    </Transition>
  </Teleport>

  <!-- ── Overlay recherche ── -->
  <Teleport to="body">
    <Transition name="overlay">
      <div v-if="rechercheOuverte" class="recherche-overlay" role="dialog" aria-modal="true" aria-label="Recherche">
        <!-- Fond sombre cliquable -->
        <div class="recherche-overlay__fond" @click="fermerRecherche" />

        <!-- Panneau de recherche -->
        <div class="recherche-overlay__panneau">
          <form class="recherche-overlay__form" @submit.prevent="soumettre">
            <svg class="recherche-overlay__icone" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              ref="inputRef"
              v-model="queryRecherche"
              type="search"
              :placeholder="t('search.placeholder')"
              class="recherche-overlay__input"
              autocomplete="off"
              @input="onInput"
            />
            <button v-if="queryRecherche" type="submit" class="recherche-overlay__btn">
              {{ t('search.submit') }}
            </button>
            <button type="button" class="recherche-overlay__fermer" :aria-label="t('search.close')" @click="fermerRecherche">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </form>

          <!-- Résultats live -->
          <div v-if="queryRecherche" class="recherche-overlay__resultats">
            <!-- Chargement -->
            <div v-if="chargement" class="recherche-overlay__chargement">
              <svg class="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke="#E5E5E5" stroke-width="3"/>
                <path d="M12 2a10 10 0 0110 10" stroke="#1E6EB5" stroke-width="3" stroke-linecap="round"/>
              </svg>
              <span>{{ t('search.searching') }}</span>
            </div>

            <!-- Liste résultats -->
            <ul v-else-if="resultats.length > 0" class="recherche-overlay__liste">
              <li v-for="article in resultats" :key="article.slug">
                <NuxtLink
                  :to="`/article/${article.slug}`"
                  class="recherche-overlay__item"
                  @click="fermerRecherche"
                >
                  <img
                    :src="article.image"
                    :alt="article.titre"
                    class="recherche-overlay__item-img"
                    loading="lazy"
                  />
                  <div class="recherche-overlay__item-texte">
                    <span
                      class="recherche-overlay__item-cat"
                      :style="{ color: article.categorie.couleur }"
                    >{{ article.categorie.nom }}</span>
                    <p class="recherche-overlay__item-titre">{{ article.titre }}</p>
                  </div>
                </NuxtLink>
              </li>
            </ul>

            <!-- Aucun résultat -->
            <div v-else class="recherche-overlay__vide">
              <span aria-hidden="true">🔍</span>
              {{ t('search.noResults') }} <strong>« {{ queryRecherche }} »</strong>
            </div>

            <!-- Lien voir tous les résultats -->
            <div v-if="resultats.length > 0" class="recherche-overlay__footer">
              <button class="recherche-overlay__voir-tout" @click="soumettre">
                {{ t('search.seeAll') }} « {{ queryRecherche }} »
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* ---- Header ---- */
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background-color: #ffffff;
  height: 70px;
  border-bottom: 1px solid #E5E5E5;
  transition: box-shadow 200ms ease;
}

.header--colle {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.10);
}

/* ---- Logo ---- */
.logo {
  display: flex;
  align-items: center;
  gap: 4px;
  text-decoration: none;
  flex-shrink: 0;
}

.logo__img {
  display: block;
  height: 36px;
  width: auto;
  object-fit: contain;
}

.logo__nom {
  margin-left: 8px;
  font-size: 1.375rem;
  font-weight: 800;
  color: #0F1923;
  letter-spacing: -0.03em;
  line-height: 1;
}

/* ---- Navigation desktop (masquée sur mobile + tablette) ---- */
.nav-desktop {
  display: none;
}

@media (min-width: 1024px) {
  .nav-desktop {
    display: flex;
    flex: 1;
    justify-content: center;
  }
}

.nav-lien {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: #0F1923;
  text-decoration: none;
  border-radius: 6px;
  position: relative;
  transition: color 150ms ease, background-color 150ms ease;
  white-space: nowrap;
}

.nav-lien:hover {
  color: #1E6EB5;
  background-color: #F5F5F5;
}

.nav-lien--actif {
  color: #1E6EB5;
  font-weight: 600;
}

.nav-lien--actif::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0.75rem;
  right: 0.75rem;
  height: 2px;
  background-color: #1E6EB5;
  border-radius: 1px;
}

/* ---- Bouton icône ---- */
.btn-icone {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  color: #0F1923;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: background-color 150ms ease, color 150ms ease;
  text-decoration: none;
}

.btn-icone:hover {
  background-color: #F5F5F5;
  color: #1E6EB5;
}

/* ---- Bouton hamburger (visible seulement < 1024px) ---- */
.btn-hamburger {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  padding: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 8px;
  transition: background 150ms ease;
}

/* Masqué sur desktop (≥ 1024px) */
@media (min-width: 1024px) {
  .btn-hamburger { display: none; }
}

.btn-hamburger:hover { background: #F5F5F5; }

.hamburger__ligne {
  display: block;
  width: 22px;
  height: 2px;
  background: #0F1923;
  border-radius: 2px;
  transition: transform 400ms cubic-bezier(0.23, 1, 0.32, 1),
              opacity 300ms ease;
  transform-origin: center;
}

.hamburger__ligne--top-open { transform: translateY(7px) rotate(45deg); }
.hamburger__ligne--mid-open { opacity: 0; transform: scaleX(0); }
.hamburger__ligne--bot-open { transform: translateY(-7px) rotate(-45deg); }

/* ---- Drawer menu plein écran ---- */
.drawer {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: flex;
  justify-content: flex-end;
}

/* Fond sombre */
.drawer__fond {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
}

/* Panneau latéral */
.drawer__panneau {
  position: relative;
  z-index: 1;
  width: 85%;
  max-width: 360px;
  height: 100%;
  background: #111111;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overscroll-behavior: contain;
}

/* En-tête */
.drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  flex-shrink: 0;
}

.logo__nom--blanc { color: #ffffff; }

.drawer__fermer {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  transition: background 200ms ease, color 200ms ease;
}

.drawer__fermer:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

/* Liste des liens */
.drawer__liste {
  list-style: none;
  padding: 0.75rem 0;
  margin: 0;
  flex-shrink: 0;
}

.drawer__item { border-bottom: 1px solid rgba(255, 255, 255, 0.05); }

.drawer__lien {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.125rem 1.5rem;
  font-size: 1.0625rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  background: transparent;
  border: none;
  cursor: pointer;
  width: 100%;
  transition: color 200ms ease, background 200ms ease;
}

.drawer__lien:active,
.drawer__lien:hover { color: #EE9D24; background: rgba(255, 255, 255, 0.04); }

.drawer__lien--actif {
  color: #EE9D24;
}

.drawer__lien-fleche {
  width: 16px;
  height: 16px;
  opacity: 0.4;
  transition: opacity 200ms, transform 200ms;
}

.drawer__lien:hover .drawer__lien-fleche { opacity: 0.9; transform: translateX(3px); }

/* Liens secondaires */
.drawer__liste--secondaire { padding-top: 0; }

.drawer__lien--sec {
  font-size: 0.9375rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.55);
  gap: 0.75rem;
  justify-content: flex-start;
}

.drawer__lien--sec:hover { color: rgba(255, 255, 255, 0.85); }

/* Séparateur */
.drawer__separateur {
  height: 1px;
  background: rgba(255, 255, 255, 0.08);
  margin: 0.5rem 1.5rem;
}

/* Footer */
.drawer__footer {
  margin-top: auto;
  padding: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  flex-shrink: 0;
}

.drawer__footer-texte {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.3);
  margin: 0 0 0.75rem;
}

.drawer__bandes {
  display: flex;
  gap: 4px;
}

.drawer__bandes span {
  display: block;
  width: 24px;
  height: 4px;
  border-radius: 2px;
}

/* ---- Animation drawer (glisse de droite à gauche) ---- */
.drawer-enter-active {
  transition: opacity 350ms ease;
}
.drawer-leave-active {
  transition: opacity 300ms ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-active .drawer__fond,
.drawer-leave-active .drawer__fond {
  transition: opacity 350ms ease;
}
.drawer-enter-from .drawer__fond,
.drawer-leave-to .drawer__fond {
  opacity: 0;
}

.drawer-enter-active .drawer__panneau {
  transition: transform 420ms cubic-bezier(0.25, 1, 0.5, 1);
}
.drawer-leave-active .drawer__panneau {
  transition: transform 320ms cubic-bezier(0.55, 0, 1, 0.45);
}
.drawer-enter-from .drawer__panneau,
.drawer-leave-to .drawer__panneau {
  transform: translateX(100%);
}

/* ---- Overlay recherche ---- */
.recherche-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 80px;
}

.recherche-overlay__fond {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(2px);
}

.recherche-overlay__panneau {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 680px;
  background: #ffffff;
  border-radius: 14px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  margin: 0 1rem;
}

.recherche-overlay__form {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1rem;
  border-bottom: 1px solid #F0F0F0;
}

.recherche-overlay__icone {
  width: 20px;
  height: 20px;
  color: #888888;
  flex-shrink: 0;
}

.recherche-overlay__input {
  flex: 1;
  font-size: 1.0625rem;
  font-weight: 500;
  color: #0F1923;
  border: none;
  outline: none;
  background: transparent;
  min-width: 0;
}

.recherche-overlay__input::placeholder { color: #BBBBBB; }

/* Cache le bouton natif de clear sur les inputs type=search */
.recherche-overlay__input::-webkit-search-cancel-button { display: none; }

.recherche-overlay__btn {
  padding: 0.4rem 0.875rem;
  background: #1E6EB5;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 600;
  border: none;
  border-radius: 7px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms ease;
}

.recherche-overlay__btn:hover { background: #1557A0; }

.recherche-overlay__fermer {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: #F5F5F5;
  border-radius: 50%;
  color: #666666;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 150ms ease;
}

.recherche-overlay__fermer:hover { background: #E5E5E5; }

/* Résultats */
.recherche-overlay__resultats {
  max-height: 420px;
  overflow-y: auto;
}

.recherche-overlay__chargement {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem 1rem;
  font-size: 0.9rem;
  color: #888888;
}

.recherche-overlay__liste {
  list-style: none;
  padding: 0.5rem 0;
  margin: 0;
}

.recherche-overlay__item {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.75rem 1rem;
  text-decoration: none;
  transition: background 120ms ease;
}

.recherche-overlay__item:hover { background: #F8F8F8; }

.recherche-overlay__item-img {
  width: 56px;
  height: 42px;
  object-fit: cover;
  border-radius: 6px;
  flex-shrink: 0;
  background: #F0F0F0;
}

.recherche-overlay__item-texte {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.recherche-overlay__item-cat {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.recherche-overlay__item-titre {
  font-size: 0.9375rem;
  font-weight: 600;
  color: #0F1923;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.recherche-overlay__vide {
  padding: 1.5rem 1rem;
  text-align: center;
  color: #888888;
  font-size: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
}

.recherche-overlay__footer {
  border-top: 1px solid #F0F0F0;
  padding: 0.625rem 1rem;
}

.recherche-overlay__voir-tout {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #1E6EB5;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  transition: color 150ms ease;
}

.recherche-overlay__voir-tout:hover { color: #1557A0; }

/* Transitions overlay */
.overlay-enter-active { transition: opacity 200ms ease; }
.overlay-leave-active { transition: opacity 180ms ease; }
.overlay-enter-from, .overlay-leave-to { opacity: 0; }

.overlay-enter-active .recherche-overlay__panneau {
  transition: transform 250ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 200ms ease;
}
.overlay-leave-active .recherche-overlay__panneau {
  transition: transform 180ms ease, opacity 180ms ease;
}
.overlay-enter-from .recherche-overlay__panneau,
.overlay-leave-to .recherche-overlay__panneau {
  transform: translateY(-12px);
  opacity: 0;
}
</style>

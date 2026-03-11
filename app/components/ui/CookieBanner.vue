<script setup lang="ts">
// Bannière RGPD — consentement cookies
// Stocke le choix dans localStorage et ajuste GA4 via gtag Consent Mode v2

const afficher = ref(false)
const voirPersonnaliser = ref(false)
const analyticsAccepte = ref(true)

// Vérifie si le consentement a déjà été donné
onMounted(() => {
  const consentement = localStorage.getItem('roigle_consent')
  if (!consentement) {
    // Délai court pour ne pas bloquer le rendu initial
    setTimeout(() => { afficher.value = true }, 800)
  } else {
    // Applique le consentement précédent au rechargement
    const parsed = JSON.parse(consentement)
    if (parsed.analytics) {
      activerAnalytics()
    }
  }
})

const accepterTout = () => {
  sauvegarderChoix({ analytics: true, marketing: true })
  activerAnalytics()
  afficher.value = false
}

const refuserTout = () => {
  sauvegarderChoix({ analytics: false, marketing: false })
  desactiverAnalytics()
  afficher.value = false
}

const sauvegarderPersonnalise = () => {
  sauvegarderChoix({ analytics: analyticsAccepte.value, marketing: false })
  if (analyticsAccepte.value) {
    activerAnalytics()
  } else {
    desactiverAnalytics()
  }
  afficher.value = false
}

const sauvegarderChoix = (choix: { analytics: boolean; marketing: boolean }) => {
  localStorage.setItem('roigle_consent', JSON.stringify({
    ...choix,
    date: new Date().toISOString(),
  }))
}

// Consent Mode v2 Google — requis pour AdSense + GA4
const activerAnalytics = () => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    ;(window as any).gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'granted',
    })
  }
}

const desactiverAnalytics = () => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    ;(window as any).gtag('consent', 'update', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
    })
  }
}
</script>

<template>
  <Transition name="cookie">
    <div v-if="afficher" class="cookie" role="dialog" aria-live="polite" aria-label="Consentement cookies">
      <div class="cookie__inner">

        <!-- Vue principale -->
        <div v-if="!voirPersonnaliser">
          <p class="cookie__texte">
            <strong>🍪 Votre vie privée compte.</strong>
            Nous utilisons des cookies pour améliorer votre expérience, mesurer l'audience et afficher des publicités pertinentes.
            <NuxtLink to="/confidentialite" class="cookie__lien">En savoir plus</NuxtLink>
          </p>
          <div class="cookie__actions">
            <button class="cookie__btn cookie__btn--refuser" @click="refuserTout">
              Refuser
            </button>
            <button class="cookie__btn cookie__btn--perso" @click="voirPersonnaliser = true">
              Personnaliser
            </button>
            <button class="cookie__btn cookie__btn--accepter" @click="accepterTout">
              Accepter tout
            </button>
          </div>
        </div>

        <!-- Vue personnalisation -->
        <div v-else>
          <p class="cookie__texte cookie__texte--perso">
            <strong>Personnaliser mes préférences</strong>
          </p>
          <div class="cookie__options">
            <!-- Essentiels (toujours actifs) -->
            <div class="cookie__option">
              <div class="cookie__option-texte">
                <span class="cookie__option-nom">Cookies essentiels</span>
                <span class="cookie__option-desc">Navigation, panier, session. Obligatoires.</span>
              </div>
              <span class="cookie__toggle cookie__toggle--actif" aria-label="Toujours actif">Actif</span>
            </div>
            <!-- Analytics -->
            <div class="cookie__option">
              <div class="cookie__option-texte">
                <span class="cookie__option-nom">Analytics (Google Analytics 4)</span>
                <span class="cookie__option-desc">Mesure d'audience anonymisée pour améliorer le site.</span>
              </div>
              <label class="cookie__toggle-switch" :aria-label="analyticsAccepte ? 'Désactiver analytics' : 'Activer analytics'">
                <input v-model="analyticsAccepte" type="checkbox" class="sr-only" />
                <span class="cookie__toggle-track" :class="{ 'cookie__toggle-track--on': analyticsAccepte }">
                  <span class="cookie__toggle-thumb" />
                </span>
              </label>
            </div>
          </div>
          <div class="cookie__actions">
            <button class="cookie__btn cookie__btn--refuser" @click="voirPersonnaliser = false">
              Retour
            </button>
            <button class="cookie__btn cookie__btn--accepter" @click="sauvegarderPersonnalise">
              Enregistrer mes choix
            </button>
          </div>
        </div>

      </div>
    </div>
  </Transition>
</template>

<style scoped>
.cookie {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: #0F1923;
  color: #ffffff;
  box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.25);
  padding: 1rem;
}

.cookie__inner {
  max-width: 1200px;
  margin: 0 auto;
}

.cookie__texte {
  font-size: 0.875rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.85);
  margin: 0 0 0.875rem;
}

.cookie__texte--perso {
  font-size: 1rem;
  color: #ffffff;
}

.cookie__lien {
  color: #EE9D24;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.cookie__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

.cookie__btn {
  padding: 0.5rem 1.125rem;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 7px;
  border: none;
  cursor: pointer;
  transition: opacity 150ms ease, transform 150ms ease;
}

.cookie__btn:hover { opacity: 0.9; transform: translateY(-1px); }

.cookie__btn--refuser {
  background: transparent;
  color: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.cookie__btn--perso {
  background: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.4);
}

.cookie__btn--accepter {
  background: #1E6EB5;
  color: #ffffff;
}

/* Options personnalisation */
.cookie__options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.cookie__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 8px;
}

.cookie__option-texte {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.cookie__option-nom {
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
}

.cookie__option-desc {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.55);
}

.cookie__toggle {
  font-size: 0.75rem;
  font-weight: 600;
  color: #1E6EB5;
  background: rgba(0, 122, 94, 0.15);
  padding: 0.25rem 0.625rem;
  border-radius: 20px;
  white-space: nowrap;
}

/* Toggle switch */
.cookie__toggle-switch { cursor: pointer; flex-shrink: 0; }

.cookie__toggle-track {
  display: block;
  width: 42px;
  height: 24px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.2);
  position: relative;
  transition: background 200ms ease;
}

.cookie__toggle-track--on { background: #1E6EB5; }

.cookie__toggle-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #ffffff;
  transition: transform 200ms ease;
}

.cookie__toggle-track--on .cookie__toggle-thumb {
  transform: translateX(18px);
}

/* Transition apparition */
.cookie-enter-active { transition: transform 400ms cubic-bezier(0.25, 1, 0.5, 1); }
.cookie-leave-active { transition: transform 300ms ease-in; }
.cookie-enter-from, .cookie-leave-to { transform: translateY(100%); }

/* Classe utilitaire */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
</style>

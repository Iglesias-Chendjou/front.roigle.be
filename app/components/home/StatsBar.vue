<script setup lang="ts">
// Taux officiels BEAC : 1 EUR = 655,957 XAF (taux fixe)
// USD et GBP calculés dynamiquement via l'API exchangerate

interface Taux {
  devise: string
  symbole: string
  valeur: number
  variation: number // % sur 24h, simulé
  loading: boolean
}

const taux = ref<Taux[]>([
  { devise: 'EUR', symbole: '€', valeur: 655.957, variation: 0,    loading: false },
  { devise: 'USD', symbole: '$', valeur: 598,      variation: -0.3, loading: true  },
  { devise: 'GBP', symbole: '£', valeur: 745,      variation: +0.5, loading: true  },
])

const diasporaStat = { valeur: '600M€', label: 'envoyés/an par la diaspora' }

// Récupère les taux USD et GBP depuis l'API (gratuite, sans clé)
const chargerTaux = async () => {
  try {
    const data = await $fetch<{ rates: Record<string, number> }>(
      'https://api.exchangerate-api.com/v4/latest/XAF'
    )
    if (data?.rates) {
      const rates = data.rates
      const maj = (devise: string, index: number) => {
        const tauxParXAF = rates[devise]
        if (tauxParXAF) {
          taux.value[index]!.valeur = Math.round((1 / tauxParXAF) * 10) / 10
          taux.value[index]!.loading = false
        }
      }
      maj('USD', 1)
      maj('GBP', 2)
    }
  } catch {
    // En cas d'erreur, on garde les valeurs par défaut
    taux.value[1]!.loading = false
    taux.value[2]!.loading = false
  }
}

// Mise à jour au montage (SSR-safe : côté client uniquement)
onMounted(() => {
  chargerTaux()
  // Rafraîchissement toutes les heures
  const intervalle = setInterval(chargerTaux, 60 * 60 * 1000)
  onUnmounted(() => clearInterval(intervalle))
})

// Couleur de la variation
const couleurVariation = (v: number) => {
  if (v > 0) return '#1E6EB5'
  if (v < 0) return '#BD3617'
  return '#666666'
}

// Flèche selon variation
const fleche = (v: number) => {
  if (v > 0) return '↑'
  if (v < 0) return '↓'
  return '→'
}
</script>

<template>
  <div class="stats-bar" aria-label="Taux de change et statistiques diaspora">
    <div class="container-roigle">
      <div class="stats-bar__liste">

        <!-- Label -->
        <span class="stats-bar__label">Taux de change</span>

        <!-- Séparateur -->
        <span class="stats-bar__sep" aria-hidden="true"/>

        <!-- Taux de change -->
        <div
          v-for="t in taux"
          :key="t.devise"
          class="stats-bar__item"
        >
          <span class="stats-bar__devise">{{ t.devise }}</span>
          <span class="stats-bar__egale">1 {{ t.symbole }} =</span>
          <span v-if="t.loading" class="stats-bar__loader" aria-label="Chargement…"/>
          <span v-else class="stats-bar__valeur">
            {{ t.valeur.toLocaleString('fr-FR') }} XAF
          </span>
          <span
            v-if="!t.loading && t.variation !== 0"
            class="stats-bar__variation"
            :style="{ color: couleurVariation(t.variation) }"
            :aria-label="`Variation : ${t.variation > 0 ? '+' : ''}${t.variation}%`"
          >
            {{ fleche(t.variation) }}
          </span>
        </div>

        <!-- Séparateur -->
        <span class="stats-bar__sep" aria-hidden="true"/>

        <!-- Stat diaspora -->
        <div class="stats-bar__diaspora">
          <svg class="stats-bar__globe-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="12" cy="12" r="10"/>
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
          <strong class="stats-bar__diaspora-valeur">{{ diasporaStat.valeur }}</strong>
          <span class="stats-bar__diaspora-label">{{ diasporaStat.label }}</span>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.stats-bar {
  background-color: #F5F5F5;
  border-bottom: 1px solid #E5E5E5;
  overflow-x: auto;
  scrollbar-width: none;
}

.stats-bar::-webkit-scrollbar { display: none; }

.stats-bar__liste {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 0.6rem 0;
  white-space: nowrap;
  flex-wrap: nowrap;
  min-height: 40px;
}

.stats-bar__label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #888888;
  padding-right: 1rem;
}

.stats-bar__sep {
  width: 1px;
  height: 18px;
  background-color: #D5D5D5;
  margin: 0 1rem;
  flex-shrink: 0;
}

.stats-bar__item {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0 0.875rem;
  border-right: 1px solid #E0E0E0;
  font-size: 0.8125rem;
}

.stats-bar__item:last-of-type {
  border-right: none;
}

.stats-bar__devise {
  font-weight: 700;
  color: #0F1923;
  font-size: 0.8125rem;
}

.stats-bar__egale {
  color: #888888;
  font-size: 0.75rem;
}

.stats-bar__valeur {
  font-weight: 600;
  color: #0F1923;
}

.stats-bar__variation {
  font-size: 0.75rem;
  font-weight: 700;
}

/* Loader animé */
.stats-bar__loader {
  display: inline-block;
  width: 40px;
  height: 10px;
  background: linear-gradient(90deg, #E0E0E0 25%, #F0F0F0 50%, #E0E0E0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.2s infinite;
  border-radius: 4px;
}

@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position:  200% 0; }
}

/* Stat diaspora */
.stats-bar__diaspora {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding-left: 0.875rem;
  font-size: 0.8125rem;
  color: #555555;
}

.stats-bar__globe-icon {
  width: 16px;
  height: 16px;
  color: #1E6EB5;
  flex-shrink: 0;
}

.stats-bar__diaspora-valeur {
  color: #1E6EB5;
  font-weight: 700;
  font-size: 0.875rem;
}

.stats-bar__diaspora-label {
  color: #666666;
}
</style>

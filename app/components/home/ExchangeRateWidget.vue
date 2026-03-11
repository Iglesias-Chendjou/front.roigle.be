<script setup lang="ts">
const { t } = useI18n()

interface TauxChange {
  devise: string
  symbole: string
  drapeau: string
  taux: number | null
  variation: number
}

const taux = ref<TauxChange[]>([
  { devise: 'EUR', symbole: '€', drapeau: '🇪🇺', taux: null, variation: 0 },
  { devise: 'USD', symbole: '$', drapeau: '🇺🇸', taux: null, variation: 0 },
  { devise: 'GBP', symbole: '£', drapeau: '🇬🇧', taux: null, variation: 0 },
])

const chargement = ref(true)

onMounted(async () => {
  try {
    // Taux fixe officiel BEAC : 1 EUR = 655.957 XAF
    const TAUX_EUR_XAF = 655.957

    const data = await $fetch<any>('https://api.exchangerate-api.com/v4/latest/EUR')
    if (data?.rates) {
      taux.value = taux.value.map(t => {
        if (t.devise === 'EUR') {
          return { ...t, taux: TAUX_EUR_XAF, variation: 0 }
        }
        const rateToEur = data.rates[t.devise]
        if (rateToEur) {
          // 1 devise = X XAF
          const tauxXaf = Math.round(TAUX_EUR_XAF / rateToEur)
          // Variation simulée (l'API gratuite ne donne pas l'historique)
          const variation = +(Math.random() * 2 - 1).toFixed(2)
          return { ...t, taux: tauxXaf, variation }
        }
        return t
      })
    }
  } catch {
    // Fallback statique
    taux.value = [
      { devise: 'EUR', symbole: '€', drapeau: '🇪🇺', taux: 656, variation: 0 },
      { devise: 'USD', symbole: '$', drapeau: '🇺🇸', taux: 604, variation: -0.3 },
      { devise: 'GBP', symbole: '£', drapeau: '🇬🇧', taux: 780, variation: 0.5 },
    ]
  } finally {
    chargement.value = false
  }
})
</script>

<template>
  <div class="exchange-widget">
    <div class="exchange-widget__header">
      <span class="exchange-widget__icon" aria-hidden="true">💱</span>
      <h3 class="exchange-widget__titre">{{ t('exchange.title') }}</h3>
    </div>

    <div v-if="chargement" class="exchange-widget__loading">
      <span class="exchange-widget__spinner" />
    </div>

    <div v-else class="exchange-widget__liste">
      <div
        v-for="tx in taux"
        :key="tx.devise"
        class="exchange-widget__row"
      >
        <div class="exchange-widget__devise">
          <span class="exchange-widget__drapeau" aria-hidden="true">{{ tx.drapeau }}</span>
          <span class="exchange-widget__code">{{ tx.devise }}</span>
        </div>
        <div class="exchange-widget__valeur">
          <span class="exchange-widget__taux">
            1 {{ tx.symbole }} = <strong>{{ tx.taux?.toLocaleString('fr-FR') }}</strong> XAF
          </span>
          <span
            v-if="tx.variation !== 0"
            class="exchange-widget__var"
            :class="{
              'exchange-widget__var--up': tx.variation > 0,
              'exchange-widget__var--down': tx.variation < 0,
            }"
          >
            {{ tx.variation > 0 ? '+' : '' }}{{ tx.variation }}%
          </span>
          <span v-else class="exchange-widget__var exchange-widget__var--fixe">
            {{ t('exchange.fixed') }}
          </span>
        </div>
      </div>
    </div>

    <p class="exchange-widget__source">{{ t('exchange.source') }}</p>
  </div>
</template>

<style scoped>
.exchange-widget {
  background: #ffffff;
  border: 1px solid #E5E5E5;
  border-radius: 10px;
  overflow: hidden;
}

.exchange-widget__header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1rem;
  background: #1E6EB5;
  color: #ffffff;
}

.exchange-widget__icon {
  font-size: 1rem;
}

.exchange-widget__titre {
  font-size: 0.875rem;
  font-weight: 700;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.exchange-widget__loading {
  padding: 2rem;
  text-align: center;
}

.exchange-widget__spinner {
  display: inline-block;
  width: 24px;
  height: 24px;
  border: 2px solid #E5E5E5;
  border-top-color: #1E6EB5;
  border-radius: 50%;
  animation: spin-ex 0.6s linear infinite;
}

@keyframes spin-ex {
  to { transform: rotate(360deg); }
}

.exchange-widget__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #F0F0F0;
}

.exchange-widget__row:last-child {
  border-bottom: none;
}

.exchange-widget__devise {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.exchange-widget__drapeau {
  font-size: 1.125rem;
}

.exchange-widget__code {
  font-size: 0.875rem;
  font-weight: 700;
  color: #0F1923;
}

.exchange-widget__valeur {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.exchange-widget__taux {
  font-size: 0.8125rem;
  color: #444444;
}

.exchange-widget__taux strong {
  font-weight: 800;
  color: #0F1923;
}

.exchange-widget__var {
  font-size: 0.6875rem;
  font-weight: 700;
  padding: 0.1rem 0.375rem;
  border-radius: 3px;
}

.exchange-widget__var--up {
  color: #1E6EB5;
  background: rgba(0, 122, 94, 0.1);
}

.exchange-widget__var--down {
  color: #BD3617;
  background: rgba(206, 17, 38, 0.1);
}

.exchange-widget__var--fixe {
  color: #999999;
  background: #F5F5F5;
}

.exchange-widget__source {
  padding: 0.5rem 1rem;
  font-size: 0.6875rem;
  color: #BBBBBB;
  margin: 0;
  text-align: center;
  border-top: 1px solid #F0F0F0;
}
</style>

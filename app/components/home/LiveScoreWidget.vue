<script setup lang="ts">
const { t } = useI18n()

interface Match {
  equipe1: string
  equipe2: string
  score1: number | null
  score2: number | null
  date: string
  statut: 'live' | 'termine' | 'a-venir'
  competition: string
  drapeau1: string
  drapeau2: string
}

const matchs = ref<Match[]>([])
const chargement = ref(true)

onMounted(async () => {
  try {
    // TheSportsDB API — derniers matchs Lions Indomptables (Cameroun = id 12785)
    const data = await $fetch<any>(
      'https://www.thesportsdb.com/api/v1/json/3/eventslast.php?id=134784'
    )
    if (data?.results) {
      matchs.value = data.results.slice(0, 3).map((e: any) => ({
        equipe1: e.strHomeTeam,
        equipe2: e.strAwayTeam,
        score1: e.intHomeScore !== null ? parseInt(e.intHomeScore) : null,
        score2: e.intAwayScore !== null ? parseInt(e.intAwayScore) : null,
        date: new Date(e.dateEvent).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }),
        statut: 'termine' as const,
        competition: e.strLeague || 'Match',
        drapeau1: e.strHomeTeamBadge || '',
        drapeau2: e.strAwayTeamBadge || '',
      }))
    }
  } catch {
    // Mock data en cas d'erreur API
    matchs.value = [
      {
        equipe1: 'Cameroun',
        equipe2: 'Nigeria',
        score1: 2,
        score2: 1,
        date: '8 mar.',
        statut: 'termine',
        competition: 'Qualif. CAN 2026',
        drapeau1: '🇨🇲',
        drapeau2: '🇳🇬',
      },
      {
        equipe1: 'Cameroun',
        equipe2: 'Maroc',
        score1: 0,
        score2: 0,
        date: '5 mar.',
        statut: 'termine',
        competition: 'Amical',
        drapeau1: '🇨🇲',
        drapeau2: '🇲🇦',
      },
    ]
  } finally {
    chargement.value = false
  }
})
</script>

<template>
  <div class="live-score">
    <div class="live-score__header">
      <span class="live-score__icon" aria-hidden="true">⚽</span>
      <h3 class="live-score__titre">{{ t('livescore.title') }}</h3>
    </div>

    <div v-if="chargement" class="live-score__loading">
      <span class="live-score__spinner" />
    </div>

    <div v-else-if="matchs.length" class="live-score__liste">
      <div
        v-for="(m, i) in matchs"
        :key="i"
        class="live-score__match"
        :class="{ 'live-score__match--live': m.statut === 'live' }"
      >
        <span class="live-score__competition">{{ m.competition }}</span>
        <div class="live-score__equipes">
          <div class="live-score__equipe">
            <img v-if="m.drapeau1.startsWith('http')" :src="m.drapeau1" :alt="m.equipe1" class="live-score__badge-img" loading="lazy" />
            <span v-else class="live-score__drapeau">{{ m.drapeau1 }}</span>
            <span class="live-score__nom">{{ m.equipe1 }}</span>
          </div>
          <div class="live-score__score">
            <template v-if="m.score1 !== null">
              <span class="live-score__chiffre">{{ m.score1 }}</span>
              <span class="live-score__tiret">-</span>
              <span class="live-score__chiffre">{{ m.score2 }}</span>
            </template>
            <span v-else class="live-score__heure">{{ m.date }}</span>
          </div>
          <div class="live-score__equipe live-score__equipe--droite">
            <span class="live-score__nom">{{ m.equipe2 }}</span>
            <img v-if="m.drapeau2.startsWith('http')" :src="m.drapeau2" :alt="m.equipe2" class="live-score__badge-img" loading="lazy" />
            <span v-else class="live-score__drapeau">{{ m.drapeau2 }}</span>
          </div>
        </div>
        <span v-if="m.statut === 'live'" class="live-score__live-badge">LIVE</span>
        <span v-else class="live-score__date">{{ m.date }}</span>
      </div>
    </div>

    <p v-else class="live-score__empty">{{ t('livescore.noMatch') }}</p>
  </div>
</template>

<style scoped>
.live-score {
  background: #ffffff;
  border: 1px solid #E5E5E5;
  border-radius: 10px;
  overflow: hidden;
}

.live-score__header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1rem;
  background: #0F1923;
  color: #ffffff;
}

.live-score__icon {
  font-size: 1rem;
}

.live-score__titre {
  font-size: 0.875rem;
  font-weight: 700;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.live-score__loading {
  padding: 2rem;
  text-align: center;
}

.live-score__spinner {
  display: inline-block;
  width: 24px;
  height: 24px;
  border: 2px solid #E5E5E5;
  border-top-color: #1E6EB5;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.live-score__match {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #F0F0F0;
}

.live-score__match:last-child {
  border-bottom: none;
}

.live-score__match--live {
  background: rgba(206, 17, 38, 0.03);
}

.live-score__competition {
  font-size: 0.6875rem;
  color: #999999;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  display: block;
  margin-bottom: 0.375rem;
}

.live-score__equipes {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.live-score__equipe {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  flex: 1;
}

.live-score__equipe--droite {
  justify-content: flex-end;
}

.live-score__badge-img {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.live-score__drapeau {
  font-size: 1.125rem;
}

.live-score__nom {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #0F1923;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.live-score__score {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  flex-shrink: 0;
  min-width: 60px;
  justify-content: center;
}

.live-score__chiffre {
  font-size: 1.125rem;
  font-weight: 800;
  color: #0F1923;
}

.live-score__tiret {
  font-size: 0.875rem;
  color: #999999;
}

.live-score__heure {
  font-size: 0.75rem;
  color: #999999;
}

.live-score__live-badge {
  display: inline-block;
  font-size: 0.625rem;
  font-weight: 800;
  color: #ffffff;
  background: #BD3617;
  padding: 0.1rem 0.4rem;
  border-radius: 3px;
  margin-top: 0.375rem;
  animation: pulse-badge 1.5s ease-in-out infinite;
}

@keyframes pulse-badge {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.live-score__date {
  font-size: 0.6875rem;
  color: #999999;
  display: block;
  margin-top: 0.25rem;
}

.live-score__empty {
  padding: 1.5rem 1rem;
  text-align: center;
  font-size: 0.8125rem;
  color: #999999;
  margin: 0;
}
</style>

<script setup lang="ts">
const { locale } = useI18n()

interface MeteoVille {
  nom: string
  temp: number | null
  code: number | null
  chargement: boolean
}

// Villes camerounaises
const villes = reactive<MeteoVille[]>([
  { nom: 'Yaoundé', temp: null, code: null, chargement: true },
  { nom: 'Douala', temp: null, code: null, chargement: true },
])

// Coordonnées GPS
const coords: Record<string, { lat: number; lon: number }> = {
  'Yaoundé': { lat: 3.87, lon: 11.52 },
  'Douala': { lat: 4.05, lon: 9.77 },
}

// Codes météo Open-Meteo → emoji
const codeVersEmoji = (code: number | null): string => {
  if (code === null) return '🌡️'
  if (code === 0) return '☀️'
  if (code <= 3) return '⛅'
  if (code <= 48) return '🌫️'
  if (code <= 57) return '🌧️'
  if (code <= 67) return '🌧️'
  if (code <= 77) return '❄️'
  if (code <= 82) return '🌧️'
  if (code <= 86) return '❄️'
  if (code <= 99) return '⛈️'
  return '🌡️'
}

// Index pour alterner sur mobile
const indexActif = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

onMounted(async () => {
  // Fetch météo pour chaque ville
  for (let i = 0; i < villes.length; i++) {
    const ville = villes[i]!
    const c = coords[ville.nom]
    if (!c) continue
    try {
      const data = await $fetch<any>(
        `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current_weather=true`
      )
      ville.temp = Math.round(data.current_weather.temperature)
      ville.code = data.current_weather.weathercode
    } catch {
      ville.temp = null
      ville.code = null
    } finally {
      ville.chargement = false
    }
  }

  // Rotation sur mobile
  timer = setInterval(() => {
    indexActif.value = (indexActif.value + 1) % villes.length
  }, 5000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="weather-widget">
    <!-- Desktop : toutes les villes -->
    <div class="weather-widget__desktop">
      <template v-for="v in villes" :key="v.nom">
        <span v-if="!v.chargement && v.temp !== null" class="weather-widget__item">
          <span class="weather-widget__emoji" aria-hidden="true">{{ codeVersEmoji(v.code) }}</span>
          <span class="weather-widget__ville">{{ v.nom }}</span>
          <span class="weather-widget__temp">{{ v.temp }}°C</span>
        </span>
      </template>
    </div>
    <!-- Mobile : une seule ville en rotation -->
    <div class="weather-widget__mobile">
      <template v-for="(v, i) in villes" :key="v.nom">
        <span v-if="i === indexActif && !v.chargement && v.temp !== null" class="weather-widget__item">
          <span class="weather-widget__emoji" aria-hidden="true">{{ codeVersEmoji(v.code) }}</span>
          <span class="weather-widget__ville">{{ v.nom }}</span>
          <span class="weather-widget__temp">{{ v.temp }}°C</span>
        </span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.weather-widget {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
}

.weather-widget__desktop {
  display: none;
  align-items: center;
  gap: 0.75rem;
}

.weather-widget__mobile {
  display: flex;
  align-items: center;
}

@media (min-width: 1024px) {
  .weather-widget__desktop { display: flex; }
  .weather-widget__mobile { display: none; }
}

.weather-widget__item {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.9);
}

.weather-widget__emoji {
  font-size: 0.875rem;
}

.weather-widget__ville {
  font-weight: 500;
}

.weather-widget__temp {
  font-weight: 700;
  color: #EE9D24;
}
</style>

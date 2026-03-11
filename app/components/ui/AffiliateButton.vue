<script setup lang="ts">
// Boutons d'affiliation pour les articles sur le transfert d'argent
// Les liens contiennent des paramètres UTM pour le tracking

const services = [
  {
    id: 'wave',
    nom: 'Envoyer avec Wave',
    couleur: '#1A73E8',
    couleurHover: '#1558B0',
    url: 'https://wave.com/fr/?utm_source=roigle&utm_medium=affiliation&utm_campaign=transfert-cameroun&utm_content=article',
    icon: '💸',
  },
  {
    id: 'remitly',
    nom: 'Envoyer avec Remitly',
    couleur: '#00B4B4',
    couleurHover: '#009090',
    url: 'https://www.remitly.com/fr/fr/cameroon?utm_source=roigle&utm_medium=affiliation&utm_campaign=transfert-cameroun&utm_content=article',
    icon: '🌍',
  },
  {
    id: 'worldremit',
    nom: 'WorldRemit',
    couleur: '#8B5CF6',
    couleurHover: '#7C3AED',
    url: 'https://www.worldremit.com/fr/cameroun?utm_source=roigle&utm_medium=affiliation&utm_campaign=transfert-cameroun&utm_content=article',
    icon: '🚀',
  },
]

// Tracking GA4 au clic
const trackClick = (serviceId: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    ;(window as any).gtag('event', 'affiliate_click', {
      event_category: 'monetisation',
      event_label: serviceId,
      service: serviceId,
      page_location: window.location.href,
    })
  }
}
</script>

<template>
  <div class="affiliation">
    <p class="affiliation__titre">
      <span aria-hidden="true">💡</span>
      Envoyez de l'argent au Cameroun — Comparez les meilleurs services
    </p>
    <div class="affiliation__boutons">
      <a
        v-for="service in services"
        :key="service.id"
        :href="service.url"
        target="_blank"
        rel="noopener noreferrer sponsored"
        class="affiliation__btn"
        :style="{ '--couleur': service.couleur, '--couleur-hover': service.couleurHover }"
        :aria-label="`${service.nom} — lien partenaire (nouvel onglet)`"
        @click="trackClick(service.id)"
      >
        <span aria-hidden="true">{{ service.icon }}</span>
        {{ service.nom }}
        <svg class="affiliation__btn-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
        </svg>
      </a>
    </div>
    <p class="affiliation__disclaimer">* Liens partenaires — Roigle perçoit une commission, sans surcoût pour vous.</p>
  </div>
</template>

<style scoped>
.affiliation {
  background: #F8FFFE;
  border: 1px solid #D1FAE5;
  border-left: 4px solid #1E6EB5;
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  margin: 2rem 0;
}

.affiliation__titre {
  font-size: 0.9375rem;
  font-weight: 700;
  color: #0F1923;
  margin: 0 0 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.affiliation__boutons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.affiliation__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.125rem;
  background: var(--couleur);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: 8px;
  transition: background 150ms ease, transform 150ms ease, box-shadow 150ms ease;
}

.affiliation__btn:hover {
  background: var(--couleur-hover);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.affiliation__btn-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.affiliation__disclaimer {
  font-size: 0.75rem;
  color: #888888;
  margin: 0;
  font-style: italic;
}
</style>

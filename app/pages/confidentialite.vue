<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: 'Politique de confidentialité | Roigle',
  meta: [{ name: 'description', content: 'Politique de confidentialité du site Roigle.com — protection des données personnelles.' }],
})
</script>

<template>
  <div class="confidentialite">
    <div class="confidentialite__container">
      <h1 class="confidentialite__titre">Politique de confidentialité</h1>

      <section class="confidentialite__section">
        <h2>Données collectées</h2>
        <p>Roigle Media collecte les données suivantes :</p>
        <ul>
          <li><strong>Newsletter :</strong> adresse email (sur inscription volontaire)</li>
          <li><strong>Formulaire de contact :</strong> nom, email, message</li>
          <li><strong>Navigation :</strong> cookies analytiques (Google Analytics)</li>
        </ul>
      </section>

      <section class="confidentialite__section">
        <h2>Utilisation des données</h2>
        <p>Vos données sont utilisées exclusivement pour :</p>
        <ul>
          <li>L'envoi de newsletters auxquelles vous êtes inscrit(e)</li>
          <li>Répondre à vos demandes via le formulaire de contact</li>
          <li>Améliorer l'expérience utilisateur grâce aux statistiques de navigation</li>
        </ul>
        <p class="mt-2">Vos données ne sont jamais vendues ni partagées avec des tiers à des fins commerciales.</p>
      </section>

      <section class="confidentialite__section">
        <h2>Cookies</h2>
        <p>Le site utilise des cookies pour :</p>
        <ul>
          <li><strong>Cookies essentiels :</strong> fonctionnement du site (préférence de langue, thème)</li>
          <li><strong>Cookies analytiques :</strong> Google Analytics 4 (statistiques anonymisées)</li>
          <li><strong>Cookies publicitaires :</strong> Google AdSense (affichage de publicités pertinentes)</li>
        </ul>
        <p class="mt-2">Vous pouvez gérer vos préférences de cookies à tout moment via la bannière cookies.</p>
      </section>

      <section class="confidentialite__section">
        <h2>Durée de conservation</h2>
        <ul>
          <li><strong>Données newsletter :</strong> jusqu'à désinscription</li>
          <li><strong>Données contact :</strong> 12 mois</li>
          <li><strong>Cookies analytiques :</strong> 13 mois maximum</li>
        </ul>
      </section>

      <section class="confidentialite__section">
        <h2>Vos droits</h2>
        <p>Conformément au RGPD, vous disposez des droits suivants :</p>
        <ul>
          <li>Droit d'accès à vos données personnelles</li>
          <li>Droit de rectification</li>
          <li>Droit à l'effacement (« droit à l'oubli »)</li>
          <li>Droit à la portabilité des données</li>
          <li>Droit d'opposition au traitement</li>
        </ul>
        <p class="mt-2">Pour exercer ces droits, contactez-nous à <strong>contact@roigle.com</strong>.</p>
      </section>

      <section class="confidentialite__section">
        <h2>Contact</h2>
        <p>Pour toute question relative à la protection de vos données :</p>
        <p><strong>Email :</strong> contact@roigle.com</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.confidentialite {
  @apply py-12 px-4;
}
.confidentialite__container {
  @apply max-w-3xl mx-auto;
}
.confidentialite__titre {
  @apply text-3xl font-bold text-gray-900 dark:text-white mb-8;
}
.confidentialite__section {
  @apply mb-8;
}
.confidentialite__section h2 {
  @apply text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3;
}
.confidentialite__section p,
.confidentialite__section li {
  @apply text-gray-600 dark:text-gray-400 leading-relaxed;
}
.confidentialite__section ul {
  @apply list-disc pl-6 mt-2 space-y-1;
}
</style>

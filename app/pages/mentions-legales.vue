<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: 'Mentions légales | Roigle',
  meta: [{ name: 'description', content: 'Mentions légales du site Roigle.com — média de la diaspora camerounaise en Europe.' }],
})
</script>

<template>
  <div class="mentions">
    <div class="mentions__container">
      <h1 class="mentions__titre">Mentions légales</h1>

      <section class="mentions__section">
        <h2>Éditeur du site</h2>
        <p>Le site <strong>roigle.com</strong> est édité par Roigle Media.</p>
        <ul>
          <li><strong>Siège social :</strong> Bruxelles, Belgique</li>
          <li><strong>Email :</strong> contact@roigle.com</li>
          <li><strong>Directeur de la publication :</strong> Iglesias Chendjou</li>
        </ul>
      </section>

      <section class="mentions__section">
        <h2>Hébergement</h2>
        <p>Le site est hébergé par :</p>
        <ul>
          <li><strong>Frontend :</strong> Vercel Inc. — San Francisco, CA, USA</li>
          <li><strong>Backend :</strong> Railway Corp.</li>
        </ul>
      </section>

      <section class="mentions__section">
        <h2>Propriété intellectuelle</h2>
        <p>L'ensemble du contenu du site (textes, images, vidéos, logos) est protégé par le droit d'auteur. Toute reproduction, même partielle, est interdite sans autorisation préalable écrite de Roigle Media.</p>
      </section>

      <section class="mentions__section">
        <h2>Responsabilité</h2>
        <p>Roigle Media s'efforce d'assurer l'exactitude des informations publiées mais ne saurait être tenu responsable des erreurs, omissions ou résultats obtenus suite à l'utilisation de ces informations.</p>
      </section>

      <section class="mentions__section">
        <h2>Liens externes</h2>
        <p>Le site peut contenir des liens vers des sites externes. Roigle Media n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.mentions {
  @apply py-12 px-4;
}
.mentions__container {
  @apply max-w-3xl mx-auto;
}
.mentions__titre {
  @apply text-3xl font-bold text-gray-900 dark:text-white mb-8;
}
.mentions__section {
  @apply mb-8;
}
.mentions__section h2 {
  @apply text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3;
}
.mentions__section p,
.mentions__section li {
  @apply text-gray-600 dark:text-gray-400 leading-relaxed;
}
.mentions__section ul {
  @apply list-disc pl-6 mt-2 space-y-1;
}
</style>

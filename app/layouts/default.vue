<template>
  <div class="layout-wrapper">
    <!-- Barre supérieure verte (date + liens) -->
    <AppTopbar />

    <!-- Header sticky (logo + nav + recherche) -->
    <AppHeader />

    <!-- Publicité leaderboard 728×90 sous le header -->
    <div class="ad-header-wrapper">
      <AdBanner format="leaderboard" slot="1234567890" />
    </div>

    <!-- Bandeau breaking news rouge défilant -->
    <BreakingNewsTicker />

    <!-- Sous-navigation dynamique (change selon la rubrique active) -->
    <QuickNav />

    <!-- Contenu de la page -->
    <main id="contenu-principal" tabindex="-1">
      <slot />
    </main>

    <!-- Footer sombre 4 colonnes -->
    <AppFooter />

    <!-- Bannière notifications push -->
    <NotificationBanner />

    <!-- Bannière consentement RGPD -->
    <CookieBanner />

    <!-- Bannières latérales gauche + droite (side rails) -->
    <AdSideRails />
  </div>
</template>

<style>
/* Décalage du contenu sous la topbar + header sticky */
.layout-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.layout-wrapper main {
  flex: 1;
  padding-top: 0;
}

/* Wrapper pub leaderboard */
.ad-header-wrapper {
  background: #f9f9f9;
  border-bottom: 1px solid #E5E5E5;
  display: flex;
  justify-content: center;
  padding: 0.5rem 0;
}
</style>

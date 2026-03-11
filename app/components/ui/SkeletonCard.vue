<template>
  <div class="skeleton-card" aria-hidden="true">
    <div class="skeleton-card__image skeleton-pulse" />
    <div class="skeleton-card__corps">
      <div class="skeleton-card__badge skeleton-pulse" />
      <div class="skeleton-card__titre skeleton-pulse" />
      <div class="skeleton-card__titre skeleton-card__titre--short skeleton-pulse" />
      <div class="skeleton-card__meta skeleton-pulse" />
    </div>
  </div>
</template>

<style scoped>
.skeleton-card {
  background: #ffffff;
  border-radius: 8px;
  overflow: hidden;
}

.skeleton-pulse {
  background: linear-gradient(90deg, #F0F0F0 25%, #E0E0E0 50%, #F0F0F0 75%);
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.5s ease-in-out infinite;
}

@keyframes skeleton-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.skeleton-card__image {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
}

.skeleton-card__corps {
  padding: 0.75rem 0 0;
}

.skeleton-card__badge {
  width: 80px;
  height: 18px;
  border-radius: 3px;
  margin-bottom: 0.5rem;
}

.skeleton-card__titre {
  width: 100%;
  height: 16px;
  border-radius: 3px;
  margin-bottom: 0.375rem;
}

.skeleton-card__titre--short {
  width: 65%;
}

.skeleton-card__meta {
  width: 120px;
  height: 14px;
  border-radius: 3px;
  margin-top: 0.5rem;
}
</style>

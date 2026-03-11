<script setup lang="ts">
const { t } = useI18n()

const visible = ref(false)
const permissionAccordee = ref(false)

onMounted(() => {
  // Vérifier si les notifications sont supportées et pas encore demandées
  if ('Notification' in window) {
    if (Notification.permission === 'granted') {
      permissionAccordee.value = true
    } else if (Notification.permission === 'default') {
      // Afficher la bannière après 5 secondes
      setTimeout(() => { visible.value = true }, 5000)
    }
  }
})

const demanderPermission = async () => {
  if (!('Notification' in window)) return
  const permission = await Notification.requestPermission()
  if (permission === 'granted') {
    permissionAccordee.value = true
    visible.value = false
    // Enregistrer le service worker pour push notifications
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready
      // TODO: Envoyer la subscription au serveur
      console.log('Push notification subscription ready', registration)
    }
  } else {
    visible.value = false
  }
}

const fermer = () => { visible.value = false }
</script>

<template>
  <Transition name="notif-banner">
    <div v-if="visible" class="notif-banner">
      <div class="container-roigle flex items-center gap-3">
        <svg class="notif-banner__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
        </svg>
        <p class="notif-banner__texte">{{ t('notifications.bannerText') }}</p>
        <button class="notif-banner__btn" @click="demanderPermission">
          {{ t('notifications.activate') }}
        </button>
        <button class="notif-banner__fermer" aria-label="Fermer" @click="fermer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.notif-banner {
  background: linear-gradient(135deg, #1E6EB5, #009B75);
  color: #ffffff;
  padding: 0.75rem 0;
  position: relative;
  z-index: 35;
}

.notif-banner__icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

.notif-banner__texte {
  font-size: 0.875rem;
  font-weight: 500;
  margin: 0;
  flex: 1;
}

.notif-banner__btn {
  padding: 0.375rem 1rem;
  background: #EE9D24;
  color: #0F1923;
  font-size: 0.8125rem;
  font-weight: 700;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 150ms ease;
  flex-shrink: 0;
}

.notif-banner__btn:hover { opacity: 0.85; }

.notif-banner__fermer {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.15);
  border: none;
  border-radius: 50%;
  color: #ffffff;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 150ms ease;
}

.notif-banner__fermer:hover { background: rgba(255, 255, 255, 0.25); }
.notif-banner__fermer svg { width: 16px; height: 16px; }

/* Transition */
.notif-banner-enter-active { transition: transform 300ms ease, opacity 300ms ease; }
.notif-banner-leave-active { transition: transform 200ms ease, opacity 200ms ease; }
.notif-banner-enter-from, .notif-banner-leave-to { transform: translateY(-100%); opacity: 0; }
</style>

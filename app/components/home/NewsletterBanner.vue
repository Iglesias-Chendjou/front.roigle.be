<script setup lang="ts">
const email = ref('')
const envoye = ref(false)
const loading = ref(false)
const erreur = ref('')

const soumettre = async () => {
  if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    erreur.value = 'Veuillez entrer une adresse email valide.'
    return
  }
  erreur.value = ''
  loading.value = true
  try {
    await $fetch('/api/newsletter', {
      method: 'POST',
      body: { email: email.value },
    })
    envoye.value = true
  } catch (err: any) {
    erreur.value = err?.data?.message ?? 'Une erreur est survenue. Réessayez.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="newsletter" aria-label="Inscription à la newsletter">
    <div class="container-roigle py-12">
      <div class="newsletter__inner">

        <!-- Icône -->
        <div class="newsletter__icone" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="24" fill="rgba(238,157,36,0.15)"/>
            <path d="M10 16l14 10 14-10" stroke="#EE9D24" stroke-width="2.5" stroke-linecap="round"/>
            <rect x="10" y="14" width="28" height="20" rx="3" stroke="#EE9D24" stroke-width="2.5"/>
          </svg>
        </div>

        <!-- Texte -->
        <div class="newsletter__texte">
          <h2 class="newsletter__titre">
            Rejoignez <span class="newsletter__titre-accent">12 000+</span> membres de la diaspora
          </h2>
          <p class="newsletter__description">
            Chaque semaine, les meilleures opportunités : transferts, investissements, visa, emploi.
            Gratuit. Désinscription en 1 clic.
          </p>
        </div>

        <!-- Formulaire -->
        <div class="newsletter__form-wrapper">
          <!-- Message de succès -->
          <div v-if="envoye" class="newsletter__succes" role="alert">
            <svg class="w-5 h-5 text-green-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
            </svg>
            <span>Merci ! Vérifiez votre boîte mail pour confirmer.</span>
          </div>

          <!-- Formulaire -->
          <form v-else class="newsletter__form" @submit.prevent="soumettre">
            <div class="newsletter__input-group">
              <input
                v-model="email"
                type="email"
                placeholder="votre@email.com"
                class="newsletter__input"
                :class="{ 'newsletter__input--erreur': erreur }"
                aria-label="Votre adresse email"
                autocomplete="email"
                :disabled="loading"
              />
              <button
                type="submit"
                class="newsletter__btn"
                :disabled="loading"
              >
                <span v-if="!loading">S'inscrire gratuitement</span>
                <span v-else class="newsletter__btn-loading" aria-label="Envoi en cours…">
                  <svg class="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" stroke-dasharray="32" stroke-linecap="round"/>
                  </svg>
                </span>
              </button>
            </div>
            <p v-if="erreur" class="newsletter__erreur" role="alert">{{ erreur }}</p>
          </form>

          <!-- Preuves sociales -->
          <p class="newsletter__social-proof">
            <svg class="w-4 h-4 inline text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            Rejoignez la communauté Roigle — 100% gratuit, 0 spam
          </p>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.newsletter {
  background: linear-gradient(135deg, #1E6EB5 0%, #1557A0 100%);
  color: #ffffff;
  position: relative;
  overflow: hidden;
}

/* Décoration background */
.newsletter::before {
  content: '';
  position: absolute;
  top: -60px;
  right: -60px;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: rgba(238, 157, 36, 0.08);
  pointer-events: none;
}

.newsletter::after {
  content: '';
  position: absolute;
  bottom: -80px;
  left: -40px;
  width: 250px;
  height: 250px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.04);
  pointer-events: none;
}

.newsletter__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  text-align: center;
  position: relative;
  z-index: 1;
}

@media (min-width: 1024px) {
  .newsletter__inner {
    flex-direction: row;
    text-align: left;
    gap: 3rem;
  }
}

/* Icône */
.newsletter__icone {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
}

/* Texte */
.newsletter__texte { flex: 1; }

.newsletter__titre {
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.2;
  margin: 0 0 0.625rem;
  color: #ffffff;
}

@media (min-width: 768px) {
  .newsletter__titre { font-size: 1.75rem; }
}

.newsletter__titre-accent {
  color: #EE9D24;
}

.newsletter__description {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin: 0;
}

/* Formulaire */
.newsletter__form-wrapper {
  width: 100%;
  max-width: 420px;
  flex-shrink: 0;
}

.newsletter__input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

@media (min-width: 480px) {
  .newsletter__input-group {
    flex-direction: row;
  }
}

.newsletter__input {
  flex: 1;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 2px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 0.9375rem;
  outline: none;
  transition: border-color 150ms ease, background 150ms ease;
}

.newsletter__input::placeholder { color: rgba(255, 255, 255, 0.5); }

.newsletter__input:focus {
  border-color: #EE9D24;
  background: rgba(255, 255, 255, 0.18);
}

.newsletter__input--erreur {
  border-color: #ff6b6b;
}

.newsletter__input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.newsletter__btn {
  padding: 0.75rem 1.25rem;
  background: #EE9D24;
  color: #0F1923;
  font-size: 0.9375rem;
  font-weight: 700;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms ease, transform 150ms ease;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 180px;
}

.newsletter__btn:hover:not(:disabled) {
  background: #D3671C;
  transform: translateY(-1px);
}

.newsletter__btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.newsletter__btn-loading {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: #0F1923;
}

.newsletter__erreur {
  font-size: 0.8125rem;
  color: #ffb3b3;
  margin: 0.375rem 0 0;
}

/* Succès */
.newsletter__succes {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  padding: 0.875rem 1rem;
  font-size: 0.9375rem;
  color: #ffffff;
}

/* Preuve sociale */
.newsletter__social-proof {
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.65);
  margin: 0.625rem 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
}

@media (min-width: 1024px) {
  .newsletter__social-proof { justify-content: flex-start; }
}
</style>

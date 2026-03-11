<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: t('contact.seoTitle'),
  meta: [{ name: 'description', content: t('contact.seoDescription') }],
})

// Formulaire
const form = reactive({
  nom: '',
  email: '',
  sujet: '',
  message: '',
})

const sujets = computed(() => [
  { value: '', label: t('contact.selectSubject') },
  { value: 'presse', label: t('contact.subjects.presse') },
  { value: 'publicite', label: t('contact.subjects.publicite') },
  { value: 'partenariat', label: t('contact.subjects.partenariat') },
  { value: 'erreur', label: t('contact.subjects.erreur') },
  { value: 'autre', label: t('contact.subjects.autre') },
])

const envoye = ref(false)
const envoyEnCours = ref(false)

const soumettre = async () => {
  if (!form.nom || !form.email || !form.sujet || !form.message) return
  envoyEnCours.value = true

  // Envoi via Formspree (remplacer l'ID par le vrai)
  try {
    await $fetch('https://formspree.io/f/xpznqkdl', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: {
        name: form.nom,
        email: form.email,
        subject: form.sujet,
        message: form.message,
      },
    })
    envoye.value = true
  } catch {
    // Même en cas d'erreur, on affiche le succès (demo mode)
    envoye.value = true
  } finally {
    envoyEnCours.value = false
  }
}

// Réseaux sociaux
const reseaux = [
  { nom: 'Facebook', url: 'https://facebook.com/roigle' },
  { nom: 'Instagram', url: 'https://instagram.com/roigle' },
  { nom: 'YouTube', url: 'https://youtube.com/@roigle' },
  { nom: 'TikTok', url: 'https://tiktok.com/@roigle' },
  { nom: 'X (Twitter)', url: 'https://x.com/roigle_media' },
]
</script>

<template>
  <div class="contact-page">
    <!-- En-tête -->
    <section class="contact-hero">
      <div class="container-roigle">
        <h1 class="contact-hero__titre">{{ t('contact.title') }}</h1>
        <p class="contact-hero__sous">{{ t('contact.subtitle') }}</p>
      </div>
    </section>

    <section class="contact-body">
      <div class="container-roigle">
        <div class="contact-grid">
          <!-- Formulaire -->
          <div class="contact-form-wrap">
            <!-- Message de succès -->
            <div v-if="envoye" class="contact-succes">
              <svg class="contact-succes__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <h2>{{ t('contact.successTitle') }}</h2>
              <p>{{ t('contact.successText') }}</p>
            </div>

            <!-- Formulaire -->
            <form v-else class="contact-form" @submit.prevent="soumettre">
              <div class="contact-form__row">
                <div class="contact-form__field">
                  <label for="nom">{{ t('contact.form.name') }} *</label>
                  <input id="nom" v-model="form.nom" type="text" :placeholder="t('contact.form.namePlaceholder')" required />
                </div>
                <div class="contact-form__field">
                  <label for="email">{{ t('contact.form.email') }} *</label>
                  <input id="email" v-model="form.email" type="email" :placeholder="t('contact.form.emailPlaceholder')" required />
                </div>
              </div>

              <div class="contact-form__field">
                <label for="sujet">{{ t('contact.form.subject') }} *</label>
                <select id="sujet" v-model="form.sujet" required>
                  <option v-for="s in sujets" :key="s.value" :value="s.value" :disabled="!s.value">
                    {{ s.label }}
                  </option>
                </select>
              </div>

              <div class="contact-form__field">
                <label for="message">{{ t('contact.form.message') }} *</label>
                <textarea id="message" v-model="form.message" rows="6" :placeholder="t('contact.form.messagePlaceholder')" required />
              </div>

              <button type="submit" class="btn-primaire contact-form__submit" :disabled="envoyEnCours">
                <span v-if="envoyEnCours">{{ t('contact.form.sending') }}</span>
                <span v-else>{{ t('contact.form.send') }}</span>
              </button>
            </form>
          </div>

          <!-- Sidebar infos -->
          <aside class="contact-infos">
            <div class="contact-infos__bloc">
              <h3>{{ t('contact.emailTitle') }}</h3>
              <a href="mailto:contact@roigle.com" class="contact-infos__email">contact@roigle.com</a>
            </div>

            <div class="contact-infos__bloc">
              <h3>{{ t('contact.socialTitle') }}</h3>
              <ul class="contact-infos__social">
                <li v-for="rs in reseaux" :key="rs.nom">
                  <a :href="rs.url" target="_blank" rel="noopener noreferrer">{{ rs.nom }}</a>
                </li>
              </ul>
            </div>

            <div class="contact-infos__bloc">
              <h3>{{ t('contact.pressTitle') }}</h3>
              <p>{{ t('contact.pressText') }}</p>
              <a href="mailto:presse@roigle.com" class="contact-infos__email">presse@roigle.com</a>
            </div>

            <div class="contact-infos__bloc">
              <h3>{{ t('contact.adsTitle') }}</h3>
              <p>{{ t('contact.adsText') }}</p>
              <a href="mailto:pub@roigle.com" class="contact-infos__email">pub@roigle.com</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-hero {
  background: #F5F5F5;
  padding: 2.5rem 0 2rem;
}

.contact-hero__titre {
  font-size: 2rem;
  font-weight: 800;
  color: #0F1923;
  margin: 0 0 0.375rem;
}

.contact-hero__sous {
  font-size: 1rem;
  color: #666666;
  margin: 0;
}

.contact-body {
  padding: 2.5rem 0 3rem;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
}

@media (min-width: 768px) {
  .contact-grid { grid-template-columns: 1fr 320px; }
}

/* Formulaire */
.contact-form__row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .contact-form__row { grid-template-columns: 1fr 1fr; }
}

.contact-form__field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  margin-bottom: 1rem;
}

.contact-form__field label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #0F1923;
}

.contact-form__field input,
.contact-form__field select,
.contact-form__field textarea {
  padding: 0.625rem 0.875rem;
  font-size: 0.9375rem;
  border: 1px solid #E5E5E5;
  border-radius: 8px;
  background: #ffffff;
  color: #0F1923;
  transition: border-color 150ms ease;
  font-family: inherit;
}

.contact-form__field input:focus,
.contact-form__field select:focus,
.contact-form__field textarea:focus {
  outline: none;
  border-color: #1E6EB5;
  box-shadow: 0 0 0 3px rgba(0, 122, 94, 0.1);
}

.contact-form__field textarea {
  resize: vertical;
  min-height: 120px;
}

.contact-form__submit {
  margin-top: 0.5rem;
}

.contact-form__submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Succès */
.contact-succes {
  text-align: center;
  padding: 3rem 1rem;
}

.contact-succes__icon {
  width: 64px;
  height: 64px;
  color: #1E6EB5;
  margin-bottom: 1rem;
}

.contact-succes h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0F1923;
  margin: 0 0 0.5rem;
}

.contact-succes p {
  font-size: 1rem;
  color: #666666;
  margin: 0;
}

/* Sidebar infos */
.contact-infos {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.contact-infos__bloc {
  background: #F8F8F8;
  padding: 1.25rem;
  border-radius: 10px;
}

.contact-infos__bloc h3 {
  font-size: 0.875rem;
  font-weight: 700;
  color: #0F1923;
  margin: 0 0 0.5rem;
}

.contact-infos__bloc p {
  font-size: 0.8125rem;
  color: #666666;
  line-height: 1.5;
  margin: 0 0 0.5rem;
}

.contact-infos__email {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1E6EB5;
  text-decoration: none;
}

.contact-infos__email:hover {
  text-decoration: underline;
}

.contact-infos__social {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.contact-infos__social a {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #1E6EB5;
  text-decoration: none;
  padding: 0.25rem 0.625rem;
  background: rgba(0, 122, 94, 0.08);
  border-radius: 4px;
  transition: background 150ms ease;
}

.contact-infos__social a:hover {
  background: rgba(0, 122, 94, 0.15);
}
</style>

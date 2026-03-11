// server/api/newsletter.post.ts
// Endpoint inscription newsletter — appelle l'API Mailchimp Marketing
// Variables d'environnement requises :
//   MAILCHIMP_API_KEY      = votre clé API Mailchimp (ex: abc123-us21)
//   MAILCHIMP_AUDIENCE_ID  = ID de la liste/audience (ex: a1b2c3d4e5)
//   MAILCHIMP_SERVER       = préfixe serveur (ex: us21)

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email } = body ?? {}

  // Validation email
  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw createError({ statusCode: 400, message: 'Adresse email invalide.' })
  }

  const apiKey    = process.env.MAILCHIMP_API_KEY
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID
  const server    = process.env.MAILCHIMP_SERVER

  // Mode développement sans Mailchimp configuré
  if (!apiKey || !audienceId || !server) {
    console.log(`[Newsletter DEV] Inscription simulée pour : ${email}`)
    return { success: true, dev: true }
  }

  const url = `https://${server}.api.mailchimp.com/3.0/lists/${audienceId}/members`
  const auth = Buffer.from(`anystring:${apiKey}`).toString('base64')

  try {
    await $fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: {
        email_address: email,
        status: 'pending', // double opt-in RGPD
        tags: ['roigle-newsletter', 'site-web'],
        merge_fields: {
          SOURCE: 'roigle.com',
        },
      },
    })
    return { success: true }
  } catch (err: any) {
    // Mailchimp renvoie 400 si l'email est déjà inscrit
    if (err?.data?.title === 'Member Exists') {
      return { success: true, alreadySubscribed: true }
    }
    throw createError({ statusCode: 500, message: 'Erreur lors de l\'inscription. Veuillez réessayer.' })
  }
})

// API route pour enregistrer les abonnements push notifications
// TODO: Implémenter avec web-push en production

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // Validation basique de la subscription PushSubscription
  if (!body?.endpoint || !body?.keys?.p256dh || !body?.keys?.auth) {
    throw createError({ statusCode: 400, message: 'Subscription push invalide' })
  }

  // TODO: Sauvegarder la subscription en base de données (Strapi ou autre)
  // TODO: Utiliser web-push pour envoyer des notifications
  console.log('[notify] Nouvelle subscription push enregistrée:', body.endpoint)

  return { success: true, message: 'Subscription enregistrée' }
})

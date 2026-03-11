// server/plugins/google-ping.ts
// Ping Google Search Console dès que le serveur démarre en production
// Permet à Google d'indexer rapidement le nouveau contenu

export default defineNitroPlugin(async () => {
  if (process.env.NODE_ENV !== 'production') return

  const sitemapUrl = 'https://roigle.com/sitemap.xml'

  try {
    await $fetch(`https://www.google.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`)
    console.log('[Roigle] Google Search Console pingé avec le sitemap.')
  } catch {
    // Non-bloquant : le ping Google peut échouer sans impact sur le site
  }
})

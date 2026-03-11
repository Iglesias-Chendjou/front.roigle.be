// server/routes/sitemap.xml.ts
// Génère un sitemap XML dynamique au format standard Sitemaps.org
// En prod, remplacer les tableaux statiques par des appels à l'API Strapi

const SITE_URL = 'https://roigle.com'

// Pages statiques du site
const PAGES_STATIQUES = [
  { loc: '/',              changefreq: 'daily',   priority: '1.0' },
  { loc: '/recherche',     changefreq: 'monthly', priority: '0.5' },
  { loc: '/newsletter',    changefreq: 'monthly', priority: '0.5' },
  { loc: '/contact',       changefreq: 'monthly', priority: '0.4' },
  { loc: '/mentions-legales',   changefreq: 'yearly', priority: '0.3' },
  { loc: '/confidentialite',    changefreq: 'yearly', priority: '0.3' },
]

// Rubriques éditoriales
const CATEGORIES_SLUGS = [
  { slug: 'transfert-argent',   priority: '0.8' },
  { slug: 'investir-cameroun',  priority: '0.8' },
  { slug: 'visa-immigration',   priority: '0.8' },
  { slug: 'emploi-carriere',    priority: '0.7' },
  { slug: 'actu-diaspora',      priority: '0.7' },
]

// Articles (mock dev — en prod, fetch depuis Strapi)
const ARTICLES_MOCK = [
  { slug: 'wave-reduit-frais-transfert-cameroun-2026',     date: '2026-03-08' },
  { slug: 'orange-money-transfert-international-belgique', date: '2026-03-07' },
  { slug: 'comparatif-western-union-wave-remitly-2026',    date: '2026-03-06' },
  { slug: 'immobilier-douala-appartement-diaspora-guide',  date: '2026-03-07' },
  { slug: 'agro-industrie-cameroun-investissement-2026',   date: '2026-03-06' },
  { slug: 'startup-cameroun-financement-diaspora',         date: '2026-03-05' },
  { slug: 'visa-schengen-cameroun-nouvelle-procedure-2026',date: '2026-03-08' },
  { slug: 'titre-sejour-france-renouvellement-astuces',    date: '2026-03-06' },
  { slug: 'forum-diaspora-camerounaise-bruxelles-2026',    date: '2026-03-07' },
  { slug: 'portrait-flore-tazo-ingenieure-berlin',         date: '2026-03-05' },
  { slug: 'nouveau-plafond-transfert-xaf-reglementation',  date: '2026-03-05' },
  { slug: 'worldremit-promo-cameroun-mars-2026',           date: '2026-03-04' },
  { slug: 'zone-franche-kribi-opportunites-investissement',date: '2026-03-03' },
  { slug: 'louer-voiture-yaounde-business-diaspora',       date: '2026-03-01' },
  { slug: 'cryptomonnaie-transfert-cameroun-risques',      date: '2026-03-03' },
]

// Échappe les caractères spéciaux XML
const xmlEscape = (str: string) =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export default defineEventHandler((event) => {
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setHeader(event, 'Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400')

  const today = new Date().toISOString().split('T')[0]

  const urls: string[] = []

  // Pages statiques
  for (const page of PAGES_STATIQUES) {
    urls.push(`
  <url>
    <loc>${xmlEscape(SITE_URL + page.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`)
  }

  // Pages catégories
  for (const cat of CATEGORIES_SLUGS) {
    urls.push(`
  <url>
    <loc>${xmlEscape(SITE_URL + '/categorie/' + cat.slug)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${cat.priority}</priority>
  </url>`)
  }

  // Pages articles
  for (const art of ARTICLES_MOCK) {
    urls.push(`
  <url>
    <loc>${xmlEscape(SITE_URL + '/article/' + art.slug)}</loc>
    <lastmod>${art.date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`)
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>${urls.join('')}
</urlset>`
})

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Auto-import des composants sans préfixe de dossier
  // → <AppTopbar /> fonctionne au lieu de <LayoutAppTopbar />
  components: [
    { path: '~/components', pathPrefix: false },
  ],

  // Modules Nuxt
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxt/image',
    '@vueuse/nuxt',
    '@nuxtjs/strapi',
    '@vite-pwa/nuxt',
    '@nuxtjs/i18n',
    '@nuxtjs/color-mode',
  ],

  // Configuration mode clair/sombre
  colorMode: {
    preference: 'system',
    fallback: 'light',
    classSuffix: '',
  },

  // Configuration i18n (bilingue FR/EN)
  i18n: {
    locales: [
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
    ],
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    langDir: '../i18n/locales',
    // Détection automatique de la langue du navigateur (redirige sur la racine)
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'roigle_locale',
      redirectOn: 'root',
      alwaysRedirect: false,
    },
  },

  // CSS global
  css: ['~/assets/css/main.css'],

  // Configuration Strapi v5
  strapi: {
    url: process.env.STRAPI_URL || 'http://localhost:1337',
    prefix: '/api',
    version: 'v5',
  },

  // Configuration @nuxt/image (Cloudinary)
  image: {
    cloudinary: {
      baseURL: process.env.CLOUDINARY_URL || 'https://res.cloudinary.com/roigle/image/upload/',
    },
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
  },

  // Configuration SSR (SEO obligatoire)
  ssr: true,

  // Variables d'environnement publiques
  runtimeConfig: {
    // Variables privées (serveur uniquement)
    strapiToken: process.env.STRAPI_TOKEN || '',
    // Variables publiques (client + serveur)
    public: {
      strapiUrl: process.env.STRAPI_URL || 'http://localhost:1337',
      siteUrl: process.env.SITE_URL || 'https://roigle.com',
      googleAnalyticsId: process.env.GA_ID || '',
    },
  },

  // SEO et meta globaux
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      title: 'Roigle — Le média de la diaspora camerounaise',
      meta: [
        // Description globale (surchargée par chaque page)
        { name: 'description', content: 'Roigle est le média premium de la diaspora camerounaise en Europe. Transferts d\'argent, investissement au Cameroun, visa, emploi et actualités.' },
        // OpenGraph globaux
        { property: 'og:site_name', content: 'Roigle' },
        { property: 'og:locale', content: 'fr_FR' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://roigle.com/og-default.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Roigle — Le média de la diaspora camerounaise' },
        // Twitter Card globaux
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@roigle_media' },
        { name: 'twitter:image', content: 'https://roigle.com/og-default.jpg' },
        // Comportement robots par défaut
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        // Empêche le reformatage des numéros de téléphone sur iOS
        { name: 'format-detection', content: 'telephone=no' },
        // Couleur navigateur mobile (Chrome Android)
        { name: 'theme-color', content: '#1E6EB5' },
        // PWA iOS (Safari)
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
        { name: 'apple-mobile-web-app-title', content: 'Roigle' },
        { name: 'mobile-web-app-capable', content: 'yes' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.svg' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
      ],
    },
  },

  // ── PWA (Progressive Web App) ──
  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Roigle — Média diaspora camerounaise',
      short_name: 'Roigle',
      description: 'Le média premium de la diaspora camerounaise en Europe.',
      lang: 'fr',
      theme_color: '#1E6EB5',
      background_color: '#FFFFFF',
      display: 'standalone',
      orientation: 'portrait-primary',
      start_url: '/',
      scope: '/',
      categories: ['news', 'lifestyle'],
      icons: [
        {
          src: '/icon-192x192.svg',
          sizes: '192x192',
          type: 'image/svg+xml',
          purpose: 'any',
        },
        {
          src: '/icon-512x512.svg',
          sizes: '512x512',
          type: 'image/svg+xml',
          purpose: 'any maskable',
        },
      ],
      shortcuts: [
        {
          name: 'Transfert & Argent',
          short_name: 'Transfert',
          url: '/categorie/transfert-argent',
          icons: [{ src: '/icon-192x192.svg', sizes: '192x192' }],
        },
        {
          name: 'Actu Diaspora',
          short_name: 'Diaspora',
          url: '/categorie/actu-diaspora',
          icons: [{ src: '/icon-192x192.svg', sizes: '192x192' }],
        },
      ],
    },
    workbox: {
      // Cache les pages, images et API Strapi
      globPatterns: ['**/*.{js,css,html,svg,ico}'],
      runtimeCaching: [
        {
          // Cache Strapi API (stale-while-revalidate, 1h)
          urlPattern: /^http:\/\/localhost:1337\/api\/.*/i,
          handler: 'StaleWhileRevalidate',
          options: {
            cacheName: 'strapi-api-cache',
            expiration: { maxEntries: 50, maxAgeSeconds: 3600 },
          },
        },
        {
          // Cache images Strapi uploads
          urlPattern: /^http:\/\/localhost:1337\/uploads\/.*/i,
          handler: 'CacheFirst',
          options: {
            cacheName: 'strapi-images',
            expiration: { maxEntries: 100, maxAgeSeconds: 86400 },
          },
        },
        {
          // Cache Google Fonts
          urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
          handler: 'CacheFirst',
          options: {
            cacheName: 'google-fonts',
            expiration: { maxEntries: 10, maxAgeSeconds: 31536000 },
          },
        },
      ],
    },
    devOptions: {
      enabled: true,
      type: 'module',
    },
  },

  // TypeScript strict
  typescript: {
    strict: true,
    shim: false,
    tsConfig: {
      compilerOptions: {
        types: ['node'],
      },
    },
  },
})

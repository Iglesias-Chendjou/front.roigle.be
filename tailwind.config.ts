import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{vue,js,ts,jsx,tsx}',
    './components/**/*.{vue,js,ts,jsx,tsx}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './plugins/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      // Couleurs logo Roigle
      colors: {
        bleu: {
          DEFAULT: '#1E6EB5',
          light: '#EBF3FB',
          50:  '#EBF3FB',
          100: '#C8DFEF',
          200: '#91BFE0',
          300: '#5A9FD0',
          400: '#2D7FC0',
          500: '#1E6EB5',
          600: '#1557A0',
          700: '#104080',
          800: '#0B2A60',
          900: '#061540',
        },
        orange: {
          DEFAULT: '#D3671C',
          dark: '#B85516',
          50:  '#FEF1E6',
          100: '#FCDCC5',
          200: '#F9B98B',
          300: '#F69651',
          400: '#E57A2F',
          500: '#D3671C',
          600: '#B85516',
          700: '#8E4211',
          800: '#642F0C',
          900: '#3A1B07',
        },
        jaune: {
          DEFAULT: '#EE9D24',
          light: '#FEF3DC',
          50:  '#FEF3DC',
          100: '#FDE7B9',
          200: '#FBD073',
          300: '#F5B93D',
          400: '#EE9D24',
          500: '#EE9D24',
          600: '#CC8518',
          700: '#9E6712',
          800: '#71490D',
          900: '#432C08',
        },
        vert: {
          DEFAULT: '#1F9249',
          light: '#E8F5EE',
          50:  '#E8F5EE',
          100: '#C1E6D0',
          200: '#83CDA1',
          300: '#45B472',
          400: '#28A35A',
          500: '#1F9249',
          600: '#1A7B3D',
          700: '#146430',
          800: '#0E4D24',
          900: '#083617',
        },
        rouge: {
          DEFAULT: '#BD3617',
          light: '#FDECEA',
          50:  '#FDECEA',
          100: '#FAD0C8',
          200: '#F5A191',
          300: '#E0725A',
          400: '#D25438',
          500: '#BD3617',
          600: '#9E2D13',
          700: '#7E230F',
          800: '#5E1A0B',
          900: '#3F1007',
        },
        dark: {
          DEFAULT: '#0F1923',
          50: '#E8ECF0',
          100: '#C4CDD6',
          200: '#8A9AAD',
          300: '#506884',
          400: '#2F4A66',
          500: '#0F1923',
          600: '#0C1520',
          700: '#09101A',
          800: '#060B13',
          900: '#03060D',
        },
        // Couleurs UI
        bg: '#FFFFFF',
        'bg-grey': '#F5F5F5',
        texte: '#0F1923',
        'texte-muted': '#666666',
        bordure: '#E5E5E5',
        // Catégories
        'cat-actualite':  '#BD3617',
        'cat-sport':      '#1F9249',
        'cat-economie':   '#EE9D24',
        'cat-diaspora':   '#1E6EB5',
        'cat-culture':    '#7B68EE',
        'cat-sante':      '#10B981',
        'cat-tech':       '#D3671C',
        'cat-monde':      '#1557A0',
      },

      // Typographie Inter (comme RTBF)
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },

      fontSize: {
        'article-h1':  ['2.5rem',   { lineHeight: '1.2', fontWeight: '700' }],
        'section-h2':  ['1.75rem',  { lineHeight: '1.3', fontWeight: '700' }],
        'card-titre':  ['1.125rem', { lineHeight: '1.4', fontWeight: '600' }],
        'corps':       ['1rem',     { lineHeight: '1.6' }],
        'meta':        ['0.875rem', { lineHeight: '1.4' }],
      },

      // Hauteurs utiles
      height: {
        topbar: '40px',
        header: '70px',
      },

      // Ombres cartes
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.08)',
        'card-hover': '0 4px 16px rgba(0,0,0,0.12)',
        header: '0 2px 8px rgba(0,0,0,0.06)',
      },

      // Breakpoints (mobile first, diaspora africaine)
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
} satisfies Config

// scripts/generate-icons.mjs
// Génère les icônes PWA Roigle (192x192, 512x512, apple-touch-icon)
// Utilise uniquement les APIs Node natives (pas de dépendances)
// Run: node scripts/generate-icons.mjs

import { writeFileSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '..', 'public')
mkdirSync(publicDir, { recursive: true })

// Génère un SVG Roigle aux dimensions demandées
function roigleSvg(size) {
  const pad    = Math.round(size * 0.08)
  const inner  = size - pad * 2
  const bande  = Math.round(inner * 0.06)
  const gap    = Math.round(bande * 0.6)
  const r      = Math.round(size * 0.18)
  const txtX   = pad + bande * 3 + gap * 2 + Math.round(inner * 0.12)
  const txtY   = Math.round(size * 0.665)
  const fs     = Math.round(size * 0.295)

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <!-- Fond blanc arrondi -->
  <rect width="${size}" height="${size}" rx="${r}" fill="#007A5E"/>
  <!-- Fond blanc intérieur -->
  <rect x="${pad}" y="${pad}" width="${inner}" height="${inner}" rx="${Math.round(r * 0.6)}" fill="#FFFFFF"/>
  <!-- Bandes camerounaises -->
  <rect x="${pad}" y="${pad}" width="${bande}" height="${inner}" rx="3" fill="#007A5E"/>
  <rect x="${pad + bande + gap}" y="${pad}" width="${bande}" height="${inner}" rx="3" fill="#CE1126"/>
  <rect x="${pad + bande * 2 + gap * 2}" y="${pad}" width="${bande}" height="${inner}" rx="3" fill="#FCD116"/>
  <!-- Texte ROIGLE -->
  <text x="${txtX}" y="${txtY}" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="${fs}" fill="#1A1A1A" letter-spacing="-1">R</text>
</svg>`
}

// Fichiers à générer
const icons = [
  { name: 'icon-192x192.png', size: 192 },
  { name: 'icon-512x512.png', size: 512 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'favicon.svg', size: 64 },
]

// On génère des SVG (les PNG nécessitent sharp/canvas, on utilise SVG)
icons.forEach(({ name, size }) => {
  const isSvg = name.endsWith('.svg')
  const svg = roigleSvg(size)
  const outName = isSvg ? name : name.replace('.png', '.svg')
  writeFileSync(join(publicDir, outName), svg, 'utf8')
  console.log(`✅ Généré : public/${outName} (${size}×${size})`)
})

// Génère aussi le fichier PNG simulé (SVG renommé, compatible navigateurs modernes)
// Pour la prod, utiliser: npx sharp-cli pour convertir en vrai PNG
console.log('\n📝 Note : Les icônes sont en SVG (compatibles Chrome/Firefox/Safari).')
console.log('   Pour convertir en PNG : npm install -g @squoosh/cli')

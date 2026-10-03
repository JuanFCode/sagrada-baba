// Convierte public/images/cosmos-hero.svg en cosmos-hero.webp (2400 px de ancho).
// Uso: node scripts/rasterize-cosmos.mjs
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'

const images = fileURLToPath(new URL('../public/images/', import.meta.url))
const info = await sharp(`${images}cosmos-hero.svg`, { density: 120 })
  .resize({ width: 2400 })
  .webp({ quality: 82 })
  .toFile(`${images}cosmos-hero.webp`)

console.log(`cosmos-hero.webp ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`)

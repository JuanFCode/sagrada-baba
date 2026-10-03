// Convierte "sagrada baba" (fuente Chewy, Apache 2.0) en trazos SVG, uno por letra.
// Así el logo no depende de cómo cada navegador dibuja texto (Safari lo recortaba).
// Uso: node scripts/build-logo-paths.mjs  → src/components/brand/logo-paths.js
import opentype from 'opentype.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const file = readFileSync(fileURLToPath(new URL('./fonts/Chewy-Regular.ttf', import.meta.url)))
const font = opentype.parse(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength))
const SIZE = 200
const BASELINE = 180
const TRACKING = -8 // letras pegadas, como tubos inflados que se tocan

let x = 0
const glyphs = []
for (const char of 'sagrada baba') {
  const glyph = font.charToGlyph(char)
  if (char !== ' ') glyphs.push(glyph.getPath(x, BASELINE, SIZE).toPathData(1))
  x += (glyph.advanceWidth / font.unitsPerEm) * SIZE + TRACKING
}
const box = font.getPath('sagrada baba', 0, BASELINE, SIZE).getBoundingBox()
const paths = { glyphs, width: Math.round(x - TRACKING), top: Math.round(box.y1), bottom: Math.round(box.y2) }

const out = `// Generado por scripts/build-logo-paths.mjs — no editar a mano.\nexport const LOGO_PATHS = ${JSON.stringify(paths, null, 2)}\n`
writeFileSync(fileURLToPath(new URL('../src/components/brand/logo-paths.js', import.meta.url)), out)
console.log(`sagrada baba: ancho ${paths.width}, alto ${paths.top} → ${paths.bottom}`)

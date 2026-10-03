// Convierte "SAGRADA" y "BABA" (fuente Modak, licencia OFL) en trazos SVG.
// Así el logo no depende de cómo cada navegador dibuja texto (Safari lo recortaba).
// Uso: node scripts/build-logo-paths.mjs  → src/components/brand/logo-paths.js
import opentype from 'opentype.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const fontFile = readFileSync(fileURLToPath(new URL('./fonts/Modak-Regular.ttf', import.meta.url)))
const font = opentype.parse(fontFile.buffer.slice(fontFile.byteOffset, fontFile.byteOffset + fontFile.byteLength))
const SIZE = 200
const TRACKING = -14 // las letras se funden entre sí, como globos pegados

function word(text) {
  // Un trazo por letra: si se juntan en uno, las zonas superpuestas se "restan" y quedan huecos.
  let x = 0
  const glyphs = []
  for (const char of text) {
    const glyph = font.charToGlyph(char)
    glyphs.push(glyph.getPath(x, SIZE * 0.8, SIZE).toPathData(1))
    x += (glyph.advanceWidth / font.unitsPerEm) * SIZE + TRACKING
  }
  const box = font.getPath(text, 0, SIZE * 0.8, SIZE).getBoundingBox()
  return { glyphs, width: Math.round(x - TRACKING), top: Math.round(box.y1), bottom: Math.round(box.y2) }
}

const paths = { sagrada: word('SAGRADA'), baba: word('BABA') }
const out = `// Generado por scripts/build-logo-paths.mjs — no editar a mano.\nexport const LOGO_PATHS = ${JSON.stringify(paths, null, 2)}\n`
const dest = fileURLToPath(new URL('../src/components/brand/logo-paths.js', import.meta.url))
writeFileSync(dest, out)
console.log('SAGRADA', paths.sagrada.width, 'x', paths.sagrada.top, '→', paths.sagrada.bottom, '| BABA', paths.baba.width)

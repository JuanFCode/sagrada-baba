// "Baba sagrada" colgando del borde superior de una sección (la misma baba del logo):
// una franja morada brillante con chorreones que se repite a lo ancho (mosaico SVG de
// TILE px, así los chorros no se deforman en ningún ancho) y gotas que se estiran desde
// las puntas, se desprenden y caen sobre la sección.
const TILE = 420
const BASE = 22

// Chorros del mosaico: x = centro, len = largo, w = medio ancho del cuello.
const DRIPS = [
  { x: 62, len: 64, w: 13 },
  { x: 168, len: 38, w: 9 },
  { x: 262, len: 88, w: 15 },
  { x: 360, len: 48, w: 10 },
]

function slimePath() {
  let d = `M0 0 L0 ${BASE}`
  let cursor = 0
  for (const { x, len, w } of DRIPS) {
    const start = x - w - 8
    // Ondulación suave del borde entre chorros
    const mid = (cursor + start) / 2
    d += ` Q${mid} ${BASE + 8} ${start} ${BASE + 1}`
    const tipY = len - w * 0.9
    d += ` C${x - w} ${BASE + 1} ${x - w * 0.45} ${len * 0.5} ${x - w * 0.6} ${tipY}`
    d += ` A${w * 0.75} ${w * 0.75} 0 1 0 ${x + w * 0.6} ${tipY}`
    d += ` C${x + w * 0.45} ${len * 0.5} ${x + w} ${BASE + 1} ${x + w + 8} ${BASE + 1}`
    cursor = x + w + 8
  }
  d += ` Q${(cursor + TILE) / 2} ${BASE + 8} ${TILE} ${BASE} L${TILE} 0 Z`
  return d
}

// Brillos en la punta de cada chorro (efecto gelatina)
const shine = DRIPS.map(
  ({ x, len, w }) => `<ellipse cx="${x - w * 0.25}" cy="${len - w * 1.05}" rx="${w * 0.18}" ry="${w * 0.32}" fill="#fff" fill-opacity="0.55"/>`
).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="96" viewBox="0 0 ${TILE} 96">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#4b14a8"/><stop offset="0.35" stop-color="#7a2ff0"/><stop offset="1" stop-color="#b57bff"/>
</linearGradient></defs>
<path d="${slimePath()}" fill="url(#g)"/>
<path d="M0 6 H${TILE}" stroke="#d9c2ff" stroke-opacity="0.18" stroke-width="3"/>
${shine}</svg>`

export const SLIME_TILE = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`

// Gotas animadas: debajo de los dos chorros más largos de cada mosaico (hasta ~2000 px).
const DROPS = Array.from({ length: 5 }, (_, k) => [
  { left: 262 + k * TILE, top: 86, delay: 0.8 + k * 2.3, duration: 6.5 + (k % 3) },
  { left: 62 + k * TILE, top: 62, delay: 3.4 + k * 1.7, duration: 8 + (k % 2) * 1.5 },
]).flat()

export default function SlimeEdge({ className = '' }) {
  return (
    <div className={`slime-edge pointer-events-none absolute inset-x-0 top-0 z-10 ${className}`} aria-hidden="true">
      <div className="slime-band" style={{ backgroundImage: SLIME_TILE }} />
      {DROPS.map((drop, i) => (
        <span
          key={i}
          className="slime-drop"
          style={{
            left: `${drop.left}px`,
            top: `${drop.top}px`,
            '--drip-delay': `${drop.delay}s`,
            '--drip-duration': `${drop.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

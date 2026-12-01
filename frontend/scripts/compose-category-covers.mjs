// Portadas de "La línea sagrada" (inicio), estilo bodegón 3D de dulce:
//  - "candy": fondo pastel con esferas brillantes flotando (las de adelante y atrás
//    desenfocadas como en una foto con profundidad de campo) y los productos flotando
//    inclinados.
//  - "clay": paisaje de plastilina: cielo, nubes rosadas esponjosas, rocas moradas y un
//    río de baba rosa donde se paran los productos (con reflejo).
// Los productos son los recortes .webp con transparencia de public/images; las categorías
// sin fotos (gomitas, hongos) se dibujan en vector (ositos de goma, hongos de plastilina).
// Salida: public/images/categorias/<slug>.webp (800×800) y, con `banner`, también
// <slug>-banner.webp (1600×800: la escena a la derecha sobre una extensión desenfocada).
// Uso: node scripts/compose-category-covers.mjs [carpeta-de-vistas-previas-png]
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const IMAGES = fileURLToPath(new URL('../public/images/', import.meta.url))
const OUT = `${IMAGES}categorias/`
const PREVIEW = process.argv[2]
const S = 800
// Escala de render: 1 para la portada; 2 para el banner (el SVG se rasteriza al doble).
let K = 1

// Productos: x/y = centro (y = base del producto en "clay"), h = alto, rot = grados.
const COVERS = {
  'vape-nic': {
    style: 'candy',
    sky: ['#ffd6ec', '#ff9fd2'],
    shadow: '#a3286f',
    balls: ['#ff3d9a', '#ffd21f'],
    items: [
      { src: 'product-mtrx-25k.webp', x: 235, y: 255, h: 225, rot: -14 },
      { src: 'product-vera-22k.webp', x: 590, y: 575, h: 225, rot: 12 },
      { src: 'product-lost-mary-5k.webp', x: 420, y: 415, h: 290, rot: -6 },
    ],
  },
  'vape-thc': {
    style: 'clay',
    sky: ['#56c8ff', '#bfeaff'],
    river: ['#ff9bd6', '#ff5fb8'],
    floor: 640,
    items: [
      { src: 'product-brass-typec.webp', x: 520, y: 640, h: 400, rot: 5 },
      { src: 'product-brass-usb.webp', x: 335, y: 650, h: 450 },
    ],
  },
  'dest-thc': {
    style: 'candy',
    sky: ['#efe2ff', '#c3a2ff'],
    shadow: '#5b2aa8',
    balls: ['#ffb81c', '#ff4fa3', '#8b3ffb'],
    items: [
      { src: 'product-donuts.webp', x: 200, y: 470, h: 320, rot: -12 },
      { src: 'product-whole-melt.webp', x: 615, y: 360, h: 330, rot: 13 },
      { src: 'product-sluggers.webp', x: 405, y: 420, h: 450, rot: -5 },
    ],
  },
  'dest-nic': {
    style: 'clay',
    sky: ['#6cd2ff', '#d2f1ff'],
    river: ['#ffa6da', '#ff62ba'],
    floor: 660,
    items: [{ src: 'personaje-principal.webp', x: 400, y: 680, h: 560 }],
    banner: true,
  },
  prerolls: {
    style: 'candy',
    sky: ['#ffe9a8', '#ffb37a'],
    shadow: '#a4501c',
    balls: ['#8b3ffb', '#ff4fa3', '#ffffff'],
    items: [
      { src: 'sluggers/gelonade-sativa-infused-preroll-1-5g-1.webp', x: 260, y: 420, h: 500, rot: -18 },
      { src: 'sluggers/jack-herer-sativa-infused-preroll-1-5g-1.webp', x: 545, y: 430, h: 500, rot: 16 },
      { src: 'sluggers/sluggers-infused-preroll-1-5g-33-1.webp', x: 400, y: 400, h: 580, rot: -3 },
    ],
    banner: true,
  },
  gomitas: {
    style: 'candy',
    sky: ['#e3ecff', '#b3c2ff'],
    shadow: '#3b3f9e',
    balls: ['#ff4fa3', '#ffd21f', '#8b3ffb'],
    items: [],
    art: () => [
      gummyRing(585, 355, 36, '#ffd21f', '#ff6fae', 20),
      gummyRing(250, 470, 28, '#8b3ffb', '#ffffff', -25),
      gummyBear(215, 290, 0.95, -22, '#ff9f1c'),
      gummyBear(605, 545, 1.05, 18, '#8b3ffb'),
      gummyBear(615, 215, 0.62, 14, '#ffd21f'),
      gummyBear(225, 600, 0.7, -12, '#ff6fae'),
      gummyBear(405, 420, 1.55, -8, '#ff2f62'),
    ],
    banner: true,
  },
  hongos: {
    style: 'clay',
    sky: ['#7b5cff', '#ffb8e3'],
    river: ['#ff9bd6', '#ff5fb8'],
    floor: 660,
    items: [],
    glow: [
      [400, 330, 230, '#ffd1f2'],
      [220, 470, 120, '#ffc0e3'],
      [595, 430, 140, '#ffd7b0'],
    ],
    art: () => [
      mushroom(300, 672, 120, 110, '#c9a7ff'),
      mushroom(522, 668, 112, 100, '#ff6fae'),
      mushroom(215, 676, 245, 205, '#ff4fa3'),
      mushroom(600, 672, 285, 235, '#ff8a3d'),
      mushroom(405, 690, 430, 360, '#8b3ffb'),
    ],
    banner: true,
  },
}

// ---------- utilidades de color ----------
const hex = (c) => c.match(/\w\w/g).map((h) => parseInt(h, 16))
const toHex = (rgb) => `#${rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')}`
const mix = (a, b, t) => toHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t))
const svg = (body, defs = '') =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${S * K}" height="${S * K}" viewBox="0 0 ${S} ${S}"><defs>${defs}</defs>${body}</svg>`
  )

function rng(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
}

// Esfera brillante tipo chicle: degradado radial con reflejo arriba a la izquierda.
let gradId = 0
function ball(cx, cy, r, color) {
  const id = `b${gradId++}`
  const def = `<radialGradient id="${id}" cx="36%" cy="30%" r="75%">
    <stop offset="0" stop-color="#ffffff"/>
    <stop offset="0.1" stop-color="${mix(color, '#ffffff', 0.55)}"/>
    <stop offset="0.45" stop-color="${color}"/>
    <stop offset="0.85" stop-color="${mix(color, '#000000', 0.28)}"/>
    <stop offset="1" stop-color="${mix(color, '#000000', 0.4)}"/>
  </radialGradient>`
  return { def, body: `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>` }
}

function layer(items, extraDefs = '') {
  return svg(items.map((i) => i.body).join(''), items.map((i) => i.def).join('') + extraDefs)
}

// ---------- arte vectorial (categorías sin fotos) ----------

// Osito de goma translúcido: cuerpo, cabeza, orejas, brazos y patas con el mismo relleno
// (opacidad de grupo para que las uniones no se oscurezcan), brillos y carita.
function gummyBear(x, y, scale, rot, color) {
  const id = `g${gradId++}`
  const light = mix(color, '#ffffff', 0.45)
  const dark = mix(color, '#000000', 0.25)
  const def = `<radialGradient id="${id}" cx="40%" cy="35%" r="70%">
    <stop offset="0" stop-color="${light}"/><stop offset="0.55" stop-color="${color}"/><stop offset="1" stop-color="${dark}"/></radialGradient>`
  const body = `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">
    <g fill="url(#${id})" opacity="0.94">
      <circle cx="-32" cy="-82" r="17"/><circle cx="32" cy="-82" r="17"/>
      <ellipse cx="-50" cy="8" rx="18" ry="30" transform="rotate(28 -50 8)"/>
      <ellipse cx="50" cy="8" rx="18" ry="30" transform="rotate(-28 50 8)"/>
      <ellipse cx="-30" cy="86" rx="25" ry="22"/><ellipse cx="30" cy="86" rx="25" ry="22"/>
      <ellipse cx="0" cy="30" rx="52" ry="62"/>
      <circle cx="0" cy="-46" r="45"/>
    </g>
    <ellipse cx="0" cy="-30" rx="16" ry="11" fill="${light}" fill-opacity="0.7"/>
    <circle cx="-15" cy="-50" r="4.5" fill="${dark}"/><circle cx="15" cy="-50" r="4.5" fill="${dark}"/>
    <ellipse cx="-18" cy="-66" rx="11" ry="7" fill="#fff" fill-opacity="0.65" transform="rotate(-25 -18 -66)"/>
    <ellipse cx="-20" cy="22" rx="11" ry="26" fill="#fff" fill-opacity="0.32"/>
    <circle cx="-38" cy="-88" r="4" fill="#fff" fill-opacity="0.6"/>
    <ellipse cx="-36" cy="80" rx="7" ry="5" fill="#fff" fill-opacity="0.45"/>
  </g>`
  return { def, body }
}

// Aro de goma azucarado de dos colores con granitos de azúcar.
function gummyRing(x, y, r, color, stripe, rot) {
  const id = `r${gradId++}`
  const def = `<radialGradient id="${id}" cx="40%" cy="35%" r="70%">
    <stop offset="0" stop-color="${mix(color, '#ffffff', 0.45)}"/><stop offset="0.6" stop-color="${color}"/><stop offset="1" stop-color="${mix(color, '#000000', 0.25)}"/></radialGradient>`
  const rand = rng(Math.round(x * 31 + y))
  const sugar = Array.from({ length: 26 }, () => {
    const a = rand() * Math.PI * 2
    const d = r * (0.6 + rand() * 0.75)
    return `<rect x="${(Math.cos(a) * d).toFixed(1)}" y="${(Math.sin(a) * d).toFixed(1)}" width="3.2" height="3.2" fill="#fff" fill-opacity="0.85" transform="rotate(${Math.round(rand() * 90)})"/>`
  }).join('')
  const body = `<g transform="translate(${x} ${y}) rotate(${rot}) scale(1 0.62)">
    <circle r="${r}" fill="none" stroke="url(#${id})" stroke-width="${r * 0.85}"/>
    <circle r="${r * 1.27}" fill="none" stroke="${stripe}" stroke-opacity="0.85" stroke-width="${r * 0.22}"/>
    ${sugar}
  </g>`
  return { def, body }
}

// Hongo de plastilina: pie cremoso, laminillas, sombrero brillante con lunares.
// (x, y) = base del pie; h = alto total; w = ancho del sombrero.
function mushroom(x, y, h, w, color) {
  const id = `m${gradId++}`
  const stemId = `st${gradId++}`
  const capH = h * 0.46
  const stemH = h * 0.6
  const sw = w * 0.34
  const tw = w * 0.25
  const top = y - stemH
  const capBase = top + capH * 0.08
  const def = `<radialGradient id="${id}" cx="35%" cy="25%" r="80%">
      <stop offset="0" stop-color="${mix(color, '#ffffff', 0.5)}"/><stop offset="0.5" stop-color="${color}"/><stop offset="1" stop-color="${mix(color, '#000000', 0.32)}"/></radialGradient>
    <linearGradient id="${stemId}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff8ef"/><stop offset="0.6" stop-color="#f6e0cf"/><stop offset="1" stop-color="#d9b39e"/></linearGradient>`
  const spots = [
    [-0.28, 0.55, 0.075], [0.05, 0.78, 0.09], [0.3, 0.5, 0.065], [-0.08, 0.38, 0.05], [0.42, 0.25, 0.045], [-0.4, 0.22, 0.05],
  ]
    .map(([fx, fy, fr]) => `<ellipse cx="${x + fx * w}" cy="${capBase - fy * capH}" rx="${fr * w}" ry="${fr * w * 0.8}" fill="#fff6fb"/>`)
    .join('')
  const body = `<g filter="url(#clay-soft)">
    <path d="M${x - sw / 2} ${y} C${x - sw / 2} ${y - stemH * 0.45} ${x - tw / 2} ${y - stemH * 0.7} ${x - tw / 2} ${top} L${x + tw / 2} ${top} C${x + tw / 2} ${y - stemH * 0.7} ${x + sw / 2} ${y - stemH * 0.45} ${x + sw / 2} ${y} Z" fill="url(#${stemId})"/>
    <ellipse cx="${x}" cy="${y}" rx="${sw * 0.62}" ry="${sw * 0.16}" fill="#e7c4b0"/>
    <ellipse cx="${x}" cy="${capBase}" rx="${w * 0.45}" ry="${capH * 0.13}" fill="${mix(color, '#3a0b3f', 0.45)}"/>
    <path d="M${x - w / 2} ${capBase} C${x - w / 2} ${capBase - capH * 1.32} ${x + w / 2} ${capBase - capH * 1.32} ${x + w / 2} ${capBase} Q${x} ${capBase + capH * 0.16} ${x - w / 2} ${capBase} Z" fill="url(#${id})"/>
    ${spots}
    <ellipse cx="${x - w * 0.2}" cy="${capBase - capH * 0.78}" rx="${w * 0.12}" ry="${capH * 0.1}" fill="#fff" fill-opacity="0.45" transform="rotate(-20 ${x - w * 0.2} ${capBase - capH * 0.78})"/>
  </g>`
  return { def, body }
}

// Plastilina suave para piezas chicas (menos deformación que `clay`).
const CLAY_SOFT_FILTER = `<filter id="clay-soft" x="-10%" y="-10%" width="120%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="warp"/>
  <feDisplacementMap in="SourceGraphic" in2="warp" scale="5" xChannelSelector="R" yChannelSelector="G"/>
</filter>`

// ---------- fondos ----------
function candyLayers(slug, cover) {
  const rand = rng([...slug].reduce((a, c) => a + c.charCodeAt(0), 11) * 7919)
  const pick = () => cover.balls[Math.floor(rand() * cover.balls.length)]
  const bg = svg(
    `<rect width="100%" height="100%" fill="url(#sky)"/><rect width="100%" height="100%" fill="url(#light)"/>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="${cover.sky[0]}"/><stop offset="1" stop-color="${cover.sky[1]}"/></linearGradient>
     <radialGradient id="light" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`
  )
  // Atrás: esferas medianas, muy desenfocadas
  const far = [
    [90, 140, 62], [700, 110, 48], [640, 330, 40], [120, 620, 55], [470, 90, 34], [330, 700, 44], [760, 600, 58],
  ].map(([x, y, r]) => ball(x + (rand() - 0.5) * 30, y + (rand() - 0.5) * 30, r, pick()))
  // Medio: chicas y nítidas, alrededor de los productos
  const mid = [
    [180, 200, 24], [630, 210, 30], [300, 560, 20], [560, 640, 26], [700, 450, 18], [120, 420, 22], [430, 170, 16],
  ].map(([x, y, r]) => ball(x + (rand() - 0.5) * 24, y + (rand() - 0.5) * 24, r, pick()))
  // Adelante: grandes y muy desenfocadas en las esquinas (profundidad de campo)
  const near = [
    [40, 760, 120], [770, 40, 105], [790, 760, 80],
  ].map(([x, y, r]) => ball(x, y, r, pick()))
  return {
    back: [
      { input: bg },
      { input: layer(far), blur: 9 },
      { input: layer(mid), blur: 0 },
    ],
    front: [{ input: layer(near), blur: 16 }],
  }
}

// Nube esponjosa de plastilina: varios círculos, cada uno con su propio sombreado.
function cloud(cx, cy, scale, color) {
  const id = `c${gradId++}`
  const puffs = [
    [-60, 8, 34], [-25, -14, 42], [18, -22, 46], [58, -4, 36], [85, 12, 26], [-88, 16, 24], [10, 14, 40],
  ]
  const def = `<radialGradient id="${id}" cx="40%" cy="30%" r="70%">
    <stop offset="0" stop-color="${mix(color, '#ffffff', 0.55)}"/>
    <stop offset="0.6" stop-color="${color}"/>
    <stop offset="1" stop-color="${mix(color, '#7a1f6a', 0.35)}"/></radialGradient>`
  const body = puffs
    .map(([dx, dy, r]) => `<circle cx="${cx + dx * scale}" cy="${cy + dy * scale}" r="${r * scale}" fill="url(#${id})"/>`)
    .join('')
  return { def, body }
}

// Textura de plastilina: bordes ondulados (desplazamiento con ruido) + grano fino.
const CLAY_FILTER = `<filter id="clay" x="-10%" y="-10%" width="120%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="4" result="warp"/>
  <feDisplacementMap in="SourceGraphic" in2="warp" scale="16" xChannelSelector="R" yChannelSelector="G" result="shape"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" result="grain"/>
  <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 0" result="grainA"/>
  <feComposite in="grainA" in2="shape" operator="in" result="grainIn"/>
  <feMerge><feMergeNode in="shape"/><feMergeNode in="grainIn"/></feMerge>
</filter>`

// Roca de plastilina: aguja irregular con luz a la izquierda, sombra a la derecha y una
// faceta iluminada (cara izquierda) para que se lea el volumen.
function spire(points, light, dark) {
  const id = `s${gradId++}`
  const def = `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0.3">
    <stop offset="0" stop-color="${light}"/><stop offset="0.55" stop-color="${mix(light, dark, 0.5)}"/><stop offset="1" stop-color="${dark}"/></linearGradient>`
  const d = `M${points.map((p) => p.join(' ')).join(' L')} Z`
  // Faceta: del pico más alto hacia la base izquierda
  const peak = points.reduce((a, p) => (p[1] < a[1] ? p : a))
  const baseL = points[0]
  const facet = `M${peak[0]} ${peak[1]} L${baseL[0] + (peak[0] - baseL[0]) * 0.35} ${baseL[1]} L${baseL[0]} ${baseL[1]} L${baseL[0] + (peak[0] - baseL[0]) * 0.5} ${(peak[1] + baseL[1]) / 2} Z`
  return {
    def,
    body: `<g filter="url(#clay)"><path d="${d}" fill="url(#${id})"/><path d="${facet}" fill="#ffffff" fill-opacity="0.16"/></g>`,
  }
}

// Planta espinosa de plastilina (las del referente), en tonos de la marca.
function spiky(cx, cy, size, color, spikes = 9) {
  const id = `p${gradId++}`
  const def = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(color, '#ffffff', 0.35)}"/><stop offset="1" stop-color="${mix(color, '#000000', 0.25)}"/></linearGradient>`
  const leaves = Array.from({ length: spikes }, (_, i) => {
    const a = Math.PI * (0.08 + (0.84 * i) / (spikes - 1))
    const len = size * (0.75 + 0.25 * Math.sin(i * 2.1))
    const tx = cx - Math.cos(a) * len
    const ty = cy - Math.sin(a) * len
    const w = size * 0.09
    const nx = Math.sin(a) * w
    const ny = -Math.cos(a) * w
    return `<path d="M${cx + nx} ${cy + ny} Q${(cx + tx) / 2 + nx} ${(cy + ty) / 2 + ny} ${tx} ${ty} Q${(cx + tx) / 2 - nx} ${(cy + ty) / 2 - ny} ${cx - nx} ${cy - ny} Z" fill="url(#${id})"/>`
  }).join('')
  return { def, body: leaves }
}

function clayLayers(slug, cover) {
  const f = cover.floor
  const sky = svg(
    `<rect width="100%" height="100%" fill="url(#sky)"/>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cover.sky[0]}"/><stop offset="1" stop-color="${cover.sky[1]}"/></linearGradient>`
  )
  const clouds = [cloud(150, 120, 1, '#ffb3e0'), cloud(640, 90, 0.85, '#ffa8da'), cloud(470, 210, 0.55, '#ffc2e6'), cloud(260, 260, 0.45, '#ffb3e0')]
  // Rocas del fondo (más claras y algo desenfocadas: perspectiva atmosférica)
  const farRocks = [
    spire([[-20, f], [10, 330], [45, 300], [70, 340], [95, 250], [130, 270], [150, f]], '#b493ff', '#7b4fd6'),
    spire([[640, f], [665, 300], [700, 260], [720, 310], [750, 240], [790, 280], [820, f]], '#b493ff', '#7b4fd6'),
  ]
  const rocks = [
    spire([[-30, f + 40], [-4, 430], [22, 330], [40, 345], [58, 250], [76, 236], [92, 200], [110, 226], [124, 300], [142, 330], [160, 420], [178, f + 40]], '#9a6bff', '#4a1f9e'),
    spire([[618, f + 40], [640, 400], [662, 300], [676, 262], [694, 250], [708, 196], [724, 172], [744, 188], [758, 250], [780, 276], [800, 350], [830, f + 40]], '#9a6bff', '#4a1f9e'),
  ]
  // Suelo: lomas moradas y el río de baba rosa con brillos
  const ground = `
    <path d="M0 ${f - 30} Q160 ${f - 70} 330 ${f - 25} T800 ${f - 40} L800 800 L0 800 Z" fill="url(#mound)"/>
    <path d="M0 ${f + 10} C200 ${f - 20} 600 ${f - 20} 800 ${f + 5} L800 800 L0 800 Z" fill="url(#river)"/>
    <ellipse cx="400" cy="${f + 4}" rx="230" ry="26" fill="#ffd3ef" fill-opacity="0.55"/>
    <path d="M60 ${f + 70} Q240 ${f + 50} 420 ${f + 72} T780 ${f + 60}" stroke="#ffe3f4" stroke-opacity="0.6" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M140 ${f + 120} Q300 ${f + 104} 520 ${f + 122}" stroke="#ffe3f4" stroke-opacity="0.45" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="110" cy="${f + 30}" rx="90" ry="34" fill="url(#mound)"/>
    <ellipse cx="700" cy="${f + 40}" rx="110" ry="40" fill="url(#mound)"/>`
  const groundDefs = `
    <linearGradient id="mound" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5cf0"/><stop offset="1" stop-color="#4b21a6"/></linearGradient>
    <linearGradient id="river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cover.river[0]}"/><stop offset="1" stop-color="${cover.river[1]}"/></linearGradient>`
  const plants = [
    spiky(70, f + 34, 70, '#ff6a3d'),
    spiky(735, f + 44, 80, '#ff4fa3', 11),
    spiky(190, f + 8, 40, '#ff9a3d', 7),
    spiky(610, f + 14, 46, '#c04dff', 8),
  ]
  return {
    back: [
      { input: sky },
      { input: layer(clouds), blur: 0.6 },
      { input: layer(farRocks, CLAY_FILTER), blur: 2.5 },
      { input: layer(rocks, CLAY_FILTER), blur: 0 },
      { input: svg(`<g filter="url(#clay)">${ground}</g>`, groundDefs + CLAY_FILTER) },
    ],
    front: [{ input: layer(plants), blur: 0.4 }],
  }
}

// ---------- productos ----------
async function silhouette(buffer, color, pad, sigma, opacity) {
  const colored = await sharp(buffer)
    .composite([{ input: { create: { width: 1, height: 1, channels: 4, background: color } }, tile: true, blend: 'in' }])
    .png()
    .toBuffer()
  const padded = await sharp(colored)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()
  return sharp(padded)
    .blur(sigma)
    .composite([{ input: Buffer.from([0, 0, 0, Math.round(255 * opacity)]), raw: { width: 1, height: 1, channels: 4 }, tile: true, blend: 'dest-in' }])
    .png()
    .toBuffer()
}

async function productLayers(item, cover) {
  let buffer = await sharp(`${IMAGES}${item.src}`).ensureAlpha().resize({ height: Math.round(item.h * K) }).png().toBuffer()
  if (item.rot) buffer = await sharp(buffer).rotate(item.rot, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
  const { width, height } = await sharp(buffer).metadata()
  const x = item.x * K
  const y = item.y * K
  const left = Math.round(x - width / 2)
  const pad = 70 * K

  if (cover.style === 'candy') {
    // Flota: centro en (x, y), sombra suave desplazada del color del fondo
    const top = Math.round(y - height / 2)
    const shadow = await silhouette(buffer, cover.shadow, pad, 22 * K, 0.32)
    return [
      { input: shadow, left: left - pad + 22 * K, top: top - pad + 34 * K },
      { input: buffer, left, top },
    ]
  }
  // De pie en el río: base en y, reflejo rosado y sombra de contacto
  const top = y - height
  const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.38"/><stop offset="0.3" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#f)"/></svg>`)
  const reflected = await sharp(buffer).flip().composite([{ input: fade, blend: 'dest-in' }]).png().toBuffer()
  const w = width / K
  const contact = svg(`<ellipse cx="${item.x}" cy="${item.y + 2}" rx="${w * 0.55}" ry="${Math.max(10, w * 0.09)}" fill="#a3165f" fill-opacity="0.35"/>`)
  return [
    { input: contact, left: 0, top: 0, blur: 8 },
    { input: reflected, left, top: y },
    { input: buffer, left, top },
  ]
}

// Arte vectorial: una capa con sombra suave (candy) o resplandor detrás (clay).
async function artLayers(cover) {
  if (!cover.art) return []
  const items = cover.art()
  const art = layer(items, CLAY_SOFT_FILTER)
  if (cover.style === 'candy') {
    const pad = 70 * K
    const shadow = await silhouette(art, cover.shadow, pad, 22 * K, 0.3)
    return [
      { input: shadow, left: -pad + 22 * K, top: -pad + 34 * K },
      { input: art },
    ]
  }
  const glow = svg(
    (cover.glow ?? []).map(([cx, cy, r, c]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" fill-opacity="0.75"/>`).join('')
  )
  return [{ input: glow, blur: 40 }, { input: art }]
}

// ---------- composición ----------
async function render(layerDef) {
  let input = layerDef.input
  if (layerDef.blur) input = await sharp(input).blur(layerDef.blur * K).png().toBuffer()
  return { ...layerDef, input }
}

// Recorta capas que se salen del lienzo (sharp no compone fuera de los bordes).
async function clip(layerDef) {
  const meta = await sharp(layerDef.input).metadata()
  const left = layerDef.left ?? 0
  const top = layerDef.top ?? 0
  const x0 = Math.max(0, -left)
  const y0 = Math.max(0, -top)
  const w = Math.min(meta.width - x0, S * K - Math.max(0, left))
  const h = Math.min(meta.height - y0, S * K - Math.max(0, top))
  if (w <= 0 || h <= 0) return null
  const input = await sharp(layerDef.input).extract({ left: x0, top: y0, width: w, height: h }).png().toBuffer()
  return { input, left: Math.max(0, left), top: Math.max(0, top) }
}

mkdirSync(OUT, { recursive: true })
if (PREVIEW) mkdirSync(PREVIEW, { recursive: true })

async function compose(slug, cover) {
  const scene = cover.style === 'candy' ? candyLayers(slug, cover) : clayLayers(slug, cover)
  const products = []
  for (const item of cover.items) products.push(...(await productLayers(item, cover)))
  const art = await artLayers(cover)
  const all = await Promise.all([...scene.back, ...art, ...products, ...scene.front].map(render))
  const clipped = (await Promise.all(all.map(clip))).filter(Boolean)
  const [base, ...rest] = clipped
  return sharp(base.input).composite(rest).png().toBuffer()
}

async function save(buffer, name) {
  const info = await sharp(buffer).webp({ quality: 86 }).toFile(`${OUT}${name}.webp`)
  if (PREVIEW) await sharp(buffer).toFile(`${PREVIEW}/${name}.png`)
  console.log(`categorias/${name}.webp ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`)
}

// Solo las categorías pasadas como argumento extra (o todas): node … <preview> gomitas hongos
const only = process.argv.slice(3)
for (const [slug, cover] of Object.entries(COVERS)) {
  if (only.length && !only.includes(slug)) continue
  K = 1
  await save(await compose(slug, cover), slug)
  if (cover.banner) {
    // Banner 2:1 (1600×800): la escena completa a la derecha (al doble y reducida, nítida)
    // fundida sobre una extensión desenfocada de sí misma; a la izquierda va el título.
    K = 2
    const square = await sharp(await compose(slug, cover)).resize(S, S).png().toBuffer()
    const backdrop = await sharp(square).resize(S * 2, S, { fit: 'cover' }).blur(28).modulate({ brightness: 0.9 }).png().toBuffer()
    const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}">
      <defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.28" stop-color="#fff" stop-opacity="1"/></linearGradient></defs>
      <rect width="100%" height="100%" fill="url(#f)"/></svg>`)
    const faded = await sharp(square).composite([{ input: fade, blend: 'dest-in' }]).png().toBuffer()
    await save(await sharp(backdrop).composite([{ input: faded, left: S, top: 0 }]).png().toBuffer(), `${slug}-banner`)
  }
}

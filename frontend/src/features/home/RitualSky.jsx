import { useEffect, useRef } from 'react'
import { CONSTELLATIONS } from './constellations'
import { SIGNS, signForDate } from './zodiac'
import { useT } from '../../i18n/useT'

// Cielo vivo del hero (canvas sobre el fondo negro, debajo del logo y el personaje):
// - miles de estrellas diminutas fijas (con cúmulos) + destellos de 4 puntas, estilo foto del espacio,
// - estrellas que titilan en 3 capas con parallax según el puntero,
// - estrellas fugaces cada pocos segundos,
// - la constelación del signo de hoy se dibuja sola (luego rota por los demás signos),
// - polvo de estrellas que sigue al cursor.
// Con "reducir movimiento" solo pinta el cielo quieto. Se pausa fuera de pantalla.

const TAU = Math.PI * 2
const rand = (min, max) => min + Math.random() * (max - min)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

const WHITE = [255, 255, 255]
const LILAC = [216, 204, 255]
const GOLD = [255, 224, 138]
const VIOLET = [201, 167, 255]
const rgba = ([r, g, b], a) => `rgba(${r},${g},${b},${a})`

// Destello de 4 puntas (como las estrellas de la escena) pre-renderizado una vez por color.
function makeSparkle(color) {
  const size = 64
  const m = size / 2
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const g = canvas.getContext('2d')

  const halo = g.createRadialGradient(m, m, 0, m, m, m * 0.45)
  halo.addColorStop(0, rgba(color, 0.55))
  halo.addColorStop(1, rgba(color, 0))
  g.fillStyle = halo
  g.fillRect(0, 0, size, size)

  const rays = g.createRadialGradient(m, m, 0, m, m, m)
  rays.addColorStop(0, rgba(WHITE, 1))
  rays.addColorStop(0.35, rgba(color, 0.7))
  rays.addColorStop(1, rgba(color, 0))
  g.fillStyle = rays
  // Rayos largos y finos en cruz + rayos diagonales cortos (como un destello fotográfico).
  const star = (length, waist, angle) => {
    g.save()
    g.translate(m, m)
    g.rotate(angle)
    g.beginPath()
    g.moveTo(0, -length)
    g.lineTo(waist, -waist)
    g.lineTo(length, 0)
    g.lineTo(waist, waist)
    g.lineTo(0, length)
    g.lineTo(-waist, waist)
    g.lineTo(-length, 0)
    g.lineTo(-waist, -waist)
    g.closePath()
    g.fill()
    g.restore()
  }
  star(m, 1.5, 0)
  g.globalAlpha = 0.5
  star(m * 0.42, 1.2, Math.PI / 4)
  g.globalAlpha = 1

  g.fillStyle = rgba(WHITE, 1)
  g.beginPath()
  g.arc(m, m, 2.2, 0, TAU)
  g.fill()
  return canvas
}

// Margen extra del cielo fijo para que el parallax no deje bordes vacíos.
const FIELD_PAD = 24

// Fondo de miles de estrellas diminutas (pintado UNA vez por tamaño, no en cada cuadro).
// Parte se agrupa en cúmulos para que no parezca ruido uniforme.
function makeField(w, h, dpr) {
  const fw = w + FIELD_PAD * 2
  const fh = h + FIELD_PAD * 2
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(fw * dpr)
  canvas.height = Math.round(fh * dpr)
  const g = canvas.getContext('2d')
  g.scale(dpr, dpr)

  const count = Math.min(9000, Math.round((fw * fh) / 240))
  const clusters = Array.from({ length: 5 }, () => ({ x: rand(0, fw), y: rand(0, fh), spread: rand(60, 180) }))
  for (let i = 0; i < count; i++) {
    let x
    let y
    if (Math.random() < 0.3) {
      // Distribución aproximadamente normal alrededor de un cúmulo
      const c = pick(clusters)
      const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5
      x = c.x + gauss() * c.spread
      y = c.y + gauss() * c.spread
    } else {
      x = rand(0, fw)
      y = rand(0, fh)
    }
    const bright = Math.random() < 0.06
    const r = bright ? rand(0.7, 1.1) : rand(0.25, 0.7)
    const shade = Math.round(rand(170, 255))
    g.fillStyle = `rgba(${shade},${shade},${Math.min(255, shade + 12)},${bright ? rand(0.6, 0.95) : rand(0.12, 0.55)})`
    g.beginPath()
    g.arc(x, y, r, 0, TAU)
    g.fill()
  }
  return { canvas, width: fw, height: fh }
}

// Estrellas que titilan (círculos) en 3 capas de profundidad.
function makeStars(w, h) {
  const count = Math.min(360, Math.round((w * h) / 4200))
  return Array.from({ length: count }, () => {
    const depth = pick([0.25, 0.25, 0.55, 0.55, 1])
    const tint = Math.random()
    return {
      x: rand(-0.05, 1.05) * w,
      y: rand(-0.05, 1.05) * h,
      depth,
      r: rand(0.5, 1.1) * (0.6 + depth),
      alpha: rand(0.35, 0.95),
      speed: rand(0.6, 2.4),
      phase: rand(0, TAU),
      color: tint < 0.06 ? GOLD : tint < 0.22 ? LILAC : WHITE,
      sparkle: false,
    }
  })
}

// Destellos de 4 puntas: pocos, algunos grandes, casi todos blancos (como la referencia).
function makeSparkles(w, h) {
  const count = Math.min(70, Math.round((w * h) / 26000))
  return Array.from({ length: count }, () => {
    const big = Math.random() < 0.18
    return {
      x: rand(0, 1) * w,
      y: rand(0, 1) * h,
      depth: pick([0.55, 1]),
      size: big ? rand(26, 40) : rand(10, 20),
      alpha: big ? rand(0.8, 1) : rand(0.55, 0.9),
      speed: rand(0.4, 1.6),
      phase: rand(0, TAU),
      color: Math.random() < 0.15 ? LILAC : WHITE,
      sparkle: true,
    }
  })
}

// Orden de las constelaciones: primero el signo de hoy, luego el resto al azar.
function constellationQueue() {
  const today = signForDate()
  const rest = SIGNS.filter((s) => s.key !== today.key).sort(() => Math.random() - 0.5)
  return [today, ...rest]
}

export default function RitualSky({ active = true }) {
  const canvasRef = useRef(null)
  const { tx } = useT()
  const labelRef = useRef((sign) => sign.name)

  // El nombre del signo sigue el idioma sin reiniciar la animación.
  useEffect(() => {
    labelRef.current = (sign) => `${sign.glyph}  ${tx(sign, 'name').toUpperCase()}`
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !active) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const section = canvas.closest('section') ?? canvas.parentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sprites = new Map([WHITE, LILAC, GOLD, VIOLET].map((c) => [c, makeSparkle(c)]))

    let w = 0
    let h = 0
    let stars = []
    let sparkles = []
    let field = null
    let raf = 0
    let last = 0
    let onScreen = true
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, lastX: null, lastY: null }
    const dust = []
    const meteors = []
    let nextMeteor = rand(1.2, 2.8)
    const queue = constellationQueue()
    let queueIndex = 0
    let sky = null
    let nextSky = 2.4
    let side = Math.random() < 0.5 ? 0 : 1

    function sprite(color, x, y, size, alpha) {
      if (alpha <= 0.01) return
      ctx.globalAlpha = Math.min(1, alpha)
      ctx.drawImage(sprites.get(color), x - size / 2, y - size / 2, size, size)
    }

    // ---------- Constelaciones ----------
    function spawnConstellation() {
      if (w < 640) return null // en móvil no hay espacio libre alrededor del logo
      const sign = queue[queueIndex % queue.length]
      queueIndex += 1
      const shape = CONSTELLATIONS[sign.key]
      const size = Math.max(140, Math.min(250, Math.min(w, h) * 0.26))
      // Zonas libres: izquierda (junto al logo) o derecha (sobre el personaje). Se alternan.
      side = 1 - side
      const zone =
        side === 0
          ? { x0: w * 0.03, x1: w * 0.26 - size, y0: h * 0.17, y1: h * 0.5 - size }
          : { x0: w * 0.75, x1: w * 0.97 - size, y0: h * 0.15, y1: h * 0.4 - size }
      const ox = zone.x1 > zone.x0 ? rand(zone.x0, zone.x1) : zone.x0
      const oy = zone.y1 > zone.y0 ? rand(zone.y0, zone.y1) : zone.y0
      const points = shape.points.map(([px, py]) => [ox + px * size, oy + py * size])
      const edgeTime = 0.3
      const appear = 0.9
      const drawn = appear + shape.edges.length * edgeTime
      return {
        sign,
        points,
        edges: shape.edges,
        center: [ox + size / 2, oy + size + 26],
        age: 0,
        appear,
        edgeTime,
        drawn,
        hold: drawn + 3.4,
        end: drawn + 3.4 + 1.4,
      }
    }

    function drawConstellation(c, t, px, py) {
      const fadeOut = c.age > c.hold ? 1 - (c.age - c.hold) / (c.end - c.hold) : 1
      const fadeIn = Math.min(1, c.age / c.appear)
      const alpha = Math.max(0, fadeIn * fadeOut)

      ctx.lineWidth = 1
      ctx.lineCap = 'round'
      c.edges.forEach(([a, b], i) => {
        const progress = Math.max(0, Math.min(1, (c.age - c.appear - i * c.edgeTime) / c.edgeTime))
        if (progress <= 0) return
        const [ax, ay] = c.points[a]
        const [bx, by] = c.points[b]
        ctx.globalAlpha = alpha * 0.55
        ctx.strokeStyle = rgba(VIOLET, 1)
        ctx.beginPath()
        ctx.moveTo(ax + px, ay + py)
        ctx.lineTo(ax + (bx - ax) * progress + px, ay + (by - ay) * progress + py)
        ctx.stroke()
      })

      c.points.forEach(([x, y], i) => {
        const twinkle = 0.75 + 0.25 * Math.sin(t * 3 + i)
        sprite(i % 3 === 0 ? WHITE : VIOLET, x + px, y + py, 18 + (i % 2) * 6, alpha * twinkle)
      })

      // Nombre del signo bajo la constelación
      const labelAlpha = Math.max(0, Math.min(1, (c.age - c.drawn + 0.4) / 0.8)) * fadeOut
      if (labelAlpha > 0) {
        ctx.globalAlpha = labelAlpha * 0.85
        ctx.fillStyle = rgba(VIOLET, 1)
        ctx.font = '700 12px Montserrat, sans-serif'
        ctx.textAlign = 'center'
        if ('letterSpacing' in ctx) ctx.letterSpacing = '4px'
        ctx.fillText(labelRef.current(c.sign), c.center[0] + px, c.center[1] + py)
        if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'
      }
    }

    // ---------- Estrellas fugaces ----------
    function spawnMeteor() {
      const dir = Math.random() < 0.5 ? -1 : 1
      const angle = rand(0.28, 0.6)
      const speed = rand(750, 1150)
      return {
        x: rand(0.15, 0.85) * w,
        y: rand(-0.05, 0.3) * h,
        vx: Math.cos(angle) * speed * dir,
        vy: Math.sin(angle) * speed,
        len: rand(140, 260),
        age: 0,
        life: rand(0.7, 1.1),
      }
    }

    function drawMeteor(m) {
      const fade = Math.sin(Math.PI * Math.min(1, m.age / m.life))
      const speed = Math.hypot(m.vx, m.vy)
      const tail = m.len * Math.min(1, m.age / 0.18)
      const tx = m.x - (m.vx / speed) * tail
      const ty = m.y - (m.vy / speed) * tail
      const gradient = ctx.createLinearGradient(tx, ty, m.x, m.y)
      gradient.addColorStop(0, rgba(VIOLET, 0))
      gradient.addColorStop(1, rgba(WHITE, 0.95))
      ctx.globalAlpha = fade
      ctx.strokeStyle = gradient
      ctx.lineWidth = 1.6
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(tx, ty)
      ctx.lineTo(m.x, m.y)
      ctx.stroke()
      sprite(WHITE, m.x, m.y, 22, fade)
    }

    // ---------- Bucle ----------
    function update(dt) {
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4)
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4)

      nextMeteor -= dt
      if (nextMeteor <= 0) {
        meteors.push(spawnMeteor())
        nextMeteor = rand(2.8, 6.5)
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i]
        m.age += dt
        m.x += m.vx * dt
        m.y += m.vy * dt
        if (m.age >= m.life) meteors.splice(i, 1)
      }

      if (sky) {
        sky.age += dt
        if (sky.age >= sky.end) {
          sky = null
          nextSky = rand(2.5, 5)
        }
      } else {
        nextSky -= dt
        if (nextSky <= 0) {
          sky = spawnConstellation()
          if (!sky) nextSky = 4
        }
      }

      for (let i = dust.length - 1; i >= 0; i--) {
        const d = dust[i]
        d.age += dt
        d.x += d.vx * dt
        d.y += d.vy * dt
        d.vy -= 18 * dt // el polvo sube como el humo
        if (d.age >= d.life) dust.splice(i, 1)
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h)
      const moving = !reduced

      // Capa lejana: el polvo de estrellas fijo, casi sin parallax.
      if (field) {
        ctx.globalAlpha = 1
        ctx.drawImage(field.canvas, -FIELD_PAD - pointer.x * 14, -FIELD_PAD - pointer.y * 9, field.width, field.height)
      }

      for (const s of stars) {
        const twinkle = moving ? 0.55 + 0.45 * Math.sin(t * s.speed + s.phase) : 0.8
        ctx.globalAlpha = s.alpha * twinkle
        ctx.fillStyle = rgba(s.color, 1)
        ctx.beginPath()
        ctx.arc(s.x - pointer.x * 38 * s.depth, s.y - pointer.y * 24 * s.depth, s.r, 0, TAU)
        ctx.fill()
      }

      for (const s of sparkles) {
        const twinkle = moving ? 0.6 + 0.4 * Math.sin(t * s.speed + s.phase) : 0.85
        const x = s.x - pointer.x * 38 * s.depth
        const y = s.y - pointer.y * 24 * s.depth
        sprite(s.color, x, y, s.size * (0.8 + 0.2 * twinkle), s.alpha * twinkle)
      }

      if (moving) {
        if (sky) drawConstellation(sky, t, -pointer.x * 22, -pointer.y * 14)
        meteors.forEach(drawMeteor)
        for (const d of dust) {
          const life = 1 - d.age / d.life
          sprite(d.color, d.x, d.y, d.size * (0.4 + life * 0.6), life * 0.9)
        }
      }
      ctx.globalAlpha = 1
    }

    function frame(now) {
      raf = requestAnimationFrame(frame)
      const t = now / 1000
      const dt = last ? Math.min(0.05, t - last) : 0.016
      last = t
      update(dt)
      draw(t)
    }

    function start() {
      if (raf || reduced || !onScreen || document.hidden) return
      last = 0
      raf = requestAnimationFrame(frame)
    }

    function stop() {
      cancelAnimationFrame(raf)
      raf = 0
    }

    function resize() {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (w === 0 || h === 0) return
      field = makeField(w, h, dpr)
      stars = makeStars(w, h)
      sparkles = makeSparkles(w, h)
      if (!raf) draw(0)
    }

    function handlePointerMove(event) {
      if (event.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      pointer.tx = x / rect.width - 0.5
      pointer.ty = y / rect.height - 0.5
      if (reduced) return

      // Polvo de estrellas: una partícula cada ~12 px recorridos.
      const moved = pointer.lastX === null ? 0 : Math.hypot(x - pointer.lastX, y - pointer.lastY)
      const count = Math.min(4, Math.floor(moved / 12))
      for (let i = 0; i < count && dust.length < 140; i++) {
        const k = (i + 1) / count
        dust.push({
          x: pointer.lastX + (x - pointer.lastX) * k + rand(-4, 4),
          y: pointer.lastY + (y - pointer.lastY) * k + rand(-4, 4),
          vx: rand(-18, 18),
          vy: rand(-36, -8),
          size: rand(8, 18),
          age: 0,
          life: rand(0.6, 1.3),
          color: pick([WHITE, LILAC, VIOLET, VIOLET]),
        })
      }
      if (count > 0 || pointer.lastX === null) {
        pointer.lastX = x
        pointer.lastY = y
      }
    }

    function handlePointerLeave() {
      pointer.tx = 0
      pointer.ty = 0
      pointer.lastX = null
      pointer.lastY = null
    }

    function handleVisibility() {
      if (document.hidden) stop()
      else start()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const intersection = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen) start()
      else stop()
    })
    intersection.observe(canvas)
    section.addEventListener('pointermove', handlePointerMove)
    section.addEventListener('pointerleave', handlePointerLeave)
    document.addEventListener('visibilitychange', handleVisibility)
    resize()
    start()

    return () => {
      stop()
      resizeObserver.disconnect()
      intersection.disconnect()
      section.removeEventListener('pointermove', handlePointerMove)
      section.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [active])

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
}

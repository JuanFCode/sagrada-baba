"""Genera public/images/cosmos-hero.svg: escena espacial del hero con planetas de textura
"plastilina/fieltro" (Tierra, Saturno, Júpiter, Marte, Luna) y suelo marciano con cráteres.

Determinista (semilla fija). Después se rasteriza a WebP (scripts/rasterize-cosmos.mjs) porque los filtros de textura
son costosos de calcular en vivo en celulares. La web usa cosmos-hero.webp.

Uso:  python3 scripts/generate-cosmos.py && node scripts/rasterize-cosmos.mjs
"""
import math
import random
from pathlib import Path

W, H = 1920, 1080
rnd = random.Random(2026)
out = []
add = out.append


def blob(cx, cy, r, points=14, jitter=0.35):
    """Contorno orgánico (continentes, rocas) como path suave."""
    pts = []
    for i in range(points):
        a = 2 * math.pi * i / points
        rr = r * (1 + rnd.uniform(-jitter, jitter))
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d = f'M{(pts[0][0] + pts[-1][0]) / 2:.1f},{(pts[0][1] + pts[-1][1]) / 2:.1f} '
    for i, (x, y) in enumerate(pts):
        nx, ny = pts[(i + 1) % len(pts)]
        d += f'Q{x:.1f},{y:.1f} {(x + nx) / 2:.1f},{(y + ny) / 2:.1f} '
    return d + 'Z'


add(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">')
add('''<defs>
  <!-- Textura de fieltro/plastilina: ruido fractal iluminado que multiplica el color -->
  <filter id="felt" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="7" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#ffffff" surfaceScale="1.6" result="light">
      <feDistantLight azimuth="225" elevation="55"/>
    </feDiffuseLighting>
    <feComposite in="light" in2="SourceGraphic" operator="arithmetic" k1="1.25" k2="0" k3="0" k4="0" result="tex"/>
    <feComposite in="tex" in2="SourceAlpha" operator="in"/>
  </filter>
  <filter id="feltCoarse" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.018 0.05" numOctaves="3" seed="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#ffffff" surfaceScale="2.2" result="light">
      <feDistantLight azimuth="235" elevation="62"/>
    </feDiffuseLighting>
    <feComposite in="light" in2="SourceGraphic" operator="arithmetic" k1="1.15" k2="0" k3="0" k4="0" result="tex"/>
    <feComposite in="tex" in2="SourceAlpha" operator="in"/>
  </filter>
  <filter id="soft"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="haze" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="80"/></filter>

  <!-- Sombreado esférico común: luz arriba-izquierda, sombra abajo-derecha -->
  <radialGradient id="sphere" cx="32%" cy="28%" r="80%">
    <stop offset="0" stop-color="#fff" stop-opacity="0.45"/>
    <stop offset="0.4" stop-color="#fff" stop-opacity="0"/>
    <stop offset="0.72" stop-color="#000" stop-opacity="0.3"/>
    <stop offset="1" stop-color="#000" stop-opacity="0.8"/>
  </radialGradient>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#020208"/><stop offset="0.6" stop-color="#07061a"/><stop offset="1" stop-color="#1a0f2e"/>
  </linearGradient>
  <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f0a058"/><stop offset="0.5" stop-color="#d9773a"/><stop offset="1" stop-color="#9c4a1f"/>
  </linearGradient>
  <linearGradient id="groundBack" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e8b072"/><stop offset="1" stop-color="#c47640"/>
  </linearGradient>
  <linearGradient id="trail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0.9"/></linearGradient>
  <clipPath id="earthClip"><circle cx="1010" cy="200" r="96"/></clipPath>
  <clipPath id="jupiterClip"><circle cx="1560" cy="300" r="120"/></clipPath>
  <mask id="crescent"><circle cx="1790" cy="110" r="46" fill="#fff"/><circle cx="1810" cy="96" r="42" fill="#000"/></mask>
</defs>''')

# Cielo y un poco de bruma morada (sutil, el cielo es casi negro como en el referente)
add(f'<rect width="{W}" height="{H}" fill="url(#sky)"/>')
add('<ellipse cx="900" cy="420" rx="700" ry="260" fill="#5b21b6" opacity="0.22" filter="url(#haze)"/>')

# Estrellas
for _ in range(480):
    x, y = rnd.uniform(0, W), rnd.uniform(0, H * 0.72)
    r = rnd.choice([0.5, 0.7, 0.9, 1.1, 1.4, 1.9])
    add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="#fff" opacity="{rnd.uniform(0.35, 1):.2f}"/>')
for _ in range(10):
    x, y, s = round(rnd.uniform(60, W - 60)), round(rnd.uniform(40, H * 0.55)), rnd.choice([7, 9, 12])
    add(f'<circle cx="{x}" cy="{y}" r="{s * 0.7}" fill="#fff" opacity="0.4" filter="url(#glow)"/>')
    add(f'<path d="M{x},{y-s} Q{x},{y} {x+s},{y} Q{x},{y} {x},{y+s} Q{x},{y} {x-s},{y} Q{x},{y} {x},{y-s}Z" fill="#fff"/>')

# Estrella fugaz
add('<g transform="rotate(22 620 90)"><rect x="380" y="88" width="240" height="3" rx="1.5" fill="url(#trail)"/><circle cx="620" cy="89.5" r="4" fill="#fff"/></g>')


def planet(cx, cy, r, base, extra='', texture='felt'):
    add(f'<g filter="url(#{texture})">')
    add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{base}"/>')
    if extra:
        add(extra)
    add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#sphere)"/>')
    add('</g>')


# Saturno (anillo detrás + planeta + anillo delante)
sx, sy, sr = 330, 240, 72
add(f'<g transform="rotate(-16 {sx} {sy})" filter="url(#felt)">')
add(f'<ellipse cx="{sx}" cy="{sy}" rx="{sr*2.05}" ry="{sr*0.5}" fill="none" stroke="#e8d3a8" stroke-width="16"/>')
add(f'<ellipse cx="{sx}" cy="{sy}" rx="{sr*1.7}" ry="{sr*0.38}" fill="none" stroke="#c9a46b" stroke-width="10"/>')
add('</g>')
planet(sx, sy, sr, '#e9c98f', f'<ellipse cx="{sx}" cy="{sy-18}" rx="{sr}" ry="9" fill="#d4a463" opacity="0.8"/><ellipse cx="{sx}" cy="{sy+16}" rx="{sr}" ry="12" fill="#c58c4c" opacity="0.7"/>')
add(f'<g transform="rotate(-16 {sx} {sy})" filter="url(#felt)"><path d="M{sx - sr*2.05},{sy} A{sr*2.05},{sr*0.5} 0 0 0 {sx + sr*2.05},{sy}" fill="none" stroke="#f3e2bd" stroke-width="16"/></g>')

# La Tierra: océano, continentes y nubes
ex, ey, er = 1010, 200, 96
land = ''.join(
    f'<path d="{blob(ex + dx, ey + dy, rr, 12, 0.4)}" fill="{c}"/>'
    for dx, dy, rr, c in [(-38, -28, 40, '#5fae3e'), (30, 18, 46, '#4f9a34'), (-20, 52, 24, '#6dbb48'), (52, -48, 20, '#5fae3e')]
)
clouds = ''.join(
    f'<path d="{blob(ex + dx, ey + dy, rr, 10, 0.25)}" fill="#ffffff" opacity="0.9"/>'
    for dx, dy, rr in [(-55, 8, 16), (8, -58, 13), (60, 52, 15), (-8, 70, 10)]
)
add('<circle cx="1010" cy="200" r="118" fill="#60a5fa" opacity="0.25" filter="url(#glow)"/>')
planet(ex, ey, er, '#3b82f6', f'<g clip-path="url(#earthClip)">{land}{clouds}</g>')

# Júpiter con bandas
jx, jy, jr = 1560, 300, 120
bands = ''.join(
    f'<ellipse cx="{jx}" cy="{jy + dy}" rx="{jr + 20}" ry="{h}" fill="{c}"/>'
    for dy, h, c in [(-82, 14, '#f6d7a7'), (-48, 12, '#c2622d'), (-12, 18, '#f1c48b'), (24, 11, '#a84f24'), (56, 16, '#e9a866'), (90, 12, '#b35a2a')]
)
spot = f'<ellipse cx="{jx + 40}" cy="{jy + 34}" rx="24" ry="12" fill="#b4441e"/>'
planet(jx, jy, jr, '#e7a462', f'<g clip-path="url(#jupiterClip)">{bands}{spot}</g>')

# Marte pequeño y luna creciente
planet(700, 150, 34, '#d9623b', f'<circle cx="690" cy="140" r="9" fill="#b9472a"/><circle cx="712" cy="162" r="6" fill="#b9472a"/>')
add('<g filter="url(#felt)"><circle cx="1790" cy="110" r="46" fill="#f2ead2" mask="url(#crescent)"/></g>')

# Suelo marciano: colinas al fondo + dunas al frente, con textura gruesa
add(f'<path d="M0,{H*0.7} C240,{H*0.62} 420,{H*0.66} 640,{H*0.64} S1060,{H*0.6} 1280,{H*0.65} S1700,{H*0.61} {W},{H*0.66} L{W},{H} L0,{H}Z" fill="url(#groundBack)" filter="url(#feltCoarse)"/>')
add(f'<path d="M0,{H*0.78} C200,{H*0.72} 380,{H*0.8} 620,{H*0.76} S1000,{H*0.7} 1240,{H*0.77} S1640,{H*0.72} {W},{H*0.77} L{W},{H} L0,{H}Z" fill="url(#ground)" filter="url(#feltCoarse)"/>')

# Cráteres (borde claro + hueco oscuro) y rocas
for cx, cy, rx in [(300, 940, 120), (980, 900, 90), (1500, 980, 140), (1760, 880, 70), (640, 1020, 60)]:
    ry = rx * 0.32
    add(f'<g filter="url(#felt)"><ellipse cx="{cx}" cy="{cy}" rx="{rx * 1.12}" ry="{ry * 1.25}" fill="#f2b077"/>'
        f'<ellipse cx="{cx}" cy="{cy + 4}" rx="{rx}" ry="{ry}" fill="#9a4a20"/>'
        f'<ellipse cx="{cx + rx * 0.08}" cy="{cy + ry * 0.35}" rx="{rx * 0.8}" ry="{ry * 0.55}" fill="#7a3716"/></g>')
for _ in range(16):
    cx, cy, r = rnd.uniform(40, W - 40), rnd.uniform(H * 0.8, H - 20), rnd.uniform(10, 34)
    add(f'<ellipse cx="{cx + 6:.0f}" cy="{cy + r * 0.55:.0f}" rx="{r * 1.1:.0f}" ry="{r * 0.3:.0f}" fill="#5a2a10" opacity="0.4" filter="url(#soft)"/>')
    add(f'<g filter="url(#felt)"><path d="{blob(cx, cy, r, 9, 0.25)}" fill="{rnd.choice(["#8b4a2b", "#a0582f", "#6f3a22"])}"/>'
        f'<path d="{blob(cx - r * 0.25, cy - r * 0.3, r * 0.45, 8, 0.2)}" fill="#ffffff" opacity="0.18"/></g>')

add('</svg>')
dest = Path(__file__).resolve().parent.parent / 'public' / 'images' / 'cosmos-hero.svg'
dest.write_text('\n'.join(out))
print(f'{dest} ({dest.stat().st_size // 1024} KB)')

# La tripulación de Sagrada Baba — guía para generar los personajes

Estilo de referencia: figuras 3D coleccionables tipo "Shabba" — cabeza grande, cuerpo
pequeño, ropa streetwear con texturas reales (punto peludo, cuero, denim), cadenas,
gafas, actitud relajada. Temática: espacio y platillos voladores.

La web ya está lista: **Admin → Ajustes**
- **La tripulación** (hasta 3): aparecen de pie frente al logo peludo gigante, debajo del hero.
- **Personaje del inicio** (1): flota en el hero en lugar del astronauta vectorial.

## Requisitos de las imágenes

- PNG con **fondo transparente** (si la herramienta no lo da: remove.bg, Canva o Photoshop → "quitar fondo").
- **Cuerpo entero**, de frente, pies visibles, sin recortar.
- Los tres con la **misma luz, cámara y tamaño** (generarlos en la misma sesión ayuda).
- Mínimo 1500 px de alto. El admin los optimiza solo.

## Los personajes

### 1. COSMO — el astronauta relajado
Líder de la tripulación. Volvió del espacio y no se quitó el traje del todo.
- Chaleco acolchado tipo traje espacial, blanco hueso, con parches de planetas.
- Suéter de punto peludo morado con estampado de platillos voladores.
- Casco de astronauta bajo el brazo. Gafas envolventes plateadas tipo visor.
- Cadena gruesa con un dije de Saturno. Pantalón cargo gris. Tenis blancos voluminosos.

### 2. NEBU — el alien de la calle
Llegó en el platillo y se quedó por el ambiente.
- Piel verde lima suave, ojos grandes negros, dos antenas cortas.
- Bucket hat negro de felpa. Gafas ovaladas blancas.
- Buzo de fleece peludo naranja con estrellas bordadas. Jeans anchos lavados.
- Sostiene un vape con una nubecita de humo. Cadena plateada.

### 3. LUNA — la piloto del platillo
La que maneja la nave. Estilo impecable.
- Peinado con dos moños (space buns) negros.
- Chaqueta puffer holográfica iridiscente. Top negro. Aretes de luna creciente.
- Gafas tipo escudo con reflejo morado. Pantalón de cuero negro brillante.
- Botas de plataforma blancas. Llavero de platillo volador colgando.

## Prompts (Midjourney / Leonardo / ChatGPT / Ideogram)

Prompt base de estilo (va en los tres, después de la descripción):

```
3D stylized collectible character, big head small body, designer toy figure,
hyper detailed fuzzy knit and fleece textures, streetwear, chunky sneakers,
soft studio lighting, full body, front view, standing, plain light grey-blue background,
octane render, high detail --ar 2:3 --style raw
```

**Cosmo**
```
cool relaxed astronaut guy, off-white padded space-suit vest with planet patches over a
fuzzy purple knit sweater with UFO pattern, astronaut helmet under his arm, silver wraparound
visor sunglasses, thick silver chain with Saturn pendant, grey cargo pants, white chunky sneakers,
+ prompt base
```

**Nebu**
```
friendly street-style alien with soft lime green skin, big glossy black eyes, two short antennae,
black fuzzy bucket hat, white oval sunglasses, fluffy orange fleece sweater with embroidered stars,
baggy washed jeans, holding a small vape with a little cloud of smoke, silver chain,
+ prompt base
```

**Luna**
```
stylish girl spaceship pilot, black hair in two space buns, iridescent holographic puffer jacket,
black top, crescent moon earrings, shield sunglasses with purple reflection, glossy black leather pants,
white platform boots, small UFO keychain,
+ prompt base
```

**Grupal** (si prefieren una sola imagen con los tres, como la referencia):
```
three 3D stylized collectible characters standing side by side: [descripción de Cosmo],
[descripción de Nebu], [descripción de Luna], + prompt base
```

Consejos:
- Generar varias opciones y elegir la que mantenga mejor los detalles; repetir con la
  misma "seed" o la imagen elegida como referencia para que los tres combinen.
- Si un ilustrador 3D los hace: pedir el modelo además de los renders, sirve para
  animaciones, stickers y merch.
- Revisar los términos de uso de la herramienta de IA para uso comercial.

## Logo peludo

Ya está implementado en la web (`frontend/src/components/brand/Wordmark.jsx`): letras de la
fuente Chewy convertidas en trazos (`scripts/build-logo-paths.mjs`) con efecto de pelo, volumen
y fibras generado por filtros SVG. Color por defecto naranja `#ff8a1c`; se cambia con la prop `color`.
Para redes o impresión en alta calidad, conviene que un diseñador lo rehaga en 3D con esa misma forma.

# Rediseño Sagrada Baba — análisis, plan y estructura

Referente de estilo: sluggers.com / shop.sluggers.com (octubre 2026).
Se toma la **estructura y el lenguaje visual**; marca, fotos, textos y catálogo son de Sagrada Baba.

## 1. Análisis del referente

| Elemento del referente | Qué aporta | Decisión para Sagrada Baba |
|---|---|---|
| Barra superior de promoción ("compra 3 por…") | Empuja ofertas sin ocupar el hero | **Sí** — texto editable desde el admin |
| Menú por categorías + submenú | Se llega al producto en 1 clic | **Sí** — categorías administrables (tabla propia) |
| Hero en carrusel con lanzamientos y campañas | Lo nuevo siempre arriba | **Sí** — banners administrables, reemplaza la escena 3D |
| "Our Stars" (productos estrella) | Vitrina curada | **Sí** — "Destacados", producto marcado desde el admin |
| Tarjetas de categoría con texto + botón | Explica cada línea | **Sí** — imagen + descripción de la categoría |
| Tarjeta de producto: foto limpia, categoría, nombre, badge, precio normal/oferta | Escaneo rápido | **Sí** — + marca, % de descuento, agotado |
| Ficha de producto con galería y variantes | Confianza al comprar | **Galería sí**; variantes (tamaño/sabor) en fase 2 |
| Bundles / packs con precio tachado | Ticket promedio más alto | **Precio tachado sí** (`compareAtPrice`); packs = producto normal |
| Colecciones / coleccionables / collabs | Marca aspiracional | Fase 2 (sección "Drops") |
| Programa de lealtad MVP | Recompra | Fase 3 |
| Newsletter en footer | Lista propia de clientes | **Sí** — suscriptores visibles en el admin |
| Footer con categorías, info, legal, redes | Navegación secundaria + cumplimiento | **Sí** — aviso +18 y redes editables |
| Age gate al entrar | Cumplimiento | Ya existe (+18, Ley 2354 de 2024) |
| Tienda externa (Shopify) | — | No aplica: tienda propia con cierre por WhatsApp |

Estilo visual: deportivo, tipografía condensada muy grande en mayúsculas, alto contraste,
fotos de producto sobre fondo limpio, botones gruesos, badges tipo sticker.
Se aplica con la paleta propia (void / ritual / glow / brasa / resina).

## 2. Plan por fases

### Fase 1 — ✅ implementada (octubre 2026)
**Datos (migración)**
- `Category`: slug, nombre, descripción, imagen, orden, activa → reemplaza la lista fija en código.
- `Product`: + `brand`, `compareAtPrice` (precio antes de oferta), `featured`.
- `ProductImage`: galería ordenada por producto (la portada sigue en `Product.image`).
- `Banner`: carrusel del inicio (título, subtítulo, imagen, botón, orden, activo).
- `Setting`: configuración editable (anuncio superior, WhatsApp, redes, costo de domicilio).
- `Subscriber`: correos del newsletter.

**Subida de imágenes**
- Endpoint de subida para admin: valida tipo/tamaño, convierte a WebP optimizado (máx. 1600 px).
- Almacenamiento intercambiable por variable de entorno:
  `local` (desarrollo, carpeta `uploads/`) o `s3` (producción: Cloudflare R2, Supabase Storage, AWS S3…).

**Admin**
- Pestañas nuevas: Categorías, Banners, Ajustes (incluye suscriptores).
- Producto: subir portada y galería, marca, precio de oferta, destacado, categoría desde la base.

**Tienda**
- Barra de anuncio, header con categorías, carrusel, destacados, tarjetas de categoría,
  filas por categoría, beneficios (pago contra entrega, discreción, entrega), newsletter, footer.
- Página de categoría con orden (relevancia, precio, nuevos) y filtro por marca.
- Ficha con galería, precio tachado / % de descuento, relacionados.
- Página de información (pagos, horarios, entregas) con el contenido del sitio anterior.

### Fase 2
Variantes (sabor/tamaño con stock propio), sección Drops/colecciones, cupones, reseñas.

### Fase 3
Lealtad por puntos, notificaciones (correo/WhatsApp API) al cambiar estado del pedido.

## 3. Estructura

```
backend/src/
├── lib/storage/            index.js (elige driver) · local.js · s3.js
├── middleware/upload.js    multer en memoria + límites
└── modules/
    ├── uploads/            POST /api/uploads (admin) → { url }
    ├── categories/         CRUD categorías
    ├── banners/            CRUD banners
    ├── settings/           GET público / PUT admin
    └── subscribers/        POST público / GET admin

frontend/src/
├── components/layout/      AnnouncementBar · Header · Footer · PageLayout
├── features/
│   ├── home/               HeroCarousel · FeaturedProducts · CategoryShowcase · Benefits · Newsletter
│   ├── catalog/            CategoryPage · ProductCard · ProductGallery · RelatedProducts
│   ├── store/              useStore (categorías + ajustes cargados una vez)
│   └── admin/              Categorías · Banners · Ajustes · ImageUploader
```

## 4. Configuración nueva para producción

| Variable | Valor |
|---|---|
| `STORAGE_DRIVER` | `s3` |
| `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | credenciales del bucket |
| `S3_PUBLIC_URL` | URL pública del bucket (ej. dominio de R2) |

En desarrollo no hace falta nada: las imágenes se guardan en `backend/uploads/`.

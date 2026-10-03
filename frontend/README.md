# Frontend — Sagrada Baba

React 19 + Vite + Tailwind v4. Consume el API de `../backend`.

```bash
npm install
npm run dev      # http://localhost:5173 (requiere backend en :4000)
npm run build    # genera dist/
npm run lint
```

## Estructura

```
src/
├── App.jsx                 rutas (todas las páginas secundarias con React.lazy)
├── lib/                    api (axios), formato, config WhatsApp, useAsync
├── components/
│   ├── layout/             Header (anuncio + menú de categorías), Footer, PageLayout, AgeGate, WhatsAppButton
│   └── ui/                 Button, TextField, Modal, StatusMessage
└── features/
    ├── store/              ajustes + categorías globales (zustand) y API de tienda/uploads
    ├── home/               HeroCarousel, Benefits, CategoryShowcase, Newsletter
    ├── catalog/            catálogo, CategoryPage, ficha con galería, tarjetas, precios/ofertas
    ├── cart/               carrito persistente y drawer
    ├── orders/             checkout, confirmación, seguimiento, mis pedidos
    ├── info/               pagos, horarios y entregas
    ├── auth/               login, registro, sesión, RequireAuth
    └── admin/              resumen, pedidos, productos, categorías, banners, ajustes, ImageUploader
```

Cada feature agrupa sus páginas, componentes y llamadas al API. Para agregar algo
nuevo (ej. cupones) crea `features/coupons/` con la misma forma.

## Variables

Ver `.env.example`. En producción define `VITE_API_URL`.
Imágenes: se suben desde el admin (el API las guarda en `backend/uploads/` o en el bucket S3).
Las fotos originales del catálogo siguen en `public/images/`.

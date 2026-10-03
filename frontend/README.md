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
├── App.jsx                 rutas (páginas secundarias con React.lazy)
├── main.jsx                arranque + fuentes
├── lib/                    api (axios), formato, useAsync
├── components/
│   ├── layout/             Navbar
│   └── ui/                 Button, TextField, StatusMessage, LazyMount
└── features/
    ├── home/               Hero + escena 3D (three.js, carga diferida)
    ├── catalog/            catálogo, tarjeta, detalle, API de productos
    ├── auth/               login, registro, store (zustand), RequireAdmin
    └── admin/              panel de productos (crear/editar/eliminar)
```

Cada feature agrupa sus páginas, componentes y llamadas al API. Para agregar
algo nuevo (ej. carrito) crea `features/cart/` con la misma forma.

## Variables

Ver `.env.example`. En producción define `VITE_API_URL`.
Imágenes de productos: `public/images/` (el campo `image` del producto es el nombre del archivo).

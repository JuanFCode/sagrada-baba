# Sagrada Baba

Tienda web: catálogo, carrito, pedidos (con cierre por WhatsApp) y panel de administración
para productos, categorías, banners, pedidos y ajustes. Plan y estructura: [`docs/PLAN-REDISENO.md`](docs/PLAN-REDISENO.md).

| Carpeta     | Qué es                                                        |
|-------------|---------------------------------------------------------------|
| `backend/`  | API REST — Node 20+, Express 5, Prisma 7, PostgreSQL, JWT     |
| `frontend/` | Sitio web — React 19, Vite, Tailwind v4                       |
| `docs/`     | Despliegue y operación                                         |
| `legacy/`   | Versión anterior en HTML/JS (la que sigue publicada en Netlify) |

## Arrancar en local

Requisitos: Node.js 20.6 o superior.

```bash
# 1. Backend (terminal 1)
cd backend
npm install
cp .env.example .env        # completar JWT_SECRET (ver comentario en el archivo)
npm run db:dev              # Postgres local en segundo plano; copia las URLs TCP
                            # que imprime (base y shadow) a DATABASE_URL / SHADOW_DATABASE_URL
npm run setup               # aplica migraciones + carga los 20 productos
npm run admin:create        # crea tu usuario administrador
npm run dev                 # http://localhost:4000

# 2. Frontend (terminal 2)
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

- Tienda: <http://localhost:5173>
- Panel admin: <http://localhost:5173/admin> (entrar con el usuario admin)
- Tests del backend: `cd backend && npm test`

## Flujo de compra

1. Cliente agrega productos al carrito (se guarda en su navegador, no necesita cuenta).
2. En `/checkout` deja datos de entrega y forma de pago, y confirma ser mayor de 18.
3. El servidor recalcula precios, valida y descuenta stock, y crea el pedido (`#1001`, `#1002`…).
4. La confirmación abre WhatsApp con el resumen para coordinar domicilio y pago.
5. El admin gestiona el pedido en `/admin/pedidos`: Pendiente → Confirmado → En camino → Entregado
   (o Cancelado, que devuelve el stock). El cliente lo consulta en `/seguimiento` con número + celular.

## API

| Método | Ruta                          | Acceso   | Descripción                                    |
|--------|-------------------------------|----------|------------------------------------------------|
| GET    | `/api/health`                 | público  | Estado del servicio                            |
| GET    | `/api/products`               | público  | Lista activos (`?category=&brand=&featured=&sort=`; admin: `?includeInactive=true`) |
| GET    | `/api/products/:slug`         | público  | Un producto                                    |
| POST   | `/api/products`               | admin    | Crear                                          |
| PUT    | `/api/products/:slug`         | admin    | Editar (parcial: `stock`, `active`, `featured`, `brand`, `compareAtPrice`, `images[]`) |
| DELETE | `/api/products/:slug`         | admin    | Eliminar (409 si tiene pedidos: desactivarlo)  |
| GET    | `/api/categories`             | público  | Categorías activas (admin: `?includeInactive=true`) |
| POST/PUT/DELETE | `/api/categories[/:slug]` | admin | Gestionar categorías (no se borra si tiene productos) |
| GET    | `/api/banners`                | público  | Carrusel del inicio                            |
| POST/PUT/DELETE | `/api/banners[/:id]` | admin    | Gestionar banners                              |
| GET    | `/api/settings`               | público  | Anuncio, WhatsApp, redes, domicilio            |
| PUT    | `/api/settings`               | admin    | Editar ajustes (parcial)                       |
| POST   | `/api/subscribers`            | público  | Suscribirse al newsletter                      |
| GET    | `/api/subscribers`            | admin    | Lista de suscriptores                          |
| POST   | `/api/uploads`                | admin    | Subir imagen (`multipart`, campo `file`) → `{ url }` WebP |
| POST   | `/api/orders`                 | público  | Crear pedido (con sesión queda ligado al usuario) |
| GET    | `/api/orders/track/:number`   | público  | Seguimiento, requiere `?phone=`                |
| GET    | `/api/orders/mine`            | usuario  | Pedidos del usuario                            |
| GET    | `/api/orders`                 | admin    | Lista (`?status=&q=&page=&pageSize=`)          |
| GET    | `/api/orders/stats`           | admin    | Ventas, pedidos por estado, top y stock bajo   |
| GET    | `/api/orders/:id`             | admin    | Un pedido                                      |
| PATCH  | `/api/orders/:id/status`      | admin    | Cambiar estado `{ status }`                    |
| POST   | `/api/auth/register`          | público  | Crear cuenta → `{ token, user }`               |
| POST   | `/api/auth/login`             | público  | Iniciar sesión → `{ token, user }`             |
| GET    | `/api/auth/me`                | usuario  | Usuario actual                                 |
| PATCH  | `/api/auth/me`                | usuario  | Actualizar `name` / `phone`                    |

Autenticación: header `Authorization: Bearer <token>`.
Errores: siempre `{ "error": "mensaje" }` con el código HTTP correspondiente.
Login, registro y creación de pedidos tienen límite de intentos por IP (429).

## Entornos

- `backend/.env` → base **local**. Úsalo para desarrollar.
- `backend/.env.production` → base **real** (Neon). Solo la usan los comandos `:prod`
  (ej. `npm run admin:create:prod`). Ninguno de los dos archivos se sube a git.

Ver [`docs/DEPLOY.md`](docs/DEPLOY.md) para publicar.

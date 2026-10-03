# Despliegue

Arquitectura en producción:

| Pieza         | Servicio | Plan   | Estado actual                                   |
|---------------|----------|--------|-------------------------------------------------|
| Base de datos | Neon     | gratis | URL en `backend/.env.production`                |
| API           | Render   | gratis | `https://sagrada-baba-api.onrender.com` (código anterior) |
| Sitio         | Netlify  | gratis | `legacy/publicar/` (subida manual)              |

## Credenciales y configuración

Todo lo sensible vive en variables de entorno, nunca en el código:

| Variable              | Dónde                   | Qué es                                          |
|-----------------------|-------------------------|-------------------------------------------------|
| `DATABASE_URL`        | Render + `.env.production` | Conexión a Neon. Agregar `sslmode=verify-full` |
| `JWT_SECRET`          | Render (autogenerado)   | Firma de sesiones. Cambiarlo cierra todas las sesiones |
| `CORS_ORIGIN`         | Render                  | Dominio del sitio, ej. `https://sagradababa.netlify.app` |
| `SHIPPING_FEE`        | Render                  | Costo fijo de domicilio en pesos (0 = a convenir) |
| `TZ`                  | Render                  | `America/Bogota` (para "pedidos de hoy")        |
| `VITE_API_URL`        | Netlify                 | `https://<api>/api`                             |
| `VITE_WHATSAPP_NUMBER`| Netlify                 | Número del negocio con indicativo, ej. `573147704404` |

Para cambiar de cuenta/proveedor (otra base, otro Render, otro dominio) solo se
actualizan estas variables; no hay que tocar código.

## Paso 1 — Preparar la base de producción (una sola vez)

La base de Neon se creó con `prisma db push`, sin historial de migraciones.
Hay que marcarla como que ya tiene la migración inicial antes del primer deploy:

```bash
cd backend
npm run db:status:prod      # debe listar 0_init y 2026..._cart_and_orders como pendientes
npm run db:baseline:prod    # marca 0_init como aplicada (no cambia datos)
npm run db:migrate:prod     # aplica cart_and_orders: tablas de pedidos, stock, etc.
```

> Seguro con los datos actuales (verificado 2026-10-03: 0 pedidos, 1 usuario, 21 productos).
> Los productos existentes quedan con `stock = null` (sin control) y `active = true`.
> Haz un **backup** desde el panel de Neon antes (Branches → Create branch).

Si te saltas este paso, el deploy en Render falla en `migrate deploy` (sin tocar datos).

## Paso 2 — Backend (Render)

`render.yaml` (raíz del repo) define el servicio con `rootDir: backend`.

1. Subir este repositorio a GitHub (privado).
2. En Render: **New → Blueprint** → elegir el repo.
3. Pegar `DATABASE_URL` de Neon cuando la pida. `JWT_SECRET` se genera solo.
4. Cada push a `main` redespliega: `migrate deploy` + seed (ambos idempotentes).

> El servicio actual de Render apunta a otro repo. Crea el Blueprint nuevo, verifica
> `/api/health`, y luego borra el servicio anterior. Un `JWT_SECRET` nuevo obliga a
> volver a iniciar sesión.

Para que no se duerma: monitor en UptimeRobot a `/api/health` cada 10 min.

## Paso 3 — Frontend React (Netlify)

1. Netlify → **Add new site → Import from Git** → este repo.
2. Base directory: `frontend` · Build command: `npm run build` · Publish: `frontend/dist`
3. Variables: `VITE_API_URL` y `VITE_WHATSAPP_NUMBER` (ver tabla).
4. `frontend/public/_redirects` ya hace que `/admin`, `/checkout`, etc. funcionen al recargar.
5. En Render, cambia `CORS_ORIGIN` al dominio final de Netlify.

Cuando esté verificado, el panel pasa a ser `/admin` del sitio nuevo y `legacy/` puede retirarse.

## Administrador en producción

```bash
cd backend
npm run admin:create:prod
```

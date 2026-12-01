# Despliegue

Arquitectura en producción:

| Pieza         | Servicio | Plan   | Estado actual                                   |
|---------------|----------|--------|-------------------------------------------------|
| Base de datos | Neon     | gratis | Proyecto `sagrada-baba`, todas las migraciones aplicadas (2026-11-30) |
| API           | Render   | gratis | `https://sagrada-baba-api-v2.onrender.com` (este repo, autodeploy en `main`) |
| Sitio         | Netlify  | gratis | `https://sagradababa.netlify.app` (`frontend/dist`, subida manual con Netlify Drop) |

> Migración hecha el 2026-11-30: Neon ya tiene el historial de Prisma (los pasos 1 y 2
> de abajo ya están hechos). El servicio `sagrada-baba-api` (repo anterior) queda
> obsoleto: no redesplegarlo (su build usa `prisma db push` con el esquema viejo) y borrarlo.
> Como el servicio v2 se creó sin Blueprint, su build hace `cd backend && …` en vez de `rootDir`.

## Credenciales y configuración

Todo lo sensible vive en variables de entorno, nunca en el código:

| Variable              | Dónde                   | Qué es                                          |
|-----------------------|-------------------------|-------------------------------------------------|
| `DATABASE_URL`        | Render + `.env.production` | Conexión a Neon. Agregar `sslmode=verify-full` |
| `JWT_SECRET`          | Render (autogenerado)   | Firma de sesiones. Cambiarlo cierra todas las sesiones |
| `CORS_ORIGIN`         | Render                  | Dominio del sitio, ej. `https://sagradababa.netlify.app` |
| `PUBLIC_URL`          | Render                  | URL pública del API |
| `STORAGE_DRIVER`      | Render                  | `s3` en producción (el disco de Render se borra en cada deploy) |
| `S3_*`                | Render                  | Bucket para las fotos que se suben desde el admin (ver abajo) |
| `TZ`                  | Render                  | `America/Bogota` (para "pedidos de hoy")        |
| `VITE_API_URL`        | Netlify                 | `https://<api>/api`                             |
| `VITE_WHATSAPP_NUMBER`| Netlify                 | Respaldo si el API no responde. El número real se edita en Admin → Ajustes |

Anuncio superior, WhatsApp, redes sociales y costo de domicilio **se editan desde el admin**
(Admin → Ajustes), no con variables de entorno.

Para cambiar de cuenta/proveedor (otra base, otro Render, otro dominio) solo se
actualizan estas variables; no hay que tocar código.

## Paso 1 — Preparar la base de producción (una sola vez)

La base de Neon se creó con `prisma db push`, sin historial de migraciones.
Hay que marcarla como que ya tiene la migración inicial antes del primer deploy:

```bash
cd backend
npm run db:status:prod      # debe listar 0_init, cart_and_orders y storefront como pendientes
npm run db:baseline:prod    # marca 0_init como aplicada (no cambia datos)
npm run db:migrate:prod     # aplica pedidos/stock y tienda (categorías, galería, banners, ajustes)
```

> Seguro con los datos actuales (verificado 2026-10-03: 0 pedidos, 1 usuario, 21 productos).
> Los productos existentes quedan con `stock = null` (sin control) y `active = true`.
> La migración `storefront` crea las 4 categorías actuales (verificado: vape-nic, vape-thc,
> dest-nic, dest-thc) antes de enlazarlas, así que ningún producto queda huérfano.
> Haz un **backup** desde el panel de Neon antes (Branches → Create branch).

Si te saltas este paso, el deploy en Render falla en `migrate deploy` (sin tocar datos).

## Paso 1.5 — Bucket para imágenes

Las fotos que se suben desde el admin necesitan un almacenamiento permanente.
Cualquier proveedor compatible con S3 sirve. Opción gratis recomendada: **Cloudflare R2**
(10 GB gratis, sin costo de descarga).

1. Cloudflare → R2 → Create bucket `sagrada-baba`.
2. Settings → Public access → activar dominio público `r2.dev` (o conectar uno propio). Esa URL es `S3_PUBLIC_URL`.
3. R2 → Manage API tokens → Create token (Object Read & Write sobre el bucket).
   Copiar Access Key ID, Secret y el endpoint `https://<cuenta>.r2.cloudflarestorage.com` (`S3_ENDPOINT`).
4. Pegar esas variables en Render.

Alternativa sin tarjeta: **Supabase Storage** (1 GB gratis):

1. supabase.com → New project (cualquier nombre; la base de Supabase no se usa).
2. Storage → New bucket `sagrada-baba` → marcar **Public bucket**.
3. Project Settings → Storage → **S3 Connection**: copiar `Endpoint` y `Region`;
   en **S3 Access Keys** → New access key: copiar Access key ID y Secret.
4. En Render:

   | Variable | Valor |
   |---|---|
   | `S3_ENDPOINT` | `https://<ref>.supabase.co/storage/v1/s3` |
   | `S3_REGION` | la región del proyecto, ej. `us-east-1` |
   | `S3_BUCKET` | `sagrada-baba` |
   | `S3_ACCESS_KEY_ID` / `S3_SECRET_ACCESS_KEY` | las del paso 3 |
   | `S3_PUBLIC_URL` | `https://<ref>.supabase.co/storage/v1/object/public/sagrada-baba` |

## Paso 2 — Backend (Render)

`render.yaml` (raíz del repo) define el servicio con `rootDir: backend`.

1. Subir este repositorio a GitHub (privado).
2. En Render: **New → Blueprint** → elegir el repo.
3. Pegar `DATABASE_URL` de Neon cuando la pida. `JWT_SECRET` se genera solo.
4. Cada push a `main` redespliega: `migrate deploy` + seed (ambos idempotentes).

> El servicio actual de Render apunta a otro repo. Crea el Blueprint nuevo, verifica
> `/api/health`, y luego borra el servicio anterior. Un `JWT_SECRET` nuevo obliga a
> volver a iniciar sesión.

Para que no se duerma: `.github/workflows/keep-alive.yml` hace ping a `/api/health`
cada 5 min desde GitHub Actions (gratis en repo público). Respaldo opcional: monitor en
UptimeRobot a `/api/health` cada 5 min. Un solo servicio 24/7 usa ~744 de las 750 horas
gratis al mes de Render: no dejar otros servicios gratis despiertos en el mismo workspace.
Sin cortes garantizados: plan Starter de Render (no se apaga).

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

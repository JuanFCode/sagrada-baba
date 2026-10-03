# Despliegue

Arquitectura actual en producción:

| Pieza        | Servicio | Plan   | Fuente                                  |
|--------------|----------|--------|-----------------------------------------|
| Base de datos| Neon     | gratis | URL en `backend/.env.production`        |
| API          | Render   | gratis | `https://sagrada-baba-api.onrender.com` |
| Sitio        | Netlify  | gratis | hoy: `legacy/publicar/` (subida manual) |

## Backend (Render)

`render.yaml` (raíz del repo) define el servicio con `rootDir: backend`.

1. Subir este repositorio a GitHub (privado).
2. En Render: **New → Blueprint** → elegir el repo.
3. Pegar `DATABASE_URL` de Neon cuando la pida. `JWT_SECRET` se genera solo.
4. Cada push a `main` redespliega. El build ejecuta `prisma db push` y el seed
   (seguro: el seed no modifica productos existentes).

> Si el servicio actual de Render apunta a otro repo, hay que reconectarlo a este
> o crear el Blueprint nuevo y borrar el anterior. **Ojo:** un `JWT_SECRET` nuevo
> invalida las sesiones abiertas (solo hay que volver a iniciar sesión).

Para que no se duerma: monitor en UptimeRobot a `/api/health` cada 10 min.

## Frontend React (Netlify)

1. Netlify → **Add new site → Import from Git** → este repo.
2. Base directory: `frontend` · Build command: `npm run build` · Publish: `frontend/dist`
3. Variable de entorno: `VITE_API_URL=https://sagrada-baba-api.onrender.com/api`
4. `frontend/public/_redirects` ya está configurado para que las rutas de React
   (`/admin`, `/producto/...`) funcionen al recargar.

Cuando esté verificado, el panel pasa a ser `/admin` del sitio nuevo y
`legacy/` puede retirarse.

## Administrador en producción

```bash
cd backend
npm run admin:create:prod
```

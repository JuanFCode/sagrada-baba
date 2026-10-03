# Sagrada Baba

Catálogo web con panel de administración.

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
npm run db:dev              # Postgres local (queda corriendo en segundo plano)
npm run setup               # crea tablas + carga los 20 productos
npm run admin:create        # crea tu usuario administrador
npm run dev                 # http://localhost:4000

# 2. Frontend (terminal 2)
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

- Catálogo: <http://localhost:5173>
- Panel admin: <http://localhost:5173/admin> (entrar con el usuario admin)

## API

| Método | Ruta                   | Acceso  | Descripción                         |
|--------|------------------------|---------|-------------------------------------|
| GET    | `/api/health`          | público | Estado del servicio                 |
| GET    | `/api/products`        | público | Lista (`?category=vape-nic` filtra) |
| GET    | `/api/products/:slug`  | público | Un producto                         |
| POST   | `/api/products`        | admin   | Crear                               |
| PUT    | `/api/products/:slug`  | admin   | Editar (campos parciales)           |
| DELETE | `/api/products/:slug`  | admin   | Eliminar                            |
| POST   | `/api/auth/register`   | público | Crear cuenta → `{ token, user }`    |
| POST   | `/api/auth/login`      | público | Iniciar sesión → `{ token, user }`  |
| GET    | `/api/auth/me`         | usuario | Usuario actual                      |

Autenticación: header `Authorization: Bearer <token>`.
Errores: siempre `{ "error": "mensaje" }` con el código HTTP correspondiente.

## Entornos

- `backend/.env` → base **local**. Úsalo para desarrollar.
- `backend/.env.production` → base **real** (Neon). Solo la usan los comandos `:prod`
  (ej. `npm run admin:create:prod`). Ninguno de los dos archivos se sube a git.

Ver [`docs/DEPLOY.md`](docs/DEPLOY.md) para publicar.

# Backend — Sagrada Baba API

Express 5 + Prisma 7 (PostgreSQL) + JWT + zod.

## Estructura

```
src/
├── server.js            arranque y apagado limpio
├── app.js               middlewares globales y montaje de rutas
├── config/env.js        variables de entorno validadas (falla rápido si falta algo)
├── lib/                 prisma, HttpError, slugify
├── middleware/          auth (requireAuth/requireAdmin), validateBody, errorHandler
└── modules/
    ├── auth/            routes → controller → service (+ schemas zod)
    ├── products/        routes → controller → service (+ schemas zod)
    └── orders/          pedidos, seguimiento, estados y estadísticas
prisma/
├── schema.prisma
├── migrations/          historial de cambios de la base (no editar las ya aplicadas)
├── seed.js              idempotente: solo crea productos que falten
└── data/products.js     catálogo inicial
scripts/                 herramientas de consola (admin, precios, productos)
test/                    tests de integración (node:test + supertest)
```

Capas: **routes** declaran URL + middlewares, **controller** traduce HTTP ↔ servicio,
**service** tiene la lógica y habla con Prisma. Para un módulo nuevo (ej. `coupons`)
copia la forma de `modules/products/` y móntalo en `app.js`.

## Comandos

| Comando                     | Qué hace                                      |
|-----------------------------|-----------------------------------------------|
| `npm run dev`               | Servidor con recarga automática               |
| `npm run db:dev`            | Postgres local (Prisma Dev, segundo plano)    |
| `npm run setup`             | Aplica migraciones + seed                     |
| `npm test`                  | Tests de integración (usan la base local)     |
| `npm run db:studio`         | Explorador visual de la base                  |
| `npm run admin:create`      | Crea/promueve un administrador                |
| `npm run product:add`       | Asistente para agregar un producto            |
| `npm run price`             | Lista precios; `npm run price -- vn1 15000` cambia uno |

Agrega `:prod` (ej. `npm run price:prod`) para operar sobre la base real usando `.env.production`.

## Cambiar la base de datos

1. Edita `prisma/schema.prisma`.
2. Genera la migración (en una terminal interactiva):
   `npx prisma migrate dev --name descripcion_del_cambio`
3. Revisa el SQL generado en `prisma/migrations/` y haz commit.
4. En producción se aplica sola en el próximo deploy (`prisma migrate deploy`).

Reglas del dominio que viven en el servidor (no en el frontend):
precios y totales de pedidos, descuento/devolución de stock y transiciones de estado
(`TRANSITIONS` en `modules/orders/orders.service.js`).

# Publicar el backend GRATIS (Render + Neon)

Objetivo: que el backend viva en internet y TODOS los visitantes del catálogo
(Netlify) vean los productos de la base de datos, no solo tú.

Plan verificado (julio 2026), gratis y sin tarjeta:

- **Neon** → guarda la base de datos (Postgres, permanente).
- **Render** → corre el API Express (se duerme tras 15 min sin visitas y tarda ~1 min en despertar; abajo hay truco para evitarlo).

> ⚠️ Por qué no SQLite en Render: el disco del plan gratis se borra en cada
> reinicio. La base de datos DEBE estar en Neon. SQLite se queda para trabajar
> local sin internet.

## Paso 1 — Crear la base de datos en Neon (5 min)

1. Entra a <https://neon.com> → **Sign up** (con tu cuenta de Google es lo más fácil).
2. Crea un proyecto, nómbralo `sagrada-baba`.
3. Busca el botón **Connect / Connection string** y copia la URL completa.
   Se ve así: `postgresql://usuario:contraseña@ep-xxxx.aws.neon.tech/neondb?sslmode=require`

**➡️ Pega esa URL en el chat conmigo y yo ajusto el backend a Postgres**
(son 3 archivos: schema, adaptador y .env — lo dejo listo y probado).

## Paso 2 — Subir el backend a GitHub (10 min)

Render necesita leer tu código desde GitHub.

1. Crea cuenta en <https://github.com> → botón **New repository** → nombre `sagrada-baba-backend` → elige **Private** (Render podrá leerlo igual porque entrarás a Render con tu cuenta de GitHub) → **Create repository**.
2. Clic en **uploading an existing file**.
3. Arrastra TODO el contenido de la carpeta `backend` **EXCEPTO**:
   - ❌ `node_modules` (miles de archivos, jamás se sube)
   - ❌ `.env` (contiene tus claves)
   - ❌ `prisma/dev.db` (tu base local)
4. Botón verde **Commit changes**.

## Paso 3 — Crear el servicio en Render (10 min)

1. Entra a <https://render.com> → **Sign up** → "Sign in with GitHub".
2. **New → Blueprint** → conecta el repositorio `sagrada-baba-backend`.
   (El archivo `render.yaml` que ya está en la carpeta configura todo solo.)
3. Cuando pida `DATABASE_URL`, pega la URL de Neon del Paso 1.
4. **Apply / Deploy** y espera a que diga "Live" (5-10 min la primera vez).
5. Copia la dirección que te da, tipo: `https://sagrada-baba-api.onrender.com`
   Prueba en el navegador: `https://sagrada-baba-api.onrender.com/api/health`

## Paso 4 — Conectar el catálogo (2 min)

1. En `publicar/api-connect.js` cambia UNA línea (o pégame la URL y lo hago yo):

```js
const SAGRADA_API_URL = window.SAGRADA_API_URL || 'https://sagrada-baba-api.onrender.com';
```

2. Vuelve a subir la carpeta `publicar` a Netlify (<https://app.netlify.com/drop>).

## Paso 5 (opcional) — Que nunca se duerma

Render gratis duerme el backend tras 15 min sin visitas (el primer visitante
vería el catálogo de respaldo mientras despierta). Solución gratis:

1. Cuenta en <https://uptimerobot.com> (gratis).
2. **Add Monitor** → tipo HTTP → URL: `https://tu-api.onrender.com/api/health` → cada 10 minutos.

Las 750 horas gratis de Render al mes alcanzan para tenerlo despierto 24/7.

## Después de publicar

- `CAMBIAR-PRECIO.bat` y `AGREGAR-PRODUCTO.bat` seguirán funcionando igual,
  pero editarán la base de Neon (la que ven tus clientes). Cambio visible al instante.
- Las fotos nuevas sí requieren re-subir `publicar` a Netlify.

## Resumen de cuentas a crear

| Servicio | Para qué | Costo |
|----------|----------|-------|
| Neon | Base de datos | $0 |
| GitHub | Guardar el código | $0 |
| Render | Correr el API | $0 |
| UptimeRobot | Mantenerlo despierto (opcional) | $0 |

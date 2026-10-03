# Cómo conectar el catálogo con el backend

## Qué se arregló (julio 2026)

1. **El frontend no llamaba al backend.** Se creó `publicar/api-connect.js`: pide los productos a la API y repinta el catálogo. Si el backend está apagado, la página sigue funcionando con `products-data.js` (respaldo automático).
2. **El backend no tenía base de datos real.** Ahora usa Postgres en Neon (nube, plan gratis). La URL de conexión está en `backend/.env`.
3. **CORS bloqueaba las peticiones.** Ahora acepta cualquier origen.

## Cómo arrancarlo (2 pasos)

1. Entra a la carpeta `backend` y haz **doble clic en `INICIAR-BACKEND.bat`**.
   La primera vez tarda un poco (instala dependencias, crea la base de datos y carga los 20 productos). Deja esa ventana abierta.
2. Abre `publicar/index.html` en el navegador.

## Cómo saber que SÍ está conectado

- En el navegador presiona **F12 → pestaña Console**. Debe decir:
  `[Sagrada Baba] ✅ Conectado al backend: 20 productos cargados...`
- También puedes abrir <http://localhost:4000/api/products> y ver los productos en formato JSON.
- Prueba real: cambia el precio de un producto en la base de datos y recarga la página; el catálogo mostrará el precio nuevo sin tocar `products-data.js`.

## Backend publicado (julio 2026)

El backend ya está publicado en Render y el catálogo apunta a él:
`https://sagrada-baba-api.onrender.com`. Todos los visitantes de Netlify ven
los datos de la base de Neon. Ver `GUIA-PUBLICAR-BACKEND.md` para los detalles.

## Endpoints disponibles

| Método | Ruta                  | Qué hace                          |
|--------|-----------------------|-----------------------------------|
| GET    | /api/health           | Verifica que el API está viva     |
| GET    | /api/products         | Lista todos los productos         |
| GET    | /api/products/:slug   | Un producto (ej: /api/products/vn1) |
| POST   | /api/auth/register    | Crear cuenta                      |
| POST   | /api/auth/login       | Iniciar sesión                    |
| GET    | /api/auth/me          | Datos del usuario logueado        |

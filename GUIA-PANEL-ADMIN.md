# Panel Admin — cómo activarlo y usarlo

El panel vive en: **https://sagradababa.netlify.app/admin.html**
(entra con tu correo y contraseña de administrador; funciona también desde el celular)

## Activarlo (3 pasos, en este orden)

### 1. Crea tu usuario administrador (1 min)

Doble clic en `backend/CREAR-ADMIN.bat` → escribe tu correo y una contraseña
(mínimo 8 caracteres). Se guarda directo en la base de datos de Neon.

### 2. Actualiza el backend en GitHub (2 min)

El backend nuevo tiene los endpoints del panel (crear/editar/eliminar).

1. Entra a tu repositorio `sagrada-baba-backend` en GitHub.
2. **Add file → Upload files**.
3. Arrastra la carpeta `src` completa (desde `D:\Desktop\code-sagrada\backend`).
4. **Commit changes**. Render se actualiza solo (~5 min). En Render verás el
   deploy nuevo; espera a que diga **Live**.

### 3. Re-publica el catálogo en Netlify (1 min)

Arrastra la carpeta `publicar` a tu proyecto de Netlify (como la última vez).
Eso sube el nuevo `admin.html`.

## Cómo se usa

- **Agregar**: botón "+ Agregar producto" → llenas el formulario → Guardar.
- **Editar**: botón "Editar" en cualquier producto (precio, nombre, descripción, etc.).
- **Eliminar**: botón "Eliminar" (pide confirmación).
- Los cambios los ven tus clientes **al instante** (recargando la página del catálogo).

### Las fotos

En el campo "Imagen" puedes poner:

- El nombre de un archivo que ya esté en la carpeta `publicar`
  (ej: `product-geek-bar.jpeg`). Para fotos nuevas: copia el .jpeg a
  `publicar` y vuelve a arrastrar la carpeta a Netlify.
- O una URL completa de internet (ej: `https://i.imgur.com/xxxx.jpeg`) — sin re-subir nada.

Si no pones imagen, se usa el emoji.

## Seguridad

- No compartas el enlace del panel; la protección real es tu contraseña.
- Si olvidas la contraseña: corre `CREAR-ADMIN.bat` de nuevo con el mismo correo y una contraseña nueva.
- Los .bat (`CAMBIAR-PRECIO`, `AGREGAR-PRODUCTO`) siguen funcionando, pero el panel los reemplaza.

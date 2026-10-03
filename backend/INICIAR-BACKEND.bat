@echo off
cd /d "%~dp0"
title Sagrada Baba - Backend
echo ==========================================
echo   SAGRADA BABA - Backend API
echo ==========================================
echo.

echo [1/4] Instalando dependencias (solo tarda la primera vez)...
call npm install
if errorlevel 1 goto error

echo.
echo [2/4] Preparando la base de datos SQLite...
call npx prisma generate
if errorlevel 1 goto error
call npx prisma db push
if errorlevel 1 goto error

echo.
echo [3/4] Cargando los productos del catalogo...
call node prisma/seed.js
if errorlevel 1 goto error

echo.
echo [4/4] Iniciando el servidor...
echo.
echo   API lista en:  http://localhost:4000/api/health
echo   Productos en:  http://localhost:4000/api/products
echo.
echo   Deja esta ventana ABIERTA mientras uses el catalogo.
echo   Para apagar el backend: cierra la ventana o presiona Ctrl+C.
echo.
call npm run dev
goto fin

:error
echo.
echo ******************************************
echo   Ocurrio un error. Copia el texto de esta
echo   ventana y pegalo en el chat para ayudarte.
echo ******************************************
pause

:fin
pause

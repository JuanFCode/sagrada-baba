@echo off
cd /d "%~dp0"
title Sagrada Baba - Cambiar precio
echo ==========================================
echo   SAGRADA BABA - Cambiar precio
echo ==========================================

node cambiar-precio.js
echo.

set /p slug="Codigo del producto (ej: vn1): "
set /p precio="Precio nuevo, solo numeros (ej: 15000): "
echo.
node cambiar-precio.js %slug% %precio%
echo.
pause

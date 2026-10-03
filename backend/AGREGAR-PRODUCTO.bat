@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Sagrada Baba - Agregar producto
node agregar-producto.js
echo.
pause

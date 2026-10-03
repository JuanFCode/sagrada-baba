@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Sagrada Baba - Crear administrador
node crear-admin.js
echo.
pause

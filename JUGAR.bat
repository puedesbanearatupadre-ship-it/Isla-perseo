@echo off
chcp 65001 >nul
title Isla Perseo - Aventuras de la Nena
cd /d "%~dp0"
echo.
echo   ISLA PERSEO - Aventuras de la Nena (version GLB reparada)
echo   ---------------------------------------------------------
echo   Arrancando servidor local en http://localhost:8765
echo   Deja esta ventana abierta mientras juegas.
echo.
start "" http://localhost:8765
where py >nul 2>nul && (py -m http.server 8765 & goto :eof)
where python >nul 2>nul && (python -m http.server 8765 & goto :eof)
echo   No se encontro Python. Instala Python desde https://www.python.org
echo   o sirve esta carpeta con cualquier servidor estatico y abre
echo   http://localhost:8765 en tu navegador.
pause

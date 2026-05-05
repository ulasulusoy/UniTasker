@echo off
title UniTasker Launcher
echo =============================================
echo  UniTasker - Starting Application...
echo =============================================
echo.

echo [1/2] Starting Backend Server on port 5000...
start "UniTasker - Backend" cmd /k "cd /d "%~dp0backend" & node server.js"

timeout /t 2 /nobreak >nul

echo [2/2] Starting Frontend on port 5173...
start "UniTasker - Frontend" cmd /k "cd /d "%~dp0frontend" & npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo =============================================
echo  App is running! Opening browser...
echo =============================================
start http://localhost:5173

echo Done! You can close this window.

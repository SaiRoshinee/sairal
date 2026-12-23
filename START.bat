@echo off
title SAIRAL - Creator Intelligence Platform
echo Starting SAIRAL Backend (http://localhost:4000) and Frontend (http://localhost:5173)...
start "SAIRAL Backend" cmd /k "npm.cmd run server"
timeout /t 2 /nobreak >nul
start "SAIRAL Frontend" cmd /k "npm.cmd run dev"
echo Both services launched in separate windows.

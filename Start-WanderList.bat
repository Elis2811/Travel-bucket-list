
@echo off
title WanderList Launcher

echo ==================================
echo       Starting WanderList
echo ==================================
echo.

REM Start Backend
start "WanderList Backend" cmd /k "cd /d D:\Travel bucket list\travel-app\server && node server.js"

REM Wait for backend startup
timeout /t 3 /nobreak >nul

REM Start Frontend using the actual npm path
start "WanderList Frontend" cmd /k "cd /d D:\Travel bucket list\travel-app && "C:\Program Files\nodejs\npm.cmd" run dev -- --host 127.0.0.1"

REM Wait for frontend startup
timeout /t 5 /nobreak >nul

REM Open website
start "" "http://127.0.0.1:5173/"

echo.
echo WanderList is starting.
echo Keep both terminal windows open.
echo.
pause

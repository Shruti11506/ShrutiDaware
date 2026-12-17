@echo off
cd /d "%~dp0"
title Portfolio - local server
echo Starting your portfolio at http://localhost:3000
echo Keep this window open while you view the site. Close it to stop.
if not exist node_modules call npm install
start "" cmd /c "timeout /t 5 /nobreak >nul & start http://localhost:3000"
call npm run dev
pause

@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed or not in PATH.
  echo Install Node.js first, then run this file again.
  pause
  exit /b 1
)
echo Launching Resonance Anniversary Site v12 on http://localhost:3001
node server.js
pause

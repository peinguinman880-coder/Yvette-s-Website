@echo off
setlocal
cd /d "%~dp0"
call npm install
set PORT=3001
netstat -ano | findstr :3001 >nul
if %errorlevel%==0 (
  echo Port 3001 is busy, using 3002 instead.
  set PORT=3002
)
echo Launching Resonance Anniversary Site v13 on http://localhost:%PORT%
set PORT=%PORT%
node server.js
pause

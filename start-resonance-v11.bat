@echo off
setlocal
cd /d "%~dp0"
echo Starting Resonance Anniversary Site v12 on http://localhost:3001
node server.js
pause

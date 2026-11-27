@echo off
if not exist "%~dp0frontend\public\assets" (
  if not exist "%~dp0frontend\public" mkdir "%~dp0frontend\public"
  mklink /J "%~dp0frontend\public\assets" "%~dp0assets"
)
cd /d "%~dp0frontend"
if not exist node_modules (
  echo Installing the React app first...
  call npm install
)
start "" http://127.0.0.1:5174/admin
netstat -ano | findstr ":5174" | findstr "LISTENING" >nul
if %errorlevel%==0 (
  echo The desk is at http://127.0.0.1:5174/admin
  echo The site is already running. You can close this window.
  pause
  exit /b 0
)
echo Leave this window open. The desk is at http://127.0.0.1:5174/admin
call npm run dev -- --host 127.0.0.1 --port 5174
pause

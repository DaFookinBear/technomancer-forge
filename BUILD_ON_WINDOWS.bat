@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Please install Node.js LTS from https://nodejs.org/ and try again.
  pause
  exit /b 1
)
echo Installing build dependencies (internet required for first build)...
call npm install
if errorlevel 1 goto failed
echo Building Technomancer Forge Windows installer...
call npm run build:windows
if errorlevel 1 goto failed
echo.
echo Installer ready in the dist folder.
explorer "%~dp0dist"
pause
exit /b 0
:failed
echo Build failed. See errors above.
pause
exit /b 1

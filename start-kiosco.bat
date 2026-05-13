@echo off
setlocal
set "SCRIPT_DIR=%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT_DIR%deploy\windows\start-kiosco.ps1"
if errorlevel 1 (
  echo.
  echo Start failed. Check the messages above.
  pause
)

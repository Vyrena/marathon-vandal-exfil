@echo off
setlocal
title Vandal Exfil 3.3 - Wear OS
pushd "%SystemRoot%\System32"
where.exe node.exe >nul 2>&1
if errorlevel 1 (
  echo Install Node.js LTS and reopen this installer. See Install.txt.
  popd
  pause
  exit /b 1
)
where.exe adb.exe >nul 2>&1
if errorlevel 1 (
  echo Add the Android SDK Platform-Tools folder to PATH. See Install.txt.
  popd
  pause
  exit /b 1
)
node.exe "%~dp0watch-setup.cjs"
set "result=%errorlevel%"
popd
echo.
pause
exit /b %result%

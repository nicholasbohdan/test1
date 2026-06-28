@echo off
cd /d "%~dp0"
echo Pushing Pixel Wedding Invite to GitHub...
git push -u origin main
if errorlevel 1 (
  echo.
  echo Push failed. Make sure Git for Windows is installed and sign in when prompted.
) else (
  echo.
  echo Push completed: https://github.com/nicholasbohdan/test1
)
pause

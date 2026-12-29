@echo off
REM Gym - one-command Firebase rules setup (Windows)
REM Deploys firestore.rules to YOUR Firebase project.
cd /d %~dp0

echo === Gym setup ===
echo This deploys the security rules (firestore.rules) to your
echo Firebase project so each gym owner can access only their own data.
echo.

where firebase >nul 2>nul
if errorlevel 1 (
  echo Firebase CLI not found. Installing (needs Node.js)...
  call npm install -g firebase-tools
)

echo Logging in to Firebase (browser will open)...
call firebase login

set /p PROJECT_ID=Enter your Firebase project ID: 
if "%PROJECT_ID%"=="" (
  echo No project ID entered. Aborting.
  exit /b 1
)

echo Deploying Firestore rules to %PROJECT_ID% ...
call firebase deploy --only firestore:rules --project %PROJECT_ID%

echo.
echo Done! Rules are live: gym owners can access only their own gym data.
echo Next: put your web config in config.js AND firebase-init.js
echo (see config.example.js), then host this folder anywhere static.
echo See SETUP.md.
pause

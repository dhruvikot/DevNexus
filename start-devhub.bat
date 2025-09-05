@echo off
echo 🚀 Starting DevHub Portfolio Platform...
echo.

REM Set PATH to include Node.js and MongoDB
set PATH=%PATH%;C:\Program Files\nodejs;C:\Program Files\MongoDB\Server\8.0\bin

REM Check if .env exists, if not copy from env.local
if not exist .env (
    echo ⚙️  Creating environment file...
    copy env.local .env
)

REM Install dependencies if needed
echo 📦 Installing dependencies...
call npm install
call cd client && npm install

echo.
echo 🚀 Starting DevHub Backend...
start "DevHub Backend" cmd /k "cd /d %~dp0 && npm run start:backend"

echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak > nul

echo 🎨 Starting DevHub Frontend...
start "DevHub Frontend" cmd /k "cd /d %~dp0\client && npm start"

echo.
echo ✅ DevHub Portfolio is starting...
echo 🔗 Backend: http://localhost:5000
echo 🌐 Frontend: http://localhost:3000
echo.
echo Press any key to exit this window...
pause > nul
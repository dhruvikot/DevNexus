@echo off
echo 🚀 Starting DevHub Portfolio Platform (Development Mode)...
echo.

REM Set PATH to include Node.js and MongoDB
set PATH=%PATH%;C:\Program Files\nodejs;C:\Program Files\MongoDB\Server\8.0\bin

REM Check if .env exists, if not copy from env.local
if not exist .env (
    echo ⚙️  Creating environment file...
    copy env.local .env
)

REM Start the application in development mode
echo 📦 Starting DevHub in development mode...
node dev.js

pause



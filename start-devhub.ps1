# DevHub Portfolio Platform Startup Script
Write-Host "🚀 Starting DevHub Portfolio Platform..." -ForegroundColor Green
Write-Host ""

# Set PATH for this session
$env:PATH += ";C:\Program Files\nodejs;C:\Program Files\MongoDB\Server\8.0\bin"

# Check if .env exists, if not copy from env.local
if (-not (Test-Path ".env")) {
    Write-Host "⚙️  Creating environment file..." -ForegroundColor Yellow
    Copy-Item "env.local" ".env"
}

# Install dependencies if needed
Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan
npm install
Set-Location client
npm install
Set-Location ..

Write-Host ""
Write-Host "🚀 Starting DevHub Backend..." -ForegroundColor Green
Start-Process cmd -ArgumentList "/k", "cd /d $PWD && npm run start:backend" -WindowStyle Normal

Write-Host "Waiting 5 seconds for backend to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

Write-Host "🎨 Starting DevHub Frontend..." -ForegroundColor Blue
Start-Process cmd -ArgumentList "/k", "cd /d $PWD\client && npm start" -WindowStyle Normal

Write-Host ""
Write-Host "✅ DevHub Portfolio is starting..." -ForegroundColor Green
Write-Host "🔗 Backend: http://localhost:5000" -ForegroundColor Cyan
Write-Host "🌐 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
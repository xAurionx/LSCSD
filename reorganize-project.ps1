# Script para reorganizar el proyecto LSCSD en 3 repositorios separados
# Ejecutar desde: c:\Users\aurio\Desktop\LSCSD

Write-Host "🚀 Reorganizando proyecto LSCSD..." -ForegroundColor Cyan

# Crear carpeta temporal para la reorganización
$baseDir = Get-Location
$tempDir = Join-Path $baseDir "LSCSD-reorganized"

Write-Host "📁 Creando estructura de carpetas..." -ForegroundColor Yellow

# Crear estructura base
New-Item -ItemType Directory -Force -Path "$tempDir/lscsd-frontend" | Out-Null
New-Item -ItemType Directory -Force -Path "$tempDir/lscsd-backend" | Out-Null
New-Item -ItemType Directory -Force -Path "$tempDir/lscsd-discord-bot" | Out-Null

Write-Host "`n✅ Estructura creada" -ForegroundColor Green

# ====================
# FRONTEND
# ====================
Write-Host "`n📦 Copiando archivos del Frontend..." -ForegroundColor Yellow

# Archivos raíz del frontend
Copy-Item -Path "index.html" -Destination "$tempDir/lscsd-frontend/" -Force
Copy-Item -Path "package.json" -Destination "$tempDir/lscsd-frontend/" -Force
Copy-Item -Path "package-lock.json" -Destination "$tempDir/lscsd-frontend/" -Force
Copy-Item -Path "vite.config.js" -Destination "$tempDir/lscsd-frontend/" -Force
Copy-Item -Path "vercel.json" -Destination "$tempDir/lscsd-frontend/" -Force

# Carpetas del frontend
Copy-Item -Path "src" -Destination "$tempDir/lscsd-frontend/" -Recurse -Force
Copy-Item -Path "public" -Destination "$tempDir/lscsd-frontend/" -Recurse -Force

# .gitignore para frontend
$frontendGitignore = @"
node_modules/
dist/
.DS_Store
.env
.env.local
*.log
.vscode/
.idea/
"@
$frontendGitignore | Out-File -FilePath "$tempDir/lscsd-frontend/.gitignore" -Encoding utf8

Write-Host "✅ Frontend copiado" -ForegroundColor Green

# ====================
# BACKEND
# ====================
Write-Host "`n📦 Copiando archivos del Backend..." -ForegroundColor Yellow

# Copiar toda la carpeta backend
Copy-Item -Path "backend\*" -Destination "$tempDir/lscsd-backend/" -Recurse -Force

# Copiar archivos de la solución .NET
Copy-Item -Path "LSCSD.sln" -Destination "$tempDir/lscsd-backend/" -Force

# .gitignore para backend
$backendGitignore = @"
bin/
obj/
.vs/
.vscode/
*.user
*.suo
.env
.env.local
appsettings.Development.json
*.log
"@
$backendGitignore | Out-File -FilePath "$tempDir/lscsd-backend/.gitignore" -Encoding utf8

Write-Host "✅ Backend copiado" -ForegroundColor Green

# ====================
# DISCORD BOT
# ====================
Write-Host "`n📦 Copiando archivos del Discord Bot..." -ForegroundColor Yellow

# Copiar toda la carpeta discord-bot
Copy-Item -Path "discord-bot\*" -Destination "$tempDir/lscsd-discord-bot/" -Recurse -Force

Write-Host "✅ Discord Bot copiado" -ForegroundColor Green

# ====================
# README PRINCIPAL
# ====================
Write-Host "`n📝 Creando README principal..." -ForegroundColor Yellow

$mainReadme = @"
# LSCSD - Los Santos County Sheriff's Department

Sistema completo de gestión para el departamento de Sheriff del Condado de Los Santos.

## 📦 Proyectos

### 1. Frontend (lscsd-frontend)
- **Tecnología**: React 18 + Vite
- **Deploy**: Vercel
- **Puerto**: 5173 (desarrollo)

### 2. Backend API (lscsd-backend)
- **Tecnología**: .NET 9 + MongoDB
- **Deploy**: Azure App Service
- **Puerto**: 5000

### 3. Discord Bot (lscsd-discord-bot)
- **Tecnología**: Node.js + discord.js
- **Deploy**: Railway / VPS
- **Puerto**: 3000 (API HTTP)

## 🚀 Inicio Rápido

### Frontend
``````bash
cd lscsd-frontend
npm install
npm run dev
``````

### Backend
``````bash
cd lscsd-backend/LSCSD.API
dotnet run
``````

### Discord Bot
``````bash
cd lscsd-discord-bot
npm install
npm start
``````

## 📝 Crear Repositorios Separados

``````bash
# Frontend
cd lscsd-frontend
git init
git add .
git commit -m "Initial commit - Frontend"

# Backend
cd ../lscsd-backend
git init
git add .
git commit -m "Initial commit - Backend"

# Discord Bot
cd ../lscsd-discord-bot
git init
git add .
git commit -m "Initial commit - Discord Bot"
``````
"@
$mainReadme | Out-File -FilePath "$tempDir/README.md" -Encoding utf8

Write-Host "✅ README principal creado" -ForegroundColor Green

# ====================
# FINALIZACIÓN
# ====================
Write-Host "`n`n🎉 ¡Reorganización completada!" -ForegroundColor Green
Write-Host "`n📂 Los proyectos reorganizados están en:" -ForegroundColor Cyan
Write-Host "   $tempDir" -ForegroundColor White
Write-Host "`n📋 Siguiente paso:" -ForegroundColor Yellow
Write-Host "   1. Revisa la carpeta LSCSD-reorganized" -ForegroundColor White
Write-Host "   2. Cada carpeta es un proyecto independiente" -ForegroundColor White
Write-Host "   3. Puedes crear 3 repositorios Git separados" -ForegroundColor White

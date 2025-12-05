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

# Archivos de documentación del frontend
$frontendDocs = @(
    "README.md",
    "QUICK_START.md",
    "INTEGRATION.md",
    "FORMULARIOS_FRONTEND_INTEGRATION.md"
)

foreach ($doc in $frontendDocs) {
    if (Test-Path $doc) {
        Copy-Item -Path $doc -Destination "$tempDir/lscsd-frontend/" -Force
    }
}

# .gitignore para frontend
@"
# Dependencies
node_modules/
.pnp
.pnp.js

# Production
dist/
build/

# Development
.DS_Store
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# Editor
.vscode/
.idea/
*.swp
*.swo
*~

# OS
Thumbs.db
"@ | Out-File -FilePath "$tempDir/lscsd-frontend/.gitignore" -Encoding utf8

# README específico del frontend
@"
# LSCSD Frontend

Sistema web del Los Santos County Sheriff's Department.

## 🚀 Stack Tecnológico

- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Estilos**: CSS Modules
- **Deploy**: Vercel

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn

## 🔧 Instalación

\`\`\`bash
npm install
\`\`\`

## 🏃 Desarrollo

\`\`\`bash
npm run dev
\`\`\`

La aplicación estará disponible en \`http://localhost:5173\`

## 🏗️ Build

\`\`\`bash
npm run build
\`\`\`

## 🌐 Deploy en Vercel

1. Conectar repositorio con Vercel
2. Configurar variables de entorno:
   - \`VITE_API_URL\`: URL del backend API
   - \`VITE_DISCORD_CLIENT_ID\`: Discord OAuth Client ID
   - \`VITE_DISCORD_REDIRECT_URI\`: Discord OAuth Redirect URI

3. Deploy automático en cada push a \`main\`

## 📁 Estructura

\`\`\`
src/
├── components/      # Componentes React
│   ├── home/       # Componentes públicos
│   ├── intranet/   # Componentes protegidos
│   ├── layout/     # Layouts
│   └── pages/      # Páginas
├── contexts/       # React Contexts
├── services/       # API Services
└── styles/         # CSS Modules
\`\`\`

## 🔗 Enlaces

- Backend API: [lscsd-backend](../lscsd-backend)
- Discord Bot: [lscsd-discord-bot](../lscsd-discord-bot)
"@ | Out-File -FilePath "$tempDir/lscsd-frontend/README.md" -Encoding utf8

Write-Host "✅ Frontend copiado" -ForegroundColor Green

# ====================
# BACKEND
# ====================
Write-Host "`n📦 Copiando archivos del Backend..." -ForegroundColor Yellow

# Copiar toda la carpeta backend
Copy-Item -Path "backend/*" -Destination "$tempDir/lscsd-backend/" -Recurse -Force

# Copiar archivos de la solución .NET
Copy-Item -Path "LSCSD.sln" -Destination "$tempDir/lscsd-backend/" -Force

# Documentación del backend
$backendDocs = @(
    "BACKEND_IMPLEMENTATION_SUMMARY.md",
    "BIDIRECTIONAL_CHAT.md",
    "DISCORD_BOT_INTEGRATION.md",
    "PERFORMANCE_GUIDE.md"
)

foreach ($doc in $backendDocs) {
    if (Test-Path $doc) {
        Copy-Item -Path $doc -Destination "$tempDir/lscsd-backend/" -Force
    }
}

# .gitignore para backend (.NET)
@"
## .NET

# Build results
[Dd]ebug/
[Dd]ebugPublic/
[Rr]elease/
[Rr]eleases/
x64/
x86/
[Ww][Ii][Nn]32/
[Aa][Rr][Mm]/
[Aa][Rr][Mm]64/
bld/
[Bb]in/
[Oo]bj/
[Ll]og/
[Ll]ogs/

# Visual Studio
.vs/
.vscode/

# User-specific files
*.rsuser
*.suo
*.user
*.userosscache
*.sln.docstates

# NuGet
*.nupkg
*.snupkg
**/packages/*
!**/packages/build/

# Environment
.env
.env.local
.env.*.local
appsettings.Development.json

# OS
.DS_Store
Thumbs.db
"@ | Out-File -FilePath "$tempDir/lscsd-backend/.gitignore" -Encoding utf8

# README específico del backend
@"
# LSCSD Backend API

API REST del Los Santos County Sheriff's Department.

## 🚀 Stack Tecnológico

- **.NET**: 9.0
- **Base de datos**: MongoDB
- **Autenticación**: Discord OAuth 2.0
- **Arquitectura**: Clean Architecture (Domain, Application, Infrastructure, API)

## 📋 Requisitos Previos

- .NET 9 SDK
- MongoDB Atlas o local

## 🔧 Configuración

1. Copiar \`.env.example\` a \`.env\`:

\`\`\`bash
cp .env.example .env
\`\`\`

2. Configurar variables de entorno en \`.env\`:

\`\`\`env
MONGODB_CONNECTION_STRING=mongodb+srv://...
MONGODB_DATABASE_NAME=lscsd
DISCORD_CLIENT_ID=your_client_id
DISCORD_CLIENT_SECRET=your_client_secret
DISCORD_BOT_TOKEN=your_bot_token
DISCORD_BOT_API_URL=http://localhost:3000
JWT_SECRET_KEY=your_secret_key
FRONTEND_URL=http://localhost:5173
\`\`\`

3. Actualizar \`appsettings.json\` si es necesario

## 🏃 Ejecución

\`\`\`bash
cd LSCSD.API
dotnet run
\`\`\`

La API estará disponible en \`http://localhost:5000\`

## 🏗️ Build

\`\`\`bash
dotnet build
\`\`\`

## 🧪 Tests

\`\`\`bash
dotnet test
\`\`\`

## 📦 Deploy

### Azure App Service

1. Crear App Service en Azure
2. Configurar variables de entorno
3. Deploy:

\`\`\`bash
dotnet publish -c Release
\`\`\`

### Docker

\`\`\`bash
docker build -t lscsd-backend .
docker run -p 5000:5000 lscsd-backend
\`\`\`

## 📁 Estructura

\`\`\`
LSCSD.API/          # Web API (Controllers, Middleware)
LSCSD.Application/  # Lógica de negocio (Services, DTOs)
LSCSD.Domain/       # Entidades y interfaces
LSCSD.Infrastructure/ # Data Access (MongoDB, Repositories)
LSCSD.DataSeeder/   # Seed de datos iniciales
\`\`\`

## 🔗 Enlaces

- Frontend: [lscsd-frontend](../lscsd-frontend)
- Discord Bot: [lscsd-discord-bot](../lscsd-discord-bot)
"@ | Out-File -FilePath "$tempDir/lscsd-backend/README.md" -Encoding utf8

Write-Host "✅ Backend copiado" -ForegroundColor Green

# ====================
# DISCORD BOT
# ====================
Write-Host "`n📦 Copiando archivos del Discord Bot..." -ForegroundColor Yellow

# Copiar toda la carpeta discord-bot
Copy-Item -Path "discord-bot/*" -Destination "$tempDir/lscsd-discord-bot/" -Recurse -Force

# README específico del bot
@"
# LSCSD Discord Bot

Bot de Discord para el Los Santos County Sheriff's Department con comunicación bidireccional para solicitudes de licencias de armas.

## 🚀 Stack Tecnológico

- **Runtime**: Node.js 18+
- **Framework**: discord.js v14
- **API Server**: Express
- **Database**: MongoDB (via Backend API)

## 📋 Requisitos Previos

- Node.js 18+
- Discord Bot Token
- Backend API ejecutándose

## 🔧 Configuración

1. Copiar \`.env.example\` a \`.env\`:

\`\`\`bash
cp .env.example .env
\`\`\`

2. Configurar variables de entorno:

\`\`\`env
DISCORD_TOKEN=your_bot_token
DISCORD_CLIENT_ID=your_client_id
API_BASE_URL=http://localhost:5000/api
PORT=3000
\`\`\`

## 🏃 Ejecución

\`\`\`bash
npm install
npm start
\`\`\`

El bot estará online y el API server en \`http://localhost:3000\`

## 📦 Funcionalidades

### 1. API HTTP Server (Puerto 3000)

- **POST /api/send-dm**: Enviar DM a un usuario
- **POST /api/send-embed**: Enviar embed a un usuario
- **POST /api/receive-message**: Recibir mensajes del backend

### 2. Event Handlers

- **messageCreate**: Procesa DMs de usuarios y los envía al backend
- **ready**: Confirma conexión del bot

## 🌐 Deploy

### Opción 1: Railway

1. Conectar repositorio con Railway
2. Configurar variables de entorno
3. Deploy automático

### Opción 2: VPS/Server

\`\`\`bash
npm install --production
npm start
\`\`\`

### Opción 3: PM2 (Recomendado para producción)

\`\`\`bash
npm install -g pm2
pm2 start src/index.js --name lscsd-bot
pm2 save
pm2 startup
\`\`\`

## 📁 Estructura

\`\`\`
src/
├── index.js          # Entry point
├── api-server.js     # Express API server
├── commands/         # Slash commands
└── events/          # Event handlers
    ├── ready.js
    └── messageCreate.js
\`\`\`

## 🔗 Comunicación con Backend

El bot actúa como middleware entre Discord y el Backend:

1. **Backend → Bot**: Envía mensajes a usuarios vía HTTP
2. **Usuario → Bot**: Bot recibe DM y lo envía al backend

## 🔗 Enlaces

- Frontend: [lscsd-frontend](../lscsd-frontend)
- Backend API: [lscsd-backend](../lscsd-backend)
"@ | Out-File -FilePath "$tempDir/lscsd-discord-bot/README.md" -Encoding utf8

Write-Host "✅ Discord Bot copiado" -ForegroundColor Green

# ====================
# README PRINCIPAL
# ====================
Write-Host "`n📝 Creando README principal..." -ForegroundColor Yellow

@"
# LSCSD - Los Santos County Sheriff's Department

Sistema completo de gestión para el departamento de Sheriff del Condado de Los Santos.

## 📦 Proyectos

Este monorepo contiene 3 proyectos separados:

### 1. [Frontend](./lscsd-frontend)
- **Tecnología**: React 18 + Vite
- **Deploy**: Vercel
- **Puerto**: 5173 (desarrollo)

### 2. [Backend API](./lscsd-backend)
- **Tecnología**: .NET 9 + MongoDB
- **Deploy**: Azure App Service
- **Puerto**: 5000

### 3. [Discord Bot](./lscsd-discord-bot)
- **Tecnología**: Node.js + discord.js
- **Deploy**: Railway / VPS
- **Puerto**: 3000 (API HTTP)

## 🚀 Inicio Rápido

Cada proyecto tiene su propio README con instrucciones detalladas.

### Frontend
\`\`\`bash
cd lscsd-frontend
npm install
npm run dev
\`\`\`

### Backend
\`\`\`bash
cd lscsd-backend/LSCSD.API
dotnet run
\`\`\`

### Discord Bot
\`\`\`bash
cd lscsd-discord-bot
npm install
npm start
\`\`\`

## 🔗 Arquitectura

\`\`\`
┌─────────────┐      HTTP       ┌──────────────┐
│   Frontend  │ ◄──────────────► │  Backend API │
│  (React)    │                  │   (.NET)     │
└─────────────┘                  └──────┬───────┘
                                        │
                                        │ HTTP
                                        ▼
                                 ┌──────────────┐
                                 │ Discord Bot  │
                                 │  (Node.js)   │
                                 └──────┬───────┘
                                        │
                                        │ Discord API
                                        ▼
                                   [Discord]
\`\`\`

## 🌟 Funcionalidades

- ✅ Autenticación con Discord OAuth
- ✅ Sistema de licencias de armas de fuego
- ✅ Chat bidireccional Discord ↔ Web
- ✅ Panel administrativo para deputies
- ✅ Reportes y armas perdidas
- ✅ Sistema de noticias
- ✅ Contacto

## 📝 Separar en Repositorios Individuales

Si deseas separar cada proyecto en su propio repositorio:

\`\`\`bash
# Frontend
cd lscsd-frontend
git init
git add .
git commit -m "Initial commit - Frontend"
git remote add origin <frontend-repo-url>
git push -u origin main

# Backend
cd ../lscsd-backend
git init
git add .
git commit -m "Initial commit - Backend"
git remote add origin <backend-repo-url>
git push -u origin main

# Discord Bot
cd ../lscsd-discord-bot
git init
git add .
git commit -m "Initial commit - Discord Bot"
git remote add origin <discord-bot-repo-url>
git push -u origin main
\`\`\`

## 📄 Licencia

MIT
"@ | Out-File -FilePath "$tempDir/README.md" -Encoding utf8

Write-Host "✅ README principal creado" -ForegroundColor Green

# ====================
# FINALIZACIÓN
# ====================
Write-Host "`n`n🎉 ¡Reorganización completada!" -ForegroundColor Green
Write-Host "`n📂 Los proyectos reorganizados están en:" -ForegroundColor Cyan
Write-Host "   $tempDir" -ForegroundColor White
Write-Host "`n📋 Siguiente paso:" -ForegroundColor Yellow
Write-Host "   1. Revisa la carpeta LSCSD-reorganized" -ForegroundColor White
Write-Host "   2. Si todo está correcto, puedes:" -ForegroundColor White
Write-Host "      - Reemplazar la carpeta actual" -ForegroundColor White
Write-Host "      - O crear 3 repositorios Git separados" -ForegroundColor White
Write-Host "`n💡 Tip: Lee el README.md en LSCSD-reorganized para más instrucciones" -ForegroundColor Cyan

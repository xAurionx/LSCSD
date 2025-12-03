# Backend LSCSD - API REST con .NET 9.0 y MongoDB

## 🏗️ Arquitectura

Este backend utiliza **Clean Architecture** con 4 capas:

```
LSCSD/
├── LSCSD.Domain/          # Entidades y contratos
│   ├── Entities/          # 8 entidades MongoDB
│   └── Interfaces/        # IRepository<T>
├── LSCSD.Application/     # Lógica de negocio
│   ├── DTOs/              # Data Transfer Objects
│   ├── Interfaces/        # Interfaces de servicios
│   └── Services/          # Implementaciones de servicios
├── LSCSD.Infrastructure/  # Acceso a datos
│   ├── Configuration/     # MongoDbSettings
│   ├── Data/              # MongoDbContext
│   └── Repositories/      # Implementaciones de repositorios
└── LSCSD.API/             # Punto de entrada
    ├── Controllers/       # REST API endpoints
    └── Program.cs         # Configuración DI, CORS, Swagger
```

## 📦 Tecnologías

- **.NET 9.0** - Framework principal
- **MongoDB.Driver 3.5.2** - Base de datos NoSQL
- **Swashbuckle 10.0.1** - Documentación OpenAPI/Swagger
- **ASP.NET Core Web API** - REST API

## 🗃️ Entidades

### 1. Report (Reportes Criminales)
- Reportes de incidentes del público
- Generación automática de número: `RPT-YYYYMMDD-XXXXXXXX`
- Estados: Pendiente, En Proceso, Resuelto, Cerrado

### 2. LostWeapon (Armas Perdidas)
- Reportes de armas perdidas/robadas
- Número de caso: `LW-YYYYMMDD-XXXXXXXX`
- Estados: Reportada, En Investigación, Recuperada, Cerrada

### 3. ContactMessage (Mensajes de Contacto)
- Formulario de contacto público
- Estados: Nuevo, En Revisión, Respondido

### 4. NewsArticle (Noticias)
- Artículos y anuncios
- Categorías, tags, destacados
- Estados: Borrador, Publicado, Archivado

### 5. Character (Personajes)
- Perfiles de personajes del juego
- Licencias, antecedentes penales, vehículos

### 6. User (Usuarios Intranet)
- Autenticación y autorización
- Roles: User, Officer, Sergeant, Lieutenant, Captain, Admin

### 7. CustodyRecord (Registros de Custodia)
- Registros de arrestos y detenciones

### 8. FirearmLicense (Licencias de Armas)
- Solicitudes y licencias de portación

## 🌐 API Endpoints

### Reports
- `POST /api/reports` - Crear reporte
- `GET /api/reports` - Listar todos
- `GET /api/reports/{id}` - Obtener por ID
- `GET /api/reports/type/{type}` - Filtrar por tipo

### LostWeapons
- `POST /api/lostweapons` - Reportar arma perdida
- `GET /api/lostweapons` - Listar todas
- `GET /api/lostweapons/{id}` - Obtener por ID
- `GET /api/lostweapons/search/{serialNumber}` - Buscar por serial

### Contact
- `POST /api/contact` - Enviar mensaje
- `GET /api/contact` - Listar mensajes

### News
- `POST /api/news` - Crear artículo
- `GET /api/news` - Listar publicados
- `GET /api/news/{id}` - Obtener por ID
- `GET /api/news/featured` - Obtener destacados

## ⚙️ Configuración

### MongoDB Atlas (Recomendado) ☁️

El backend está configurado para usar **MongoDB Atlas** en la nube.

Crea un archivo `.env` en `backend/.env`:

```env
MONGODB_CONNECTION_STRING=mongodb+srv://usuario:password@cluster.mongodb.net/
MONGODB_DATABASE_NAME=LSCSD_DB
```

⚠️ **El archivo `.env` ya está en `.gitignore` para proteger tus credenciales.**

Ver [MONGODB_ATLAS.md](./MONGODB_ATLAS.md) para más detalles.

### MongoDB Local (Alternativa)

También puedes usar MongoDB local modificando `appsettings.json`:

```json
{
  "MongoDbSettings": {
    "ConnectionString": "mongodb://localhost:27017",
    "DatabaseName": "LSCSD_DB",
    "Reports": "Reports",
    "LostWeapons": "LostWeapons",
    "ContactMessages": "ContactMessages",
    "NewsArticles": "NewsArticles",
    "Characters": "Characters",
    "Users": "Users"
  }
}
```

### CORS Configurado
- `http://localhost:5173` (Vite)
- `http://localhost:3000` (CRA)

## 🚀 Ejecutar el Backend

### 1. Configurar MongoDB

**Opción A: MongoDB Atlas (Recomendado)**
- Ya está configurado con el archivo `.env`
- No requiere instalación local

**Opción B: MongoDB Local**
```bash
# Descargar MongoDB Community Edition
# https://www.mongodb.com/try/download/community

# O usar Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 2. Compilar y Ejecutar
```bash
cd backend/LSCSD.API
dotnet run
```

### 3. Acceder a Swagger
```
https://localhost:5001/swagger
```

## 📝 Ejemplos de Uso

### Crear Reporte
```bash
POST https://localhost:5001/api/reports
Content-Type: application/json

{
  "reportType": "Robo",
  "reporterName": "Juan Pérez",
  "reporterPhone": "555-1234",
  "reporterEmail": "juan@example.com",
  "incidentDate": "2024-01-15T10:30:00Z",
  "incidentTime": "10:30 AM",
  "location": "Calle Principal #123",
  "description": "Robo a mano armada en tienda",
  "witnessName": "María García",
  "witnessContact": "555-5678"
}
```

### Reportar Arma Perdida
```bash
POST https://localhost:5001/api/lostweapons
Content-Type: application/json

{
  "weaponType": "Pistola",
  "weaponMake": "Glock",
  "weaponModel": "19",
  "serialNumber": "ABC123456",
  "caliber": "9mm",
  "ownerName": "Carlos Rodríguez",
  "ownerPhone": "555-9999",
  "ownerEmail": "carlos@example.com",
  "licenseNumber": "LIC-12345",
  "lossDate": "2024-01-10T00:00:00Z",
  "lossLocation": "Parque Central",
  "circumstances": "Pérdida durante caminata"
}
```

### Enviar Mensaje de Contacto
```bash
POST https://localhost:5001/api/contact
Content-Type: application/json

{
  "name": "Ana López",
  "email": "ana@example.com",
  "phone": "555-7777",
  "messageType": "Consulta General",
  "subject": "Consulta sobre licencias",
  "message": "¿Cuáles son los requisitos para obtener una licencia?"
}
```

## 🔐 Seguridad

- **CORS** configurado para dominios específicos
- **HTTPS** habilitado por defecto
- **Validación** de modelos con DataAnnotations
- **Manejo de errores** con try-catch en todos los endpoints

## 📊 Base de Datos

### Conexión MongoDB
```csharp
// Program.cs registra automáticamente:
- MongoDbSettings (Singleton)
- MongoDbContext (Singleton)
- Repositorios (Scoped)
- Servicios (Scoped)
```

### Colecciones Creadas
1. `Reports`
2. `LostWeapons`
3. `FirearmLicenses`
4. `ContactMessages`
5. `NewsArticles`
6. `Characters`
7. `Users`

## 🧪 Testing con Swagger

1. Ejecuta `dotnet run` en `backend/LSCSD.API`
2. Abre `https://localhost:5001/swagger`
3. Prueba cada endpoint con datos de ejemplo
4. Verifica respuestas en la UI de Swagger

## 📚 Próximos Pasos

- [ ] Conectar React frontend con axios
- [ ] Implementar autenticación JWT
- [ ] Agregar validaciones más robustas
- [ ] Implementar paginación
- [ ] Agregar filtros y búsqueda avanzada
- [ ] Implementar caché con Redis
- [ ] Agregar logging con Serilog
- [ ] Tests unitarios e integración

## 🤝 Integración con React

Ver `INTEGRATION.md` para guía completa de conexión con el frontend.

## 📄 Licencia

Proyecto privado - LSCSD 2024

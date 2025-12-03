# Configuración de MongoDB Atlas

## 🌐 Conexión Establecida

El backend ahora está conectado a **MongoDB Atlas** en la nube.

### 📝 Detalles de Conexión

- **Cluster:** lscsdcluster
- **Región:** MongoDB Atlas Cloud
- **Base de Datos:** LSCSD_DB
- **Usuario:** cod4andreszunino_db_user

## 🔐 Variables de Entorno

El archivo `.env` en `backend/.env` contiene las credenciales:

```env
MONGODB_CONNECTION_STRING=mongodb+srv://cod4andreszunino_db_user:VvnhI9elVkQ0kmD4@lscsdcluster.rrd8jcv.mongodb.net/
MONGODB_DATABASE_NAME=LSCSD_DB
```

⚠️ **IMPORTANTE:** El archivo `.env` está en `.gitignore` para proteger las credenciales.

## 📊 Colecciones Disponibles

Cuando uses el API, MongoDB Atlas creará automáticamente estas colecciones:

1. **Reports** - Reportes criminales
2. **LostWeapons** - Armas perdidas
3. **ContactMessages** - Mensajes de contacto
4. **NewsArticles** - Artículos de noticias
5. **Characters** - Personajes del juego
6. **Users** - Usuarios de la intranet
7. **FirearmLicenses** - Licencias de armas

## 🚀 Ejecutar el Backend

```bash
cd backend/LSCSD.API
dotnet run
```

El backend cargará automáticamente las credenciales desde el archivo `.env`.

## 🧪 Probar la Conexión

1. Abre Swagger: `http://localhost:5241/swagger`
2. Prueba el endpoint `POST /api/reports`
3. Verifica en MongoDB Atlas que se creó el documento

### Ejemplo de Prueba

```json
POST http://localhost:5241/api/reports

{
  "reportType": "Prueba MongoDB Atlas",
  "reporterName": "Test User",
  "reporterPhone": "555-0000",
  "reporterEmail": "test@example.com",
  "incidentDate": "2024-12-03T10:00:00Z",
  "incidentTime": "10:00 AM",
  "location": "Cloud Test",
  "description": "Probando conexión a MongoDB Atlas",
  "witnessName": "",
  "witnessContact": ""
}
```

## 📈 Monitoreo en MongoDB Atlas

1. Ve a [MongoDB Atlas](https://cloud.mongodb.com/)
2. Selecciona el cluster **lscsdcluster**
3. Ve a la pestaña **Collections**
4. Verás las colecciones creadas por el API

## 🔧 Configuración Adicional

### Permitir IPs en MongoDB Atlas

Si tienes problemas de conexión, asegúrate de:

1. Ir a **Network Access** en MongoDB Atlas
2. Agregar tu IP o usar `0.0.0.0/0` para desarrollo (permite todas las IPs)
3. Guardar cambios

### Crear Índices (Opcional)

Para mejorar el rendimiento, puedes crear índices en MongoDB Atlas:

```javascript
// Índice para búsqueda rápida de reportes
db.Reports.createIndex({ "reportNumber": 1 })

// Índice para búsqueda de armas por serial
db.LostWeapons.createIndex({ "serialNumber": 1 })

// Índice para búsqueda de noticias publicadas
db.NewsArticles.createIndex({ "status": 1, "publishDate": -1 })
```

## 🔄 Cambiar Credenciales

Si necesitas actualizar las credenciales:

1. Edita `backend/.env`
2. Actualiza `MONGODB_CONNECTION_STRING`
3. Reinicia el backend con `dotnet run`

## ✅ Estado Actual

- ✅ MongoDB Atlas configurado
- ✅ Variables de entorno funcionando
- ✅ `.env` en `.gitignore`
- ✅ Backend conectado a la nube
- ✅ Listo para producción

## 🌍 Ventajas de MongoDB Atlas

- ☁️ Base de datos en la nube
- 🔒 Seguridad integrada
- 📊 Monitoreo en tiempo real
- 🔄 Backups automáticos
- 🌐 Acceso desde cualquier lugar
- 📈 Escalabilidad automática

## 📚 Recursos

- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Connection String Format](https://www.mongodb.com/docs/manual/reference/connection-string/)
- [Security Best Practices](https://www.mongodb.com/docs/atlas/security/)

---

**¡Tu backend ahora está usando MongoDB Atlas en la nube! 🚀**

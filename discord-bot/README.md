# 🤖 LSCSD Discord Bot

Bot oficial del **Los Santos County Sheriff's Department** para Discord.

## 📋 Características

### ✅ Comandos Implementados

#### 👮 Información
- `/ayuda` - Muestra todos los comandos disponibles
- `/rango` - Ver rango y estadísticas personales
- `/stats` - Estadísticas del departamento
- `/formularios` - Ver formularios disponibles

#### 📝 Solicitudes
- `/solicitar ascenso` - Solicitar ascenso de rango
- `/solicitar vacaciones` - Solicitar días de vacaciones
- `/solicitar transferencia` - Solicitar cambio de división
- `/solicitar licencia` - Solicitar licencia médica o personal
- `/formulario [id]` - Responder un formulario específico

### 🔧 Funcionalidades

- ✅ Slash Commands (/)
- ✅ Modals interactivos para formularios
- ✅ Embeds con diseño corporativo
- ✅ Integración con API del LSCSD
- ✅ Sistema de permisos por roles
- ✅ Notificaciones automáticas
- ✅ Menús de selección interactivos

---

## 🚀 Instalación

### 1. Prerrequisitos

- **Node.js** v18 o superior
- **MongoDB** (local o Atlas)
- **API del LSCSD** corriendo en `http://localhost:5241`
- **Bot de Discord** creado en [Discord Developer Portal](https://discord.com/developers/applications)

### 2. Configurar el Bot de Discord

1. Ve a [Discord Developer Portal](https://discord.com/developers/applications)
2. Click en **"New Application"**
3. Dale un nombre (ej: "LSCSD Bot")
4. Ve a la sección **"Bot"** y click en **"Add Bot"**
5. Activa estos **Privileged Gateway Intents**:
   - ✅ Presence Intent
   - ✅ Server Members Intent
   - ✅ Message Content Intent
6. Copia el **Token** del bot (lo necesitarás para `.env`)
7. Ve a **"OAuth2" → "General"** y copia el **Client ID**
8. Ve a **"OAuth2" → "URL Generator"**:
   - Selecciona scopes: `bot` y `applications.commands`
   - Selecciona permisos: `Administrator` (o los que necesites)
   - Copia la URL generada e invita el bot a tu servidor

### 3. Clonar e Instalar

```powershell
# Navegar a la carpeta del bot
cd discord-bot

# Instalar dependencias
npm install
```

### 4. Configurar Variables de Entorno

Copia `.env.example` a `.env`:

```powershell
Copy-Item .env.example .env
```

Edita `.env` con tus valores:

```env
# Discord Bot Configuration
DISCORD_TOKEN=tu_token_aqui
DISCORD_CLIENT_ID=tu_client_id_aqui
DISCORD_GUILD_ID=id_de_tu_servidor (opcional, para desarrollo)

# API Configuration
API_BASE_URL=http://localhost:5241/api
API_KEY=opcional

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/LSCSD

# Canales (IDs de canales de Discord)
CHANNEL_LOGS=id_del_canal_logs
CHANNEL_SOLICITUDES=id_del_canal_solicitudes
CHANNEL_ANUNCIOS=id_del_canal_anuncios

# Roles (IDs de roles de Discord)
ADMIN_ROLE_ID=id_rol_admin
MODERATOR_ROLE_ID=id_rol_moderador
ROLE_SHERIFF=id_rol_sheriff
ROLE_UNDERSHERIFF=id_rol_undersheriff
# ... etc
```

### 5. Registrar Comandos Slash

```powershell
npm run deploy
```

Esto registrará todos los comandos en tu servidor de Discord.

### 6. Iniciar el Bot

```powershell
# Modo desarrollo (con auto-reload)
npm run dev

# Modo producción
npm start
```

---

## 📁 Estructura del Proyecto

```
discord-bot/
├── src/
│   ├── commands/          # Comandos slash
│   │   ├── ayuda.js
│   │   ├── rango.js
│   │   ├── stats.js
│   │   ├── formularios.js
│   │   ├── formulario.js
│   │   └── solicitar.js
│   ├── events/            # Event handlers
│   │   ├── ready.js
│   │   ├── interactionCreate.js
│   │   ├── modalSubmit.js
│   │   ├── solicitudSubmit.js
│   │   └── guildMemberUpdate.js
│   ├── config/            # Configuración
│   │   ├── api.js
│   │   └── database.js
│   ├── utils/             # Utilidades
│   │   ├── embeds.js
│   │   └── permissions.js
│   ├── index.js           # Punto de entrada
│   └── deploy-commands.js # Script de despliegue
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## 🎮 Uso

### Comandos Básicos

```
/ayuda                     → Ver todos los comandos
/rango                     → Ver tu perfil
/rango @usuario            → Ver perfil de otro usuario
/stats                     → Estadísticas del departamento
```

### Formularios

```
/formularios               → Ver todos los formularios
/formularios categoria:RH  → Filtrar por categoría
/formulario id:abc123      → Responder un formulario
```

### Solicitudes

```
/solicitar ascenso         → Solicitar ascenso
/solicitar vacaciones      → Solicitar vacaciones
/solicitar transferencia   → Solicitar transferencia
/solicitar licencia        → Solicitar licencia
```

---

## 🔧 Configuración Avanzada

### Obtener IDs de Discord

Para obtener IDs de canales, roles, o usuarios:

1. Activa **Modo Desarrollador** en Discord:
   - Configuración → Avanzado → Modo Desarrollador: ON
2. Click derecho en cualquier canal/rol/usuario
3. "Copiar ID"

### Colores Corporativos

Los colores del bot se definen en `src/utils/embeds.js`:

```javascript
export const COLORS = {
  PRIMARY: 0x2B5A3C,    // Verde LSCSD
  SUCCESS: 0x43B581,   // Verde éxito
  ERROR: 0xF04747,     // Rojo error
  WARNING: 0xFAA61A,   // Amarillo
  INFO: 0x3498DB,      // Azul
  GOLD: 0xF1C40F,      // Dorado
};
```

### Permisos de Comandos

Los permisos se definen en `src/utils/permissions.js`:

- `ADMIN` - Solo administradores
- `MODERATOR` - Moderadores o superior
- `SUPERVISOR` - Sargento o superior
- `OFFICER` - Cualquier oficial
- `PUBLIC` - Todos (por defecto)

---

## 📊 Integración con la API

El bot se comunica con la API del LSCSD para:

- ✅ Obtener información de usuarios y personajes
- ✅ Crear y enviar formularios
- ✅ Registrar solicitudes
- ✅ Obtener estadísticas
- ✅ Sincronizar roles

La configuración de la API está en `src/config/api.js`.

---

## 🐛 Troubleshooting

### El bot no responde

1. Verifica que el bot esté online en Discord
2. Revisa que los comandos estén registrados: `npm run deploy`
3. Verifica los permisos del bot en el servidor
4. Revisa la consola por errores

### Error: "Missing Access"

El bot necesita estos permisos en el servidor:
- Ver canales
- Enviar mensajes
- Insertar enlaces
- Usar comandos de aplicación
- Gestionar roles (para sync)

### Error de conexión a la API

1. Verifica que la API esté corriendo: `http://localhost:5241`
2. Verifica la variable `API_BASE_URL` en `.env`
3. Revisa los logs de la API

### Comandos no aparecen

1. Ejecuta `npm run deploy` nuevamente
2. Espera 1-2 minutos (los comandos pueden tardar)
3. Reinicia Discord (Ctrl+R)

---

## 📝 Próximas Características

- [ ] Dashboard web integrado
- [ ] Comandos de administración
- [ ] Sistema de tickets
- [ ] Estadísticas avanzadas con gráficos
- [ ] Notificaciones push
- [ ] Integración con FiveM
- [ ] Sistema de backup automático

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/NuevaFuncion`)
3. Commit tus cambios (`git commit -m 'Agregar nueva función'`)
4. Push a la rama (`git push origin feature/NuevaFuncion`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto es propiedad del **Los Santos County Sheriff's Department**.

---

## 💬 Soporte

Para soporte, contacta:
- **Discord:** LSCSD Official Server
- **Email:** support@lscsd.gov
- **Sitio Web:** https://lscsd.gov

---

## ⚙️ Comandos NPM

```powershell
npm start          # Iniciar bot
npm run dev        # Modo desarrollo con auto-reload
npm run deploy     # Registrar comandos slash
```

---

**Desarrollado con ❤️ para el LSCSD**

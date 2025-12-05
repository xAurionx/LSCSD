# 🤖 Configuración del Bot de Discord para LSCSD

## 📋 Descripción

El bot de Discord permite enviar mensajes directos (DMs) a los usuarios cuando hay actualizaciones en sus solicitudes de licencias de armas de fuego.

## 🛠️ Configuración del Bot

### 1. Crear el Bot en Discord Developer Portal

1. Ve a https://discord.com/developers/applications
2. Selecciona tu aplicación existente (la misma que usas para OAuth)
3. En el menú lateral, selecciona **Bot**
4. Si no has creado un bot, haz clic en **Add Bot**

### 2. Configurar Permisos del Bot

En la sección **Bot**, configura:

#### Privileged Gateway Intents
- ✅ **MESSAGE CONTENT INTENT** (si planeas leer mensajes)
- ⬜ **PRESENCE INTENT** (opcional)
- ⬜ **SERVER MEMBERS INTENT** (opcional)

#### Bot Permissions
Necesitas los siguientes permisos mínimos:
- ✅ **Send Messages**
- ✅ **Embed Links**

### 3. Obtener el Token del Bot

1. En la sección **Bot**, busca **TOKEN**
2. Haz clic en **Reset Token** (si es la primera vez)
3. Copia el token (lo necesitarás para la configuración)

⚠️ **IMPORTANTE**: Nunca compartas este token. Si lo expones, regenera uno nuevo inmediatamente.

### 4. Invitar el Bot a tu Servidor

1. Ve a la sección **OAuth2** > **URL Generator**
2. Selecciona los siguientes **scopes**:
   - ✅ `bot`
3. Selecciona los **Bot Permissions**:
   - ✅ Send Messages
   - ✅ Embed Links
4. Copia la URL generada y ábrela en tu navegador
5. Selecciona tu servidor y autoriza el bot

### 5. Configurar Variables de Entorno

Edita el archivo `backend/appsettings.json` o crea un archivo `.env`:

```json
{
  "Discord": {
    "ClientId": "TU_CLIENT_ID",
    "ClientSecret": "TU_CLIENT_SECRET",
    "BotToken": "TU_BOT_TOKEN_AQUI",
    "GuildId": "TU_SERVER_ID",
    "RedirectUri": "http://localhost:5500/auth/callback",
    "ApiEndpoint": "https://discord.com/api/v10"
  }
}
```

O en `.env`:
```env
DISCORD_BOT_TOKEN=tu_bot_token_aqui
```

### 6. Verificar Configuración

Asegúrate de que:
1. ✅ El bot esté en tu servidor de Discord
2. ✅ El bot tenga permisos para enviar mensajes
3. ✅ El token del bot esté configurado en `appsettings.json`
4. ✅ La API esté ejecutándose correctamente

## 🚀 Uso

### Enviar Mensaje de Texto Simple

El sistema envía automáticamente mensajes cuando un oficial:
- Aprueba una solicitud
- Solicita correcciones
- Rechaza una solicitud
- Procesa una licencia

### Enviar Mensaje Embed (Opcional)

Para mensajes más elaborados, puedes usar embeds con colores personalizados:

```javascript
await discordAPI.sendEmbedMessage(
  discordId,
  'Título del Mensaje',
  'Descripción del mensaje',
  'FFD700' // Color en hexadecimal (dorado)
)
```

### Colores Disponibles

- `5865F2` - Discord Blurple (por defecto)
- `57F287` - Verde (aprobado)
- `FEE75C` - Amarillo (correcciones)
- `ED4245` - Rojo (rechazado)
- `FFD700` - Dorado (procesado)

## 🔍 Verificación y Debugging

### Logs del Backend

Los mensajes de Discord generan logs en la consola del backend:

```
✅ Successfully sent DM to user 123456789
❌ Failed to send DM. Status: 403, Error: Cannot send messages to this user
```

### Errores Comunes

#### Error 403 - Cannot send messages to this user
**Causa**: El usuario tiene los DMs desactivados o ha bloqueado el bot.
**Solución**: Pide al usuario que:
1. Abra la configuración de privacidad del servidor
2. Active "Mensajes directos de miembros del servidor"

#### Error 401 - Unauthorized
**Causa**: Token del bot inválido o mal configurado.
**Solución**: 
1. Verifica que el token en `appsettings.json` sea correcto
2. Regenera el token si es necesario
3. Asegúrate de que el token tenga el prefijo "Bot " en las peticiones

#### Error 404 - Unknown User
**Causa**: El Discord ID del usuario es incorrecto.
**Solución**: Verifica que el Discord ID guardado en la solicitud sea válido.

## 📊 Flujo de Mensajes

```
Usuario envía solicitud → Sistema guarda Discord ID
                          ↓
Oficial revisa solicitud → Cambia estado (aprobado/rechazado/etc)
                          ↓
Sistema genera mensaje → Guarda en BD
                          ↓
Bot envía DM al usuario ← Usa Discord ID guardado
```

## 🔐 Seguridad

- ✅ El token del bot NUNCA se expone al frontend
- ✅ Solo el backend puede enviar mensajes
- ✅ Se requiere autenticación JWT para usar los endpoints
- ✅ Los mensajes se guardan en BD antes de enviarse
- ✅ Los errores de Discord no afectan el flujo principal

## 🧪 Pruebas

Para probar el bot:

1. Crea una solicitud de licencia con tu Discord ID
2. Como oficial, cambia el estado de la solicitud
3. Verifica que recibas un DM del bot
4. Revisa los logs del backend para confirmar el envío

## 📝 Notas Adicionales

- El bot puede enviar hasta 5 mensajes por segundo a diferentes usuarios
- Los DMs tienen un límite de 2000 caracteres
- Los embeds tienen límites de 256 caracteres en el título y 4096 en la descripción
- Discord puede ratelimitear si envías demasiados mensajes muy rápido

## 🆘 Soporte

Si tienes problemas:
1. Revisa los logs del backend
2. Verifica que el bot esté online en Discord
3. Confirma que los permisos estén correctamente configurados
4. Prueba enviando un mensaje de prueba usando Discord Developer Portal

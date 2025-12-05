# 📋 Integración del Bot de Discord - Resumen de Implementación

## ✅ Archivos Creados

### Backend

1. **`LSCSD.Application/Interfaces/IDiscordBotService.cs`**
   - Interface para el servicio del bot de Discord
   - Métodos: `SendDirectMessageAsync`, `SendEmbedMessageAsync`

2. **`LSCSD.Application/Services/DiscordBotService.cs`**
   - Implementación del servicio del bot
   - Crea canales DM con usuarios
   - Envía mensajes de texto y embeds
   - Manejo de errores y logging

3. **`LSCSD.API/Controllers/DiscordController.cs`**
   - Endpoints REST para enviar mensajes
   - `POST /api/discord/send-message` - Mensaje simple
   - `POST /api/discord/send-embed` - Mensaje embed
   - Requiere autenticación JWT

4. **`backend/DISCORD_BOT_SETUP.md`**
   - Guía completa de configuración
   - Instrucciones paso a paso
   - Troubleshooting y debugging

## 🔧 Archivos Modificados

### Backend

1. **`LSCSD.Application/DTOs/AuthDtos.cs`**
   - Agregados: `SendDiscordMessageDto`, `SendDiscordEmbedDto`
   - DTOs para envío de mensajes

2. **`LSCSD.API/Program.cs`**
   - Registrado `IDiscordBotService` en DI container
   - Servicio disponible para toda la aplicación

3. **`LSCSD.API/appsettings.json`**
   - Agregado campo `BotToken` en sección Discord
   - ⚠️ **Reemplazar "TU_BOT_TOKEN_AQUI" con token real**

4. **`backend/.env.example`**
   - Agregada variable `DISCORD_BOT_TOKEN`
   - Documentación actualizada

### Frontend

1. **`src/services/api.js`**
   - Agregado `discordAPI` con métodos:
     - `sendDirectMessage(discordId, message)`
     - `sendEmbedMessage(discordId, title, description, color)`

2. **`src/components/intranet/FirearmsSection.jsx`**
   - Importado `discordAPI`
   - Actualizada función `handleSendMessage`:
     - Guarda mensaje en BD
     - Envía mensaje vía Discord Bot
     - Manejo de errores mejorado
     - Feedback al usuario

## 🚀 Cómo Usar

### 1. Configurar el Bot en Discord

1. Ve a https://discord.com/developers/applications
2. Selecciona tu aplicación
3. Ve a la sección **Bot**
4. Copia el **Token**
5. Invita el bot a tu servidor con permisos de "Send Messages"

### 2. Configurar el Backend

Edita `backend/LSCSD.API/appsettings.json`:

```json
"Discord": {
  "ClientId": "1445878468930961671",
  "ClientSecret": "5kEaTyc5NirrN_OoXrOrlhCpWfn4aiFa",
  "BotToken": "PEGA_AQUI_TU_TOKEN_DEL_BOT",
  "GuildId": "903281207918346250",
  "RedirectUri": "http://localhost:5500/auth/callback",
  "ApiEndpoint": "https://discord.com/api/v10"
}
```

### 3. Reiniciar el Backend

```bash
cd backend/LSCSD.API
dotnet run
```

### 4. Probar la Funcionalidad

1. Abre la intranet en el navegador
2. Ve a Firearms Section
3. Abre una solicitud
4. Escribe un mensaje y haz clic en "Enviar a Discord"
5. El usuario debería recibir un DM del bot

## 📊 Flujo de Funcionamiento

```
[Oficial escribe mensaje] 
        ↓
[handleSendMessage se ejecuta]
        ↓
[1. Guarda mensaje en MongoDB]
        ↓
[2. Llama a discordAPI.sendDirectMessage]
        ↓
[Frontend POST → /api/discord/send-message]
        ↓
[Backend DiscordController recibe request]
        ↓
[DiscordBotService.SendDirectMessageAsync]
        ↓
[1. Crea canal DM con usuario]
[2. Envía mensaje al canal]
        ↓
[Usuario recibe DM en Discord] ✅
```

## 🔍 Verificación

### Logs del Backend
Si todo funciona correctamente, verás:
```
info: LSCSD.Application.Services.DiscordBotService[0]
      Successfully sent DM to user 123456789012345678
```

### Logs del Frontend
En la consola del navegador:
```
✅ Mensaje enviado vía Discord a: 123456789012345678
```

## ⚠️ Errores Comunes y Soluciones

### Error: "Discord Bot Token not configured"
**Solución**: Agrega el BotToken en `appsettings.json`

### Error: "Cannot send messages to this user"
**Solución**: El usuario tiene DMs desactivados. Debe activarlos en configuración de privacidad.

### Error: "Unauthorized (401)"
**Solución**: El token del bot es inválido. Regenera el token en Discord Developer Portal.

### El mensaje se guarda pero no se envía
**Solución**: 
1. Verifica que el backend esté corriendo
2. Revisa los logs del backend
3. Confirma que el bot esté en tu servidor

## 🎨 Personalización de Mensajes

### Mensajes Simples
```javascript
await discordAPI.sendDirectMessage(discordId, "Tu mensaje aquí")
```

### Mensajes Embed (con colores)
```javascript
await discordAPI.sendEmbedMessage(
  discordId,
  "🎉 Solicitud Aprobada",
  "Tu licencia ha sido aprobada exitosamente.",
  "57F287" // Verde
)
```

### Colores Recomendados
- Verde (`57F287`) - Aprobado
- Amarillo (`FEE75C`) - Correcciones necesarias
- Rojo (`ED4245`) - Rechazado
- Dorado (`FFD700`) - Procesado
- Azul (`5865F2`) - Información general

## 📝 Próximos Pasos

- [ ] Configurar el Bot Token en `appsettings.json`
- [ ] Reiniciar el backend
- [ ] Probar enviando un mensaje de prueba
- [ ] Configurar mensajes automáticos para cambios de estado
- [ ] Personalizar los templates de mensajes con embeds

## 🔐 Seguridad

✅ **Implementado**:
- Token del bot solo en backend
- Autenticación JWT requerida
- Validación de inputs
- Logging de errores

⚠️ **Importante**:
- NUNCA expongas el Bot Token en el frontend
- NUNCA subas el token a Git (usa .env o appsettings local)
- Regenera el token si se expone accidentalmente

## 📚 Recursos

- [Discord Developer Portal](https://discord.com/developers/applications)
- [Discord API Documentation](https://discord.com/developers/docs/intro)
- [Discord.js Guide](https://discordjs.guide/)
- `backend/DISCORD_BOT_SETUP.md` - Guía detallada de configuración

# 🔄 Chat Bidireccional con Discord - Actualización

## 📋 Resumen de Cambios

Se ha implementado la funcionalidad de **chat bidireccional** entre el sistema web y Discord. Ahora cuando un usuario responde por mensaje privado al bot, su respuesta aparece automáticamente en el chat de la web.

## ✅ Archivos Modificados

### Discord Bot

1. **`discord-bot/src/index.js`**
   - Agregados intents: `DirectMessages`, `DirectMessageTyping`
   - Agregado `partials: ['CHANNEL']` para manejar DMs

2. **`discord-bot/src/events/messageCreate.js`** (NUEVO)
   - Evento que escucha mensajes directos al bot
   - Envía los mensajes al backend vía POST
   - Maneja errores y confirmaciones

### Backend

3. **`LSCSD.Application/DTOs/AuthDtos.cs`**
   - Agregado `ReceiveDiscordMessageDto` para recibir mensajes del bot

4. **`LSCSD.Application/Interfaces/IFirearmLicenseService.cs`**
   - `AddCommunicationAsync(id, message, messageType, sender)` - Sobrecarga simplificada
   - `GetActiveApplicationByDiscordIdAsync(discordId)` - Busca solicitud activa por Discord ID

5. **`LSCSD.Application/Services/FirearmLicenseService.cs`**
   - Implementados los nuevos métodos
   - `GetActiveApplicationByDiscordIdAsync` busca solicitudes pendientes/activas

6. **`LSCSD.API/Controllers/DiscordController.cs`**
   - Agregado endpoint `POST /api/Discord/receive-message`
   - Endpoint público (sin autenticación) para el bot
   - Guarda mensajes de usuarios en la BD

### Frontend

7. **`src/components/intranet/FirearmsSection.jsx`**
   - Agregado polling cada 5 segundos para refrescar el chat
   - Auto-actualización cuando hay nuevos mensajes
   - Compatibilidad con ambos formatos de comunicación

## 🔄 Flujo Completo

### Oficial → Usuario
```
[Oficial escribe en web] 
    ↓
[Frontend POST → /api/discord/send-message]
    ↓
[Backend crea DM channel y envía mensaje]
    ↓
[Usuario recibe DM en Discord] ✅
```

### Usuario → Oficial
```
[Usuario responde DM al bot]
    ↓
[Bot escucha evento MessageCreate]
    ↓
[Bot POST → /api/Discord/receive-message]
    ↓
[Backend busca solicitud activa]
    ↓
[Backend guarda mensaje en BD]
    ↓
[Frontend polling detecta nuevo mensaje]
    ↓
[Chat se actualiza automáticamente] ✅
```

## 🚀 Configuración Requerida

### 1. Habilitar Intents en Discord Developer Portal

Ve a https://discord.com/developers/applications y en tu aplicación:

1. **Bot** → **Privileged Gateway Intents**
2. Activa:
   - ✅ **MESSAGE CONTENT INTENT**
   - ✅ **GUILD MESSAGES**
   - ✅ **DIRECT MESSAGES**

⚠️ **Importante**: Sin estos intents, el bot no podrá leer mensajes DM.

### 2. Reiniciar el Bot

```bash
cd discord-bot
npm start
```

Deberías ver en los logs:
```
📂 Cargando eventos...
   ✅ ready
   ✅ interactionCreate
   ✅ messageCreate  <-- NUEVO
   ...
```

### 3. Verificar Backend

El backend ya está configurado. Solo asegúrate de que esté corriendo:

```bash
cd backend/LSCSD.API
dotnet run
```

## 🧪 Pruebas

### Prueba 1: Oficial → Usuario
1. Abre una solicitud en la intranet
2. Escribe un mensaje y envía
3. Verifica que el usuario reciba el DM

### Prueba 2: Usuario → Oficial
1. Como usuario, responde al DM del bot
2. En la intranet, espera 5 segundos (polling)
3. El mensaje debería aparecer automáticamente en el chat

### Logs Esperados

**Bot (cuando recibe DM)**:
```
📩 DM recibido de Usuario#1234: Hola, tengo una pregunta
✅ Mensaje de Usuario#1234 enviado al backend
```

**Backend (cuando recibe del bot)**:
```
📩 Mensaje recibido del bot - Usuario: Usuario#1234 (123456789)
✅ Mensaje guardado en solicitud #507
```

**Frontend (consola del navegador)**:
```
Chat actualizado con nuevo mensaje
```

## 📊 Datos Guardados

Cuando un usuario envía un DM, se guarda:

```json
{
  "id": 1733123456789,
  "text": "Mensaje del usuario",
  "timestamp": "2025-12-05 14:30:00",
  "type": "user_reply",
  "sender": "Usuario#1234",
  "sentViaDiscord": true
}
```

## ⚙️ Configuración del Polling

El chat se refresca cada **5 segundos** automáticamente. Para cambiar el intervalo:

```javascript
// En FirearmsSection.jsx, línea ~175
const intervalId = setInterval(refreshChat, 5000) // 5000ms = 5 segundos
```

Valores recomendados:
- **3000** - Muy responsivo (más carga en servidor)
- **5000** - Balance óptimo (recomendado)
- **10000** - Menos carga, menos responsivo

## 🔍 Troubleshooting

### El bot no recibe mensajes DM

**Causa**: Intents no habilitados en Discord Developer Portal
**Solución**: 
1. Ve a Developer Portal → Tu App → Bot
2. Activa MESSAGE CONTENT INTENT
3. Guarda cambios
4. Reinicia el bot

### Los mensajes del usuario no aparecen en la web

**Causa**: Polling deshabilitado o error en el backend
**Solución**:
1. Abre consola del navegador, busca errores
2. Verifica que el backend esté corriendo
3. Revisa logs del backend para ver si recibió el mensaje

### Error: "No active application found"

**Causa**: El usuario no tiene solicitudes activas
**Solución**: El usuario debe tener una solicitud con estado:
- pending
- claimed
- correction
- rectified
- approved

(NO funcionará con solicitudes `processed` o `rejected`)

### El chat se actualiza pero pierde el scroll

**Solución**: Ya implementado - el `useEffect` solo actualiza si hay cambios reales.

## 🎨 Mejoras Futuras (Opcional)

- [ ] WebSockets para tiempo real (sin polling)
- [ ] Notificación visual cuando llega mensaje nuevo
- [ ] Sonido de notificación
- [ ] Indicador de "escribiendo..." cuando el usuario está respondiendo
- [ ] Historial completo de todas las conversaciones
- [ ] Búsqueda en el chat
- [ ] Archivos adjuntos en mensajes

## 📝 Notas Importantes

1. **Solo solicitudes activas**: Los mensajes DM solo se vinculan a solicitudes NO finalizadas
2. **Sin autenticación del bot**: El endpoint `receive-message` es público para el bot
3. **Polling local**: El refresh solo ocurre en el navegador del oficial que tiene la solicitud abierta
4. **Sin límite de mensajes**: Todos los mensajes se guardan en el array de comunicaciones

## ✅ Checklist de Implementación

- [x] Evento `messageCreate` en el bot
- [x] Endpoint `receive-message` en backend
- [x] Método `GetActiveApplicationByDiscordIdAsync` en servicio
- [x] Polling en frontend cada 5 segundos
- [x] Compatibilidad con ambos formatos de mensajes
- [x] Logging completo en bot y backend
- [x] Manejo de errores en todos los niveles
- [ ] Habilitar intents en Discord Developer Portal
- [ ] Reiniciar el bot
- [ ] Probar flujo completo

---

**Estado**: ✅ Implementación completa - Listo para configuración y pruebas

# 🎮 Autenticación con Discord OAuth

## 📋 Descripción General

El sistema de LSCSD utiliza **Discord OAuth2** para la autenticación de usuarios. Los usuarios no se registran con formularios tradicionales, sino que inician sesión con su cuenta de Discord y el sistema captura:

- **Token de acceso** de Discord
- **Usuario de Discord** (username, avatar, email)
- **Roles del servidor** de Discord

## 🏗️ Arquitectura

### Modelo de Usuario

```csharp
public class User : BaseEntity
{
    // Discord Authentication
    public string DiscordId { get; set; }
    public string DiscordUsername { get; set; }
    public string? DiscordDiscriminator { get; set; }
    public string? DiscordAvatar { get; set; }
    public string? DiscordEmail { get; set; }
    public string AccessToken { get; set; }
    public string? RefreshToken { get; set; }
    public DateTime? TokenExpiry { get; set; }
    
    // Discord Roles (from server)
    public List<string> DiscordRoles { get; set; }
    
    // Application Roles (mapped from Discord roles)
    public List<string> ApplicationRoles { get; set; }
    
    // LSCSD Profile
    public string? BadgeNumber { get; set; }
    public string? Rank { get; set; }
    public string? Department { get; set; }
}
```

## 🔑 Configuración de Discord

### 1. Crear Aplicación en Discord Developer Portal

1. Ve a https://discord.com/developers/applications
2. Crea una nueva aplicación
3. En **OAuth2**, agrega esta Redirect URI:
   ```
   http://localhost:5173/auth/callback
   ```
4. Copia el **Client ID** y **Client Secret**

### 2. Configurar Variables de Entorno

Edita `backend/.env`:

```env
# Discord OAuth Configuration
DISCORD_CLIENT_ID=tu_client_id_aqui
DISCORD_CLIENT_SECRET=tu_client_secret_aqui
DISCORD_GUILD_ID=tu_server_id_aqui
DISCORD_REDIRECT_URI=http://localhost:5173/auth/callback
```

### 3. Obtener IDs de Roles del Servidor

1. En Discord, activa el **Modo Desarrollador**:
   - Configuración → Avanzado → Modo desarrollador
2. Haz clic derecho en un rol → Copiar ID
3. Actualiza `appsettings.json`:

```json
{
  "Discord": {
    "ClientId": "",
    "ClientSecret": "",
    "GuildId": "",
    "RoleMapping": {
      "1234567890": "Officer",
      "9876543210": "Sergeant",
      "1111111111": "Lieutenant",
      "2222222222": "Captain",
      "3333333333": "Admin"
    }
  }
}
```

## 🔄 Flujo de Autenticación

### 1. Frontend: Iniciar OAuth

```javascript
// React: Redirect al Discord OAuth
const loginWithDiscord = () => {
  const clientId = 'tu_client_id';
  const redirectUri = 'http://localhost:5173/auth/callback';
  const scope = 'identify email guilds.members.read';
  
  window.location.href = `https://discord.com/oauth2/authorize?` +
    `client_id=${clientId}&` +
    `redirect_uri=${encodeURIComponent(redirectUri)}&` +
    `response_type=code&` +
    `scope=${encodeURIComponent(scope)}`;
};
```

### 2. Frontend: Callback Handler

```javascript
// src/pages/AuthCallbackPage.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AuthCallbackPage() {
  const navigate = useNavigate();
  
  useEffect(() => {
    const handleCallback = async () => {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('code');
      
      if (code) {
        try {
          const response = await axios.post('http://localhost:5241/api/auth/discord/callback', {
            code: code,
            redirectUri: 'http://localhost:5173/auth/callback'
          });
          
          // Guardar datos de sesión
          const { data } = response.data;
          localStorage.setItem('userId', data.userId);
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data));
          
          // Redirigir al dashboard
          navigate('/dashboard');
        } catch (error) {
          console.error('Error de autenticación:', error);
          navigate('/login?error=auth_failed');
        }
      }
    };
    
    handleCallback();
  }, [navigate]);
  
  return <div>Autenticando con Discord...</div>;
}
```

### 3. Backend: Procesar Autenticación

El endpoint `POST /api/auth/discord/callback` realiza:

1. **Intercambia el code por access token**
2. **Obtiene info del usuario** de Discord
3. **Obtiene roles del servidor** de Discord
4. **Crea o actualiza** el usuario en MongoDB
5. **Mapea roles de Discord** a roles de aplicación
6. **Retorna sesión** con token y permisos

## 📡 Endpoints de API

### Autenticación

```http
POST /api/auth/discord/callback
Content-Type: application/json

{
  "code": "authorization_code_from_discord",
  "redirectUri": "http://localhost:5173/auth/callback"
}

Response:
{
  "success": true,
  "message": "Autenticación exitosa",
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "discordUsername": "username#1234",
    "discordAvatar": "avatar_hash",
    "applicationRoles": ["Officer", "Admin"],
    "discordRoles": ["1234567890", "9876543210"],
    "badgeNumber": "B-12345",
    "rank": "Sergeant",
    "department": "Patrol",
    "token": "access_token",
    "tokenExpiry": "2024-12-03T10:00:00Z"
  }
}
```

### Refrescar Token

```http
POST /api/auth/refresh
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439011"
}
```

### Cerrar Sesión

```http
POST /api/auth/logout
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439011"
}
```

### Obtener Perfil

```http
GET /api/auth/profile/{userId}
```

### Actualizar Roles (Solo Admin)

```http
PUT /api/auth/roles/{userId}
Content-Type: application/json

{
  "applicationRoles": ["Officer", "Sergeant"]
}
```

### Actualizar Perfil

```http
PUT /api/auth/profile/{userId}
Content-Type: application/json

{
  "badgeNumber": "B-12345",
  "rank": "Sergeant",
  "department": "Patrol"
}
```

## 🛡️ Roles y Permisos

### Roles de Aplicación

- **Citizen** - Usuario básico (por defecto)
- **Officer** - Oficial de policía
- **Sergeant** - Sargento
- **Lieutenant** - Teniente
- **Captain** - Capitán
- **Admin** - Administrador

### Mapeo Automático

Los roles de Discord se mapean automáticamente a roles de aplicación según la configuración en `appsettings.json`.

### Verificar Permisos

```javascript
// Frontend: Verificar si usuario tiene rol
const hasRole = (requiredRole) => {
  const user = JSON.parse(localStorage.getItem('user'));
  return user?.applicationRoles?.includes(requiredRole);
};

// Uso:
if (hasRole('Admin')) {
  // Mostrar opciones de admin
}
```

## 🔒 Seguridad

### Tokens

- Los **access tokens** de Discord se almacenan en MongoDB
- Los **refresh tokens** permiten renovar la sesión
- Los tokens expiran según la configuración de Discord (generalmente 7 días)

### Middleware de Autorización (Próximamente)

Puedes crear middleware para proteger rutas:

```csharp
[Authorize(Roles = "Officer,Admin")]
[HttpGet("protected-endpoint")]
public IActionResult ProtectedEndpoint() { }
```

## 📝 Ejemplo Completo Frontend

```javascript
// src/context/AuthContext.jsx
import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = () => {
    const clientId = import.meta.env.VITE_DISCORD_CLIENT_ID;
    const redirectUri = 'http://localhost:5173/auth/callback';
    const scope = 'identify email guilds.members.read';
    
    window.location.href = `https://discord.com/oauth2/authorize?` +
      `client_id=${clientId}&` +
      `redirect_uri=${encodeURIComponent(redirectUri)}&` +
      `response_type=code&` +
      `scope=${encodeURIComponent(scope)}`;
  };

  const logout = async () => {
    try {
      await axios.post('http://localhost:5241/api/auth/logout', {
        userId: user.userId
      });
    } finally {
      localStorage.clear();
      setUser(null);
      window.location.href = '/';
    }
  };

  const hasRole = (role) => {
    return user?.applicationRoles?.includes(role);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, hasRole, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
```

## 🚀 Próximos Pasos

1. Configurar tu aplicación de Discord
2. Copiar Client ID y Client Secret al `.env`
3. Obtener IDs de roles del servidor
4. Implementar el frontend con OAuth
5. Probar el flujo completo

## 📚 Recursos

- [Discord OAuth2 Docs](https://discord.com/developers/docs/topics/oauth2)
- [Discord Developer Portal](https://discord.com/developers/applications)
- [OAuth2 Authorization Flow](https://discord.com/developers/docs/topics/oauth2#authorization-code-grant)

---

**¡Tu sistema ahora usa Discord para autenticación! 🎮**

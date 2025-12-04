import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = () => {
    try {
      const token = localStorage.getItem('authToken');
      const userId = localStorage.getItem('userId');
      const username = localStorage.getItem('discordUsername');
      const avatar = localStorage.getItem('discordAvatar');
      const roles = localStorage.getItem('applicationRoles');
      const characters = localStorage.getItem('characters');
      const savedCharacter = localStorage.getItem('selectedCharacter');

      if (token && userId && username) {
        setUser({
          id: userId,
          username: username,
          avatar: avatar || '/assets/no-avatar.png',
          roles: roles ? JSON.parse(roles) : [],
          characters: characters ? JSON.parse(characters) : [],
          token: token
        });

        // Cargar personaje seleccionado
        if (savedCharacter) {
          try {
            setSelectedCharacter(JSON.parse(savedCharacter));
          } catch (error) {
            console.error('Error al cargar personaje guardado:', error);
          }
        }
      } else {
        setUser(null);
        setSelectedCharacter(null);
      }
    } catch (error) {
      console.error('Error al verificar autenticación:', error);
      setUser(null);
      setSelectedCharacter(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = (userData) => {
    try {
      console.log('Login con datos:', userData);
      
      // Guardar datos en localStorage solo si existen
      if (userData.token) {
        localStorage.setItem('authToken', userData.token);
        localStorage.setItem('token', userData.token); // Para compatibilidad con api.js
      }
      if (userData.userId) localStorage.setItem('userId', userData.userId);
      if (userData.discordUsername) localStorage.setItem('discordUsername', userData.discordUsername);
      if (userData.discordAvatar) localStorage.setItem('discordAvatar', userData.discordAvatar);
      if (userData.applicationRoles) localStorage.setItem('applicationRoles', JSON.stringify(userData.applicationRoles));
      if (userData.characters) localStorage.setItem('characters', JSON.stringify(userData.characters));

      // Actualizar estado
      setUser({
        id: userData.userId,
        username: userData.discordUsername,
        avatar: userData.discordAvatar || '/assets/no-avatar.png',
        roles: userData.applicationRoles || [],
        characters: userData.characters || [],
        token: userData.token
      });
    } catch (error) {
      console.error('Error al hacer login:', error);
    }
  };

  const logout = () => {
    try {
      // Limpiar localStorage
      localStorage.removeItem('authToken');
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      localStorage.removeItem('discordUsername');
      localStorage.removeItem('discordAvatar');
      localStorage.removeItem('applicationRoles');
      localStorage.removeItem('characters');
      localStorage.removeItem('selectedCharacter');

      // Actualizar estado
      setUser(null);
      setSelectedCharacter(null);
    } catch (error) {
      console.error('Error al hacer logout:', error);
    }
  };

  const isAuthenticated = () => {
    return user !== null && user.token !== null;
  };

  const hasRole = (role) => {
    // Primero verificar roles del personaje seleccionado
    const characterRoles = selectedCharacter?.applicationRoles || [];
    if (characterRoles.includes(role)) return true;
    
    // Fallback a roles del usuario (por compatibilidad)
    return user?.roles?.includes(role) || false;
  };

  const isOfficer = () => {
    // Verificar roles del personaje seleccionado primero
    const characterRoles = selectedCharacter?.applicationRoles || [];
    const officerRoles = ['Officer', 'Admin', 'Sergeant', 'Lieutenant', 'Captain', 
                          'Cadete', 'Cabo', 'Sargento', 'Teniente', 'Capitán', 
                          'Undersheriff', 'Sheriff'];
    
    const hasOfficerRole = officerRoles.some(role => characterRoles.includes(role));
    if (hasOfficerRole) return true;
    
    // Fallback a roles del usuario (por compatibilidad)
    return hasRole('Officer') || hasRole('Admin') || hasRole('Sergeant') || 
           hasRole('Lieutenant') || hasRole('Captain') || 
           hasRole('Cadete') || hasRole('Cabo') || hasRole('Sargento') || 
           hasRole('Teniente') || hasRole('Capitán') || 
           hasRole('Undersheriff') || hasRole('Sheriff');
  };

  const value = {
    user,
    selectedCharacter,
    loading,
    login,
    logout,
    isAuthenticated,
    hasRole,
    isOfficer,
    checkAuth
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}

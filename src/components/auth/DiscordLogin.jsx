import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import '../../styles/auth/DiscordLogin.css';

const DiscordLogin = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Prevenir múltiples llamadas con el mismo código
  const processingCode = useRef(null);
  const hasProcessed = useRef(false);

  useEffect(() => {
    // Si ya está autenticado, redirigir
    if (isAuthenticated()) {
      navigate('/');
      return;
    }

    // Manejar el callback de Discord
    const code = searchParams.get('code');
    
    if (code && !hasProcessed.current && processingCode.current !== code) {
      processingCode.current = code;
      handleDiscordCallback(code);
    }
  }, [searchParams, isAuthenticated, navigate]);

  const handleDiscordCallback = async (code) => {
    if (hasProcessed.current) {
      console.log('[DEBUG] Código ya procesado, ignorando llamada duplicada');
      return;
    }
    
    setLoading(true);
    setError(null);
    hasProcessed.current = true;

    try {
      console.log('[DEBUG] Enviando código a backend...');
      const response = await api.post('/auth/discord/callback', {
        code: code,
        redirectUri: window.location.origin + '/auth/callback'
      });

      console.log('Respuesta del servidor:', response.data);

      // Los datos vienen en response.data.data
      const loginData = response.data.data;
      
      // Usar el contexto de autenticación para guardar los datos
      login(loginData);

      // Redirigir según el rol del usuario
      const { applicationRoles } = loginData;
      if (applicationRoles.includes('Officer')) {
        navigate('/intranet');
      } else {
        navigate('/');
      }
    } catch (err) {
      console.error('Error en autenticación:', err);
      setError(err.response?.data?.message || 'Error al iniciar sesión con Discord');
      hasProcessed.current = false; // Permitir reintentar en caso de error
      setLoading(false);
    }
  };

  const handleDiscordLogin = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get('/auth/discord/login-url');
      const { url } = response.data;
      
      // Redirigir al usuario a Discord para autenticación
      window.location.href = url;
    } catch (err) {
      console.error('Error al obtener URL de login:', err);
      setError('Error al conectar con Discord');
      setLoading(false);
    }
  };

  return (
    <div className="discord-login-container">
      <div className="discord-login-card">
        <div className="discord-login-header">
          <img 
            src="/assets/lscsd-logo.png" 
            alt="LSCSD Logo" 
            className="lscsd-logo"
          />
          <h1>Bienvenido a LSCSD</h1>
          <p>Inicia sesión con tu cuenta de Discord</p>
        </div>

        {error && (
          <div className="error-message">
            <i className="fas fa-exclamation-circle"></i>
            <span>{error}</span>
          </div>
        )}

        <button 
          className="discord-login-button"
          onClick={handleDiscordLogin}
          disabled={loading}
        >
          {loading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              <span>Conectando...</span>
            </>
          ) : (
            <>
              <i className="fab fa-discord"></i>
              <span>Iniciar sesión con Discord</span>
            </>
          )}
        </button>

        <div className="login-info">
          <p>
            <i className="fas fa-info-circle"></i>
            Necesitas ser miembro del servidor de Discord de LSCSD para acceder
          </p>
        </div>
      </div>
    </div>
  );
};

export default DiscordLogin;

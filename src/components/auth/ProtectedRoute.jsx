import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ProtectedRoute = ({ children, requireOfficer = false }) => {
  const { isAuthenticated, isOfficer, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        fontSize: '18px',
        color: '#666'
      }}>
        <i className="fas fa-spinner fa-spin" style={{ marginRight: '10px' }}></i>
        Verificando autenticación...
      </div>
    );
  }

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (requireOfficer && !isOfficer()) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        padding: '20px',
        textAlign: 'center'
      }}>
        <i className="fas fa-exclamation-triangle" style={{ fontSize: '48px', color: '#e74c3c', marginBottom: '20px' }}></i>
        <h2 style={{ color: '#2c3e50', marginBottom: '10px' }}>Acceso Denegado</h2>
        <p style={{ color: '#7f8c8d', marginBottom: '20px' }}>
          No tienes permisos para acceder a esta sección. Solo el personal del LSCSD puede acceder a la intranet.
        </p>
        <a href="/" style={{
          padding: '12px 24px',
          background: '#3498db',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '8px',
          transition: 'background 0.3s'
        }}>
          Volver al inicio
        </a>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;

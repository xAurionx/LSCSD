import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import '../../styles/pages/MyApplications.css';

const MyApplications = () => {
  const { selectedCharacter } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [filter, setFilter] = useState('all'); // all, pending, approved, rejected

  useEffect(() => {
    if (selectedCharacter) {
      fetchApplications();
    }
  }, [selectedCharacter]);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/firearmLicenses/my-applications/${selectedCharacter.id}`);
      setApplications(response.data);
    } catch (error) {
      console.error('Error al cargar solicitudes:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { text: 'Pendiente', class: 'status-pending' },
      approved: { text: 'Aprobada', class: 'status-approved' },
      rejected: { text: 'Rechazada', class: 'status-rejected' },
      'in-review': { text: 'En Revisión', class: 'status-review' }
    };
    const statusInfo = statusMap[status.toLowerCase()] || { text: status, class: '' };
    return <span className={`status-badge ${statusInfo.class}`}>{statusInfo.text}</span>;
  };

  const getLicenseTypeText = (type) => {
    const types = {
      'PF': 'Porte de Armas',
      'Citizen': 'Licencia Civil',
      'Police': 'Licencia Policial'
    };
    return types[type] || type;
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedApp) return;

    try {
      const response = await api.post(`/firearmLicenses/${selectedApp.id}/communication`, {
        message: newMessage,
        sender: `${selectedCharacter.characterName} ${selectedCharacter.characterLastName}`,
        messageType: 'applicant'
      });

      setSelectedApp(response.data);
      setNewMessage('');
      fetchApplications(); // Refresh list
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
    }
  };

  const parseCommunications = (communicationsStr) => {
    try {
      if (!communicationsStr || communicationsStr === '[]') return [];
      return JSON.parse(communicationsStr);
    } catch {
      return [];
    }
  };

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status.toLowerCase() === filter;
  });

  if (!selectedCharacter) {
    return (
      <div className="my-applications-container">
        <div className="no-character-message">
          <h2>Selecciona un personaje</h2>
          <p>Debes seleccionar un personaje para ver tus solicitudes</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="my-applications-container">
        <div className="loading">Cargando solicitudes...</div>
      </div>
    );
  }

  return (
    <div className="my-applications-container">
      <div className="applications-header">
        <h1>Mis Solicitudes</h1>
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            Todas ({applications.length})
          </button>
          <button 
            className={filter === 'pending' ? 'active' : ''} 
            onClick={() => setFilter('pending')}
          >
            Pendientes ({applications.filter(a => a.status === 'pending').length})
          </button>
          <button 
            className={filter === 'approved' ? 'active' : ''} 
            onClick={() => setFilter('approved')}
          >
            Aprobadas ({applications.filter(a => a.status === 'approved').length})
          </button>
          <button 
            className={filter === 'rejected' ? 'active' : ''} 
            onClick={() => setFilter('rejected')}
          >
            Rechazadas ({applications.filter(a => a.status === 'rejected').length})
          </button>
        </div>
      </div>

      {filteredApplications.length === 0 ? (
        <div className="no-applications">
          <p>No tienes solicitudes {filter !== 'all' ? `con estado "${filter}"` : ''}</p>
        </div>
      ) : (
        <div className="applications-grid">
          <div className="applications-list">
            {filteredApplications.map((app) => (
              <div 
                key={app.id} 
                className={`application-card ${selectedApp?.id === app.id ? 'active' : ''}`}
                onClick={() => setSelectedApp(app)}
              >
                <div className="application-header">
                  <h3>{getLicenseTypeText(app.licenseType)}</h3>
                  {getStatusBadge(app.status)}
                </div>
                <div className="application-info">
                  <p><strong>Nº Solicitud:</strong> {app.applicationNumber}</p>
                  <p><strong>Fecha:</strong> {new Date(app.createdAt).toLocaleDateString()}</p>
                  {app.reviewedBy && (
                    <p><strong>Revisado por:</strong> {app.reviewedBy}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {selectedApp && (
            <div className="application-details">
              <div className="details-header">
                <h2>Detalles de la Solicitud</h2>
                {getStatusBadge(selectedApp.status)}
              </div>

              <div className="details-content">
                <div className="detail-section">
                  <h3>Información General</h3>
                  <p><strong>Tipo de Licencia:</strong> {getLicenseTypeText(selectedApp.licenseType)}</p>
                  <p><strong>Número de Solicitud:</strong> {selectedApp.applicationNumber}</p>
                  <p><strong>Fecha de Solicitud:</strong> {new Date(selectedApp.createdAt).toLocaleDateString()}</p>
                  {selectedApp.licenseNumber && (
                    <p><strong>Número de Licencia:</strong> {selectedApp.licenseNumber}</p>
                  )}
                  {selectedApp.expirationDate && (
                    <p><strong>Fecha de Expiración:</strong> {new Date(selectedApp.expirationDate).toLocaleDateString()}</p>
                  )}
                </div>

                {selectedApp.status === 'rejected' && selectedApp.rejectionReason && (
                  <div className="detail-section rejection-reason">
                    <h3>Motivo de Rechazo</h3>
                    <p>{selectedApp.rejectionReason}</p>
                  </div>
                )}

                <div className="detail-section communications-section">
                  <h3>Comunicaciones con Deputy</h3>
                  <div className="communications-list">
                    {parseCommunications(selectedApp.communications).length === 0 ? (
                      <p className="no-messages">No hay mensajes aún</p>
                    ) : (
                      parseCommunications(selectedApp.communications).map((comm) => (
                        <div 
                          key={comm.id} 
                          className={`message ${comm.type === 'applicant' ? 'message-sent' : 'message-received'}`}
                        >
                          <div className="message-header">
                            <strong>{comm.sender}</strong>
                            <span className="message-time">
                              {new Date(comm.timestamp).toLocaleString()}
                            </span>
                          </div>
                          <p className="message-text">{comm.text}</p>
                        </div>
                      ))
                    )}
                  </div>

                  {selectedApp.status === 'pending' || selectedApp.status === 'in-review' ? (
                    <div className="message-input">
                      <textarea
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Escribe un mensaje al deputy..."
                        rows="3"
                      />
                      <button 
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                      >
                        Enviar Mensaje
                      </button>
                    </div>
                  ) : (
                    <p className="chat-closed">
                      El chat está cerrado porque la solicitud ha sido {selectedApp.status === 'approved' ? 'aprobada' : 'rechazada'}.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MyApplications;

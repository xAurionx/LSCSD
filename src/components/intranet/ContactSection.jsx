import { useState, useEffect } from 'react'
import { contactAPI } from '../../services/api'
import '../../styles/intranet/ContactSection.css'

function ContactSection() {
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Cargar mensajes desde el backend
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true)
        const data = await contactAPI.getAll()
        setMessages(data)
        setError(null)
      } catch (err) {
        console.error('Error loading messages:', err)
        setError('Error al cargar los mensajes')
      } finally {
        setLoading(false)
      }
    }

    fetchMessages()
  }, [])

  // Mapear mensajes del backend al formato del frontend
  const mappedMessages = messages.map(msg => ({
    id: msg.id,
    name: msg.name,
    email: msg.email,
    phone: msg.phone || 'N/A',
    subject: msg.subject,
    message: msg.message,
    date: msg.createdAt ? new Date(msg.createdAt).toLocaleString('es-ES') : 'N/A',
    status: msg.status === 'Nuevo' ? 'new' : msg.status === 'En Progreso' ? 'in-progress' : msg.status === 'Respondido' ? 'resolved' : 'new',
    priority: 'medium' // Por ahora todos tienen prioridad media
  }))

  const filteredMessages = mappedMessages.filter(msg => {
    const matchesSearch = 
      msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || msg.status === filterStatus
    const matchesPriority = filterPriority === 'all' || msg.priority === filterPriority
    return matchesSearch && matchesStatus && matchesPriority
  })

  const handleStatusChange = (messageId, newStatus) => {
    setMessages(messages.map(msg => 
      msg.id === messageId ? { ...msg, status: newStatus } : msg
    ))
    // Actualizar el mensaje seleccionado si es el que se está modificando
    if (selectedMessage?.id === messageId) {
      setSelectedMessage({ ...selectedMessage, status: newStatus })
    }
  }

  // Mostrar loading
  if (loading) {
    return (
      <div className="contact-section">
        <div className="loading-container">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Cargando mensajes...</p>
        </div>
      </div>
    )
  }

  // Mostrar error
  if (error) {
    return (
      <div className="contact-section">
        <div className="error-container">
          <i className="fas fa-exclamation-triangle"></i>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="btn-retry">
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'urgent': return '#dc3545'
      case 'high': return '#fd7e14'
      case 'medium': return '#ffc107'
      case 'low': return '#28a745'
      default: return '#6c757d'
    }
  }

  const getPriorityText = (priority) => {
    switch(priority) {
      case 'urgent': return 'Urgente'
      case 'high': return 'Alta'
      case 'medium': return 'Media'
      case 'low': return 'Baja'
      default: return priority
    }
  }

  const getStatusText = (status) => {
    switch(status) {
      case 'new': return 'Nuevo'
      case 'in-progress': return 'En Progreso'
      case 'resolved': return 'Resuelto'
      default: return status
    }
  }

  const newMessages = mappedMessages.filter(m => m.status === 'new').length
  const inProgressMessages = mappedMessages.filter(m => m.status === 'in-progress').length
  const resolvedMessages = mappedMessages.filter(m => m.status === 'resolved').length

  return (
    <div className="contact-section">
      {/* Header */}
      <div className="contact-header">
        <div className="header-info">
          <h2><i className="fas fa-envelope"></i> Mensajes de Contacto</h2>
          <p>Gestiona todos los mensajes recibidos a través del formulario de contacto</p>
        </div>
        <div className="header-stats">
          <div className="stat-box new-stat">
            <span className="stat-value">{newMessages}</span>
            <span className="stat-label">Nuevos</span>
          </div>
          <div className="stat-box progress-stat">
            <span className="stat-value">{inProgressMessages}</span>
            <span className="stat-label">En Progreso</span>
          </div>
          <div className="stat-box resolved-stat">
            <span className="stat-value">{resolvedMessages}</span>
            <span className="stat-label">Resueltos</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input 
            type="text"
            placeholder="Buscar por nombre, email o asunto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">Todos los Estados</option>
            <option value="new">Nuevos</option>
            <option value="in-progress">En Progreso</option>
            <option value="resolved">Resueltos</option>
          </select>
          <select 
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="filter-select"
          >
            <option value="all">Todas las Prioridades</option>
            <option value="urgent">Urgente</option>
            <option value="high">Alta</option>
            <option value="medium">Media</option>
            <option value="low">Baja</option>
          </select>
        </div>
      </div>

      {/* Messages List */}
      <div className="messages-container">
        <div className="messages-list">
          {filteredMessages.map(msg => (
            <div 
              key={msg.id} 
              className={`message-item ${selectedMessage?.id === msg.id ? 'selected' : ''}`}
              onClick={() => setSelectedMessage(msg)}
            >
              <div className="message-item-header">
                <div className="sender-info">
                  <span className="sender-name">{msg.name}</span>
                  <span className="sender-email">{msg.email}</span>
                </div>
                <span 
                  className="priority-badge" 
                  style={{ 
                    backgroundColor: `${getPriorityColor(msg.priority)}20`,
                    color: getPriorityColor(msg.priority),
                    borderColor: getPriorityColor(msg.priority)
                  }}
                >
                  {getPriorityText(msg.priority)}
                </span>
              </div>
              <div className="message-subject">{msg.subject}</div>
              <div className="message-preview">{msg.message.substring(0, 100)}...</div>
              <div className="message-meta">
                <span className="message-date">
                  <i className="fas fa-clock"></i> {msg.date}
                </span>
                <span className={`status-badge status-${msg.status}`}>
                  {getStatusText(msg.status)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Message Detail */}
        {selectedMessage ? (
          <div className="message-detail">
            <div className="detail-header">
              <div className="detail-title">
                <h3>{selectedMessage.subject}</h3>
                <span 
                  className="priority-badge-large" 
                  style={{ 
                    backgroundColor: `${getPriorityColor(selectedMessage.priority)}20`,
                    color: getPriorityColor(selectedMessage.priority),
                    borderColor: getPriorityColor(selectedMessage.priority)
                  }}
                >
                  <i className="fas fa-exclamation-circle"></i> {getPriorityText(selectedMessage.priority)}
                </span>
              </div>
              <button className="btn-close-detail" onClick={() => setSelectedMessage(null)}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="detail-sender">
              <div className="sender-avatar">
                <i className="fas fa-user"></i>
              </div>
              <div className="sender-details">
                <h4>{selectedMessage.name}</h4>
                <p><i className="fas fa-envelope"></i> {selectedMessage.email}</p>
                <p><i className="fas fa-phone"></i> {selectedMessage.phone}</p>
                <p><i className="fas fa-calendar"></i> {selectedMessage.date}</p>
              </div>
            </div>

            <div className="detail-body">
              <h4>Mensaje:</h4>
              <p>{selectedMessage.message}</p>
            </div>

            <div className="detail-actions">
              <h4>Cambiar Estado:</h4>
              <div className="status-buttons">
                <button 
                  className={`btn-status ${selectedMessage.status === 'new' ? 'active' : ''}`}
                  onClick={() => handleStatusChange(selectedMessage.id, 'new')}
                >
                  <i className="fas fa-star"></i> Nuevo
                </button>
                <button 
                  className={`btn-status ${selectedMessage.status === 'in-progress' ? 'active' : ''}`}
                  onClick={() => handleStatusChange(selectedMessage.id, 'in-progress')}
                >
                  <i className="fas fa-spinner"></i> En Progreso
                </button>
                <button 
                  className={`btn-status ${selectedMessage.status === 'resolved' ? 'active' : ''}`}
                  onClick={() => handleStatusChange(selectedMessage.id, 'resolved')}
                >
                  <i className="fas fa-check-circle"></i> Resuelto
                </button>
              </div>

              <div className="action-buttons">
                <button className="btn-reply">
                  <i className="fas fa-reply"></i> Responder
                </button>
                <button className="btn-archive">
                  <i className="fas fa-archive"></i> Archivar
                </button>
                <button className="btn-delete">
                  <i className="fas fa-trash"></i> Eliminar
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="no-message-selected">
            <i className="fas fa-envelope-open"></i>
            <p>Selecciona un mensaje para ver los detalles</p>
          </div>
        )}
      </div>

      {filteredMessages.length === 0 && (
        <div className="no-results">
          <i className="fas fa-search"></i>
          <p>No se encontraron mensajes con los filtros seleccionados</p>
        </div>
      )}
    </div>
  )
}

export default ContactSection

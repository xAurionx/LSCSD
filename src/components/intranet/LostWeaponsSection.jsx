import { useState, useEffect } from 'react'
import { lostWeaponsAPI } from '../../services/api'
import '../../styles/intranet/LostWeaponsSection.css'

function LostWeaponsSection() {
  const [weapons, setWeapons] = useState([])
  const [selectedWeapon, setSelectedWeapon] = useState(null)
  const [chatMessage, setChatMessage] = useState('')
  const [chatHistory, setChatHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchSerial, setSearchSerial] = useState('')

  useEffect(() => {
    loadWeapons()
  }, [])

  const loadWeapons = async () => {
    try {
      setLoading(true)
      const data = await lostWeaponsAPI.getAll()
      setWeapons(data)
      setError(null)
    } catch (err) {
      console.error('Error loading lost weapons:', err)
      setError('Error al cargar las armas perdidas')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    if (!searchSerial.trim()) {
      loadWeapons()
      return
    }
    
    try {
      setLoading(true)
      const data = await lostWeaponsAPI.searchBySerial(searchSerial)
      setWeapons(data)
      setError(null)
    } catch (err) {
      console.error('Error searching weapons:', err)
      setError('Error al buscar armas')
    } finally {
      setLoading(false)
    }
  }

  const handleViewWeapon = (weapon) => {
    setSelectedWeapon(weapon)
    
    // Cargar historial de comunicaciones desde el backend
    if (weapon.communications) {
      try {
        const communications = JSON.parse(weapon.communications)
        const formattedChat = communications.map((comm, index) => ({
          id: index + 1,
          text: comm.message,
          timestamp: new Date(comm.timestamp).toLocaleString('es-ES'),
          type: comm.messageType,
          sender: comm.sender,
          sentViaDiscord: true
        }))
        setChatHistory(formattedChat)
      } catch (err) {
        console.error('Error parsing communications:', err)
        setChatHistory([])
      }
    } else {
      setChatHistory([])
    }
  }

  const handleCloseWeapon = () => {
    setSelectedWeapon(null)
    setChatHistory([])
    setChatMessage('')
  }

  const handleSendMessage = async (messageType = 'custom') => {
    if (!chatMessage.trim() && messageType === 'custom') return
    if (!selectedWeapon) return

    let message = chatMessage
    let messageClass = 'custom'

    // Mensajes predefinidos según el tipo
    if (messageType === 'found') {
      message = `✅ ARMA RECUPERADA: ${chatMessage || 'Su arma ha sido recuperada. Puede recogerla en la estación mostrando identificación.'}`
      messageClass = 'found'
    } else if (messageType === 'closed') {
      message = `❌ CASO CERRADO: ${chatMessage || 'El caso ha sido cerrado. No se encontró evidencia del arma.'}`
      messageClass = 'closed'
    } else if (messageType === 'pending-user') {
      message = `📧 Pendiente de su respuesta: ${chatMessage}`
      messageClass = 'pending-user'
    }

    const newMessage = {
      id: Date.now(),
      text: message,
      timestamp: new Date().toLocaleString('es-ES'),
      type: messageClass,
      sender: 'admin',
      sentViaDiscord: true
    }

    // Actualizar UI inmediatamente
    setChatHistory([...chatHistory, newMessage])
    setChatMessage('')
    
    try {
      // Enviar mensaje al backend
      const communicationData = {
        message: message,
        messageType: messageClass,
        sender: 'admin'
      }
      
      await lostWeaponsAPI.addCommunication(
        selectedWeapon.id,
        communicationData
      )
      
      // TODO: Cuando implementemos el bot de Discord, aquí se enviará el mensaje
      // await discordBot.sendMessage(selectedWeapon.discordId, message)
      console.log('✅ Mensaje guardado en BD. Pendiente: enviar vía Discord Bot a', selectedWeapon.discordId)
      
    } catch (err) {
      console.error('Error al enviar mensaje:', err)
      alert('Error al enviar el mensaje. Por favor intente de nuevo.')
      // Revertir el mensaje en caso de error
      setChatHistory(chatHistory)
    }
  }

  const handleUpdateStatus = async (status) => {
    if (!selectedWeapon) return
    
    try {
      const statusData = {
        status: status,
        reviewedBy: 'Admin' // TODO: Obtener del usuario logueado
      }
      
      await lostWeaponsAPI.updateStatus(
        selectedWeapon.id,
        statusData
      )
      
      // Actualizar estado local
      setSelectedWeapon({
        ...selectedWeapon,
        status: status
      })
      
      // Recargar lista
      await loadWeapons()
      
      alert(`Estado actualizado a: ${status}`)
    } catch (err) {
      console.error('Error al actualizar estado:', err)
      alert('Error al actualizar el estado')
    }
  }

  const getStatusBadge = (status) => {
    const statusMap = {
      'Reportada': 'reported',
      'En Investigación': 'investigating',
      'Recuperada': 'found',
      'Cerrada': 'closed'
    }
    return statusMap[status] || 'reported'
  }

  const getStatusText = (status) => {
    return status || 'Reportada'
  }

  return (
    <div className="lost-weapons-section">
      {selectedWeapon ? (
        <div className="lost-weapons-detail-view">
          <div className="lost-weapons-detail-header">
            <button className="lost-weapons-btn-back" onClick={handleCloseWeapon}>
              <i className="fas fa-arrow-left"></i> Volver a lista
            </button>
            <h2>Detalles del Arma Perdida - Caso {selectedWeapon.caseNumber}</h2>
          </div>

          <div className="lost-weapons-detail-content-wrapper">
            <div className="detail-content-left">
              <div className="lost-weapons-detail-section">
                <h3><i className="fas fa-info-circle"></i> Información del Caso</h3>
                <div className="lost-weapons-detail-grid">
                  <div className="lost-weapons-detail-item">
                    <span className="lost-weapons-label">Número de Caso:</span>
                    <span className="lost-weapons-value">{selectedWeapon.caseNumber}</span>
                  </div>
                  <div className="lost-weapons-detail-item">
                    <span className="lost-weapons-label">Estado:</span>
                    <span className={`lost-weapons-value lost-weapons-status-badge lost-weapons-${getStatusBadge(selectedWeapon.status)}`}>
                      {getStatusText(selectedWeapon.status)}
                    </span>
                  </div>
                  <div className="lost-weapons-detail-item">
                    <span className="lost-weapons-label">Fecha de Pérdida:</span>
                    <span className="lost-weapons-value">{new Date(selectedWeapon.lossDate).toLocaleDateString('es-ES')}</span>
                  </div>
                  <div className="lost-weapons-detail-item">
                    <span className="lost-weapons-label">Fecha de Reporte:</span>
                    <span className="lost-weapons-value">{new Date(selectedWeapon.createdAt).toLocaleDateString('es-ES')}</span>
                  </div>
                  {selectedWeapon.policeReportNumber && (
                    <div className="lost-weapons-detail-item lost-weapons-full-width">
                      <span className="lost-weapons-label">Número de Reporte Policial:</span>
                      <span className="lost-weapons-value">{selectedWeapon.policeReportNumber}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="lost-weapons-detail-section">
                <h3><i className="fas fa-user"></i> Información del Propietario</h3>
                <div className="lost-weapons-detail-grid">
                  <div className="lost-weapons-detail-item">
                    <span className="lost-weapons-label">Nombre:</span>
                    <span className="lost-weapons-value">{selectedWeapon.ownerName}</span>
                  </div>
                  <div className="lost-weapons-detail-item">
                    <span className="lost-weapons-label">Discord ID:</span>
                    <span className="lost-weapons-value">{selectedWeapon.discordId}</span>
                  </div>
                  <div className="lost-weapons-detail-item">
                    <span className="lost-weapons-label">Teléfono:</span>
                    <span className="lost-weapons-value">{selectedWeapon.ownerPhone}</span>
                  </div>
                  <div className="lost-weapons-detail-item">
                    <span className="lost-weapons-label">Email:</span>
                    <span className="lost-weapons-value">{selectedWeapon.ownerEmail}</span>
                  </div>
                  <div className="lost-weapons-detail-item lost-weapons-full-width">
                    <span className="lost-weapons-label">Número de Licencia:</span>
                    <span className="lost-weapons-value">{selectedWeapon.licenseNumber}</span>
                  </div>
                </div>
              </div>

              <div className="lost-weapons-detail-section">
                <h3><i className="fas fa-gun"></i> Información del Arma</h3>
                <div className="lost-weapons-weapon-card">
                  <div className="lost-weapons-weapon-icon">
                    <i className="fas fa-crosshairs"></i>
                  </div>
                  <div className="lost-weapons-weapon-details">
                    <div className="lost-weapons-weapon-type">{selectedWeapon.weaponType}</div>
                    <div className="lost-weapons-weapon-specs">
                      <strong>{selectedWeapon.weaponMake} {selectedWeapon.weaponModel}</strong>
                    </div>
                    <div className="lost-weapons-weapon-specs">
                      Calibre: {selectedWeapon.caliber}
                    </div>
                    <div className="lost-weapons-weapon-specs lost-weapons-serial">
                      Serial: <code>{selectedWeapon.serialNumber}</code>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lost-weapons-detail-section">
                <h3><i className="fas fa-map-marker-alt"></i> Ubicación de la Pérdida</h3>
                <div className="lost-weapons-detail-text">
                  {selectedWeapon.lossLocation}
                </div>
              </div>

              <div className="lost-weapons-detail-section">
                <h3><i className="fas fa-clipboard"></i> Circunstancias</h3>
                <div className="lost-weapons-detail-text">
                  {selectedWeapon.circumstances}
                </div>
              </div>
            </div>

            <div className="detail-content-right">
              {/* Chat Section */}
              <div className="lost-weapons-detail-section lost-weapons-chat-section">
                <h3><i className="fab fa-discord"></i> Comunicación con Reportante</h3>
                
                <div className="lost-weapons-chat-container">
                  <div className="lost-weapons-chat-messages">
                    {chatHistory.length === 0 ? (
                      <div className="lost-weapons-no-messages">
                        <i className="fab fa-discord"></i>
                        <p>No hay mensajes enviados al reportante</p>
                        <span>Los mensajes se enviarán automáticamente vía Discord</span>
                      </div>
                    ) : (
                      chatHistory.map((msg) => (
                        <div key={msg.id} className={`lost-weapons-chat-message lost-weapons-${msg.type}`}>
                          <div className="lost-weapons-message-header">
                            <span className="lost-weapons-message-sender">
                              <i className="fas fa-user-shield"></i> Administrador
                            </span>
                            <span className="lost-weapons-message-time">
                              <i className="fas fa-clock"></i> {msg.timestamp}
                            </span>
                          </div>
                          <div className="lost-weapons-message-content">{msg.text}</div>
                          {msg.sentViaDiscord && (
                            <div className="lost-weapons-message-footer">
                              <i className="fab fa-discord"></i> Enviado vía Discord Bot
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>

                  <div className="lost-weapons-chat-input-section">
                    <div className="lost-weapons-quick-actions">
                      <button 
                        className="lost-weapons-quick-action lost-weapons-found"
                        onClick={() => handleSendMessage('found')}
                        title="Notificar que el arma fue encontrada"
                      >
                        <i className="fas fa-check-circle"></i> Arma Recuperada
                      </button>
                      <button 
                        className="lost-weapons-quick-action lost-weapons-closed"
                        onClick={() => handleSendMessage('closed')}
                        title="Cerrar caso"
                      >
                        <i className="fas fa-times-circle"></i> Cerrar Caso
                      </button>
                      <button 
                        className="lost-weapons-quick-action lost-weapons-pending-user"
                        onClick={() => handleSendMessage('pending-user')}
                        title="Pendiente de usuario"
                      >
                        <i className="fas fa-hourglass-half"></i> Pendiente Usuario
                      </button>
                    </div>

                    <div className="lost-weapons-chat-input-wrapper">
                      <textarea
                        className="lost-weapons-chat-input"
                        placeholder="Escribe un mensaje para el reportante..."
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        rows="3"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault()
                            handleSendMessage('custom')
                          }
                        }}
                      />
                      <button 
                        className="lost-weapons-btn-send-message"
                        onClick={() => handleSendMessage('custom')}
                        disabled={!chatMessage.trim()}
                      >
                        <i className="fab fa-discord"></i> Enviar a Discord
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lost-weapons-detail-actions">
                <button 
                  className="lost-weapons-btn-status lost-weapons-found" 
                  onClick={() => handleUpdateStatus('Recuperada')}
                  disabled={selectedWeapon.status === 'Recuperada'}
                >
                  <i className="fas fa-check-circle"></i> Marcar como Recuperada
                </button>
                <button 
                  className="lost-weapons-btn-status lost-weapons-investigating" 
                  onClick={() => handleUpdateStatus('En Investigación')}
                  disabled={selectedWeapon.status === 'En Investigación'}
                >
                  <i className="fas fa-search"></i> En Investigación
                </button>
                <button 
                  className="lost-weapons-btn-status lost-weapons-closed" 
                  onClick={() => handleUpdateStatus('Cerrada')}
                  disabled={selectedWeapon.status === 'Cerrada'}
                >
                  <i className="fas fa-times-circle"></i> Cerrar Caso
                </button>
                <button className="lost-weapons-btn-print">
                  <i className="fas fa-print"></i> Imprimir
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="weapons-list-view">
          <div className="lost-weapons-header">
            <h2><i className="fas fa-exclamation-triangle"></i> Armas Perdidas / Robadas</h2>
            <div className="lost-weapons-search-box">
              <input
                type="text"
                placeholder="Buscar por número de serie..."
                value={searchSerial}
                onChange={(e) => setSearchSerial(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch()
                  }
                }}
              />
              <button onClick={handleSearch}>
                <i className="fas fa-search"></i> Buscar
              </button>
              {searchSerial && (
                <button onClick={() => { setSearchSerial(''); loadWeapons(); }}>
                  <i className="fas fa-times"></i> Limpiar
                </button>
              )}
            </div>
          </div>

          <div className="lost-weapons-stats">
            <div className="lost-weapons-stat-item">
              <i className="fas fa-list"></i>
              <span>Total: {weapons.length}</span>
            </div>
            <div className="lost-weapons-stat-item">
              <i className="fas fa-exclamation-circle"></i>
              <span>Reportadas: {weapons.filter(w => w.status === 'Reportada').length}</span>
            </div>
            <div className="lost-weapons-stat-item">
              <i className="fas fa-search"></i>
              <span>En Investigación: {weapons.filter(w => w.status === 'En Investigación').length}</span>
            </div>
            <div className="lost-weapons-stat-item">
              <i className="fas fa-check-circle"></i>
              <span>Recuperadas: {weapons.filter(w => w.status === 'Recuperada').length}</span>
            </div>
          </div>

          {loading ? (
            <div className="lost-weapons-loading-container">
              <i className="fas fa-spinner fa-spin"></i>
              <p>Cargando armas perdidas...</p>
            </div>
          ) : error ? (
            <div className="lost-weapons-error-container">
              <i className="fas fa-exclamation-circle"></i>
              <p>{error}</p>
              <button onClick={loadWeapons} className="lost-weapons-btn-retry">
                Reintentar
              </button>
            </div>
          ) : weapons.length === 0 ? (
            <div className="lost-weapons-no-data-container">
              <i className="fas fa-inbox"></i>
              <p>No hay armas perdidas reportadas</p>
            </div>
          ) : (
            <div className="lost-weapons-table">
              <table>
                <thead>
                  <tr>
                    <th>Caso</th>
                    <th>Propietario</th>
                    <th>Arma</th>
                    <th>Número de Serie</th>
                    <th>Fecha Pérdida</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {weapons.map((weapon) => (
                    <tr key={weapon.id}>
                      <td><strong>{weapon.caseNumber}</strong></td>
                      <td>{weapon.ownerName}</td>
                      <td>{weapon.weaponMake} {weapon.weaponModel}<br/><small>{weapon.weaponType}</small></td>
                      <td><code>{weapon.serialNumber}</code></td>
                      <td>{new Date(weapon.lossDate).toLocaleDateString('es-ES')}</td>
                      <td>
                        <span className={`lost-weapons-status-badge lost-weapons-${getStatusBadge(weapon.status)}`}>
                          {getStatusText(weapon.status)}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="lost-weapons-btn-view-small" 
                          onClick={() => handleViewWeapon(weapon)}
                          title="Ver detalles"
                        >
                          <i className="fas fa-eye"></i> Ver
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default LostWeaponsSection

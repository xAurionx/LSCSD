import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { firearmLicensesAPI, discordAPI } from '../../services/api'
import '../../styles/intranet/FirearmsSection.css'

function FirearmsSection({ selectedLicenseType: externalSelectedType }) {
  const { user, selectedCharacter } = useAuth()
  const [selectedLicenseType, setSelectedLicenseType] = useState(externalSelectedType)
  const [selectedApplication, setSelectedApplication] = useState(null)
  const [chatMessage, setChatMessage] = useState('')
  const [messageType, setMessageType] = useState('custom')
  const [chatHistory, setChatHistory] = useState([])
  const [searchParams, setSearchParams] = useSearchParams()
  const [applications, setApplications] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [licenseCounts, setLicenseCounts] = useState({
    pf: 0,
    ccw: 0,
    gc: 0,
    'leo-ccw': 0,
    hl: 0
  })

  // Cargar todas las aplicaciones al montar el componente
  useEffect(() => {
    loadAllApplications()
  }, [])

  // Cargar aplicaciones por tipo cuando se selecciona
  useEffect(() => {
    if (selectedLicenseType) {
      loadApplicationsByType(selectedLicenseType)
    }
  }, [selectedLicenseType])

  useEffect(() => {
    setSelectedLicenseType(externalSelectedType)
    // Cuando cambia el tipo de licencia desde afuera, cerrar cualquier detalle abierto
    setSelectedApplication(null)
    setChatHistory([])
    setChatMessage('')
    setSearchParams({})
  }, [externalSelectedType])

  const loadAllApplications = async () => {
    try {
      setLoading(true)
      const data = await firearmLicensesAPI.getAll()
      
      // Contar aplicaciones por tipo
      const counts = {
        pf: 0,
        ccw: 0,
        gc: 0,
        'leo-ccw': 0,
        hl: 0
      }
      
      data.forEach(app => {
        const type = app.licenseType.toLowerCase().replace(/\s+/g, '-')
        if (counts.hasOwnProperty(type)) {
          counts[type]++
        }
      })
      
      setLicenseCounts(counts)
      setError(null)
    } catch (err) {
      console.error('Error loading applications:', err)
      setError('Error al cargar las solicitudes')
    } finally {
      setLoading(false)
    }
  }

  const loadApplicationsByType = async (type) => {
    try {
      setLoading(true)
      const data = await firearmLicensesAPI.getByType(type)
      
      // Transformar datos del backend al formato del frontend
      const mappedApplications = data.map(app => ({
        id: app.id,
        applicant: app.characterName || app.username || 'Sin nombre',
        dateSubmitted: new Date(app.createdAt).toLocaleDateString('es-ES'),
        status: app.status,
        licenseType: getLicenseTypeName(app.licenseType),
        formData: {
          personalInfo: {
            fullName: app.characterName || 'N/A',
            discordId: app.discordId || 'N/A',
            userId: app.userId,
            characterId: app.characterId
          },
          icInfo: {
            reason: app.reason || 'N/A',
            currentOccupation: app.currentOccupation || 'N/A',
            personalReferences: app.personalReferences || [],
            passportPhotoUrl: app.passportPhotoUrl || '',
            paymentProofUrl: app.paymentProofUrl || ''
          },
          oocInfo: {
            statsScreenshotUrl: app.statsScreenshotUrl || '',
            sanctionsScreenshotUrl: app.sanctionsScreenshotUrl || '',
            hasIllegalFactionLinks: app.hasIllegalFactionLinks || 'no'
          },
          applicationInfo: {
            applicationNumber: app.applicationNumber || 'N/A',
            licenseNumber: app.licenseNumber || 'Pendiente',
            expirationDate: app.expirationDate ? new Date(app.expirationDate).toLocaleDateString('es-ES') : 'N/A',
            reviewedBy: app.reviewedBy || 'N/A',
            reviewDate: app.reviewDate ? new Date(app.reviewDate).toLocaleDateString('es-ES') : 'N/A',
            rejectionReason: app.rejectionReason || ''
          }
        },
        // Guardar datos originales para operaciones del backend
        _originalData: app
      }))
      
      setApplications(prev => ({
        ...prev,
        [type]: mappedApplications
      }))
      setError(null)
    } catch (err) {
      console.error('Error loading applications by type:', err)
      setError('Error al cargar las solicitudes')
    } finally {
      setLoading(false)
    }
  }

  const getLicenseTypeName = (type) => {
    const typeMap = {
      'pf': 'PF (Purchase Firearm)',
      'ccw': 'CCW (Carry Concealed Weapon)',
      'gc': 'GC (Guard Card)',
      'leo-ccw': 'LEO CCW (Law Enforcement Officer)',
      'hl': 'HL (Hunting License)'
    }
    return typeMap[type.toLowerCase()] || type
  }

  // Detectar cambios en la URL para sincronizar el estado
  useEffect(() => {
    const applicationId = searchParams.get('applicationId')
    
    // Si hay un applicationId en la URL pero no hay aplicación seleccionada, cargar la aplicación
    if (applicationId && !selectedApplication) {
      // Buscar la aplicación en todas las categorías
      let foundApp = null
      for (const category in firearmsApplications) {
        const app = firearmsApplications[category].find(a => a.id === parseInt(applicationId))
        if (app) {
          foundApp = app
          break
        }
      }
      
      // Si encontramos la aplicación, cargarla
      if (foundApp) {
        handleViewApplication(foundApp)
      }
    }
    
    // Si NO hay applicationId en la URL pero SÍ hay una aplicación seleccionada, cerrarla
    if (!applicationId && selectedApplication) {
      setSelectedApplication(null)
      setChatHistory([])
      setChatMessage('')
    }
  }, [searchParams]) // Ejecutar cuando cambien los parámetros de URL

  // Polling para refrescar el chat cada 5 segundos si hay una aplicación abierta
  useEffect(() => {
    if (!selectedApplication || !selectedApplication._originalData) return

    const refreshChat = async () => {
      try {
        const refreshedApp = await firearmLicensesAPI.getById(selectedApplication._originalData.id)
        
        if (refreshedApp && refreshedApp.communications) {
          const communications = JSON.parse(refreshedApp.communications)
          const formattedChat = communications.map((comm, index) => ({
            id: index + 1,
            text: comm.message || comm.text, // Compatibilidad con ambos formatos
            timestamp: new Date(comm.timestamp).toLocaleString('es-ES'),
            type: comm.messageType || comm.type,
            sender: comm.sender,
            sentViaDiscord: true
          }))
          
          // Solo actualizar si hay cambios
          if (JSON.stringify(formattedChat) !== JSON.stringify(chatHistory)) {
            setChatHistory(formattedChat)
          }
        }
      } catch (err) {
        console.error('Error refreshing chat:', err)
      }
    }

    // Refrescar inmediatamente
    refreshChat()

    // Configurar intervalo de 5 segundos
    const intervalId = setInterval(refreshChat, 5000)

    // Limpiar intervalo al desmontar
    return () => clearInterval(intervalId)
  }, [selectedApplication]) // Solo depende de selectedApplication, no de chatHistory para evitar loops

  const handleLicenseTypeClick = (licenseId) => {
    setSelectedLicenseType(licenseId)
  }

  const handleBackToMenu = () => {
    setSelectedLicenseType(null)
  }

  const handleViewApplication = (application) => {
    setSelectedApplication(application)
    
    // Actualizar URL con el ID de la solicitud
    setSearchParams({ applicationId: application.id })
    
    // Cargar historial de comunicaciones desde el backend
    if (application._originalData && application._originalData.communications) {
      try {
        const communications = JSON.parse(application._originalData.communications)
        // Transformar al formato del chat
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

  const handleCloseApplication = () => {
    setSelectedApplication(null)
    setChatHistory([])
    setChatMessage('')
    
    // Limpiar el parámetro de la URL
    setSearchParams({})
  }

  const generatePrewrittenMessage = (messageType) => {
    if (!selectedApplication) return ''

    const applicantName = selectedApplication.formData?.personalInfo.fullName || 'Solicitante'
    const licenseType = selectedApplication.licenseType
    
    // Obtener nombre y rango del oficial logueado (igual que en IntranetLayout)
    const officerName = selectedCharacter 
      ? `${selectedCharacter.characterName || selectedCharacter.name} ${selectedCharacter.characterLastName || ''}`.trim()
      : user?.username || 'Deputy'
    const officerRank = selectedCharacter?.rank || 'Deputy'

    switch(messageType) {
      case 'approved':
        return `Buenas, ${applicantName}

Tu solicitud para la Licencia ${licenseType}, ha sido preliminarmente aceptada.
A continuación, un supervisor de la Firearm Administrative Section revisará por última vez tu formulario y, si lo ve acertado, emitirá tu licencia.

Recibirás todas las novedades por este chat.

${officerName} - ${officerRank} Firearm Administrative`
      
      case 'corrections':
        return `Buenas, ${applicantName}.

Tras revisar tu aplicación para la Licencia ${licenseType}, debo hacerte unas correcciones.

Te solicito envíes las correcciones por este mismo chat, y tu solicitud será revisada una vez más.

${officerName} - ${officerRank} Firearm Administrative`
      
      case 'rejected':
        return `Buenas, ${applicantName}.

Luego de revisar tu solicitud para la Licencia ${licenseType}, hemos decidido rechazarla.
Podrás volver a intentarlo dentro de una semana respondido este mensaje. Asegúrate de mantenerte afin al formulario y la información que este solicita.

${officerName} - ${officerRank} Firearm Administrative`
      
      case 'processed':
        return `Buenas, ${applicantName}

Tu solicitud para la Licencia ${licenseType} ha sido aceptada.

Será emitida de manera inmediata. Se recuerda mantenerse ajustado a los requisitos, lineamientos y propósitos de la licencia PF.

${officerName} - ${officerRank} Firearm Administrative`
      
      default:
        return ''
    }
  }

  const handleQuickMessage = (messageType) => {
    const prewrittenMessage = generatePrewrittenMessage(messageType)
    setChatMessage(prewrittenMessage)
    // Guardar el tipo de mensaje para usar el color correcto al enviar
    setMessageType(messageType)
  }

  const getEmbedColor = (messageType) => {
    const colors = {
      'approved': '57F287',      // Verde - Aprobado
      'corrections': 'FEE75C',   // Amarillo - Correcciones
      'rejected': 'ED4245',      // Rojo - Rechazado
      'processed': 'FFD700',     // Dorado - Procesado
      'custom': '5865F2'         // Azul Discord - Mensaje personalizado
    }
    return colors[messageType] || '5865F2'
  }

  const getEmbedTitle = (messageType) => {
    const titles = {
      'approved': '✅ Solicitud Preliminarmente Aprobada',
      'corrections': '⚠️ Correcciones Requeridas',
      'rejected': '❌ Solicitud Rechazada',
      'processed': '🎉 Licencia Emitida',
      'custom': '📨 Nuevo Mensaje - LSCSD Firearm Administrative'
    }
    return titles[messageType] || '📨 Nuevo Mensaje - LSCSD Firearm Administrative'
  }

  const handleSendMessage = async () => {
    if (!chatMessage.trim()) return
    if (!selectedApplication || !selectedApplication._originalData) return

    const newMessage = {
      id: Date.now(),
      text: chatMessage,
      timestamp: new Date().toLocaleString('es-ES'),
      type: 'custom',
      sender: 'admin',
      sentViaDiscord: true
    }

    // Actualizar UI inmediatamente
    setChatHistory([...chatHistory, newMessage])
    const messageToSend = chatMessage
    setChatMessage('')
    
    try {
      // 1. Guardar mensaje en la base de datos
      const communicationData = {
        message: messageToSend,
        messageType: 'custom',
        sender: user?.username || 'Deputy'
      }
      
      await firearmLicensesAPI.addCommunication(
        selectedApplication._originalData.id,
        communicationData
      )
      
      // 2. Enviar mensaje vía Discord Bot
      const discordId = selectedApplication.formData.personalInfo.discordId
      
      // Validar que el Discord ID sea válido (número de snowflake)
      if (discordId && discordId !== 'N/A' && /^\d+$/.test(discordId)) {
        try {
          // Enviar como embed para mejor presentación
          const officerName = selectedCharacter 
            ? `${selectedCharacter.characterName || selectedCharacter.name} ${selectedCharacter.characterLastName || ''}`.trim()
            : user?.username || 'Deputy'
          
          await discordAPI.sendEmbedMessage(
            discordId,
            getEmbedTitle(messageType),
            messageToSend,
            getEmbedColor(messageType)
          )
          
          console.log('✅ Embed enviado vía Discord a:', discordId)
        } catch (discordError) {
          console.error('❌ Error al enviar mensaje vía Discord:', discordError)
          alert('El mensaje se guardó pero no se pudo enviar vía Discord. Verifique que el usuario tenga los DMs habilitados.')
        }
      } else {
        console.warn('⚠️ Discord ID inválido o no disponible:', discordId)
        // No mostrar alerta, solo log - el mensaje ya se guardó
      }
      
    } catch (err) {
      console.error('Error al enviar mensaje:', err)
      alert('Error al enviar el mensaje. Por favor intente de nuevo.')
      // Revertir el mensaje en caso de error
      setChatHistory(chatHistory)
    }
  }

  const handleApprove = async (appId) => {
    if (!selectedApplication || !selectedApplication._originalData) return
    
    try {
      const statusData = {
        status: 'approved',
        reviewedBy: 'Admin', // TODO: Obtener del usuario logueado
        rejectionReason: null
      }
      
      await firearmLicensesAPI.updateStatus(
        selectedApplication._originalData.id,
        statusData
      )
      
      // Actualizar estado local
      setSelectedApplication({
        ...selectedApplication,
        status: 'approved'
      })
      
      // Recargar aplicaciones
      if (selectedLicenseType) {
        await loadApplicationsByType(selectedLicenseType)
      }
      
      alert('Solicitud aprobada exitosamente')
    } catch (err) {
      console.error('Error al aprobar solicitud:', err)
      alert('Error al aprobar la solicitud')
    }
  }

  const handleReject = async (appId) => {
    if (!selectedApplication || !selectedApplication._originalData) return
    
    const reason = prompt('Ingrese el motivo del rechazo:')
    if (!reason) return
    
    try {
      const statusData = {
        status: 'rejected',
        reviewedBy: selectedCharacter ? `${selectedCharacter.name} ${selectedCharacter.lastName}` : user?.username || 'Admin',
        rejectionReason: reason
      }
      
      await firearmLicensesAPI.updateStatus(
        selectedApplication._originalData.id,
        statusData
      )
      
      // Actualizar estado local
      setSelectedApplication({
        ...selectedApplication,
        status: 'rejected',
        formData: {
          ...selectedApplication.formData,
          applicationInfo: {
            ...selectedApplication.formData.applicationInfo,
            reviewedBy: statusData.reviewedBy,
            rejectionReason: reason
          }
        }
      })
      
      // Recargar aplicaciones
      if (selectedLicenseType) {
        await loadApplicationsByType(selectedLicenseType)
      }
      
      alert('Solicitud rechazada')
    } catch (err) {
      console.error('Error al rechazar solicitud:', err)
      alert('Error al rechazar la solicitud')
    }
  }

  const handleClaimApplication = async () => {
    if (!selectedApplication || !selectedApplication._originalData) return
    
    const officerName = selectedCharacter 
      ? `${selectedCharacter.characterName || selectedCharacter.name} ${selectedCharacter.characterLastName || ''}`.trim()
      : user?.username || 'Deputy'
    
    if (!confirm('¿Deseas reclamar esta solicitud?\n\nSerás asignado como encargado de la solicitud.')) {
      return
    }
    
    try {
      const statusData = {
        status: 'claimed',
        reviewedBy: officerName,
        reviewDate: new Date().toISOString()
      }
      
      await firearmLicensesAPI.updateStatus(
        selectedApplication._originalData.id,
        statusData
      )
      
      // Actualizar estado local
      setSelectedApplication({
        ...selectedApplication,
        status: 'claimed',
        formData: {
          ...selectedApplication.formData,
          applicationInfo: {
            ...selectedApplication.formData.applicationInfo,
            reviewedBy: officerName,
            reviewDate: new Date().toLocaleDateString('es-ES')
          }
        }
      })
      
      // Recargar aplicaciones
      if (selectedLicenseType) {
        await loadApplicationsByType(selectedLicenseType)
      }
      
      alert('Solicitud reclamada exitosamente')
    } catch (err) {
      console.error('Error al reclamar solicitud:', err)
      alert('Error al reclamar la solicitud')
    }
  }

  const getStatusText = (status) => {
    switch(status) {
      case 'pending': return 'Pendiente'
      case 'claimed': return 'Reclamada'
      case 'correction': return 'Corrección'
      case 'rectified': return 'Rectificado'
      case 'approved': return 'Aceptada'
      case 'processed': return 'Gestionada'
      case 'rejected': return 'Rechazada'
      case 'banned': return 'Prohibida'
      default: return status
    }
  }

  const handleStatusChange = async (newStatus) => {
    if (!selectedApplication || !selectedApplication._originalData) return
    
    const officerName = selectedCharacter ? `${selectedCharacter.name} ${selectedCharacter.lastName}` : user?.username || 'Admin'
    
    try {
      const statusData = {
        status: newStatus,
        reviewedBy: officerName,
        rejectionReason: newStatus === 'rejected' ? selectedApplication.formData?.applicationInfo.rejectionReason : null
      }
      
      await firearmLicensesAPI.updateStatus(
        selectedApplication._originalData.id,
        statusData
      )
      
      // Actualizar estado local
      setSelectedApplication({
        ...selectedApplication,
        status: newStatus,
        formData: {
          ...selectedApplication.formData,
          applicationInfo: {
            ...selectedApplication.formData.applicationInfo,
            reviewedBy: officerName,
            reviewDate: new Date().toLocaleDateString('es-ES')
          }
        }
      })
      
      // Recargar aplicaciones
      if (selectedLicenseType) {
        await loadApplicationsByType(selectedLicenseType)
      }
      
      alert(`Estado actualizado a: ${getStatusText(newStatus)}`)
    } catch (err) {
      console.error('Error al actualizar estado:', err)
      alert('Error al actualizar el estado')
    }
  }

  const licenseTypes = [
    { id: 'pf', name: 'Licencia PF', count: licenseCounts.pf },
    { id: 'ccw', name: 'Licencia CCW', count: licenseCounts.ccw },
    { id: 'gc', name: 'Licencia GC', count: licenseCounts.gc },
    { id: 'leo-ccw', name: 'Licencia LEO CCW', count: licenseCounts['leo-ccw'] },
    { id: 'hl', name: 'Licencia HL', count: licenseCounts.hl }
  ]

  // Las aplicaciones ahora vienen del backend, eliminar datos hardcodeados
  // const firearmsApplications se carga dinámicamente con loadApplicationsByType()
  
  const getApplications = () => {
    return applications[selectedLicenseType] || []
  }

  return (
    <div className="firearms-section">
      {selectedApplication ? (
        <div className="application-detail-view">
          <div className="detail-header">
            <button className="btn-back" onClick={handleCloseApplication}>
              <i className="fas fa-arrow-left"></i> Volver a solicitudes
            </button>
            <h2>Solicitud de {selectedApplication.licenseType}</h2>
          </div>

          <div className="detail-content-wrapper">
            <div className="detail-content-left">
              <div className="detail-section">
                <h3><i className="fas fa-info-circle"></i> Información de Solicitud</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="label">Fecha de Envío:</span>
                    <span className="value">{selectedApplication.dateSubmitted}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Estado:</span>
                    <span className={`value status-badge ${selectedApplication.status}`}>
                      {getStatusText(selectedApplication.status)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3><i className="fas fa-user"></i> Información del Solicitante</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Nombre del Personaje:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.fullName}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Usuario Discord:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.discordId}</span>
                </div>
                <div className="detail-item">
                  <span className="label">User ID:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.userId}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Character ID:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.characterId}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Número de Solicitud:</span>
                  <span className="value">{selectedApplication.formData?.applicationInfo.applicationNumber}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Número de Licencia:</span>
                  <span className="value">{selectedApplication.formData?.applicationInfo.licenseNumber}</span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-clipboard-list"></i> Información IC (In Character)</h3>
              <div className="detail-grid">
                <div className="detail-item full-width">
                  <span className="label">Razón de Solicitud:</span>
                  <span className="value">{selectedApplication.formData?.icInfo.reason}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Ocupación Actual:</span>
                  <span className="value">{selectedApplication.formData?.icInfo.currentOccupation}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Foto de Pasaporte:</span>
                  <span className="value">
                    {selectedApplication.formData?.icInfo.passportPhotoUrl ? (
                      <a href={selectedApplication.formData.icInfo.passportPhotoUrl} target="_blank" rel="noopener noreferrer">
                        <i className="fas fa-external-link-alt"></i> Ver imagen
                      </a>
                    ) : 'No proporcionado'}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Comprobante de Pago:</span>
                  <span className="value">
                    {selectedApplication.formData?.icInfo.paymentProofUrl ? (
                      <a href={selectedApplication.formData.icInfo.paymentProofUrl} target="_blank" rel="noopener noreferrer">
                        <i className="fas fa-external-link-alt"></i> Ver imagen
                      </a>
                    ) : 'No proporcionado'}
                  </span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-gamepad"></i> Información OOC (Out of Character)</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Captura de Stats:</span>
                  <span className="value">
                    {selectedApplication.formData?.oocInfo.statsScreenshotUrl ? (
                      <a href={selectedApplication.formData.oocInfo.statsScreenshotUrl} target="_blank" rel="noopener noreferrer">
                        <i className="fas fa-external-link-alt"></i> Ver imagen
                      </a>
                    ) : 'No proporcionado'}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Captura de Sanciones:</span>
                  <span className="value">
                    {selectedApplication.formData?.oocInfo.sanctionsScreenshotUrl ? (
                      <a href={selectedApplication.formData.oocInfo.sanctionsScreenshotUrl} target="_blank" rel="noopener noreferrer">
                        <i className="fas fa-external-link-alt"></i> Ver imagen
                      </a>
                    ) : 'No proporcionado'}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">¿Vínculos con facciones ilegales?:</span>
                  <span className={`value badge ${selectedApplication.formData?.oocInfo.hasIllegalFactionLinks === 'no' ? 'success' : 'danger'}`}>
                    {selectedApplication.formData?.oocInfo.hasIllegalFactionLinks === 'yes' ? 'Sí' : 'No'}
                  </span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-users"></i> Referencias Personales IC</h3>
              <div className="references-list">
                {selectedApplication.formData?.icInfo.personalReferences && selectedApplication.formData.icInfo.personalReferences.length > 0 ? (
                  selectedApplication.formData.icInfo.personalReferences.map((ref, index) => (
                    <div key={index} className="reference-item">
                      <div className="reference-name">
                        <i className="fas fa-user-circle"></i> {ref.name}
                      </div>
                      <div className="reference-info">
                        <span><i className="fas fa-phone"></i> {ref.phone}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-data">
                    <i className="fas fa-info-circle"></i> No se proporcionaron referencias
                  </div>
                )}
              </div>
            </div>

            {selectedApplication.formData?.applicationInfo.reviewedBy && selectedApplication.formData?.applicationInfo.reviewedBy !== 'N/A' && (
              <div className="detail-section">
                <h3><i className="fas fa-clipboard-check"></i> Información de Revisión</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="label">Revisado por:</span>
                    <span className="value">{selectedApplication.formData.applicationInfo.reviewedBy}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Fecha de Revisión:</span>
                    <span className="value">{selectedApplication.formData.applicationInfo.reviewDate}</span>
                  </div>
                  {selectedApplication.formData.applicationInfo.licenseNumber !== 'Pendiente' && (
                    <>
                      <div className="detail-item">
                        <span className="label">Número de Licencia:</span>
                        <span className="value">{selectedApplication.formData.applicationInfo.licenseNumber}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Fecha de Expiración:</span>
                        <span className="value">{selectedApplication.formData.applicationInfo.expirationDate}</span>
                      </div>
                    </>
                  )}
                  {selectedApplication.formData.applicationInfo.rejectionReason && (
                    <div className="detail-item full-width">
                      <span className="label">Razón de Rechazo:</span>
                      <span className="value">{selectedApplication.formData.applicationInfo.rejectionReason}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="detail-content-right">
            {/* Chat Section */}
            <div className="detail-section chat-section">
              <h3><i className="fab fa-discord"></i> Comunicación con Solicitante</h3>
              
              <div className="chat-container">
                <div className="chat-messages">
                  {chatHistory.length === 0 ? (
                    <div className="no-messages">
                      <i className="fab fa-discord"></i>
                      <p>No hay mensajes enviados al solicitante</p>
                      <span>Los mensajes se enviarán automáticamente vía Discord</span>
                    </div>
                  ) : (
                    chatHistory.map((msg) => (
                      <div key={msg.id} className={`chat-message ${msg.sender === 'admin' ? 'admin-sent' : 'user-received'}`}>
                        <div className="message-header">
                          <span className="message-sender">
                            {msg.sender === 'admin' ? (
                              <>
                                <i className="fas fa-user-shield"></i> {selectedCharacter 
                                  ? `Deputy ${selectedCharacter.characterName || selectedCharacter.name} ${selectedCharacter.characterLastName || ''}`.trim()
                                  : `Deputy ${user?.username || 'Administrador'}`}
                              </>
                            ) : (
                              <>
                                <i className="fas fa-user"></i> {selectedApplication.formData?.personalInfo.fullName || msg.sender}
                              </>
                            )}
                          </span>
                          <span className="message-time">
                            <i className="fas fa-clock"></i> {msg.timestamp}
                          </span>
                        </div>
                        <div className="message-content">{msg.text}</div>
                        {msg.sentViaDiscord && (
                          <div className="message-footer">
                            <i className="fab fa-discord"></i> {msg.sender === 'admin' ? 'Enviado' : 'Recibido'} vía Discord Bot
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>

                <div className="chat-input-section">
                  <div className="quick-actions">
                    <button 
                      className="quick-action approved"
                      onClick={() => handleQuickMessage('approved')}
                      title="Preescribir mensaje de aprobación preliminar"
                    >
                      <i className="fas fa-check-circle"></i> Aceptada
                    </button>
                    <button 
                      className="quick-action corrections"
                      onClick={() => handleQuickMessage('corrections')}
                      title="Preescribir mensaje de correcciones"
                    >
                      <i className="fas fa-edit"></i> Corrección
                    </button>
                    <button 
                      className="quick-action rejected"
                      onClick={() => handleQuickMessage('rejected')}
                      title="Preescribir mensaje de rechazo"
                    >
                      <i className="fas fa-times-circle"></i> Rechazada
                    </button>
                    <button 
                      className="quick-action processed"
                      onClick={() => handleQuickMessage('processed')}
                      title="Preescribir mensaje de licencia emitida"
                    >
                      <i className="fas fa-clipboard-check"></i> Gestionada
                    </button>
                  </div>

                  <div className="chat-input-wrapper">
                    <textarea
                      className="chat-input"
                      placeholder="Escribe un mensaje personalizado o selecciona un mensaje predefinido arriba..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      rows="6"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          handleSendMessage()
                        }
                      }}
                    />
                    <button 
                      className="btn-send-message"
                      onClick={handleSendMessage}
                      disabled={!chatMessage.trim()}
                    >
                      <i className="fab fa-discord"></i> Enviar a Discord
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="detail-actions">
              {(!selectedApplication.formData?.applicationInfo.reviewedBy || selectedApplication.formData?.applicationInfo.reviewedBy === 'N/A') && (
                <button className="btn-claim-application" onClick={handleClaimApplication}>
                  <i className="fas fa-hand-paper"></i> Reclamar Solicitud
                </button>
              )}
              
              <div className="status-change-section">
                <h4><i className="fas fa-exchange-alt"></i> Cambiar Estado</h4>
                <div className="status-buttons">
                  <button 
                    className={`btn-status pending ${selectedApplication.status === 'pending' ? 'active' : ''}`}
                    onClick={() => handleStatusChange('pending')}
                    disabled={selectedApplication.status === 'pending'}
                  >
                    <i className="fas fa-clock"></i> Pendiente
                  </button>
                  <button 
                    className={`btn-status claimed ${selectedApplication.status === 'claimed' ? 'active' : ''}`}
                    onClick={() => handleStatusChange('claimed')}
                    disabled={selectedApplication.status === 'claimed'}
                  >
                    <i className="fas fa-user-check"></i> Reclamada
                  </button>
                  <button 
                    className={`btn-status correction ${selectedApplication.status === 'correction' ? 'active' : ''}`}
                    onClick={() => handleStatusChange('correction')}
                    disabled={selectedApplication.status === 'correction'}
                  >
                    <i className="fas fa-edit"></i> Corrección
                  </button>
                  <button 
                    className={`btn-status rectified ${selectedApplication.status === 'rectified' ? 'active' : ''}`}
                    onClick={() => handleStatusChange('rectified')}
                    disabled={selectedApplication.status === 'rectified'}
                  >
                    <i className="fas fa-check-square"></i> Rectificado
                  </button>
                  <button 
                    className={`btn-status approved ${selectedApplication.status === 'approved' ? 'active' : ''}`}
                    onClick={() => handleStatusChange('approved')}
                    disabled={selectedApplication.status === 'approved'}
                  >
                    <i className="fas fa-check-circle"></i> Aceptada
                  </button>
                  <button 
                    className={`btn-status processed ${selectedApplication.status === 'processed' ? 'active' : ''}`}
                    onClick={() => handleStatusChange('processed')}
                    disabled={selectedApplication.status === 'processed'}
                  >
                    <i className="fas fa-clipboard-check"></i> Gestionada
                  </button>
                  <button 
                    className={`btn-status rejected ${selectedApplication.status === 'rejected' ? 'active' : ''}`}
                    onClick={() => handleReject(selectedApplication.id)}
                  >
                    <i className="fas fa-times-circle"></i> Rechazar
                  </button>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      ) : selectedLicenseType ? (
        <div className="applications-view">
          <div className="applications-header">
            <button className="btn-back" onClick={handleBackToMenu}>
              <i className="fas fa-arrow-left"></i> Volver al menú
            </button>
            <h2>
              {licenseTypes.find(l => l.id === selectedLicenseType)?.name}
            </h2>
          </div>
          
          <div className="applications-stats">
            <div className="stat-item">
              <i className="fas fa-list"></i>
              <span>Total: {getApplications().length}</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-clock"></i>
              <span>Pendientes: {getApplications().filter(a => a.status === 'pending').length}</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-check-circle"></i>
              <span>Aprobadas: {getApplications().filter(a => a.status === 'approved').length}</span>
            </div>
          </div>

          {loading ? (
            <div className="loading-container">
              <i className="fas fa-spinner fa-spin"></i>
              <p>Cargando solicitudes...</p>
            </div>
          ) : error ? (
            <div className="error-container">
              <i className="fas fa-exclamation-circle"></i>
              <p>{error}</p>
              <button onClick={() => loadApplicationsByType(selectedLicenseType)} className="btn-retry">
                Reintentar
              </button>
            </div>
          ) : getApplications().length === 0 ? (
            <div className="no-data-container">
              <i className="fas fa-inbox"></i>
              <p>No hay solicitudes de este tipo</p>
            </div>
          ) : (
            <div className="applications-list">
              {getApplications().map((app) => (
              <div key={app.id} className="application-item">
                <div className="application-info">
                  <div className="applicant-name">
                    <i className="fas fa-user"></i> {app.applicant}
                  </div>
                  <div className="application-date">
                    <i className="fas fa-calendar"></i> Enviado: {app.dateSubmitted}
                  </div>
                </div>
                <div className="application-status">
                  <span className={`status-badge ${app.status}`}>
                    {getStatusText(app.status)}
                  </span>
                </div>
                <div className="application-actions">
                  <button 
                    className="btn-view" 
                    title="Ver detalles"
                    onClick={() => handleViewApplication(app)}
                  >
                    <i className="fas fa-eye"></i> Ver Detalles
                  </button>
                </div>
              </div>
            ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}

export default FirearmsSection

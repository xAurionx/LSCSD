import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import '../../styles/intranet/FirearmsSection.css'

function FirearmsSection({ selectedLicenseType: externalSelectedType }) {
  const [selectedLicenseType, setSelectedLicenseType] = useState(externalSelectedType)
  const [selectedApplication, setSelectedApplication] = useState(null)
  const [chatMessage, setChatMessage] = useState('')
  const [chatHistory, setChatHistory] = useState([])
  const [searchParams, setSearchParams] = useSearchParams()

  useEffect(() => {
    setSelectedLicenseType(externalSelectedType)
    // Cuando cambia el tipo de licencia desde afuera, cerrar cualquier detalle abierto
    setSelectedApplication(null)
    setChatHistory([])
    setChatMessage('')
    setSearchParams({})
  }, [externalSelectedType])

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
    
    // Cargar historial de chat de ejemplo para cada solicitud
    const exampleChats = {
      1: [ // John Smith - PF
        {
          id: 1,
          text: '📧 Pendiente de su respuesta: Hemos recibido su solicitud. Por favor confirme que los datos proporcionados son correctos.',
          timestamp: '2025-11-20 17:00',
          type: 'pending-user',
          sender: 'admin',
          sentViaDiscord: true
        },
        {
          id: 2,
          text: 'Datos confirmados. Procedo con la revisión.',
          timestamp: '2025-11-21 09:30',
          type: 'custom',
          sender: 'admin',
          sentViaDiscord: true
        }
      ],
      2: [ // Maria Garcia - PF
        {
          id: 1,
          text: '⚠️ Se requieren correcciones en su solicitud: Necesitamos que actualice su comprobante de domicilio. El documento proporcionado tiene más de 3 meses.',
          timestamp: '2025-11-21 14:20',
          type: 'corrections',
          sender: 'admin',
          sentViaDiscord: true
        },
        {
          id: 2,
          text: '📧 Pendiente de su respuesta: Esperando documentación actualizada.',
          timestamp: '2025-11-22 10:00',
          type: 'pending-user',
          sender: 'admin',
          sentViaDiscord: true
        }
      ],
      3: [ // Robert Brown - PF
        {
          id: 1,
          text: 'Su solicitud está siendo revisada por el departamento de antecedentes.',
          timestamp: '2025-11-23 11:00',
          type: 'custom',
          sender: 'admin',
          sentViaDiscord: true
        },
        {
          id: 2,
          text: 'Verificación de antecedentes completada exitosamente.',
          timestamp: '2025-11-24 15:30',
          type: 'custom',
          sender: 'admin',
          sentViaDiscord: true
        },
        {
          id: 3,
          text: '✅ Su solicitud de PF (Pistola de Fuego) ha sido APROBADA. Puede proceder a recoger su licencia en nuestras oficinas.',
          timestamp: '2025-11-25 09:00',
          type: 'approved',
          sender: 'admin',
          sentViaDiscord: true
        }
      ],
      4: [ // Michael Torres - CCW
        {
          id: 1,
          text: 'Solicitud recibida. Procesando verificación de entrenamiento CCW.',
          timestamp: '2025-11-23 16:00',
          type: 'custom',
          sender: 'admin',
          sentViaDiscord: true
        }
      ],
      5: [ // Jennifer Lee - CCW
        {
          id: 1,
          text: '⚠️ Se requieren correcciones en su solicitud: Su certificado de entrenamiento CCW ha expirado. Necesitamos uno actualizado.',
          timestamp: '2025-11-22 12:00',
          type: 'corrections',
          sender: 'admin',
          sentViaDiscord: true
        },
        {
          id: 2,
          text: '📧 Pendiente de su respuesta: Esperando certificado actualizado de entrenamiento.',
          timestamp: '2025-11-23 10:00',
          type: 'pending-user',
          sender: 'admin',
          sentViaDiscord: true
        },
        {
          id: 3,
          text: '❌ Su solicitud de CCW (Porte Oculto) ha sido RECHAZADA. No se recibió la documentación solicitada en el plazo establecido.',
          timestamp: '2025-11-24 14:00',
          type: 'rejected',
          sender: 'admin',
          sentViaDiscord: true
        }
      ],
      9: [ // Sarah Johnson - GC
        {
          id: 1,
          text: 'Solicitud de coleccionista recibida. Verificando autenticidad de las armas históricas.',
          timestamp: '2025-11-22 13:00',
          type: 'custom',
          sender: 'admin',
          sentViaDiscord: true
        },
        {
          id: 2,
          text: 'Verificación con Historical Arms Museum completada.',
          timestamp: '2025-11-23 11:00',
          type: 'custom',
          sender: 'admin',
          sentViaDiscord: true
        },
        {
          id: 3,
          text: '✅ Su solicitud de GC (Gun Collector) ha sido APROBADA. Puede proceder a recoger su licencia en nuestras oficinas.',
          timestamp: '2025-11-24 10:00',
          type: 'approved',
          sender: 'admin',
          sentViaDiscord: true
        }
      ],
      11: [ // Officer Martinez - LEO CCW
        {
          id: 1,
          text: 'Verificando credenciales LEO con LSCSD.',
          timestamp: '2025-11-23 18:00',
          type: 'custom',
          sender: 'admin',
          sentViaDiscord: true
        },
        {
          id: 2,
          text: '📧 Pendiente de su respuesta: Necesitamos confirmación de su supervisor, Sgt. Thompson.',
          timestamp: '2025-11-24 09:00',
          type: 'pending-user',
          sender: 'admin',
          sentViaDiscord: true
        }
      ]
    }
    
    // Cargar el historial si existe para esta solicitud
    if (exampleChats[application.id]) {
      setChatHistory(exampleChats[application.id])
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

  const handleSendMessage = (messageType = 'custom') => {
    if (!chatMessage.trim() && messageType === 'custom') return

    let message = chatMessage
    let messageClass = 'custom'

    // Mensajes predefinidos según el tipo
    if (messageType === 'approved') {
      message = `✅ Su solicitud de ${selectedApplication.licenseType} ha sido APROBADA. Puede proceder a recoger su licencia en nuestras oficinas.`
      messageClass = 'approved'
    } else if (messageType === 'rejected') {
      message = `❌ Su solicitud de ${selectedApplication.licenseType} ha sido RECHAZADA. ${chatMessage || 'Por favor contacte con nosotros para más información.'}`
      messageClass = 'rejected'
    } else if (messageType === 'corrections') {
      message = `⚠️ Se requieren correcciones en su solicitud: ${chatMessage}`
      messageClass = 'corrections'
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

    setChatHistory([...chatHistory, newMessage])
    setChatMessage('')
    
    // Aquí iría la lógica para enviar el mensaje al bot de Discord
    console.log('Enviando mensaje vía Discord Bot:', newMessage)
  }

  const handleApprove = (appId) => {
    console.log('Aprobar solicitud:', appId)
    // Aquí iría la lógica para aprobar
  }

  const handleReject = (appId) => {
    console.log('Rechazar solicitud:', appId)
    // Aquí iría la lógica para rechazar
  }

  const getStatusText = (status) => {
    switch(status) {
      case 'pending': return 'Pendiente'
      case 'pending-user': return 'Pendiente respuesta usuario'
      case 'rejected': return 'Rechazada'
      case 'banned': return 'Prohibida'
      case 'approved': return 'Aceptada'
      case 'processed': return 'Gestionada'
      default: return status
    }
  }

  const licenseTypes = [
    { id: 'pf', name: 'Licencia PF', count: 3 },
    { id: 'ccw', name: 'Licencia CCW', count: 5 },
    { id: 'gc', name: 'Licencia GC', count: 2 },
    { id: 'leo-ccw', name: 'Licencia LEO CCW', count: 1 },
    { id: 'hl', name: 'Licencia HL', count: 1 }
  ]

  const firearmsApplications = {
    pf: [
      { 
        id: 1, 
        applicant: 'John Smith', 
        dateSubmitted: '2025-11-20', 
        status: 'pending',
        licenseType: 'PF (Pistola de Fuego)',
        formData: {
          personalInfo: {
            fullName: 'John Robert Smith',
            discordId: 'JohnSmith#1234',
            dateOfBirth: '1985-03-15',
            phoneNumber: '555-0123',
            email: 'john.smith@email.com',
            address: '123 Main Street, Los Santos',
            nationality: 'Estadounidense'
          },
          identification: {
            idNumber: 'LS-123456789',
            idExpiration: '2028-03-15'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Protección personal en mi domicilio. Trabajo en horarios nocturnos y vivo en una zona con alta incidencia delictiva.',
          firearms: [
            { type: 'Pistola', brand: 'Glock', model: '19', caliber: '9mm' }
          ],
          training: 'Curso básico de manejo de armas - 40 horas',
          references: [
            { name: 'Michael Johnson', phone: '555-0456', relationship: 'Colega de trabajo' },
            { name: 'Sarah Davis', phone: '555-0789', relationship: 'Vecina' }
          ]
        }
      },
      { 
        id: 2, 
        applicant: 'Maria Garcia', 
        dateSubmitted: '2025-11-21', 
        status: 'pending-user',
        licenseType: 'PF (Pistola de Fuego)',
        formData: {
          personalInfo: {
            fullName: 'Maria Isabella Garcia',
            discordId: 'MariaG#5678',
            dateOfBirth: '1990-07-22',
            phoneNumber: '555-0456',
            email: 'maria.garcia@email.com',
            address: '456 Oak Avenue, Los Santos',
            nationality: 'Mexicana'
          },
          identification: {
            idNumber: 'LS-987654321',
            idExpiration: '2027-07-22'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Soy propietaria de un negocio y necesito protección debido a recientes intentos de robo en el área comercial.',
          firearms: [
            { type: 'Pistola', brand: 'Smith & Wesson', model: 'M&P Shield', caliber: '.380' }
          ],
          training: 'Curso avanzado de defensa personal y armas - 60 horas',
          references: [
            { name: 'Carlos Ramirez', phone: '555-1234', relationship: 'Socio comercial' },
            { name: 'Ana Lopez', phone: '555-5678', relationship: 'Amiga personal' }
          ]
        }
      },
      { 
        id: 3, 
        applicant: 'Robert Brown', 
        dateSubmitted: '2025-11-23', 
        status: 'approved',
        licenseType: 'PF (Pistola de Fuego)',
        formData: {
          personalInfo: {
            fullName: 'Robert James Brown',
            discordId: 'RobertB#9012',
            dateOfBirth: '1978-11-30',
            phoneNumber: '555-0789',
            email: 'robert.brown@email.com',
            address: '789 Pine Street, Los Santos',
            nationality: 'Canadiense'
          },
          identification: {
            idNumber: 'LS-456789123',
            idExpiration: '2029-11-30'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Ex militar con experiencia en seguridad. Actualmente trabajo como guardia de seguridad privada.',
          firearms: [
            { type: 'Pistola', brand: 'Beretta', model: '92FS', caliber: '9mm' }
          ],
          training: 'Entrenamiento militar - 5 años de servicio activo',
          references: [
            { name: 'Commander Peterson', phone: '555-2345', relationship: 'Ex superior militar' },
            { name: 'Lisa Martinez', phone: '555-6789', relationship: 'Empleador actual' }
          ]
        }
      }
    ],
    ccw: [
      { 
        id: 4, 
        applicant: 'Michael Torres', 
        dateSubmitted: '2025-11-23', 
        status: 'pending',
        licenseType: 'CCW (Porte Oculto)',
        formData: {
          personalInfo: {
            fullName: 'Michael Anthony Torres',
            discordId: 'MikeTorres#3456',
            dateOfBirth: '1982-05-18',
            phoneNumber: '555-1111',
            email: 'michael.torres@email.com',
            address: '321 Sunset Blvd, Los Santos',
            nationality: 'Estadounidense'
          },
          identification: {
            idNumber: 'LS-111222333',
            idExpiration: '2028-05-18'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Trabajo como transportista de valores y necesito protección durante el transporte de mercancía de alto valor.',
          firearms: [
            { type: 'Pistola', brand: 'Sig Sauer', model: 'P365', caliber: '9mm' }
          ],
          training: 'Certificado CCW - 80 horas + Recalificación anual',
          references: [
            { name: 'Security Corp Inc.', phone: '555-3333', relationship: 'Empleador' },
            { name: 'Thomas Wilson', phone: '555-4444', relationship: 'Supervisor directo' }
          ]
        }
      },
      { 
        id: 5, 
        applicant: 'Jennifer Lee', 
        dateSubmitted: '2025-11-22', 
        status: 'rejected',
        licenseType: 'CCW (Porte Oculto)',
        formData: {
          personalInfo: {
            fullName: 'Jennifer Michelle Lee',
            discordId: 'JenLee#7890',
            dateOfBirth: '1988-09-12',
            phoneNumber: '555-2222',
            email: 'jennifer.lee@email.com',
            address: '654 Park Avenue, Los Santos',
            nationality: 'Estadounidense'
          },
          identification: {
            idNumber: 'LS-444555666',
            idExpiration: '2027-09-12'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Soy investigadora privada y frecuentemente me encuentro en situaciones de riesgo durante investigaciones.',
          firearms: [
            { type: 'Pistola', brand: 'Glock', model: '43', caliber: '9mm' }
          ],
          training: 'Licencia de investigador privado + Curso CCW avanzado - 100 horas',
          references: [
            { name: 'PI Agency LLC', phone: '555-5555', relationship: 'Agencia empleadora' },
            { name: 'Detective Harrison', phone: '555-6666', relationship: 'Contacto profesional' }
          ]
        }
      },
      { id: 6, applicant: 'David Miller', dateSubmitted: '2025-11-21', status: 'banned', licenseType: 'CCW (Porte Oculto)' },
      { id: 7, applicant: 'Lisa Anderson', dateSubmitted: '2025-11-20', status: 'processed', licenseType: 'CCW (Porte Oculto)' },
      { id: 8, applicant: 'James Wilson', dateSubmitted: '2025-11-19', status: 'pending-user', licenseType: 'CCW (Porte Oculto)' }
    ],
    gc: [
      { 
        id: 9, 
        applicant: 'Sarah Johnson', 
        dateSubmitted: '2025-11-22', 
        status: 'approved',
        licenseType: 'GC (Gun Collector)',
        formData: {
          personalInfo: {
            fullName: 'Sarah Elizabeth Johnson',
            discordId: 'SarahJ#1357',
            dateOfBirth: '1975-04-08',
            phoneNumber: '555-7777',
            email: 'sarah.johnson@email.com',
            address: '987 Collector Lane, Los Santos',
            nationality: 'Estadounidense'
          },
          identification: {
            idNumber: 'LS-777888999',
            idExpiration: '2026-04-08'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Soy coleccionista de armas históricas y de museo. Tengo una colección valuada en más de $50,000.',
          firearms: [
            { type: 'Rifle', brand: 'Winchester', model: '1873', caliber: '.44-40' },
            { type: 'Pistola', brand: 'Colt', model: 'Single Action Army', caliber: '.45' },
            { type: 'Rifle', brand: 'Springfield', model: '1903', caliber: '.30-06' }
          ],
          training: 'Miembro de National Rifle Association - 15 años',
          references: [
            { name: 'Historical Arms Museum', phone: '555-8888', relationship: 'Institución asociada' },
            { name: 'Dr. William Harris', phone: '555-9999', relationship: 'Historiador de armas' }
          ]
        }
      },
      { id: 10, applicant: 'Thomas Davis', dateSubmitted: '2025-11-21', status: 'rejected', licenseType: 'GC (Gun Collector)' }
    ],
    'leo-ccw': [
      { 
        id: 11, 
        applicant: 'Officer Martinez', 
        dateSubmitted: '2025-11-23', 
        status: 'pending',
        licenseType: 'LEO CCW (Law Enforcement Officer)',
        formData: {
          personalInfo: {
            fullName: 'Carlos Roberto Martinez',
            discordId: 'OfficerMartinez#0001',
            dateOfBirth: '1986-02-14',
            phoneNumber: '555-0001',
            email: 'c.martinez@lscsd.gov',
            address: '100 Officer Road, Los Santos',
            nationality: 'Estadounidense'
          },
          identification: {
            idNumber: 'LSCSD-001234',
            idExpiration: '2027-02-14',
            badgeNumber: 'LSCSD-5678'
          },
          background: {
            criminalRecord: 'No',
            mentalHealth: 'Estable - Evaluación anual aprobada',
            substanceAbuse: 'No',
            domesticViolence: 'No'
          },
          reason: 'Oficial de policía en servicio activo. Requiero porte de arma fuera de servicio para respuesta a emergencias.',
          firearms: [
            { type: 'Pistola', brand: 'Glock', model: '22', caliber: '.40 S&W' },
            { type: 'Pistola', brand: 'Glock', model: '43', caliber: '9mm' }
          ],
          training: 'Academia de Policía LSCSD + Recertificación trimestral',
          department: 'Los Santos County Sheriff Department',
          rank: 'Deputy Sheriff',
          yearsOfService: '8 años',
          supervisor: 'Sergeant Thompson',
          references: [
            { name: 'Sgt. Thompson', phone: '555-0002', relationship: 'Supervisor directo' },
            { name: 'Captain Williams', phone: '555-0003', relationship: 'Comandante de división' }
          ]
        }
      }
    ],
    hl: [
      { id: 12, applicant: 'Daniel Clark', dateSubmitted: '2025-11-20', status: 'pending', licenseType: 'HL (Hunting License)' }
    ]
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
                <h3><i className="fas fa-user"></i> Información Personal</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Nombre Completo:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.fullName}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Discord ID:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.discordId}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Fecha de Nacimiento:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.dateOfBirth}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Teléfono:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.phoneNumber}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Email:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.email}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Nacionalidad:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.nationality}</span>
                </div>
                <div className="detail-item full-width">
                  <span className="label">Dirección:</span>
                  <span className="value">{selectedApplication.formData?.personalInfo.address}</span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-id-card"></i> Identificación</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Número de ID:</span>
                  <span className="value">{selectedApplication.formData?.identification.idNumber}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Fecha de Expiración:</span>
                  <span className="value">{selectedApplication.formData?.identification.idExpiration}</span>
                </div>
                {selectedApplication.formData?.identification.badgeNumber && (
                  <div className="detail-item">
                    <span className="label">Número de Placa:</span>
                    <span className="value">{selectedApplication.formData.identification.badgeNumber}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-shield-alt"></i> Verificación de Antecedentes</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Récord Criminal:</span>
                  <span className={`value badge ${selectedApplication.formData?.background.criminalRecord === 'No' ? 'success' : 'danger'}`}>
                    {selectedApplication.formData?.background.criminalRecord}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Salud Mental:</span>
                  <span className="value badge success">{selectedApplication.formData?.background.mentalHealth}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Abuso de Sustancias:</span>
                  <span className={`value badge ${selectedApplication.formData?.background.substanceAbuse === 'No' ? 'success' : 'danger'}`}>
                    {selectedApplication.formData?.background.substanceAbuse}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Violencia Doméstica:</span>
                  <span className={`value badge ${selectedApplication.formData?.background.domesticViolence === 'No' ? 'success' : 'danger'}`}>
                    {selectedApplication.formData?.background.domesticViolence}
                  </span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-clipboard"></i> Razón de Solicitud</h3>
              <div className="detail-text">
                {selectedApplication.formData?.reason}
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-gun"></i> Armas a Registrar</h3>
              <div className="firearms-list">
                {selectedApplication.formData?.firearms.map((firearm, index) => (
                  <div key={index} className="firearm-item">
                    <div className="firearm-icon">
                      <i className="fas fa-crosshairs"></i>
                    </div>
                    <div className="firearm-details">
                      <div className="firearm-type">{firearm.type}</div>
                      <div className="firearm-specs">
                        {firearm.brand} {firearm.model} - {firearm.caliber}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-section">
              <h3><i className="fas fa-graduation-cap"></i> Entrenamiento</h3>
              <div className="detail-text">
                {selectedApplication.formData?.training}
              </div>
            </div>

            {selectedApplication.formData?.department && (
              <div className="detail-section">
                <h3><i className="fas fa-badge"></i> Información LEO</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="label">Departamento:</span>
                    <span className="value">{selectedApplication.formData.department}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Rango:</span>
                    <span className="value">{selectedApplication.formData.rank}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Años de Servicio:</span>
                    <span className="value">{selectedApplication.formData.yearsOfService}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Supervisor:</span>
                    <span className="value">{selectedApplication.formData.supervisor}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="detail-section">
              <h3><i className="fas fa-users"></i> Referencias</h3>
              <div className="references-list">
                {selectedApplication.formData?.references.map((ref, index) => (
                  <div key={index} className="reference-item">
                    <div className="reference-name">
                      <i className="fas fa-user-circle"></i> {ref.name}
                    </div>
                    <div className="reference-info">
                      <span><i className="fas fa-phone"></i> {ref.phone}</span>
                      <span><i className="fas fa-link"></i> {ref.relationship}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
                      <div key={msg.id} className={`chat-message ${msg.type}`}>
                        <div className="message-header">
                          <span className="message-sender">
                            <i className="fas fa-user-shield"></i> Administrador
                          </span>
                          <span className="message-time">
                            <i className="fas fa-clock"></i> {msg.timestamp}
                          </span>
                        </div>
                        <div className="message-content">{msg.text}</div>
                        {msg.sentViaDiscord && (
                          <div className="message-footer">
                            <i className="fab fa-discord"></i> Enviado vía Discord Bot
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
                      onClick={() => handleSendMessage('approved')}
                      title="Notificar aprobación"
                    >
                      <i className="fas fa-check-circle"></i> Aprobada
                    </button>
                    <button 
                      className="quick-action rejected"
                      onClick={() => handleSendMessage('rejected')}
                      title="Notificar rechazo"
                    >
                      <i className="fas fa-times-circle"></i> Rechazada
                    </button>
                    <button 
                      className="quick-action corrections"
                      onClick={() => handleSendMessage('corrections')}
                      title="Solicitar correcciones"
                    >
                      <i className="fas fa-edit"></i> Correcciones
                    </button>
                    <button 
                      className="quick-action pending-user"
                      onClick={() => handleSendMessage('pending-user')}
                      title="Pendiente de usuario"
                    >
                      <i className="fas fa-hourglass-half"></i> Pendiente Usuario
                    </button>
                  </div>

                  <div className="chat-input-wrapper">
                    <textarea
                      className="chat-input"
                      placeholder="Escribe un mensaje personalizado para el solicitante..."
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
                      className="btn-send-message"
                      onClick={() => handleSendMessage('custom')}
                      disabled={!chatMessage.trim()}
                    >
                      <i className="fab fa-discord"></i> Enviar a Discord
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="detail-actions">
              <button className="btn-approve-large" onClick={() => handleApprove(selectedApplication.id)}>
                <i className="fas fa-check-circle"></i> Aprobar Solicitud
              </button>
              <button className="btn-reject-large" onClick={() => handleReject(selectedApplication.id)}>
                <i className="fas fa-times-circle"></i> Rechazar Solicitud
              </button>
              <button className="btn-print">
                <i className="fas fa-print"></i> Imprimir
              </button>
            </div>
          </div>
          </div>
        </div>
      ) : !selectedLicenseType ? (
        <div className="license-types-container">
          <div className="section-intro">
            <p>Selecciona el tipo de licencia para ver las solicitudes pendientes</p>
          </div>
          <div className="license-types-grid">
            {licenseTypes.map((license) => (
              <div 
                key={license.id} 
                className="license-type-card"
                onClick={() => handleLicenseTypeClick(license.id)}
              >
                <div className="license-type-header">
                  <i className="fas fa-gun"></i>
                  <div className="license-type-name">{license.name}</div>
                </div>
                <div className="license-type-count">
                  {license.count} {license.count === 1 ? 'solicitud pendiente' : 'solicitudes pendientes'}
                </div>
                <div className="license-type-arrow">
                  <i className="fas fa-arrow-right"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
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
              <span>Total: {firearmsApplications[selectedLicenseType]?.length}</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-clock"></i>
              <span>Pendientes: {firearmsApplications[selectedLicenseType]?.filter(a => a.status === 'pending').length}</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-check-circle"></i>
              <span>Aprobadas: {firearmsApplications[selectedLicenseType]?.filter(a => a.status === 'approved').length}</span>
            </div>
          </div>

          <div className="applications-list">
            {firearmsApplications[selectedLicenseType]?.map((app) => (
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
        </div>
      )}
    </div>
  )
}

export default FirearmsSection

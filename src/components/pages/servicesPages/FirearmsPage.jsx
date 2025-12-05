import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../../contexts/AuthContext'
import api from '../../../services/api'
import '../../../styles/pages/servicesPages/FirearmsPage.css'

const licenses = [
  {
    id: 'pf',
    code: 'PF',
    name: 'Licencia de Puerto de Armas (PF)',
    description: 'Permite portar armas de fuego en lugares públicos. Requiere entrenamiento básico y verificación de antecedentes.',
    requirements: [
      'Ser mayor de 21 años',
      'Residencia comprobada en el Condado de Los Santos',
      'No tener antecedentes penales graves',
      'Completar curso de seguridad de armas (8 horas)',
      'Examen psicológico aprobado',
      'Certificado de manejo seguro de armas',
      'Pago de tasas: $150'
    ],
    processingTime: '30-45 días',
    validity: '2 años',
    icon: '🔫'
  },
  {
    id: 'ccw',
    code: 'CCW',
    name: 'Licencia de Portación Oculta (CCW)',
    description: 'Autoriza portar armas de fuego de manera oculta. Requiere justificación y entrenamiento avanzado.',
    requirements: [
      'Ser mayor de 21 años',
      'Tener licencia PF vigente',
      'Justificación documentada de necesidad',
      'Completar curso avanzado de portación (16 horas)',
      'Examen de tiro calificado (puntuación mínima 80%)',
      'Referencias de buena conducta (2 mínimo)',
      'Entrevista personal con oficial de licencias',
      'Pago de tasas: $300'
    ],
    processingTime: '60-90 días',
    validity: '2 años',
    icon: '🎯'
  },
  {
    id: 'gc',
    code: 'GC',
    name: 'Licencia de Guardia de Seguridad (GC)',
    description: 'Requerida para personal de seguridad privada que porta armas en el desempeño de sus funciones.',
    requirements: [
      'Ser mayor de 21 años',
      'Certificado de guardia de seguridad vigente',
      'Contrato de empleo con empresa de seguridad registrada',
      'Completar curso de seguridad armada (24 horas)',
      'Examen físico y psicológico',
      'Verificación de antecedentes profunda',
      'Certificación de primeros auxilios',
      'Pago de tasas: $250'
    ],
    processingTime: '45-60 días',
    validity: '1 año',
    icon: '🛡️'
  },
  {
    id: 'leo-ccw',
    code: 'LEO CCW',
    name: 'Licencia para Oficiales de la Ley (LEO CCW)',
    description: 'Exclusiva para oficiales de la ley activos y retirados. Permite portación fuera de servicio.',
    requirements: [
      'Ser oficial de la ley activo o retirado',
      'Mínimo 10 años de servicio (para retirados)',
      'Retiro en buenas condiciones',
      'Certificación de calificación anual de tiro',
      'No tener sanciones disciplinarias graves',
      'Presentar credencial oficial o de retiro',
      'Examen médico actual (menos de 1 año)',
      'Pago de tasas: $50'
    ],
    processingTime: '15-30 días',
    validity: '3 años',
    icon: '⭐'
  },
  {
    id: 'hl',
    code: 'HL',
    name: 'Licencia de Caza (HL)',
    description: 'Autoriza el uso de armas de fuego para actividades de caza deportiva y recreativa.',
    requirements: [
      'Ser mayor de 18 años',
      'Completar curso de educación de cazador (12 horas)',
      'Examen de seguridad de caza aprobado',
      'Seguro de responsabilidad civil',
      'No tener violaciones de leyes de caza previas',
      'Identificación válida con foto',
      'Pago de tasas: $75 (anual), $200 (5 años)'
    ],
    processingTime: '7-14 días',
    validity: '1 año o 5 años',
    icon: '🦌'
  }
]

function FirearmsPage() {
  const navigate = useNavigate()
  const { licenseId } = useParams()
  const { user, selectedCharacter, isAuthenticated } = useAuth()
  const [selectedLicense, setSelectedLicense] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    licenseType: '',
    // Campos IC (In Character)
    reason: '',
    currentOccupation: '',
    personalReferences: [
      { name: '', phone: '' },
      { name: '', phone: '' }
    ],
    passportPhotoUrl: '',
    paymentProofUrl: '',
    // Campos OOC (Out of Character)
    statsScreenshotUrl: '',
    sanctionsScreenshotUrl: '',
    hasIllegalFactionLinks: ''
  })

  // Cargar licencia desde la URL
  useEffect(() => {
    if (licenseId) {
      const license = licenses.find(l => l.id === licenseId)
      if (license) {
        setSelectedLicense(license)
        setShowForm(false)
      } else {
        // Si no existe la licencia, redirigir a la página principal de firearms
        navigate('/firearms', { replace: true })
      }
    } else {
      setSelectedLicense(null)
      setShowForm(false)
    }
  }, [licenseId, navigate])

  const handleLicenseSelect = (license) => {
    navigate(`/firearms/${license.id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBackToLicenses = () => {
    navigate('/firearms')
  }

  const handleApplyClick = () => {
    // Verificar autenticación
    if (!isAuthenticated()) {
      alert('❌ Debes iniciar sesión para solicitar una licencia.')
      navigate('/login')
      return
    }

    // Verificar personaje seleccionado
    if (!selectedCharacter) {
      alert('❌ Debes seleccionar un personaje para solicitar una licencia.\n\nPor favor, selecciona un personaje desde el menú de tu perfil.')
      return
    }

    // Verificar que el personaje tenga nombre
    const characterFullName = selectedCharacter.characterName 
      ? `${selectedCharacter.characterName} ${selectedCharacter.characterLastName || ''}`.trim()
      : selectedCharacter.name || ''
    
    if (!characterFullName) {
      alert('❌ El personaje seleccionado no tiene un nombre válido.\n\nPor favor, selecciona otro personaje.')
      return
    }

    setFormData({ ...formData, licenseType: selectedLicense?.code || '' })
    setShowForm(true)
    setTimeout(() => {
      document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleReferenceChange = (index, field, value) => {
    const newReferences = [...formData.personalReferences]
    newReferences[index][field] = value
    setFormData({
      ...formData,
      personalReferences: newReferences
    })
  }

  const addReference = () => {
    setFormData({
      ...formData,
      personalReferences: [...formData.personalReferences, { name: '', phone: '' }]
    })
  }

  const removeReference = (index) => {
    const newReferences = formData.personalReferences.filter((_, i) => i !== index)
    setFormData({
      ...formData,
      personalReferences: newReferences
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validar que hay un personaje seleccionado
    if (!selectedCharacter) {
      alert('❌ Error: Debes seleccionar un personaje antes de enviar la solicitud.')
      return
    }

    // Validar que el personaje tiene nombre
    const characterFullName = selectedCharacter.characterName 
      ? `${selectedCharacter.characterName} ${selectedCharacter.characterLastName || ''}`.trim()
      : selectedCharacter.name || ''
    
    if (!characterFullName) {
      alert('❌ Error: El personaje seleccionado no tiene un nombre válido.')
      return
    }
    
    try {
      // Preparar datos completos para enviar
      const applicationData = {
        userId: user.id,
        username: user.username,
        discordId: user.discordId, // Discord ID del usuario
        characterId: selectedCharacter.id || selectedCharacter.discordId,
        characterName: characterFullName,
        licenseType: formData.licenseType,
        
        // IC Fields
        reason: formData.reason,
        currentOccupation: formData.currentOccupation,
        personalReferences: formData.personalReferences,
        passportPhotoUrl: formData.passportPhotoUrl,
        paymentProofUrl: formData.paymentProofUrl,
        
        // OOC Fields
        statsScreenshotUrl: formData.statsScreenshotUrl,
        sanctionsScreenshotUrl: formData.sanctionsScreenshotUrl,
        hasIllegalFactionLinks: formData.hasIllegalFactionLinks
      }
      
      console.log('Enviando solicitud de licencia:', applicationData)
      
      const response = await api.post('/firearmLicenses', applicationData)
      
      console.log('Respuesta del servidor:', response.data)
      
      alert(`✅ Solicitud enviada con éxito!\n\nNúmero de solicitud: ${response.data.data.applicationNumber}\n\nNos pondremos en contacto pronto.`)
      
      // Resetear formulario
      setFormData({
        licenseType: '',
        reason: '',
        currentOccupation: '',
        personalReferences: [
          { name: '', phone: '' },
          { name: '', phone: '' }
        ],
        passportPhotoUrl: '',
        paymentProofUrl: '',
        statsScreenshotUrl: '',
        sanctionsScreenshotUrl: '',
        hasIllegalFactionLinks: ''
      })
      setShowForm(false)
      setSelectedLicense(null)
      navigate('/firearms')
    } catch (error) {
      console.error('Error al enviar solicitud:', error)
      const errorMessage = error.response?.data?.message || 'Error al enviar la solicitud. Por favor, intenta de nuevo.'
      alert(`❌ Error: ${errorMessage}`)
    }
  }

  return (
    <div className="firearms-page">
      {/* Header */}
      <div className="firearms-header">
        <h1>Administración de Armas de Fuego</h1>
        <p>Información sobre licencias y requisitos para portar armas en el Condado de Los Santos</p>
      </div>

      <div className="firearms-container">
        {/* Vista detallada de licencia seleccionada */}
        {selectedLicense && !showForm && (
          <section className="license-detail">
            <button className="back-btn" onClick={handleBackToLicenses}>
              ← Volver a todas las licencias
            </button>
            
            <div className="license-detail-header">
              <span className="license-icon">{selectedLicense.icon}</span>
              <div>
                <h2>{selectedLicense.name}</h2>
                <span className="license-code">{selectedLicense.code}</span>
              </div>
            </div>

            <p className="license-description">{selectedLicense.description}</p>

            <div className="license-info-grid">
              <div className="info-item">
                <h3>⏱️ Tiempo de Procesamiento</h3>
                <p>{selectedLicense.processingTime}</p>
              </div>
              <div className="info-item">
                <h3>📅 Vigencia</h3>
                <p>{selectedLicense.validity}</p>
              </div>
            </div>

            <div className="requirements-section">
              <h3>Requisitos</h3>
              <ul className="requirements-list">
                {selectedLicense.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>

            <button className="apply-btn" onClick={handleApplyClick}>
              Solicitar Licencia {selectedLicense.code}
            </button>
          </section>
        )}

        {/* Grid de licencias */}
        {!selectedLicense && !showForm && (
          <section className="licenses-grid-section">
            <h2>Tipos de Licencias Disponibles</h2>
            <p className="section-subtitle">Selecciona una licencia para ver más detalles y requisitos</p>
            
            <div className="licenses-grid">
              {licenses.map((license) => (
                <div 
                  key={license.id} 
                  className="license-card"
                  onClick={() => handleLicenseSelect(license)}
                >
                  <div className="license-card-icon">{license.icon}</div>
                  <h3>{license.code}</h3>
                  <h4>{license.name}</h4>
                  <p>{license.description}</p>
                  <div className="license-card-footer">
                    <span className="processing-time">⏱️ {license.processingTime}</span>
                    <span className="view-more">Ver detalles →</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Formulario de solicitud */}
        {showForm && (
          <section className="application-form-section" id="application-form">
            <button className="back-btn" onClick={() => setShowForm(false)}>
              ← Volver a detalles de licencia
            </button>

            <div className="form-header">
              <h2>Solicitud de Licencia {formData.licenseType}</h2>
              <p>Complete todos los campos requeridos. La información proporcionada será verificada.</p>
            </div>

            <form className="firearms-application-form" onSubmit={handleSubmit}>
              {/* Información del Solicitante (Solo lectura) */}
              <div className="form-section applicant-info">
                <h3>📋 Información del Solicitante</h3>
                <div className="info-display">
                  <div className="info-item">
                    <label>Usuario de Discord:</label>
                    <span>{user?.username || 'N/A'}</span>
                  </div>
                  <div className="info-item">
                    <label>Personaje:</label>
                    <span>
                      {selectedCharacter?.characterName 
                        ? `${selectedCharacter.characterName} ${selectedCharacter.characterLastName || ''}`.trim()
                        : selectedCharacter?.name || 'N/A'}
                    </span>
                  </div>
                  <div className="info-item">
                    <label>Tipo de Licencia:</label>
                    <span className="license-badge">{formData.licenseType}</span>
                  </div>
                  {selectedCharacter?.dateOfBirth && (
                    <div className="info-item">
                      <label>Fecha de Nacimiento:</label>
                      <span>{new Date(selectedCharacter.dateOfBirth).toLocaleDateString('es-ES')}</span>
                    </div>
                  )}
                  {selectedCharacter?.gender && (
                    <div className="info-item">
                      <label>Género:</label>
                      <span>{selectedCharacter.gender}</span>
                    </div>
                  )}
                  {selectedCharacter?.phoneNumber && (
                    <div className="info-item">
                      <label>Teléfono:</label>
                      <span>{selectedCharacter.phoneNumber}</span>
                    </div>
                  )}
                  {selectedCharacter?.address && (
                    <div className="info-item">
                      <label>Dirección:</label>
                      <span>{selectedCharacter.address}</span>
                    </div>
                  )}
                  {selectedCharacter?.occupation && (
                    <div className="info-item">
                      <label>Ocupación Registrada:</label>
                      <span>{selectedCharacter.occupation}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Campos IC (In Character) */}
              <div className="form-section ic-section">
                <h3>🎭 Información IC (In Character)</h3>
                
                <div className="form-group">
                  <label htmlFor="reason">Razón de la Solicitud *</label>
                  <textarea
                    id="reason"
                    name="reason"
                    value={formData.reason}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Explique detalladamente por qué necesita esta licencia..."
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="currentOccupation">Ocupación Actual *</label>
                  <input
                    type="text"
                    id="currentOccupation"
                    name="currentOccupation"
                    value={formData.currentOccupation}
                    onChange={handleInputChange}
                    placeholder="Ej: Mecánico, Comerciante, Guardia de Seguridad..."
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Referencias Personales * (Mínimo 2)</label>
                  {formData.personalReferences.map((ref, index) => (
                    <div key={index} className="reference-row">
                      <input
                        type="text"
                        placeholder="Nombre completo"
                        value={ref.name}
                        onChange={(e) => handleReferenceChange(index, 'name', e.target.value)}
                        required
                      />
                      <input
                        type="tel"
                        placeholder="Número de teléfono"
                        value={ref.phone}
                        onChange={(e) => handleReferenceChange(index, 'phone', e.target.value)}
                        required
                      />
                      {formData.personalReferences.length > 2 && (
                        <button
                          type="button"
                          className="btn-remove-reference"
                          onClick={() => removeReference(index)}
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    className="btn-add-reference"
                    onClick={addReference}
                  >
                    + Agregar Referencia
                  </button>
                </div>

                <div className="form-group">
                  <label htmlFor="passportPhotoUrl">URL - Fotografía Estilo Pasaporte *</label>
                  <input
                    type="url"
                    id="passportPhotoUrl"
                    name="passportPhotoUrl"
                    value={formData.passportPhotoUrl}
                    onChange={handleInputChange}
                    placeholder="https://i.imgur.com/ejemplo.png"
                    required
                  />
                  <small>Debe ser una foto de su cara estilo documento de identidad</small>
                </div>

                <div className="form-group">
                  <label htmlFor="paymentProofUrl">URL - Comprobante de Transferencia *</label>
                  <input
                    type="url"
                    id="paymentProofUrl"
                    name="paymentProofUrl"
                    value={formData.paymentProofUrl}
                    onChange={handleInputChange}
                    placeholder="https://i.imgur.com/ejemplo.png"
                    required
                  />
                  <small>Captura de pantalla del comprobante de pago</small>
                </div>
              </div>

              {/* Campos OOC (Out of Character) */}
              <div className="form-section ooc-section">
                <h3>👤 Información OOC (Out of Character)</h3>

                <div className="form-group">
                  <label htmlFor="statsScreenshotUrl">URL - Captura /stats Completa *</label>
                  <input
                    type="url"
                    id="statsScreenshotUrl"
                    name="statsScreenshotUrl"
                    value={formData.statsScreenshotUrl}
                    onChange={handleInputChange}
                    placeholder="https://i.imgur.com/ejemplo.png"
                    required
                  />
                  <small>Captura de pantalla completa del comando /stats en el juego</small>
                </div>

                <div className="form-group">
                  <label htmlFor="sanctionsScreenshotUrl">URL - Captura Registro de Sanciones PCU *</label>
                  <input
                    type="url"
                    id="sanctionsScreenshotUrl"
                    name="sanctionsScreenshotUrl"
                    value={formData.sanctionsScreenshotUrl}
                    onChange={handleInputChange}
                    placeholder="https://i.imgur.com/ejemplo.png"
                    required
                  />
                  <small>Captura de pantalla completa de su historial de sanciones del PCU</small>
                </div>

                <div className="form-group radio-group">
                  <label>¿Tiene personajes o está vinculado a alguna facción ilegal? *</label>
                  <div className="radio-options">
                    <label className="radio-option">
                      <input
                        type="radio"
                        name="hasIllegalFactionLinks"
                        value="yes"
                        checked={formData.hasIllegalFactionLinks === 'yes'}
                        onChange={handleInputChange}
                        required
                      />
                      <span>Sí</span>
                    </label>
                    <label className="radio-option">
                      <input
                        type="radio"
                        name="hasIllegalFactionLinks"
                        value="no"
                        checked={formData.hasIllegalFactionLinks === 'no'}
                        onChange={handleInputChange}
                        required
                      />
                      <span>No</span>
                    </label>
                  </div>
                  <small>⚠️ Responda honestamente. Esta información será verificada.</small>
                </div>
              </div>

              <div className="form-disclaimer">
                <p>⚠️ <strong>Declaración:</strong> Certifico que toda la información proporcionada es verdadera y completa. Entiendo que cualquier declaración falsa puede resultar en la denegación de la licencia o en acciones legales, además de posibles sanciones administrativas OOC.</p>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-submit">
                  Enviar Solicitud
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Botón volver a servicios */}
        <div className="back-to-services">
          <button className="btn-back-services" onClick={() => navigate('/services')}>
            ← Volver a Servicios
          </button>
        </div>
      </div>
    </div>
  )
}

export default FirearmsPage

import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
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
  const [selectedLicense, setSelectedLicense] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    licenseType: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
    email: '',
    hasCurrentLicense: false,
    currentLicenseNumber: '',
    hasCriminalRecord: false,
    criminalRecordDetails: ''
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

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Solicitud de licencia:', formData)
    alert('Solicitud enviada con éxito. Nos pondremos en contacto pronto.')
    setFormData({
      licenseType: '',
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      address: '',
      city: '',
      zipCode: '',
      phone: '',
      email: '',
      hasCurrentLicense: false,
      currentLicenseNumber: '',
      hasCriminalRecord: false,
      criminalRecordDetails: ''
    })
    setShowForm(false)
    setSelectedLicense(null)
    navigate('/firearms')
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
              <div className="form-section">
                <h3>Información Personal</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">Nombre *</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Apellido *</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="dateOfBirth">Fecha de Nacimiento *</label>
                    <input
                      type="date"
                      id="dateOfBirth"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Teléfono *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Correo Electrónico *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-section">
                <h3>Dirección</h3>
                <div className="form-group">
                  <label htmlFor="address">Dirección *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">Ciudad *</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="zipCode">Código Postal *</label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>Información Adicional</h3>
                
                <div className="form-group checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      name="hasCurrentLicense"
                      checked={formData.hasCurrentLicense}
                      onChange={handleInputChange}
                    />
                    ¿Posee actualmente alguna licencia de armas?
                  </label>
                </div>

                {formData.hasCurrentLicense && (
                  <div className="form-group">
                    <label htmlFor="currentLicenseNumber">Número de Licencia Actual</label>
                    <input
                      type="text"
                      id="currentLicenseNumber"
                      name="currentLicenseNumber"
                      value={formData.currentLicenseNumber}
                      onChange={handleInputChange}
                    />
                  </div>
                )}

                <div className="form-group checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      name="hasCriminalRecord"
                      checked={formData.hasCriminalRecord}
                      onChange={handleInputChange}
                    />
                    ¿Tiene antecedentes penales?
                  </label>
                </div>

                {formData.hasCriminalRecord && (
                  <div className="form-group">
                    <label htmlFor="criminalRecordDetails">Detalles de Antecedentes</label>
                    <textarea
                      id="criminalRecordDetails"
                      name="criminalRecordDetails"
                      value={formData.criminalRecordDetails}
                      onChange={handleInputChange}
                      rows="4"
                    />
                  </div>
                )}
              </div>

              <div className="form-disclaimer">
                <p>⚠️ <strong>Declaración:</strong> Certifico que toda la información proporcionada es verdadera y completa. Entiendo que cualquier declaración falsa puede resultar en la denegación de la licencia o en acciones legales.</p>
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

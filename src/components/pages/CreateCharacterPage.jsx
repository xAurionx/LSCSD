import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../styles/pages/CreateCharacterPage.css'

function CreateCharacterPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    address: '',
    phone: '',
    occupation: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Personaje creado:', formData)
    setSubmitted(true)
    
    // Resetear después de 3 segundos
    setTimeout(() => {
      setFormData({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        address: '',
        phone: '',
        occupation: ''
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="create-character-page">
      <div className="character-header">
        <h1>Crear Nuevo Personaje</h1>
        <p>Complete la información de tu personaje para registrarlo en el sistema</p>
      </div>

      <div className="character-container">
        <div className="character-form-wrapper">
          {submitted && (
            <div className="success-message">
              <i className="fas fa-check-circle"></i>
              <p>¡Personaje creado exitosamente!</p>
            </div>
          )}

          <form className="character-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h3>Información Personal</h3>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">
                    <i className="fas fa-user"></i> Nombre *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Ej: John"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">
                    <i className="fas fa-user"></i> Apellido *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Ej: Smith"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="dateOfBirth">
                    <i className="fas fa-calendar"></i> Fecha de Nacimiento *
                  </label>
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
                  <label htmlFor="phone">
                    <i className="fas fa-phone"></i> Teléfono *
                  </label>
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
                <label htmlFor="address">
                  <i className="fas fa-home"></i> Dirección *
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Ej: 123 Main Street, Los Santos"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="occupation">
                  <i className="fas fa-briefcase"></i> Ocupación *
                </label>
                <input
                  type="text"
                  id="occupation"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleInputChange}
                  placeholder="Ej: Mecánico, Doctor, Comerciante"
                  required
                />
              </div>
            </div>

            <div className="form-info">
              <p><i className="fas fa-info-circle"></i> Todos los campos marcados con (*) son obligatorios</p>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="btn-cancel" 
                onClick={() => navigate('/')}
              >
                <i className="fas fa-times"></i> Cancelar
              </button>
              <button type="submit" className="btn-submit">
                <i className="fas fa-check"></i> Crear Personaje
              </button>
            </div>
          </form>
        </div>

        <div className="character-info-sidebar">
          <div className="info-card">
            <div className="info-icon">
              <i className="fas fa-user-plus"></i>
            </div>
            <h3>¿Por qué crear un personaje?</h3>
            <p>Tu personaje es tu identidad dentro del Condado de Los Santos. Con él podrás:</p>
            <ul>
              <li><i className="fas fa-check"></i> Interactuar con otros ciudadanos</li>
              <li><i className="fas fa-check"></i> Solicitar servicios oficiales</li>
              <li><i className="fas fa-check"></i> Participar en actividades comunitarias</li>
              <li><i className="fas fa-check"></i> Acceder a licencias y permisos</li>
            </ul>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h3>Información Importante</h3>
            <ul>
              <li><i className="fas fa-exclamation-triangle"></i> La información debe ser verídica</li>
              <li><i className="fas fa-exclamation-triangle"></i> No se permiten nombres ofensivos</li>
              <li><i className="fas fa-exclamation-triangle"></i> Cada usuario puede tener múltiples personajes</li>
              <li><i className="fas fa-exclamation-triangle"></i> La información será verificada</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateCharacterPage

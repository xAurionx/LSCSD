import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import api from '../../services/api'
import '../../styles/pages/CreateCharacterPage.css'

function CreateCharacterPage() {
  const navigate = useNavigate()
  const { user, checkAuth } = useAuth()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    address: '',
    phone: '',
    occupation: '',
    gender: '',
    backstory: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const response = await api.post('/characters', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        dateOfBirth: new Date(formData.dateOfBirth).toISOString(),
        address: formData.address,
        phone: formData.phone,
        occupation: formData.occupation,
        gender: formData.gender || 'No especificado',
        backstory: formData.backstory || null
      })

      console.log('Personaje creado:', response.data)
      
      // Actualizar el contexto de autenticación para reflejar el nuevo personaje
      await checkAuth()
      
      setSubmitted(true)
      
      // Redirigir a la página principal después de 2 segundos
      setTimeout(() => {
        navigate('/')
      }, 2000)
    } catch (err) {
      console.error('Error al crear personaje:', err)
      setError(err.response?.data?.message || 'Error al crear el personaje. Inténtalo de nuevo.')
      setLoading(false)
    }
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
              <p>¡Personaje creado exitosamente! Redirigiendo...</p>
            </div>
          )}

          {error && (
            <div className="error-message">
              <i className="fas fa-exclamation-circle"></i>
              <p>{error}</p>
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

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="gender">
                    <i className="fas fa-venus-mars"></i> Género
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                  >
                    <option value="">Seleccionar...</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Femenino">Femenino</option>
                    <option value="Otro">Otro</option>
                    <option value="Prefiero no decir">Prefiero no decir</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="backstory">
                  <i className="fas fa-book"></i> Historia del Personaje (Opcional)
                </label>
                <textarea
                  id="backstory"
                  name="backstory"
                  value={formData.backstory}
                  onChange={handleInputChange}
                  placeholder="Cuéntanos sobre la historia de tu personaje..."
                  rows="4"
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
                disabled={loading}
              >
                <i className="fas fa-times"></i> Cancelar
              </button>
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Creando...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check"></i> Crear Personaje
                  </>
                )}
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

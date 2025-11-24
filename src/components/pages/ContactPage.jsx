import { useState } from 'react'
import '../../styles/pages/ContactPage.css'

function ContactPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    titulo: '',
    descripcion: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí iría la lógica para enviar el formulario
    console.log('Formulario enviado:', formData)
    setSubmitted(true)
    
    // Resetear formulario después de 3 segundos
    setTimeout(() => {
      setFormData({
        nombre: '',
        titulo: '',
        descripcion: ''
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Contáctanos</h1>
        <p>¿Tienes alguna pregunta o inquietud? Estamos aquí para ayudarte</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Información de Contacto</h2>
          <div className="info-item">
            <div className="info-icon">📍</div>
            <div className="info-content">
              <h3>Dirección</h3>
              <p>Davis Station<br/>Los Santos County, San Andreas</p>
            </div>
          </div>
          <div className="info-item">
            <div className="info-icon">📞</div>
            <div className="info-content">
              <h3>Teléfono</h3>
              <p>Emergencias: 911<br/>No Emergencias: (555) 123-4567</p>
            </div>
          </div>
          <div className="info-item">
            <div className="info-icon">✉️</div>
            <div className="info-content">
              <h3>Email</h3>
              <p>info@lscsd.gov<br/>contact@lscsd.gov</p>
            </div>
          </div>
          <div className="info-item">
            <div className="info-icon">🕐</div>
            <div className="info-content">
              <h3>Horario</h3>
              <p>Lunes - Viernes: 8:00 AM - 6:00 PM<br/>Sábado: 9:00 AM - 2:00 PM</p>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <h2>Envíanos un Mensaje</h2>
          {submitted && (
            <div className="success-message">
              ✓ Tu mensaje ha sido enviado correctamente. Nos pondremos en contacto contigo pronto.
            </div>
          )}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nombre">Nombre Completo *</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                placeholder="Ingresa tu nombre completo"
              />
            </div>

            <div className="form-group">
              <label htmlFor="titulo">Título del Mensaje *</label>
              <input
                type="text"
                id="titulo"
                name="titulo"
                value={formData.titulo}
                onChange={handleChange}
                required
                placeholder="Asunto o título de tu consulta"
              />
            </div>

            <div className="form-group">
              <label htmlFor="descripcion">Descripción *</label>
              <textarea
                id="descripcion"
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                required
                rows="6"
                placeholder="Describe tu consulta o mensaje en detalle..."
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ContactPage

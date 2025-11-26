import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../../styles/pages/servicesPages/CommunityPage.css'

function CommunityPage() {
  const navigate = useNavigate()
  const [activeProgram, setActiveProgram] = useState(null)

  const programs = [
    {
      id: 'neighborhood-watch',
      icon: 'fas fa-eye',
      title: 'Vigilancia Vecinal',
      shortDescription: 'Programa de observación comunitaria para prevenir el crimen en tu vecindario.',
      fullDescription: 'El programa de Vigilancia Vecinal une a residentes con la policía para crear comunidades más seguras. Los participantes aprenden a identificar actividades sospechosas, comunicarse efectivamente con las autoridades y trabajar juntos para prevenir el crimen.',
      benefits: [
        'Reducción del crimen en áreas participantes',
        'Mayor comunicación con autoridades locales',
        'Redes de vecinos más fuertes y conectadas',
        'Respuesta más rápida a incidentes',
        'Capacitación gratuita en seguridad'
      ],
      requirements: [
        'Ser residente del Condado de Los Santos',
        'Mayor de 18 años',
        'Asistir a sesión de orientación inicial',
        'Compromiso de participación activa'
      ],
      contact: {
        coordinator: 'Sargento Maria Rodriguez',
        phone: '(555) 555-5570',
        email: 'neighborhoodwatch@lscsd.gov'
      }
    },
    {
      id: 'police-explorers',
      icon: 'fas fa-user-shield',
      title: 'Police Explorers',
      shortDescription: 'Programa juvenil para jóvenes interesados en carreras de aplicación de la ley.',
      fullDescription: 'Police Explorers es un programa basado en carreras que da a jóvenes de 14-21 años experiencia práctica en aplicación de la ley. Los participantes aprenden sobre operaciones policiales, reciben entrenamiento básico y participan en actividades comunitarias.',
      benefits: [
        'Experiencia práctica en aplicación de la ley',
        'Mentoría por oficiales experimentados',
        'Desarrollo de liderazgo y disciplina',
        'Oportunidades de networking profesional',
        'Participación en eventos especiales',
        'Preparación para academia de policía'
      ],
      requirements: [
        'Edad entre 14 y 21 años',
        'Buen rendimiento académico (promedio C o superior)',
        'Carta de recomendación de maestro o consejero',
        'Consentimiento de padres (menores de 18)',
        'Pasar verificación de antecedentes básica'
      ],
      contact: {
        coordinator: 'Teniente James Wilson',
        phone: '(555) 555-5571',
        email: 'explorers@lscsd.gov'
      }
    },
    {
      id: 'senior-safety',
      icon: 'fas fa-user-friends',
      title: 'Programa de Seguridad para Adultos Mayores',
      shortDescription: 'Protección y educación en seguridad para ciudadanos de la tercera edad.',
      fullDescription: 'Este programa proporciona educación, recursos y apoyo para ayudar a los adultos mayores a mantenerse seguros contra fraudes, estafas y otros crímenes dirigidos a esta población vulnerable.',
      benefits: [
        'Talleres gratuitos de prevención de fraudes',
        'Verificaciones de seguridad del hogar',
        'Programa de llamadas de bienestar',
        'Educación sobre estafas telefónicas',
        'Conexión con recursos comunitarios',
        'Eventos sociales mensuales'
      ],
      requirements: [
        'Ser residente de 65 años o más',
        'Registro previo a talleres y eventos',
        'Interés en aprender sobre seguridad personal'
      ],
      contact: {
        coordinator: 'Oficial Patricia Martinez',
        phone: '(555) 555-5572',
        email: 'seniors@lscsd.gov'
      }
    },
    {
      id: 'youth-mentorship',
      icon: 'fas fa-hands-helping',
      title: 'Mentoría Juvenil',
      shortDescription: 'Programa de mentoría para jóvenes en riesgo y desarrollo positivo.',
      fullDescription: 'Conectamos jóvenes con mentores oficiales de policía para proporcionar guía positiva, apoyo académico y actividades constructivas que alejen a los jóvenes del crimen y las pandillas.',
      benefits: [
        'Mentoría uno-a-uno con oficiales',
        'Actividades recreativas semanales',
        'Apoyo en tareas y educación',
        'Talleres de desarrollo de habilidades',
        'Excursiones educativas',
        'Programa de becas disponible'
      ],
      requirements: [
        'Edad entre 10 y 17 años',
        'Referencia de escuela, familia o servicios sociales',
        'Entrevista inicial con coordinador',
        'Compromiso mínimo de 6 meses',
        'Consentimiento de padres/tutor'
      ],
      contact: {
        coordinator: 'Detective Carlos Mendoza',
        phone: '(555) 555-5573',
        email: 'mentorship@lscsd.gov'
      }
    },
    {
      id: 'school-safety',
      icon: 'fas fa-school',
      title: 'Programa de Seguridad Escolar',
      shortDescription: 'Oficiales de recursos escolares y educación en seguridad para estudiantes.',
      fullDescription: 'Colocamos oficiales capacitados en escuelas locales para proporcionar seguridad, educación y construir relaciones positivas entre la policía y los jóvenes.',
      benefits: [
        'Presencia policial en campus',
        'Educación sobre drogas y alcohol',
        'Prevención de bullying',
        'Capacitación en respuesta a emergencias',
        'Mediación de conflictos',
        'Eventos de construcción de comunidad'
      ],
      requirements: [
        'Asociación con escuelas participantes',
        'Ningún requisito para estudiantes',
        'Padres pueden solicitar presentaciones'
      ],
      contact: {
        coordinator: 'Capitán Robert Anderson',
        phone: '(555) 555-5574',
        email: 'schools@lscsd.gov'
      }
    },
    {
      id: 'business-watch',
      icon: 'fas fa-store',
      title: 'Vigilancia Comercial',
      shortDescription: 'Asociación con negocios locales para prevenir crimen comercial.',
      fullDescription: 'Trabajamos con dueños y empleados de negocios para prevenir robos, fraudes y otros crímenes comerciales mediante capacitación, comunicación y recursos compartidos.',
      benefits: [
        'Asesoría gratuita en seguridad comercial',
        'Red de alertas de crimen comercial',
        'Capacitación de empleados',
        'Respuesta prioritaria a incidentes',
        'Revisiones de seguridad del local',
        'Conexión directa con detective comercial'
      ],
      requirements: [
        'Ser negocio registrado en el condado',
        'Asistir a reunión de orientación',
        'Designar coordinador de seguridad',
        'Compartir información relevante de crimen'
      ],
      contact: {
        coordinator: 'Detective Lisa Thompson',
        phone: '(555) 555-5575',
        email: 'business@lscsd.gov'
      }
    }
  ]

  const upcomingEvents = [
    {
      title: 'Taller de Prevención de Fraudes',
      date: '15 de Diciembre, 2025',
      time: '2:00 PM - 4:00 PM',
      location: 'Estación Central',
      program: 'senior-safety'
    },
    {
      title: 'Reunión de Vigilancia Vecinal',
      date: '18 de Diciembre, 2025',
      time: '6:30 PM - 8:00 PM',
      location: 'Centro Comunitario Norte',
      program: 'neighborhood-watch'
    },
    {
      title: 'Ceremonia de Graduación Explorers',
      date: '20 de Diciembre, 2025',
      time: '10:00 AM - 12:00 PM',
      location: 'Academia LSCSD',
      program: 'police-explorers'
    },
    {
      title: 'Feria de Seguridad Escolar',
      date: '8 de Enero, 2026',
      time: '9:00 AM - 2:00 PM',
      location: 'Los Santos High School',
      program: 'school-safety'
    }
  ]

  const toggleProgram = (programId) => {
    setActiveProgram(activeProgram === programId ? null : programId)
  }

  return (
    <div className="community-page">
      <div className="community-header">
        <h1>Programas Comunitarios</h1>
        <p>Trabajando juntos para crear comunidades más seguras y fuertes</p>
      </div>

      <div className="community-mission">
        <div className="community-mission-content">
          <i className="fas fa-bullseye"></i>
          <div>
            <h2>Nuestra Misión</h2>
            <p>Construir puentes entre la policía y la comunidad a través de programas innovadores que previenen el crimen, educan a los ciudadanos y crean asociaciones duraderas. Creemos que las comunidades más seguras se construyen juntos.</p>
          </div>
        </div>
      </div>

      <div className="community-container">
        <div className="community-programs-section">
          <h2 className="community-section-title">Nuestros Programas</h2>
          
          <div className="community-programs-grid">
            {programs.map((program) => {
              const isActive = activeProgram === program.id
              return (
                <div 
                  key={program.id} 
                  className={`community-program-card ${isActive ? 'community-program-active' : ''}`}
                >
                  <div className="community-program-header" onClick={() => toggleProgram(program.id)}>
                    <div className="community-program-icon">
                      <i className={program.icon}></i>
                    </div>
                    <div className="community-program-title-section">
                      <h3>{program.title}</h3>
                      <p>{program.shortDescription}</p>
                    </div>
                    <button className="community-toggle-btn">
                      <i className={`fas fa-chevron-${isActive ? 'up' : 'down'}`}></i>
                    </button>
                  </div>

                  {isActive && (
                    <div className="community-program-details">
                      <div className="community-detail-section">
                        <h4>Descripción del Programa</h4>
                        <p>{program.fullDescription}</p>
                      </div>

                      <div className="community-detail-section">
                        <h4>Beneficios</h4>
                        <ul className="community-benefits-list">
                          {program.benefits.map((benefit, index) => (
                            <li key={index}>
                              <i className="fas fa-check-circle"></i>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="community-detail-section">
                        <h4>Requisitos</h4>
                        <ul className="community-requirements-list">
                          {program.requirements.map((requirement, index) => (
                            <li key={index}>
                              <i className="fas fa-arrow-right"></i>
                              {requirement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="community-contact-box">
                        <h4>Información de Contacto</h4>
                        <div className="community-contact-info">
                          <p><i className="fas fa-user"></i> <strong>Coordinador:</strong> {program.contact.coordinator}</p>
                          <p><i className="fas fa-phone"></i> <strong>Teléfono:</strong> {program.contact.phone}</p>
                          <p><i className="fas fa-envelope"></i> <strong>Email:</strong> {program.contact.email}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="community-events-section">
          <h2 className="community-section-title">Próximos Eventos</h2>
          
          <div className="community-events-grid">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="community-event-card">
                <div className="community-event-date">
                  <i className="fas fa-calendar-alt"></i>
                  <span>{event.date}</span>
                </div>
                <h3>{event.title}</h3>
                <div className="community-event-info">
                  <p><i className="fas fa-clock"></i> {event.time}</p>
                  <p><i className="fas fa-map-marker-alt"></i> {event.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="community-cta-section">
          <div className="community-cta-card">
            <i className="fas fa-hands-helping"></i>
            <h3>¿Listo para hacer la diferencia?</h3>
            <p>Únete a uno de nuestros programas comunitarios y ayuda a construir un Condado de Los Santos más seguro para todos.</p>
            <div className="community-cta-buttons">
              <button onClick={() => navigate('/contact')} className="community-btn-primary">
                Contáctanos
              </button>
              <button onClick={() => navigate('/services')} className="community-btn-secondary">
                Ver Todos los Servicios
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CommunityPage

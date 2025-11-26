import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../../styles/pages/servicesPages/FAQPage.css'

function FAQPage() {
  const navigate = useNavigate()
  const [openIndex, setOpenIndex] = useState(null)

  const faqCategories = [
    {
      category: 'General',
      icon: 'fas fa-info-circle',
      questions: [
        {
          question: '¿Cuál es el número de emergencia?',
          answer: 'Para emergencias inmediatas, llame al 911. Este número está disponible las 24 horas, los 7 días de la semana para reportar crímenes en progreso, emergencias médicas o situaciones de peligro inmediato.'
        },
        {
          question: '¿Cómo puedo contactar con el departamento para consultas no urgentes?',
          answer: 'Para consultas no urgentes, puede llamar a nuestra línea administrativa al (555) 555-5555 o visitar cualquiera de nuestras estaciones. También puede usar el formulario de contacto en nuestro sitio web.'
        },
        {
          question: '¿Cuál es el horario de atención al público?',
          answer: 'Nuestras estaciones están abiertas de lunes a viernes de 8:00 AM a 6:00 PM. Para servicios específicos como tramitación de licencias, consulte los horarios particulares en la sección correspondiente.'
        },
        {
          question: '¿Cómo puedo obtener una copia de un reporte policial?',
          answer: 'Puede solicitar una copia del reporte policial visitando la estación donde se presentó el reporte, presentando una identificación válida y el número de caso. También puede solicitarlo en línea a través de nuestro portal de servicios.'
        }
      ]
    },
    {
      category: 'Licencias de Armas',
      icon: 'fas fa-shield-alt',
      questions: [
        {
          question: '¿Qué tipos de licencias de armas existen?',
          answer: 'Ofrecemos cinco tipos de licencias: PF (Port de Arma), CCW (Porte Oculto), GC (Guard Card para seguridad privada), LEO CCW (para oficiales de la ley) y HL (Hunting License para caza). Cada una tiene requisitos específicos.'
        },
        {
          question: '¿Cuánto tiempo tarda el proceso de solicitud de licencia?',
          answer: 'El proceso generalmente toma entre 30 a 45 días hábiles desde la presentación de la solicitud completa. Este tiempo incluye verificaciones de antecedentes, entrenamiento requerido y procesamiento administrativo.'
        },
        {
          question: '¿Cuáles son los requisitos para obtener una licencia PF?',
          answer: 'Debe ser mayor de 21 años, completar un curso de seguridad con armas de fuego certificado, pasar una verificación de antecedentes, no tener antecedentes penales graves, y demostrar competencia en el manejo seguro de armas.'
        },
        {
          question: '¿Cuándo expira mi licencia y cómo la renuevo?',
          answer: 'Las licencias PF y CCW son válidas por 2 años. Debe renovarlas al menos 60 días antes del vencimiento. El proceso de renovación requiere un curso de actualización y verificación de antecedentes actualizada.'
        }
      ]
    },
    {
      category: 'Denuncias y Reportes',
      icon: 'fas fa-file-alt',
      questions: [
        {
          question: '¿Cuándo debo usar el formulario de denuncia en línea?',
          answer: 'Use el formulario en línea para reportar delitos no urgentes que ya ocurrieron, como robos menores, vandalismo o fraudes. Para emergencias o crímenes en progreso, siempre llame al 911.'
        },
        {
          question: '¿Puedo hacer una denuncia anónima?',
          answer: 'Sí, aceptamos denuncias anónimas. Sin embargo, proporcionar su información de contacto nos ayuda a investigar más efectivamente y mantenerlo informado sobre el progreso del caso.'
        },
        {
          question: '¿Qué información debo incluir en mi denuncia?',
          answer: 'Incluya la fecha, hora y ubicación del incidente, descripción detallada de lo ocurrido, descripción de sospechosos o vehículos, información de testigos y cualquier evidencia que posea (fotos, videos, documentos).'
        },
        {
          question: '¿Cómo puedo dar seguimiento a mi denuncia?',
          answer: 'Recibirá un número de caso al presentar su denuncia. Puede usar este número para consultar el estado llamando a nuestra línea administrativa o visitando la estación correspondiente.'
        }
      ]
    },
    {
      category: 'Armas Perdidas o Robadas',
      icon: 'fa-solid fa-gun',
      questions: [
        {
          question: '¿Qué debo hacer si perdí mi arma de fuego?',
          answer: 'Reporte inmediatamente la pérdida a través de nuestro formulario en línea o visitando una estación. Proporcione toda la información del arma, incluyendo marca, modelo, número de serie y circunstancias de la pérdida.'
        },
        {
          question: '¿Qué pasa si mi arma fue robada?',
          answer: 'Debe presentar un reporte policial inmediatamente y luego completar nuestro formulario de arma robada. Incluya el número de reporte policial en el formulario. Esto ayuda a rastrear el arma si es recuperada o usada en un crimen.'
        },
        {
          question: '¿Por qué es importante reportar un arma perdida o robada?',
          answer: 'Reportar previene que usted sea responsable si el arma es usada en actividades delictivas. También ayuda a las autoridades a rastrear armas ilegales y potencialmente recuperar su propiedad.'
        },
        {
          question: '¿Necesito mi número de serie para reportar?',
          answer: 'Sí, el número de serie es crucial para identificar su arma. Siempre mantenga un registro de los números de serie de sus armas en un lugar seguro, separado de las armas mismas.'
        }
      ]
    },
    {
      category: 'Registro de Custodia',
      icon: 'fas fa-handcuffs',
      questions: [
        {
          question: '¿Cómo puedo saber si alguien está bajo custodia?',
          answer: 'Puede consultar nuestro sistema de búsqueda de custodia en línea ingresando el nombre completo o número de reserva. La información se actualiza cada hora.'
        },
        {
          question: '¿Cuándo puedo visitar a alguien en custodia?',
          answer: 'Los horarios de visita son de martes a domingo de 9:00 AM a 3:00 PM. Las visitas deben programarse con anticipación y están sujetas a aprobación. Algunos detenidos pueden tener restricciones de visita.'
        },
        {
          question: '¿Cómo funciona el proceso de fianza?',
          answer: 'La fianza se determina durante la audiencia inicial. Puede pagar directamente en la instalación de custodia o a través de un agente de fianzas autorizado. Aceptamos efectivo, tarjetas y giros postales.'
        },
        {
          question: '¿Qué información necesito para depositar dinero a un detenido?',
          answer: 'Necesita el nombre completo del detenido y su número de reserva. Puede depositar fondos en línea, por teléfono o en persona en la ventanilla de servicios de custodia.'
        }
      ]
    },
    {
      category: 'Programas Comunitarios',
      icon: 'fas fa-users',
      questions: [
        {
          question: '¿Qué es el programa de Vigilancia Vecinal?',
          answer: 'Es un programa donde los residentes trabajan junto con la policía para prevenir el crimen. Los miembros reciben entrenamiento en observación, comunicación con autoridades y seguridad comunitaria.'
        },
        {
          question: '¿Cómo puedo unirme a un programa comunitario?',
          answer: 'Visite nuestra página de Programas Comunitarios o contacte al Departamento de Relaciones Comunitarias al (555) 555-5566. Ofrecemos múltiples programas para diferentes grupos de edad e intereses.'
        },
        {
          question: '¿Organizan eventos educativos para jóvenes?',
          answer: 'Sí, ofrecemos programas como Police Explorers, talleres de seguridad en escuelas, campamentos de verano y programas de mentoría. Contacte a nuestro coordinador juvenil para más información.'
        },
        {
          question: '¿Pueden dar charlas de seguridad en mi vecindario?',
          answer: 'Sí, ofrecemos presentaciones gratuitas sobre prevención del crimen, seguridad personal y otros temas. Solicite una presentación con al menos 2 semanas de anticipación.'
        }
      ]
    }
  ]

  const toggleQuestion = (categoryIndex, questionIndex) => {
    const index = `${categoryIndex}-${questionIndex}`
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="faq-page">
      <div className="faq-header">
        <h1>Preguntas Frecuentes</h1>
        <p>Encuentra respuestas rápidas a preguntas comunes sobre nuestros servicios y procedimientos</p>
      </div>

      <div className="faq-search-info">
        <div className="faq-search-box">
          <i className="fas fa-search"></i>
          <p>¿No encuentras lo que buscas? <strong>Contáctanos directamente</strong> o llama al <strong>(555) 555-5555</strong></p>
        </div>
      </div>

      <div className="faq-container">
        {faqCategories.map((category, catIndex) => (
          <div key={catIndex} className="faq-category-section">
            <div className="faq-category-header">
              <i className={category.icon}></i>
              <h2>{category.category}</h2>
            </div>

            <div className="faq-questions-list">
              {category.questions.map((item, qIndex) => {
                const isOpen = openIndex === `${catIndex}-${qIndex}`
                return (
                  <div 
                    key={qIndex} 
                    className={`faq-question-item ${isOpen ? 'faq-question-open' : ''}`}
                  >
                    <button
                      className="faq-question-button"
                      onClick={() => toggleQuestion(catIndex, qIndex)}
                    >
                      <span className="faq-question-text">{item.question}</span>
                      <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'} faq-chevron-icon`}></i>
                    </button>
                    {isOpen && (
                      <div className="faq-answer-content">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="faq-contact-section">
        <div className="faq-contact-card">
          <i className="fas fa-phone-alt"></i>
          <h3>¿Aún tienes preguntas?</h3>
          <p>Nuestro equipo está disponible para ayudarte</p>
          <div className="faq-contact-buttons">
            <button onClick={() => navigate('/contact')} className="faq-btn-contact">
              Contáctanos
            </button>
            <button onClick={() => navigate('/services')} className="faq-btn-services">
              Ver Servicios
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FAQPage

import { useNavigate } from 'react-router-dom'
import '../../styles/pages/NewsPage.css'

const newsData = [
  {
    id: 1,
    image: '/assets/news1.jpg',
    date: '21 de Noviembre, 2025',
    title: 'Sistema de Depósito en Línea para Reclusos Ahora Disponible',
    description: 'A partir del lunes 28 de julio de 2025, el Departamento del Sheriff comenzará a aceptar depósitos en línea para reclusos del Condado de Los Santos. Este nuevo sistema facilitará el proceso para familiares y amigos que deseen realizar depósitos de manera segura y conveniente.',
    fullContent: 'El Departamento del Sheriff del Condado de Los Santos se complace en anunciar la implementación de un nuevo sistema de depósito en línea para reclusos. Este servicio moderno permitirá a familiares y amigos realizar depósitos de manera segura, rápida y conveniente desde cualquier dispositivo con acceso a internet.'
  },
  {
    id: 2,
    image: '/assets/news2.jpg',
    date: '15 de Noviembre, 2025',
    title: 'Nuevas Iniciativas de Seguridad Comunitaria',
    description: 'El Departamento del Sheriff anuncia nuevos programas para fortalecer las relaciones con las comunidades del Condado de Los Santos. Estas iniciativas incluyen patrullajes comunitarios, programas educativos y eventos de participación ciudadana en toda la región.',
    fullContent: 'Estamos comprometidos con la seguridad y el bienestar de todas las comunidades del Condado de Los Santos. Estos nuevos programas representan un paso importante en nuestra misión de servir y proteger.'
  },
  {
    id: 3,
    image: '/assets/news3.jpg',
    date: '10 de Noviembre, 2025',
    title: 'Actualización de Programas de Prevención del Crimen',
    description: 'Conozca los últimos desarrollos en nuestros programas de prevención del crimen en todo el Condado de Los Santos. Nuevas tecnologías y estrategias están siendo implementadas para mantener nuestras comunidades seguras y protegidas.',
    fullContent: 'La prevención del crimen es una prioridad fundamental para el LSCSD. Con la implementación de nuevas tecnologías y estrategias probadas, estamos mejor equipados que nunca para proteger a nuestras comunidades.'
  },
  {
    id: 4,
    image: '/assets/news4.jpg',
    date: '5 de Noviembre, 2025',
    title: 'Graduación de Nueva Clase de Deputies',
    description: '45 nuevos deputies se graduaron de la Academia del Sheriff de Los Santos, listos para servir y proteger a nuestra comunidad. Esta ceremonia marca un hito importante en el fortalecimiento de nuestro departamento.',
    fullContent: 'La ceremonia de graduación celebró el arduo trabajo y dedicación de 45 nuevos deputies que completaron con éxito el riguroso programa de entrenamiento de 24 semanas en la Academia del Sheriff.'
  },
  {
    id: 5,
    image: '/assets/news5.jpg',
    date: '1 de Noviembre, 2025',
    title: 'Operativo Exitoso contra el Crimen Organizado',
    description: 'Las unidades especiales del LSCSD completaron con éxito una operación de varios meses contra organizaciones criminales en Blaine County, resultando en múltiples arrestos y decomiso de sustancias ilegales.',
    fullContent: 'En una operación coordinada que duró varios meses, las unidades especiales del LSCSD lograron desmantelar una importante red de crimen organizado en Blaine County.'
  },
  {
    id: 6,
    image: '/assets/news6.jpg',
    date: '28 de Octubre, 2025',
    title: 'Programa de Cadetes Juveniles Expande sus Operaciones',
    description: 'El programa de cadetes juveniles del LSCSD se expande a Sandy Shores y Paleto Bay, brindando oportunidades educativas y de mentoría a jóvenes interesados en carreras de aplicación de la ley.',
    fullContent: 'El exitoso Programa de Cadetes Juveniles del LSCSD ahora llega a más comunidades, ofreciendo a jóvenes de 14 a 18 años la oportunidad de aprender sobre la aplicación de la ley.'
  }
]

function NewsPage() {
  const navigate = useNavigate()

  const handleReadMore = (newsId) => {
    // Por ahora solo navega, después se puede implementar vista de detalle
    console.log('Ver noticia:', newsId)
  }

  return (
    <div className="news-page">
      <div className="news-page-header">
        <h1>Noticias LSCSD</h1>
        <p>Mantente informado sobre las últimas novedades del Departamento del Sheriff</p>
      </div>

      <div className="news-page-container">
        {newsData.map((item, index) => (
          <div key={item.id} className={`news-item ${index % 2 !== 0 ? 'reverse' : ''}`}>
            <div className="news-image">
              <img src={item.image} alt={item.title} onError={(e) => e.target.src = '/assets/placeholder.jpg'} />
            </div>
            <div className="news-content">
              <span className="news-date">{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button className="news-btn" onClick={() => handleReadMore(item.id)}>
                Ver Más
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NewsPage

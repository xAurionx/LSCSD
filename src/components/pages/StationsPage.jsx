import '../../styles/pages/StationsPage.css'

const stations = [
  {
    id: 1,
    name: 'Estación de Davis',
    image: '/assets/davis-sheriff.png',
    commander: 'Capitán Marcus Williams',
    divisions: [
      'Patrulla General',
      'Unidad K-9',
      'Tráfico y Transporte',
      'Investigaciones'
    ],
    description: 'La Estación de Davis es la sede principal del Departamento del Sheriff del Condado de Los Santos. Ubicada en el corazón del sur de Los Santos, esta estación sirve a una de las áreas más densamente pobladas del condado. Nuestros oficiales trabajan 24/7 para mantener la seguridad y el orden en la comunidad, respondiendo a emergencias y brindando servicios policiales de calidad.'
  },
  {
    id: 2,
    name: 'Estación de Señora',
    image: '/assets/señora-sheriff.png',
    commander: 'Teniente Sarah Martinez',
    divisions: [
      'Patrulla del Desierto',
      'Búsqueda y Rescate',
      'Prevención del Crimen',
      'Servicios Comunitarios'
    ],
    description: 'La Estación de Señora protege el vasto territorio del desierto de Blaine County. Situada en la región noreste, esta estación cubre grandes extensiones de terreno árido y comunidades rurales. Nuestro equipo está especializado en operaciones en el desierto, rescate en áreas remotas y mantener la seguridad en las zonas más alejadas del condado.'
  },
  {
    id: 3,
    name: 'Estación de Paleto Bay',
    image: '/assets/paleto-sheriff.png',
    commander: 'Teniente Robert Johnson',
    divisions: [
      'Patrulla Costera',
      'Silvicultura y Vida Silvestre',
      'Patrulla de Carreteras',
      'Servicios de Emergencia'
    ],
    description: 'La Estación de Paleto Bay sirve a la región costera norte del condado. Ubicada en el pintoresco pueblo de Paleto Bay, esta estación supervisa tanto áreas rurales como costeras. Nuestros oficiales están entrenados en operaciones marítimas y forestales, protegiendo tanto a residentes como a visitantes en esta bella región del condado.'
  },
  {
    id: 4,
    name: 'Eugene Biskarrat Regional Training Center',
    image: '/assets/seb-sheriff.png',
    commander: 'Division Chief Timothy P. Gerrity',
    divisions: [
      'SED (SWAT)',
      'CSD (K9)',
      'ESD',
      'BOMB SQUAD',
      'HAZMAT'
    ],
    description: 'La Special Enforcement Bureau (SEB) fue fundada en 1958, inicialmente bajo el nombre de Special Enforcement Detail (SED). Su creación respondió a la necesidad de contar con una unidad especialmente entrenada para responder a protestas, disturbios civiles y situaciones de desorden público que superaban las capacidades de las unidades convencionales. Con el paso de las décadas, el SEB evolucionó hasta convertirse en una de las unidades tácticas, de rescate y apoyo técnico más avanzadas del país. Actualmente, forma parte esencial del Los Santos County Sheriff’s Department (LSSD), brindando apoyo táctico, antiterrorista, de rescate y de respuesta especializada en todo el condado. La misión del SEB es salvaguardar vidas, restaurar el orden y mantener la seguridad pública mediante tácticas avanzadas, planificación estratégica y una coordinación interdepartamental precisa.'
  }
]

function StationsPage() {
  return (
    <div className="stations-page">
      <div className="stations-header">
        <h1>Estaciones del Sheriff</h1>
        <p>Conoce nuestras estaciones y los oficiales que sirven a tu comunidad</p>
      </div>

      <div className="stations-container">
        {stations.map((station) => (
          <div key={station.id} className="station-card">
            <div className="station-image">
              <img src={station.image} alt={station.name} />
            </div>
            <div className="station-content">
              <h2>{station.name}</h2>
              <div className="station-commander">
                <span className="label">Comandante:</span>
                <span className="name">{station.commander}</span>
              </div>
              <div className="station-divisions">
                <h3>Divisiones</h3>
                <ul>
                  {station.divisions.map((division, index) => (
                    <li key={index}>{division}</li>
                  ))}
                </ul>
              </div>
              <p className="station-description">{station.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StationsPage

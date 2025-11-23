import '../../styles/pages/StationsPage.css'

const stations = [
  {
    id: 1,
    name: 'Estación de Davis',
    image: '/assets/station-davis.jpg',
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
    name: 'Estación de Sandy Shores',
    image: '/assets/station-sandy.jpg',
    commander: 'Teniente Sarah Martinez',
    divisions: [
      'Patrulla del Desierto',
      'Búsqueda y Rescate',
      'Prevención del Crimen',
      'Servicios Comunitarios'
    ],
    description: 'La Estación de Sandy Shores protege el vasto territorio del desierto de Blaine County. Situada en la región noreste, esta estación cubre grandes extensiones de terreno árido y comunidades rurales. Nuestro equipo está especializado en operaciones en el desierto, rescate en áreas remotas y mantener la seguridad en las zonas más alejadas del condado.'
  },
  {
    id: 3,
    name: 'Estación de Paleto Bay',
    image: '/assets/station-paleto.jpg',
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
    name: 'Instalaciones del SEB',
    image: '/assets/station-seb.jpg',
    commander: 'Comandante James Mitchell',
    divisions: [
      'SWAT',
      'Negociación de Crisis',
      'Unidad Táctica',
      'Entrenamiento Especial'
    ],
    description: 'Las Instalaciones del SEB (Special Enforcement Bureau) albergan las unidades de élite del departamento. Esta instalación de alta seguridad es el hogar de nuestro equipo SWAT y unidades tácticas especiales. Los oficiales aquí reciben entrenamiento avanzado y están equipados para responder a las situaciones más peligrosas y complejas que enfrenta el condado.'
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

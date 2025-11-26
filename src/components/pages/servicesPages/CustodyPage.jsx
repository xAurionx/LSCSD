import '../../../styles/pages/servicesPages/CustodyPage.css'

const jailInfo = {
  name: 'Centro de Detención del Condado de Los Santos',
  mainImage: '/assets/jail-main.jpg',
  address: 'Downtown Los Santos, San Andreas',
  phone: '(555) 456-7890',
  emergencyContact: '911',
  description: 'El Centro de Detención del Condado de Los Santos es una instalación de seguridad moderna que alberga a individuos en custodia preventiva y cumpliendo condena. Nuestra misión es mantener un ambiente seguro, ordenado y humano mientras proporcionamos programas de rehabilitación para los reclusos.',
  capacity: '2,500 reclusos',
  securityLevel: 'Media y Alta Seguridad'
}

const programs = [
  {
    id: 1,
    title: 'Educación y Alfabetización',
    description: 'Programas de GED, educación básica y cursos vocacionales para ayudar a los reclusos a obtener habilidades valiosas.',
    icon: '📚'
  },
  {
    id: 2,
    title: 'Tratamiento de Adicciones',
    description: 'Servicios de consejería y tratamiento para ayudar a los reclusos a superar problemas de abuso de sustancias.',
    icon: '💊'
  },
  {
    id: 3,
    title: 'Preparación Laboral',
    description: 'Capacitación en oficios y habilidades laborales para facilitar la reintegración a la sociedad.',
    icon: '🔧'
  },
  {
    id: 4,
    title: 'Servicios Religiosos',
    description: 'Acceso a servicios religiosos y consejería espiritual de múltiples denominaciones.',
    icon: '🙏'
  }
]

const dailyRoutine = [
  { time: '6:00 AM', activity: 'Despertar y conteo matutino' },
  { time: '6:30 AM', activity: 'Desayuno' },
  { time: '7:30 AM', activity: 'Actividades programadas / Trabajo' },
  { time: '11:30 AM', activity: 'Almuerzo' },
  { time: '12:30 PM', activity: 'Tiempo recreativo' },
  { time: '2:00 PM', activity: 'Programas educativos / Vocacionales' },
  { time: '5:00 PM', activity: 'Cena' },
  { time: '6:00 PM', activity: 'Tiempo libre / Televisión' },
  { time: '9:00 PM', activity: 'Retorno a celdas' },
  { time: '10:00 PM', activity: 'Luces apagadas / Conteo nocturno' }
]

const visitingHours = {
  weekdays: [
    { day: 'Lunes - Viernes', hours: '2:00 PM - 8:00 PM' }
  ],
  weekends: [
    { day: 'Sábados', hours: '9:00 AM - 3:00 PM' },
    { day: 'Domingos', hours: '9:00 AM - 3:00 PM' }
  ],
  rules: [
    'Todos los visitantes deben presentar identificación válida',
    'Los menores de edad deben estar acompañados por un adulto',
    'Las visitas están limitadas a 30 minutos',
    'Se requiere registro previo online o por teléfono',
    'No se permiten artículos personales en el área de visitas',
    'Código de vestimenta estricto aplicado (no ropa reveladora)',
    'Los visitantes pueden ser sujetos a registro'
  ]
}

function CustodyPage() {
  return (
    <div className="custody-page">
      {/* Header */}
      <div className="custody-header">
        <h1>Operaciones de Custodia</h1>
        <p>Información completa sobre el Centro de Detención del Condado de Los Santos</p>
      </div>

      <div className="custody-container">
        {/* Información Principal */}
        <section className="jail-info-section">
          <div className="jail-main-image">
            <img src={jailInfo.mainImage} alt={jailInfo.name} onError={(e) => e.target.src = '/assets/placeholder.jpg'} />
          </div>
          <div className="jail-details">
            <h2>{jailInfo.name}</h2>
            <p className="jail-description">{jailInfo.description}</p>
            
            <div className="info-grid">
              <div className="info-box">
                <h3>📍 Ubicación</h3>
                <p>{jailInfo.address}</p>
              </div>
              <div className="info-box">
                <h3>📞 Contacto</h3>
                <p>General: {jailInfo.phone}</p>
                <p>Emergencias: {jailInfo.emergencyContact}</p>
              </div>
              <div className="info-box">
                <h3>👥 Capacidad</h3>
                <p>{jailInfo.capacity}</p>
              </div>
              <div className="info-box">
                <h3>🔒 Nivel de Seguridad</h3>
                <p>{jailInfo.securityLevel}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Programas de Rehabilitación */}
        <section className="programs-section">
          <h2>Programas de Rehabilitación</h2>
          <div className="programs-grid">
            {programs.map((program) => (
              <div key={program.id} className="program-card">
                <div className="program-icon">{program.icon}</div>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Rutina Diaria */}
        <section className="routine-section">
          <h2>Rutina Diaria de los Reclusos</h2>
          <div className="routine-timeline">
            {dailyRoutine.map((item, index) => (
              <div key={index} className="routine-item">
                <div className="routine-time">{item.time}</div>
                <div className="routine-activity">{item.activity}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Horarios de Visita */}
        <section className="visiting-section">
          <h2>Horarios de Visita</h2>
          <div className="visiting-content">
            <div className="visiting-schedule">
              <h3>Entre Semana</h3>
              {visitingHours.weekdays.map((schedule, index) => (
                <div key={index} className="schedule-item">
                  <span className="schedule-day">{schedule.day}</span>
                  <span className="schedule-hours">{schedule.hours}</span>
                </div>
              ))}
              
              <h3>Fines de Semana</h3>
              {visitingHours.weekends.map((schedule, index) => (
                <div key={index} className="schedule-item">
                  <span className="schedule-day">{schedule.day}</span>
                  <span className="schedule-hours">{schedule.hours}</span>
                </div>
              ))}
            </div>

            <div className="visiting-rules">
              <h3>Normas de Visita</h3>
              <ul>
                {visitingHours.rules.map((rule, index) => (
                  <li key={index}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Depósitos para Reclusos */}
        <section className="deposits-section">
          <h2>Depósitos para Reclusos</h2>
          <div className="deposits-info">
            <p>Los familiares y amigos pueden realizar depósitos para reclusos a través de nuestro sistema en línea seguro o en persona en la instalación.</p>
            <div className="deposit-methods">
              <div className="method-card">
                <h3>💳 En Línea</h3>
                <p>Disponible 24/7 a través de nuestro portal seguro</p>
                <button className="deposit-btn">Realizar Depósito Online</button>
              </div>
              <div className="method-card">
                <h3>🏢 En Persona</h3>
                <p>Lobby principal - Lunes a Viernes, 8:00 AM - 4:00 PM</p>
                <p>Se aceptan efectivo, cheques certificados y money orders</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default CustodyPage

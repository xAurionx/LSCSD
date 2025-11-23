import '../../styles/pages/JoinPage.css'

function JoinPage() {
  return (
    <div className="join-page">
      {/* Banner */}
      <div className="join-banner">
        <div className="banner-overlay">
          <h1>ÚNETE AL LSCSD</h1>
          <p>Sé parte de la fuerza de élite que protege Los Santos County</p>
        </div>
      </div>

      {/* Descripción del trabajo */}
      <section className="job-description">
        <div className="container">
          <h2>Una Carrera que Hace la Diferencia</h2>
          <div className="description-content">
            <p>
              El Departamento del Sheriff del Condado de Los Santos está buscando individuos excepcionales 
              que deseen servir a su comunidad con honor, integridad y profesionalismo. Como Deputy Sheriff, 
              tendrás la oportunidad de marcar una diferencia real en la vida de los ciudadanos.
            </p>
            <p>
              Nuestros deputies son responsables de mantener la paz y el orden en todo el condado, desde 
              las calles urbanas de Davis hasta las vastas extensiones del desierto de Blaine County. 
              El trabajo incluye patrullaje, respuesta a emergencias, investigaciones criminales, 
              servicios de custodia y mucho más.
            </p>
            <p>
              Ofrecemos un ambiente de trabajo dinámico, oportunidades de crecimiento profesional, 
              entrenamiento de clase mundial y beneficios competitivos. Si buscas una carrera desafiante 
              y gratificante donde cada día es diferente, esta es tu oportunidad.
            </p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">💰</div>
              <h3>Salario Competitivo</h3>
              <p>Compensación salarial atractiva con aumentos anuales y bonificaciones</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🎓</div>
              <h3>Formación Continua</h3>
              <p>Acceso a programas de entrenamiento y desarrollo profesional</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🏥</div>
              <h3>Beneficios Médicos</h3>
              <p>Cobertura médica completa para ti y tu familia</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">📈</div>
              <h3>Crecimiento Profesional</h3>
              <p>Oportunidades de ascenso y especialización en áreas tácticas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Requisitos */}
      <section className="requirements-section">
        <div className="container">
          <h2>Requisitos para Aplicar</h2>
          <div className="requirements-grid">
            <div className="requirement-category">
              <h3>Requisitos Básicos</h3>
              <ul>
                <li>
                  <span className="check">✓</span>
                  Ser ciudadano de Estados Unidos
                </li>
                <li>
                  <span className="check">✓</span>
                  Tener al menos 21 años de edad
                </li>
                <li>
                  <span className="check">✓</span>
                  Licencia de conducir válida del Estado de San Andreas
                </li>
                <li>
                  <span className="check">✓</span>
                  Diploma de escuela secundaria o equivalente (GED)
                </li>
                <li>
                  <span className="check">✓</span>
                  No tener antecedentes penales graves
                </li>
              </ul>
            </div>

            <div className="requirement-category">
              <h3>Requisitos Físicos</h3>
              <ul>
                <li>
                  <span className="check">✓</span>
                  Pasar examen médico completo
                </li>
                <li>
                  <span className="check">✓</span>
                  Aprobar evaluación física y de resistencia
                </li>
                <li>
                  <span className="check">✓</span>
                  Visión corregible a 20/20
                </li>
                <li>
                  <span className="check">✓</span>
                  Capacidad para realizar trabajo físico exigente
                </li>
              </ul>
            </div>

            <div className="requirement-category">
              <h3>Proceso de Selección</h3>
              <ul>
                <li>
                  <span className="check">✓</span>
                  Examen escrito de aptitud
                </li>
                <li>
                  <span className="check">✓</span>
                  Entrevista personal
                </li>
                <li>
                  <span className="check">✓</span>
                  Investigación de antecedentes exhaustiva
                </li>
                <li>
                  <span className="check">✓</span>
                  Evaluación psicológica
                </li>
                <li>
                  <span className="check">✓</span>
                  Examen de polígrafo
                </li>
              </ul>
            </div>
          </div>

          <div className="additional-info">
            <h3>Información Adicional</h3>
            <p>
              Los candidatos seleccionados deberán completar un programa de entrenamiento intensivo 
              de 24 semanas en la Academia del Sheriff de Los Santos. Durante este periodo, 
              recibirás instrucción en técnicas policiales, defensa personal, primeros auxilios, 
              manejo de armas de fuego, y mucho más.
            </p>
          </div>

          <div className="apply-button-container">
            <button className="apply-button">
              INICIAR PROCESO DE OPOSICIÓN
            </button>
            <p className="disclaimer">
              * Al hacer clic, serás redirigido al portal de aplicaciones (próximamente)
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default JoinPage

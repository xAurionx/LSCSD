import '../../styles/layout/SiteLinks.css'

function SiteLinks() {
  return (
    <section className="site-links">
      <div className="container">
        <div className="links-grid">
          {/* Divisions */}
          <div className="links-column">
            <h4>Divisiones</h4>
            <ul>
              <li><a href="#carreras">Carreras</a></li>
              <li><a href="#court">Servicios en la corte</a></li>
              <li><a href="#custody">Servicios de custodia</a></li>
              <li><a href="#stations">Estaciones de patrulla</a></li>
            </ul>
          </div>

          {/* Community Services */}
          <div className="links-column">
            <h4>Servicios Comunitarios</h4>
            <ul>
              <li><a href="#ccw">Armas de fuego ocultas</a></li>
              <li><a href="#immigration">Información de inmigración</a></li>
              <li><a href="#language">Acceso al idioma</a></li>
              <li><a href="#lgbtq">Comunidad LGBTQ+</a></li>
              <li><a href="#parking">Aplicación de estacionamiento</a></li>
              <li><a href="#victims">Recursos para víctimas</a></li>
            </ul>
          </div>

          {/* Custody Information */}
          <div className="links-column">
            <h4>Información de Custodia</h4>
            <ul>
              <li><a href="#locations">Ubicaciones de la cárcel</a></li>
              <li><a href="#inmate">Localizador de reclusos</a></li>
              <li><a href="#visits">Programar una visita</a></li>
              <li><a href="#deposit">Depositar fondos</a></li>
            </ul>
          </div>

          {/* Transparency */}
          <div className="links-column">
            <h4>Tableros</h4>
            <ul>
              <li><a href="#ripa">RIPA - Datos de detenciones</a></li>
              <li><a href="#complaints">Quejas del personal</a></li>
              <li><a href="#safety">Seguridad pública</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SiteLinks

import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Divisions */}
          <div className="footer-column">
            <h4>Divisiones</h4>
            <ul>
              <li><a href="#carreras">Carreras</a></li>
              <li><a href="#court">Servicios Judiciales</a></li>
              <li><a href="#custody">Servicios de Custodia</a></li>
              <li><a href="#stations">Estaciones de Patrulla</a></li>
            </ul>
          </div>

          {/* Community Services */}
          <div className="footer-column">
            <h4>Servicios Comunitarios</h4>
            <ul>
              <li><a href="#ccw">Portación de Armas Ocultas</a></li>
              <li><a href="#immigration">Información sobre Inmigración</a></li>
              <li><a href="#language">Acceso Lingüístico</a></li>
              <li><a href="#lgbtq">Comunidad LGBTQ+</a></li>
              <li><a href="#parking">Control de Estacionamiento</a></li>
              <li><a href="#victims">Recursos para Víctimas</a></li>
            </ul>
          </div>

          {/* Custody Information */}
          <div className="footer-column">
            <h4>Información sobre Custodia</h4>
            <ul>
              <li><a href="#locations">Ubicaciones de Cárceles</a></li>
              <li><a href="#inmate">Localizador de Reclusos</a></li>
              <li><a href="#visits">Programar una Visita</a></li>
              <li><a href="#deposit">Depositar Fondos</a></li>
            </ul>
          </div>

          {/* Transparency */}
          <div className="footer-column">
            <h4>Paneles de Control</h4>
            <ul>
              <li><a href="#ripa">RIPA - Datos de Detención</a></li>
              <li><a href="#complaints">Quejas de Personal</a></li>
              <li><a href="#safety">Seguridad Pública</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-contact">
            <p><i className="fas fa-building"></i> Departamento del Sheriff del Condado de Los Ángeles</p>
            <p><i className="fas fa-map-marker-alt"></i> 211 W Temple St, Los Ángeles, CA 90012</p>
            <p><i className="fas fa-phone"></i> (213) 229-1700</p>
          </div>
          <div className="footer-social">
            <a href="https://twitter.com/LASDHQ" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://www.facebook.com/LosAngelesCountySheriffsDepartment/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="https://www.instagram.com/lasdhq/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.youtube.com/user/LACountySheriff/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>

        <div className="footer-copyright">
          <p>&copy; 2025 - DEPARTAMENTO DEL SHERIFF DEL CONDADO DE LOS ÁNGELES</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

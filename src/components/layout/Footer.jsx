import '../../styles/layout/Footer.css'

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-green-section">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <img src="/assets/logo-sheriff.png" alt="LSCSD Logo" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <div className="footer-contact">
              <p><i className="fas fa-building"></i> Los Santos County Sheriff's Department</p>
              <p><i className="fas fa-map-marker-alt"></i> Davis Sheriff's Station, 301 Innocence Boulevard, Davis, SA90220</p>
              <p><i className="fas fa-phone"></i> 901</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-copyright">
        <div className="container">
          <p>&copy; 2019 - LOS SANTOS COUNTY SHERIFF'S DEPARTMENT</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

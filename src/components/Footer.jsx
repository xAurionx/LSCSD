import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-contact">
            <p><i className="fas fa-building"></i> Los Santos County Sheriff's Department</p>
            <p><i className="fas fa-map-marker-alt"></i> 1200 Prosperity St, Paleto Bay, Los Santos County</p>
            <p><i className="fas fa-phone"></i> (555) 0199</p>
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
      </div>
      
      <div className="footer-copyright">
        <div className="container">
          <p>&copy; 2025 - LOS SANTOS COUNTY SHERIFF'S DEPARTMENT</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

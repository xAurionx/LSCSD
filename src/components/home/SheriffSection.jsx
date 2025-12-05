import '../../styles/home/SheriffSection.css'

function SheriffSection() {
  return (
    <section className="sheriff-section">
      <div className="container">
        <div className="sheriff-content">
          <div className="sheriff-image">
            <img 
              src="/assets/sheriffrowan.png" 
              alt="Sheriff Rowan Constable" 
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'flex';
              }} 
            />
            <div className="sheriff-placeholder" style={{display: 'none'}}>
              <i className="fas fa-user-shield"></i>
            </div>
          </div>
          <div className="sheriff-info">
            <h2>SHERIFF ROWAN CONSTABLE</h2>
            <p>
              Rowan Constable fue elegido como el 36.º Sheriff del Condado de Los Santos en el año 2024. Desde entonces, lidera el departamento del Sheriff más grande de los Estados Unidos, supervisando a casi 18,000 empleados entre personal juramentado y profesional.
            </p>
            <div className="sheriff-buttons">
              <a href="https://lscsd.gtaw.es/viewtopic.php?t=29" target="_blank" rel="noopener noreferrer" className="btn-sheriff">
                BIOGRAFÍAS DEL PERSONAL EJECUTIVO
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SheriffSection

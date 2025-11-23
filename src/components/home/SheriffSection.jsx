import '../../styles/home/SheriffSection.css'

function SheriffSection() {
  return (
    <section className="sheriff-section">
      <div className="container">
        <div className="sheriff-content">
          <div className="sheriff-image">
            <img 
              src="/assets/sheriff.jpg" 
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
              El Sheriff Rowan Constable es el 35º Sheriff del Condado de Los 
              Santos. El Sheriff Constable dirige el Departamento del Sheriff más 
              grande de Estados Unidos, con casi 18 000 empleados juramentados y 
              profesionales en plantilla.
            </p>
            <div className="sheriff-buttons">
              <a href="#mission" className="btn-sheriff">
                MISIÓN, CREDO Y VALORES FUNDAMENTALES
              </a>
              <a href="#bio" className="btn-sheriff">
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

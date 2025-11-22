import '../styles/SheriffSection.css'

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
              Sheriff Rowan Constable is the current Sheriff of Los Santos County. Sheriff Constable commands the Los Santos County Sheriff's 
              Department, serving and protecting the citizens of Blaine County and the greater Los Santos area with dedication and integrity.
            </p>
            <div className="sheriff-buttons">
              <a href="#mission" className="btn-sheriff">
                MISSION, CREED, AND CORE VALUES
              </a>
              <a href="#bio" className="btn-sheriff">
                EXECUTIVE STAFF BIOGRAPHIES
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SheriffSection

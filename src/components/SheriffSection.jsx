import '../styles/SheriffSection.css'

function SheriffSection() {
  return (
    <section className="sheriff-section">
      <div className="container">
        <div className="sheriff-content">
          <div className="sheriff-image">
            <img 
              src="/assets/sheriff-luna.jpg" 
              alt="Sheriff Robert G. Luna" 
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
            <h2>SHERIFF ROBERT G. LUNA</h2>
            <p>
              Sheriff Robert G. Luna is the 34th Sheriff of Los Angeles County. Sheriff Luna commands the largest Sheriff's 
              Department in the United States, with nearly 18,000 budgeted-sworn and professional staff.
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

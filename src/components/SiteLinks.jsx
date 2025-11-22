import '../styles/SiteLinks.css'

function SiteLinks() {
  return (
    <section className="site-links">
      <div className="container">
        <div className="links-grid">
          {/* Divisions */}
          <div className="links-column">
            <h4>Divisions</h4>
            <ul>
              <li><a href="#carreras">Careers</a></li>
              <li><a href="#court">Court Services</a></li>
              <li><a href="#custody">Custody Services</a></li>
              <li><a href="#stations">Patrol Stations</a></li>
            </ul>
          </div>

          {/* Community Services */}
          <div className="links-column">
            <h4>Community Services</h4>
            <ul>
              <li><a href="#ccw">Concealed Carry Weapons</a></li>
              <li><a href="#immigration">Immigration Information</a></li>
              <li><a href="#language">Language Access</a></li>
              <li><a href="#lgbtq">LGBTQ+ Community</a></li>
              <li><a href="#parking">Parking Enforcement</a></li>
              <li><a href="#victims">Victim Resources</a></li>
            </ul>
          </div>

          {/* Custody Information */}
          <div className="links-column">
            <h4>Custody Information</h4>
            <ul>
              <li><a href="#locations">Jail Locations</a></li>
              <li><a href="#inmate">Inmate Locator</a></li>
              <li><a href="#visits">Schedule a Visit</a></li>
              <li><a href="#deposit">Deposit Funds</a></li>
            </ul>
          </div>

          {/* Transparency */}
          <div className="links-column">
            <h4>Dashboards</h4>
            <ul>
              <li><a href="#ripa">RIPA - Stop Data</a></li>
              <li><a href="#complaints">Personnel Complaints</a></li>
              <li><a href="#safety">Public Safety</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SiteLinks

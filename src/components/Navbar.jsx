function Navbar() {
  return (
    <nav className="navbar custom-navbar navbar-dark shadow-sm">
      <div className="container d-flex justify-content-between align-items-center">
        <div>
          <span className="navbar-brand fw-bold d-block mb-0">
            Smart Greenhouse Monitoring System
          </span>
          <small className="navbar-subtitle">
            Real-time IoT based crop monitoring & automation
          </small>
        </div>

        <span className="status-pill">Live Monitoring Active</span>
      </div>
    </nav>
  )
}

export default Navbar
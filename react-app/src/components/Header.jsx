import './Header.css'
import { useState, useEffect } from 'react'
import SearchBar from './SearchBar'
import { FaBars, FaTimes, FaUser, FaSignOutAlt, FaBell } from 'react-icons/fa'

function Header({ selectedSport, setSelectedSport, isLoggedIn, setIsLoggedIn, setCurrentPage, user, setSearchQuery }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Handle scroll effect for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentPage('login')
    setMobileMenuOpen(false)
  }

  const handleNavClick = (sport) => {
    setSelectedSport(sport.toLowerCase())
    setCurrentPage(sport.toLowerCase())
    setMobileMenuOpen(false)
  }

  const sports = ['Cricket', 'Football', 'Basketball', 'Hockey', 'Tennis']

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo Section */}
        <div className="navbar-logo" onClick={() => setCurrentPage('home')}>
          <h1>SportHub</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="navbar-links" aria-label="Main Navigation">
          {sports.map((sport) => (
            <button
              key={sport}
              className={`nav-link ${selectedSport === sport.toLowerCase() ? 'active' : ''}`}
              onClick={() => handleNavClick(sport)}
            >
              {sport}
            </button>
          ))}
        </nav>

        {/* Action Buttons (Search & Profile) */}
        <div className="navbar-actions">
          <div className="search-wrapper">
            <SearchBar onSearch={setSearchQuery} />
          </div>

          {isLoggedIn ? (
            <>
              <button className="icon-btn" aria-label="Notifications">
                <FaBell />
              </button>

              <div className="profile-menu">
                <button
                  className="profile-btn"
                  onClick={() => setCurrentPage('profile')}
                  aria-label="Profile"
                >
                  <FaUser />
                  <span className="profile-name">{user?.fullName?.split(' ')[0] || 'User'}</span>
                </button>
                <button
                  className="logout-btn-icon"
                  onClick={handleLogout}
                  aria-label="Logout"
                  title="Logout"
                >
                  <FaSignOutAlt />
                </button>
              </div>
            </>
          ) : (
            <button className="login-btn" onClick={() => setCurrentPage('login')}>
              Login
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-nav-links">
            <div className="mobile-search-container">
              <SearchBar onSearch={(q) => { setSearchQuery(q); setMobileMenuOpen(false); }} />
            </div>
            {sports.map((sport) => (
              <button
                key={sport}
                className={`mobile-link ${selectedSport === sport.toLowerCase() ? 'active' : ''}`}
                onClick={() => handleNavClick(sport)}
              >
                {sport}
              </button>
            ))}
            <hr className="mobile-divider" />
            {isLoggedIn ? (
              <>
                <button className="mobile-link" onClick={() => { setCurrentPage('profile'); setMobileMenuOpen(false); }}>
                  <FaUser /> Profile
                </button>
                <button className="mobile-link logout" onClick={handleLogout}>
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <button className="mobile-link highlight" onClick={() => { setCurrentPage('login'); setMobileMenuOpen(false); }}>
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

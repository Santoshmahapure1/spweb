import './Sports.css'
import { FaFutbol, FaBasketballBall, FaHockeyPuck } from 'react-icons/fa'
import { IoIosTennisball } from 'react-icons/io'
import { MdSportsCricket } from 'react-icons/md'

function Sports({ selectedSport, setSelectedSport, setCurrentPage }) {
  const sportsData = [
    { name: 'Football', icon: FaFutbol, description: 'Premier League, La Liga, Serie A' },
    { name: 'Basketball', icon: FaBasketballBall, description: 'NBA, EuroLeague' },
    { name: 'Tennis', icon: IoIosTennisball, description: 'ATP, WTA Tours' },
    { name: 'Hockey', icon: FaHockeyPuck, description: 'NHL, International' },
    { name: 'Cricket', icon: MdSportsCricket, description: 'IPL, Test Cricket' },
  ]

  const handleSportClick = (sport) => {
    setCurrentPage(sport.toLowerCase())
  }

  return (
    <section className="sports-section">
      <div className="container">
        <div className="section-header">
          <h2>Popular Sports</h2>
        </div>
        <div className="sports-grid">
          {sportsData.map((sport) => {
            const IconComponent = sport.icon
            return (
              <div
                key={sport.name}
                className={`sport-card ${selectedSport === sport.name.toLowerCase() ? 'selected' : ''}`}
                onClick={() => handleSportClick(sport.name)}
              >
                <div className="sport-icon">
                  <IconComponent size={60} />
                </div>
                <h3>{sport.name}</h3>
                <p>{sport.description}</p>
                <div className="view-more">View Details →</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Sports

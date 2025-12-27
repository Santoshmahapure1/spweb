import { useState } from 'react'
import './SportDetail.css'
import LatestMatches from './LatestMatches'
import Standings from './Standings'

function SportDetail({ sport, setCurrentPage }) {
  const [activeTab, setActiveTab] = useState('All')

  const cricketFormats = {
    IPL: {
      leagues: ['IPL 2026', 'Women\'s Premier League'],
      teams: ['Mumbai Indians', 'Chennai Super Kings', 'RCB', 'KKR', 'Gujarat Titans']
    },
    ODI: {
      leagues: ['ICC World Cup', 'Asia Cup', 'Champions Trophy'],
      teams: ['India', 'Australia', 'England', 'Pakistan', 'South Africa']
    },
    T20: {
      leagues: ['T20 World Cup', 'Big Bash', 'SA20', 'PSL'],
      teams: ['India', 'West Indies', 'England', 'New Zealand', 'Australia']
    },
    Test: {
      leagues: ['World Test Championship', 'The Ashes', 'Border-Gavaskar Trophy'],
      teams: ['Australia', 'India', 'England', 'South Africa', 'New Zealand']
    }
  }

  const sportInfo = {
    // ... existing sportInfo
    football: {
      name: 'Football ⚽',
      description: 'The most popular sport in the world',
      color: '#667eea',
      leagues: ['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1'],
      topTeams: ['Manchester City', 'Real Madrid', 'Liverpool', 'Barcelona', 'Bayern Munich'],
    },
    basketball: {
      name: 'Basketball 🏀',
      description: 'Fast-paced action and incredible athleticism',
      color: '#ff6b6b',
      leagues: ['NBA', 'EuroLeague', 'NBA G League'],
      topTeams: ['Boston Celtics', 'Denver Nuggets', 'Oklahoma City Thunder', 'Los Angeles Lakers'],
    },
    tennis: {
      name: 'Tennis 🎾',
      description: 'Individual excellence and tactical mastery',
      color: '#51cf66',
      leagues: ['ATP Masters', 'WTA Tour', 'Grand Slams'],
      topTeams: ['Jannik Sinner', 'Carlos Alcaraz', 'Novak Djokovic', 'Aryna Sabalenka'],
    },
    hockey: {
      name: 'Hockey 🏒',
      description: 'Speed, skill, and intense competition',
      color: '#4dabf7',
      leagues: ['NHL', 'KHL', 'SHL'],
      topTeams: ['Carolina Hurricanes', 'Toronto Maple Leafs', 'New York Rangers', 'Boston Bruins'],
    },
    cricket: {
      name: 'Cricket 🏏',
      description: 'Strategic battle between bat and ball',
      color: '#ffa94d',
      leagues: ['IPL', 'Test Cricket', 'ODI', 'T20'],
      topTeams: ['India', 'Australia', 'Pakistan', 'England', 'South Africa'],
    },
  }

  const baseInfo = sportInfo[sport] || sportInfo.football
  // Merge format info if showing cricket and a specific tab is selected
  let info = { ...baseInfo }
  if (sport === 'cricket' && activeTab !== 'All' && cricketFormats[activeTab]) {
    info.leagues = cricketFormats[activeTab].leagues
    info.topTeams = cricketFormats[activeTab].teams
    info.description = `${activeTab} - ${baseInfo.description}`
  }

  return (
    <div className="sport-detail-page">
      <div className="sport-detail-hero" style={{ background: `linear-gradient(135deg, ${info.color} 0%, ${info.color}cc 100%)` }}>
        <div className="sport-detail-hero-content">
          <h1>{info.name}</h1>
          <p>{info.description}</p>
          <button className="back-home-btn" onClick={() => setCurrentPage('home')}>
            ← Back to Home
          </button>
        </div>
      </div>

      {sport === 'cricket' && (
        <div className="sport-sub-nav">
          {['All', 'IPL', 'ODI', 'T20', 'Test'].map((tab) => (
            <button
              key={tab}
              className={`sub-nav-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      )}



      <div className="sport-detail-container">
        <div className="sport-info-section">
          <h2>Popular Leagues</h2>
          <div className="leagues-grid">
            {info.leagues.map((league) => (
              <div key={league} className="league-badge">
                {league}
              </div>
            ))}
          </div>
        </div>

        <div className="sport-info-section">
          <h2>Top Teams/Players</h2>
          <div className="teams-list">
            {info.topTeams.map((team, index) => (
              <div key={team} className="team-item">
                <span className="team-rank">#{index + 1}</span>
                <span className="team-name">{team}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="sport-matches-section">
          <h2>Latest Matches</h2>
          <LatestMatches sport={sport} />
        </div>

        <div className="sport-standings-section">
          <h2>Standings & Rankings</h2>
          <Standings sport={sport} />
        </div>
      </div>
    </div>
  )
}

export default SportDetail



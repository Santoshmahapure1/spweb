import { useState } from 'react'
import './LatestMatches.css'

function LatestMatches({ sport }) {
  const matchesData = {
    football: [
      { id: 1, home: 'Manchester United', away: 'Liverpool', homeScore: 2, awayScore: 1, date: '2025-12-25', league: 'Premier League' },
      { id: 2, home: 'Real Madrid', away: 'Barcelona', homeScore: 3, awayScore: 2, date: '2025-12-24', league: 'La Liga' },
      { id: 3, home: 'Bayern Munich', away: 'Dortmund', homeScore: 1, awayScore: 1, date: '2025-12-23', league: 'Bundesliga' },
      { id: 4, home: 'PSG', away: 'Monaco', homeScore: 2, awayScore: 0, date: '2025-12-22', league: 'Ligue 1' },
    ],
    basketball: [
      { id: 1, home: 'Lakers', away: 'Celtics', homeScore: 115, awayScore: 110, date: '2025-12-25', league: 'NBA' },
      { id: 2, home: 'Warriors', away: 'Nets', homeScore: 125, awayScore: 118, date: '2025-12-24', league: 'NBA' },
      { id: 3, home: 'Heat', away: 'Bulls', homeScore: 105, awayScore: 102, date: '2025-12-23', league: 'NBA' },
      { id: 4, home: 'Nuggets', away: 'Mavericks', homeScore: 120, awayScore: 115, date: '2025-12-22', league: 'NBA' },
    ],
    tennis: [
      { id: 1, home: 'Novak Djokovic', away: 'Rafael Nadal', homeScore: '3', awayScore: '1', date: '2025-12-25', league: 'ATP Masters' },
      { id: 2, home: 'Iga Swiatek', away: 'Aryna Sabalenka', homeScore: '2', awayScore: '0', date: '2025-12-24', league: 'WTA' },
      { id: 3, home: 'Jannik Sinner', away: 'Carlos Alcaraz', homeScore: '2', awayScore: '1', date: '2025-12-23', league: 'ATP Masters' },
      { id: 4, home: 'Elena Rybakina', away: 'Marketa Vondrousova', homeScore: '2', awayScore: '0', date: '2025-12-22', league: 'WTA' },
    ],
    hockey: [
      { id: 1, home: 'Toronto Maple Leafs', away: 'Montreal Canadiens', homeScore: 4, awayScore: 2, date: '2025-12-25', league: 'NHL' },
      { id: 2, home: 'New York Rangers', away: 'Boston Bruins', homeScore: 3, awayScore: 3, date: '2025-12-24', league: 'NHL' },
      { id: 3, home: 'Pittsburgh Penguins', away: 'Philadelphia Flyers', homeScore: 5, awayScore: 2, date: '2025-12-23', league: 'NHL' },
      { id: 4, home: 'Los Angeles Kings', away: 'Vegas Golden Knights', homeScore: 2, awayScore: 1, date: '2025-12-22', league: 'NHL' },
    ],
    cricket: [
      { id: 1, home: 'India', away: 'Australia', homeScore: 285, awayScore: 240, date: '2025-12-25', league: 'Test Match' },
      { id: 2, home: 'Pakistan', away: 'England', homeScore: 192, awayScore: 198, date: '2025-12-24', league: 'ODI' },
      { id: 3, home: 'South Africa', away: 'West Indies', homeScore: 178, awayScore: 165, date: '2025-12-23', league: 'T20' },
      { id: 4, home: 'New Zealand', away: 'Bangladesh', homeScore: 245, awayScore: 210, date: '2025-12-22', league: 'ODI' },
    ],
  }

  const matches = matchesData[sport] || []

  return (
    <section className="latest-matches">
      <div className="container">
        <div className="section-header">
          <h2>Latest Matches</h2>
        </div>
        <div className="matches-list">
          {matches.map((match) => (
            <div key={match.id} className="match-card">
              <div className="match-header">
                <span className="league-badge">{match.league}</span>
                <span className="match-date">{new Date(match.date).toLocaleDateString()}</span>
              </div>
              <div className="match-content">
                <div className="team">
                  <h4>{match.home}</h4>
                  <div className="score">{match.homeScore}</div>
                </div>
                <div className="vs">vs</div>
                <div className="team">
                  <h4>{match.away}</h4>
                  <div className="score">{match.awayScore}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LatestMatches

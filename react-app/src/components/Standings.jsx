import './Standings.css'

function Standings({ sport }) {
  const standingsData = {
    football: [
      { rank: 1, team: 'Manchester City', played: 15, wins: 12, draws: 2, losses: 1, points: 38 },
      { rank: 2, team: 'Liverpool', played: 15, wins: 11, draws: 2, losses: 2, points: 35 },
      { rank: 3, team: 'Arsenal', played: 15, wins: 10, draws: 3, losses: 2, points: 33 },
      { rank: 4, team: 'Chelsea', played: 15, wins: 9, draws: 2, losses: 4, points: 29 },
      { rank: 5, team: 'Tottenham', played: 15, wins: 8, draws: 3, losses: 4, points: 27 },
    ],
    basketball: [
      { rank: 1, team: 'Boston Celtics', played: 25, wins: 22, losses: 3, percentage: '.880' },
      { rank: 2, team: 'Denver Nuggets', played: 26, wins: 20, losses: 6, percentage: '.769' },
      { rank: 3, team: 'Oklahoma City', played: 25, wins: 19, losses: 6, percentage: '.760' },
      { rank: 4, team: 'New York Knicks', played: 25, wins: 18, losses: 7, percentage: '.720' },
      { rank: 5, team: 'Cleveland Cavaliers', played: 25, wins: 17, losses: 8, percentage: '.680' },
    ],
    tennis: [
      { rank: 1, player: 'Jannik Sinner', points: 11200, tournaments: 24 },
      { rank: 2, player: 'Carlos Alcaraz', points: 10800, tournaments: 23 },
      { rank: 3, player: 'Novak Djokovic', points: 9500, tournaments: 20 },
      { rank: 4, player: 'Alexander Zverev', points: 8900, tournaments: 21 },
      { rank: 5, player: 'Daniil Medvedev', points: 8400, tournaments: 19 },
    ],
    hockey: [
      { rank: 1, team: 'Hurricanes', played: 25, wins: 19, losses: 4, points: 42 },
      { rank: 2, team: 'Maple Leafs', played: 25, wins: 18, losses: 5, points: 40 },
      { rank: 3, team: 'Rangers', played: 26, wins: 17, losses: 7, points: 38 },
      { rank: 4, team: 'Bruins', played: 24, wins: 16, losses: 6, points: 36 },
      { rank: 5, team: 'Avalanche', played: 25, wins: 15, losses: 8, points: 34 },
    ],
    cricket: [
      { rank: 1, team: 'India', matches: 12, wins: 9, losses: 3, rating: 124 },
      { rank: 2, team: 'Australia', matches: 12, wins: 8, losses: 4, rating: 118 },
      { rank: 3, team: 'South Africa', matches: 12, wins: 7, losses: 5, rating: 112 },
      { rank: 4, team: 'Pakistan', matches: 11, wins: 6, losses: 5, rating: 108 },
      { rank: 5, team: 'New Zealand', matches: 12, wins: 5, losses: 7, rating: 102 },
    ],
  }

  const standings = standingsData[sport] || []
  const isFootball = sport === 'football'
  const isTennis = sport === 'tennis'
  const isCricket = sport === 'cricket'

  return (
    <section className="standings">
      <div className="container">
        <h2>{isTennis ? 'Top Rankings' : isCricket ? 'Team Rankings' : 'Standings'}</h2>
        <div className="standings-table">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>{isTennis ? 'Player' : 'Team'}</th>
                {isFootball && (
                  <>
                    <th>P</th>
                    <th>W</th>
                    <th>D</th>
                    <th>L</th>
                    <th>Pts</th>
                  </>
                )}
                {!isFootball && !isTennis && !isCricket && (
                  <>
                    <th>GP</th>
                    <th>W</th>
                    <th>L</th>
                    <th>Pts</th>
                  </>
                )}
                {isTennis && (
                  <>
                    <th>Points</th>
                    <th>Tournaments</th>
                  </>
                )}
                {isCricket && (
                  <>
                    <th>Matches</th>
                    <th>Wins</th>
                    <th>Losses</th>
                    <th>Rating</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {standings.map((item) => (
                <tr key={item.rank}>
                  <td className="rank">{item.rank}</td>
                  <td className="team-name">{isTennis ? item.player : item.team}</td>
                  {isFootball && (
                    <>
                      <td>{item.played}</td>
                      <td>{item.wins}</td>
                      <td>{item.draws}</td>
                      <td>{item.losses}</td>
                      <td className="points">{item.points}</td>
                    </>
                  )}
                  {!isFootball && !isTennis && !isCricket && (
                    <>
                      <td>{item.played}</td>
                      <td>{item.wins}</td>
                      <td>{item.losses}</td>
                      <td className="points">{item.points}</td>
                    </>
                  )}
                  {isTennis && (
                    <>
                      <td>{item.points}</td>
                      <td>{item.tournaments}</td>
                    </>
                  )}
                  {isCricket && (
                    <>
                      <td>{item.matches}</td>
                      <td>{item.wins}</td>
                      <td>{item.losses}</td>
                      <td>{item.rating}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Standings

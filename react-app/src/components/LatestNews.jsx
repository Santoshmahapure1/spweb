import './LatestNews.css'


function LatestNews({ sport, searchQuery = '' }) {
  const newsData = {
    football: [
      {
        id: 1,
        title: 'Manchester City Clinches Historic Treble Victory',
        summary: 'Manchester City secures their third consecutive league title with a dominant performance.',
        date: 'Dec 24, 2025',
        category: 'Achievement'
      },
      {
        id: 2,
        title: 'Real Madrid Transfers: New Striker Signs for €80M',
        summary: 'Real Madrid announces the signing of a world-class striker in a record-breaking deal.',
        date: 'Dec 23, 2025',
        category: 'Transfer'
      },
      {
        id: 3,
        title: 'Liverpool vs Arsenal: Intense Title Race Continues',
        summary: 'Two Premier League giants battle it out in an electrifying match at Anfield.',
        date: 'Dec 22, 2025',
        category: 'Match'
      },
      {
        id: 4,
        title: 'Barcelona Youth Academy Graduates to First Team',
        summary: "Three promising young talents promoted to Barcelona's senior squad for upcoming season.",
        date: 'Dec 21, 2025',
        category: 'Youth'
      }
    ],
    basketball: [
      {
        id: 1,
        title: 'Boston Celtics End Season Undefeated at Home',
        summary: 'The Celtics maintain their perfect home record with another convincing victory.',
        date: 'Dec 24, 2025',
        category: 'Achievement'
      },
      {
        id: 2,
        title: 'LeBron James Breaks All-Time Scoring Record',
        summary: "Lakers legend surpasses Kareem Abdul-Jabbar's legendary scoring milestone.",
        date: 'Dec 23, 2025',
        category: 'Record'
      },
      {
        id: 3,
        title: 'NBA Trade Deadline: Major Blockbuster Deal Announced',
        summary: 'Two Eastern Conference contenders make surprising roster moves ahead of playoffs.',
        date: 'Dec 22, 2025',
        category: 'Transfer'
      },
      {
        id: 4,
        title: 'Young Stars Shine in NBA All-Star Weekend Preview',
        summary: 'Rising talents impress in pre-All-Star competition matches this week.',
        date: 'Dec 21, 2025',
        category: 'News'
      }
    ],
    tennis: [
      {
        id: 1,
        title: 'Jannik Sinner Wins Year-End Championship',
        summary: 'The rising Italian star claims the prestigious ATP Finals title with dominant display.',
        date: 'Dec 24, 2025',
        category: 'Achievement'
      },
      {
        id: 2,
        title: 'Aryna Sabalenka Prepares for Australian Open Defense',
        summary: "The champion begins training camp for her title defense at Melbourne Park.",
        date: 'Dec 23, 2025',
        category: 'News'
      },
      {
        id: 3,
        title: 'Novak Djokovic Announces Comeback Plans',
        summary: 'Tennis legend confirms his return to professional circuit in early 2026.',
        date: 'Dec 22, 2025',
        category: 'Transfer'
      },
      {
        id: 4,
        title: 'WTA Finals: Spectacular Season Finale Awaits',
        summary: 'Top female tennis players gather for the ultimate season-ending tournament.',
        date: 'Dec 21, 2025',
        category: 'Event'
      }
    ],
    hockey: [
      {
        id: 1,
        title: "Carolina Hurricanes' 15-Game Winning Streak Continues",
        summary: 'The Hurricanes dominate with latest shutout victory, setting new franchise records.',
        date: 'Dec 24, 2025',
        category: 'Achievement'
      },
      {
        id: 2,
        title: 'NHL Trade Rumors: Deadline Day Drama Unfolds',
        summary: 'Multiple teams make last-minute moves to strengthen their rosters for Cup run.',
        date: 'Dec 23, 2025',
        category: 'Transfer'
      },
      {
        id: 3,
        title: "Connor McDavid Reaches Historic Milestone",
        summary: 'Edmonton Oilers captain becomes fastest player to 400 career points.',
        date: 'Dec 22, 2025',
        category: 'Record'
      },
      {
        id: 4,
        title: 'Stanley Cup Playoffs Predictions: Top Contenders Emerge',
        summary: 'Experts analyze the strongest teams heading into the postseason push.',
        date: 'Dec 21, 2025',
        category: 'Analysis'
      }
    ],
    cricket: [
      {
        id: 1,
        title: 'India Wins T20 World Championship in Thrilling Final',
        summary: "Indian cricket team claims their third T20 World Cup title in spectacular fashion.",
        date: 'Dec 24, 2025',
        category: 'Achievement'
      },
      {
        id: 2,
        title: "Virat Kohli Sets New Batting Record in Test Series",
        summary: 'Cricket icon reaches new heights with record-breaking performance against Australia.',
        date: 'Dec 23, 2025',
        category: 'Record'
      },
      {
        id: 3,
        title: 'IPL 2026 Mega Auction Announced with Big Names',
        summary: 'Top cricket stars ready to be auctioned for lucrative Indian Premier League season.',
        date: 'Dec 22, 2025',
        category: 'Transfer'
      },
      {
        id: 4,
        title: 'Pakistan Beats South Africa in Intense Test Match',
        summary: 'Thrilling cricket encounter showcases brilliant batting and bowling displays.',
        date: 'Dec 21, 2025',
        category: 'Match'
      }
    ]
  }

  // Combine all news from all sports
  const allNews = Object.values(newsData).flat()

  // Sort by date (just a simple string comparison for now or keep as is)
  // For now just using the flat list
  const news = allNews

  const rawQuery = (searchQuery || '').trim().toLowerCase()
  const sportsKeywords = ['football', 'soccer', 'basketball', 'tennis', 'hockey', 'cricket']
  let query = rawQuery
  // removing keywords might not be needed if searching across all, but let's keep it consistent
  sportsKeywords.forEach((kw) => {
    query = query.split(kw).join(' ').trim()
  })
  query = query.replace(/\s+/g, ' ')

  const filteredNews = query
    ? news.filter((n) => (n.title + ' ' + n.summary).toLowerCase().includes(query))
    : news

  const categoryColors = {
    Achievement: '#51cf66',
    Transfer: '#ffa94d',
    Record: '#ff6b6b',
    News: '#4dabf7',
    Event: '#a78bfa',
    Match: '#ec4899',
    Youth: '#06b6d4',
    Analysis: '#8b5cf6'
  }

  return (
    <section className="latest-news-section">
      <div className="container">
        <div className="section-header">
          <h2>Latest News - All Sports</h2>
        </div>
        {/* Category filters removed as requested */}
        <div className="news-grid">
          {filteredNews.map((item) => (
            <div key={`${item.title}-${item.id}`} className="news-card">
              <div className="news-header">
                <span
                  className="news-category"
                  style={{ backgroundColor: categoryColors[item.category] }}
                >
                  {item.category}
                </span>
                <span className="news-date">{item.date}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <a href="#" className="read-more">Read More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LatestNews

/* Creating simple wrappers for News and Matches to function as full pages */
import './FeaturePages.css'
import LatestNews from './LatestNews'
import LatestMatches from './LatestMatches'

export function NewsPage({ setCurrentPage, sport }) {
    return (
        <div className="feature-page" style={{ padding: '0' }}>
            <div className="feature-header" style={{ padding: '2rem 2rem 0' }}>
                <button className="back-btn" onClick={() => setCurrentPage('home')}>← Back</button>
                <h1>Latest Headlines 📰</h1>
            </div>
            <LatestNews sport={sport || 'football'} />
        </div>
    )
}

export function MatchesPage({ setCurrentPage, sport }) {
    return (
        <div className="feature-page" style={{ padding: '0' }}>
            <div className="feature-header" style={{ padding: '2rem 2rem 0' }}>
                <button className="back-btn" onClick={() => setCurrentPage('home')}>← Back</button>
                <h1>Match Center ⚽</h1>
            </div>
            <div style={{ padding: '0 2rem 2rem' }}>
                <LatestMatches sport={sport || 'football'} />
            </div>
        </div>
    )
}

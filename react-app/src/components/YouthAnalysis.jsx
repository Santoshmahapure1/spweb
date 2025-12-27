import './FeaturePages.css'
import { FaChartLine, FaStar } from 'react-icons/fa'

function YouthAnalysis({ setCurrentPage }) {
    const players = [
        { name: 'Lamine Yamal', age: 16, sport: 'Football', club: 'Barcelona', potential: '99' },
        { name: 'Endrick', age: 17, sport: 'Football', club: 'Real Madrid', potential: '95' },
        { name: 'Kobbie Mainoo', age: 18, sport: 'Football', club: 'Man Utd', potential: '92' },
        { name: 'Rachin Ravindra', age: 24, sport: 'Cricket', team: 'New Zealand', potential: '94' },
        { name: 'Carlos Alcaraz', age: 21, sport: 'Tennis', country: 'Spain', potential: '98' },
    ]

    return (
        <div className="feature-page">
            <div className="feature-header">
                <button className="back-btn" onClick={() => setCurrentPage('home')}>← Back</button>
                <h1>Youth Analysis 📈</h1>
            </div>
            <div className="feature-content">
                <p style={{ marginBottom: '2rem', color: '#666' }}>
                    Deep dive into the rising stars of the sporting world. Potential ratings based on current form and expert analysis.
                </p>
                <div className="achievements-grid">
                    {players.map((item, idx) => (
                        <div key={idx} className="info-card">
                            <div className="info-header">
                                <span className="info-title">{item.name}</span>
                                <span className="info-badge" style={{ background: '#e7f5ff', color: '#1c7ed6' }}>Age: {item.age}</span>
                            </div>
                            <div className="info-body">
                                <p>{item.sport} - {item.club || item.team || item.country}</p>
                                <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span>Potential:</span>
                                    <div style={{ flex: 1, background: '#eee', height: '10px', borderRadius: '5px', overflow: 'hidden' }}>
                                        <div style={{ width: `${item.potential}%`, background: '#40c057', height: '100%' }}></div>
                                    </div>
                                    <span style={{ fontWeight: 'bold' }}>{item.potential}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default YouthAnalysis

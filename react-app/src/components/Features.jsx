import './Features.css'
import { FaTrophy, FaExchangeAlt, FaHistory, FaNewspaper, FaCalendarAlt, FaFutbol, FaChartLine } from 'react-icons/fa'

function Features({ setCurrentPage }) {
    const features = [
        { name: 'Achievement', icon: <FaTrophy />, color: '#ffd700', id: 'achievement' },
        { name: 'Transfer', icon: <FaExchangeAlt />, color: '#4dabf7', id: 'transfer' },
        { name: 'Record', icon: <FaHistory />, color: '#ff6b6b', id: 'records' },
        { name: 'News', icon: <FaNewspaper />, color: '#51cf66', id: 'news' },
        { name: 'Event', icon: <FaCalendarAlt />, color: '#fcc419', id: 'event' },
        { name: 'Match', icon: <FaFutbol />, color: '#845ef7', id: 'match' },
        { name: 'Youth Analysis', icon: <FaChartLine />, color: '#fa5252', id: 'analysis' },
    ]

    return (
        <section className="features-section">
            <div className="features-container">
                <h2>Quick Actions</h2>
                <div className="features-grid">
                    {features.map((feature) => (
                        <button
                            key={feature.name}
                            className="feature-card"
                            onClick={() => {
                                setCurrentPage(feature.id)
                            }}
                        >
                            <div className="feature-icon" style={{ color: feature.color }}>
                                {feature.icon}
                            </div>
                            <span className="feature-name">{feature.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Features

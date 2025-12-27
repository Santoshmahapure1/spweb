import './FeaturePages.css'
import { FaTrophy, FaMedal } from 'react-icons/fa'

function Achievements({ setCurrentPage }) {
    const achievements = [
        { title: 'Player of the Year', winner: 'Erling Haaland', sport: 'Football', date: '2024' },
        { title: 'ICC Cricketer of the Year', winner: 'Pat Cummins', sport: 'Cricket', date: '2024' },
        { title: 'Olympic Gold', winner: 'Neeraj Chopra', sport: 'Javelin', date: '2024' },
        { title: 'Grand Slam Winner', winner: 'Coco Gauff', sport: 'Tennis', date: 'US Open 2024' },
        { title: 'F1 World Champion', winner: 'Max Verstappen', sport: 'Formula 1', date: '2024' },
    ]

    return (
        <div className="feature-page">
            <div className="feature-header">
                <button className="back-btn" onClick={() => setCurrentPage('home')}>← Back</button>
                <h1>Achievements 🏆</h1>
            </div>
            <div className="feature-content achievements-grid">
                {achievements.map((item, idx) => (
                    <div key={idx} className="info-card">
                        <div className="info-header">
                            <span className="info-title">{item.title}</span>
                            <span className="info-badge">{item.sport}</span>
                        </div>
                        <div className="info-body">
                            <p>Winner: <span className="highlight">{item.winner}</span></p>
                            <p>Date: {item.date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Achievements

import './FeaturePages.css'
import { FaExchangeAlt } from 'react-icons/fa'

function Transfers({ setCurrentPage }) {
    const transfers = [
        { player: 'Kylian Mbappé', from: 'PSG', to: 'Real Madrid', fee: 'Free Transfer', sport: 'Football' },
        { player: 'Harry Kane', from: 'Tottenham', to: 'Bayern Munich', fee: '€100M', sport: 'Football' },
        { player: 'Hardik Pandya', from: 'Gujarat Titans', to: 'Mumbai Indians', fee: 'Trade', sport: 'Cricket (IPL)' },
        { player: 'Damian Lillard', from: 'Blazers', to: 'Bucks', fee: 'Trade', sport: 'Basketball' },
        { player: 'Lewis Hamilton', from: 'Mercedes', to: 'Ferrari', fee: 'Contract', sport: 'F1 (2025)' },
    ]

    return (
        <div className="feature-page">
            <div className="feature-header">
                <button className="back-btn" onClick={() => setCurrentPage('home')}>← Back</button>
                <h1>Transfer Hub 🔄</h1>
            </div>
            <div className="feature-content transfers-grid">
                {transfers.map((item, idx) => (
                    <div key={idx} className="info-card">
                        <div className="info-header">
                            <span className="info-title">{item.player}</span>
                            <span className="info-badge">{item.fee}</span>
                        </div>
                        <div className="info-body">
                            <p style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                {item.from} <FaExchangeAlt color="#888" /> <span className="highlight">{item.to}</span>
                            </p>
                            <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#666' }}>{item.sport}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Transfers

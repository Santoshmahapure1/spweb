import './FeaturePages.css'

function Events({ setCurrentPage }) {
    const events = [
        { name: 'T20 World Cup', date: 'June 2024', host: 'USA & West Indies' },
        { name: 'Paris Olympics', date: 'July 2024', host: 'Paris, France' },
        { name: 'Euro 2024', date: 'June 2024', host: 'Germany' },
        { name: 'Copa America', date: 'June 2024', host: 'USA' },
        { name: 'Wimbledon', date: 'July 2024', host: 'London, UK' },
    ]

    return (
        <div className="feature-page">
            <div className="feature-header">
                <button className="back-btn" onClick={() => setCurrentPage('home')}>← Back</button>
                <h1>Upcoming Events 📅</h1>
            </div>
            <div className="feature-content events-grid">
                {events.map((item, idx) => (
                    <div key={idx} className="info-card">
                        <div className="info-header">
                            <span className="info-title">{item.name}</span>
                        </div>
                        <div className="info-body">
                            <p>📅 {item.date}</p>
                            <p>📍 {item.host}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Events

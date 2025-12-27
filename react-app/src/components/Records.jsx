import './Records.css'
import { FaTrophy, FaMedal, FaStar } from 'react-icons/fa'

function Records({ setCurrentPage }) {
    const recordsData = [
        {
            sport: 'Cricket 🏏',
            records: [
                { title: 'Most Runs in ODIs', holder: 'Sachin Tendulkar', value: '18,426', icon: <FaStar color="#ffd700" /> },
                { title: 'Highest Individual Score (ODI)', holder: 'Rohit Sharma', value: '264', icon: <FaTrophy color="#c0c0c0" /> },
                { title: 'Most Wickets (Test)', holder: 'Muttiah Muralitharan', value: '800', icon: <FaMedal color="#cd7f32" /> },
            ]
        },
        {
            sport: 'Football ⚽',
            records: [
                { title: 'Most Goals (Official)', holder: 'Cristiano Ronaldo', value: '850+', icon: <FaStar color="#ffd700" /> },
                { title: 'Most Ballon d\'Ors', holder: 'Lionel Messi', value: '8', icon: <FaTrophy color="#c0c0c0" /> },
            ]
        },
        {
            sport: 'Tennis 🎾',
            records: [
                { title: 'Most Grand Slams (Men)', holder: 'Novak Djokovic', value: '24', icon: <FaStar color="#ffd700" /> },
                { title: 'Most Grand Slams (Women)', holder: 'Margaret Court', value: '24', icon: <FaMedal color="#c0c0c0" /> },
            ]
        }
    ]

    return (
        <div className="records-page">
            <div className="records-header">
                <button className="back-btn" onClick={() => setCurrentPage('home')}>← Back</button>
                <h1>World Sports Records 🏆</h1>
            </div>

            <div className="records-container">
                {recordsData.map((category) => (
                    <div key={category.sport} className="record-category">
                        <h2>{category.sport}</h2>
                        <div className="records-grid">
                            {category.records.map((rec, index) => (
                                <div key={index} className="record-card">
                                    <div className="record-icon">{rec.icon}</div>
                                    <h3>{rec.title}</h3>
                                    <div className="record-holder">{rec.holder}</div>
                                    <div className="record-value">{rec.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Records

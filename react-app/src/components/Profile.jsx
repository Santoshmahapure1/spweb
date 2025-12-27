import { useState } from 'react'
import './Profile.css'

function Profile({ setCurrentPage, user, setUser, setIsLoggedIn }) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    favoriteTeam: user?.favoriteTeam || '',
    bio: user?.bio || '',
  })
  const [saveMessage, setSaveMessage] = useState('')

  const teams = ['Manchester United', 'Liverpool', 'Real Madrid', 'Barcelona', 'Bayern Munich', 'PSG', 'Juventus']

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = (e) => {
    e.preventDefault()
    setUser(formData)
    setIsEditing(false)
    setSaveMessage('Profile updated successfully!')
    setTimeout(() => setSaveMessage(''), 3000)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentPage('login')
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar">
            {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="profile-info-header">
            <h1>{user?.fullName || 'User'}</h1>
            <p>{user?.email}</p>
          </div>
          <button className="back-btn" onClick={() => setCurrentPage('home')}>
            ← Back to Home
          </button>
        </div>

        {saveMessage && <div className="success-message">{saveMessage}</div>}

        <div className="profile-content">
          {!isEditing ? (
            <div className="profile-view">
              <div className="profile-section">
                <h2>Account Information</h2>
                <div className="info-grid">
                  <div className="info-item">
                    <label>Full Name</label>
                    <p>{user?.fullName || 'Not provided'}</p>
                  </div>
                  <div className="info-item">
                    <label>Email Address</label>
                    <p>{user?.email || 'Not provided'}</p>
                  </div>
                  <div className="info-item">
                    <label>Favorite Team</label>
                    <p>{user?.favoriteTeam || 'Not selected'}</p>
                  </div>
                  <div className="info-item">
                    <label>Bio</label>
                    <p>{user?.bio || 'No bio added'}</p>
                  </div>
                </div>
              </div>

              <div className="profile-section">
                <h2>Activity Stats</h2>
                <div className="stats-grid">
                  <div className="stat">
                    <div className="stat-value">124</div>
                    <div className="stat-label">Matches Watched</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">5</div>
                    <div className="stat-label">Favorite Teams</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">12</div>
                    <div className="stat-label">Comments Posted</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">Top 1%</div>
                    <div className="stat-label">Fan Rank</div>
                  </div>
                </div>
              </div>

              <div className="profile-section">
                <h2>Recent Activity</h2>
                <ul className="activity-list">
                  <li>
                    <span className="activity-icon">📺</span>
                    <div className="activity-details">
                      <p className="activity-title">Watched Highlights: Man City vs Liverpool</p>
                      <span className="activity-time">2 hours ago</span>
                    </div>
                  </li>
                  <li>
                    <span className="activity-icon">💬</span>
                    <div className="activity-details">
                      <p className="activity-title">Commented on "Transfer News"</p>
                      <span className="activity-time">1 day ago</span>
                    </div>
                  </li>
                  <li>
                    <span className="activity-icon">🏆</span>
                    <div className="activity-details">
                      <p className="activity-title">Earned Badge: "Super Fan"</p>
                      <span className="activity-time">3 days ago</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="profile-section">
                <h2>Subscription Details</h2>
                <div className="subscription-card">
                  <div className="sub-header">
                    <h3>Premium Member</h3>
                    <span className="status-badge active">Active</span>
                  </div>
                  <p>Next billing date: <strong>Jan 24, 2026</strong></p>
                  <div className="sub-features">
                    <span>✓ Ad-free experience</span>
                    <span>✓ 4K Highlights</span>
                    <span>✓ Exclusive stats</span>
                  </div>
                  <button className="manage-sub-btn">Manage Subscription</button>
                </div>
              </div>

              <div className="profile-actions">
                <button className="edit-btn" onClick={() => setIsEditing(true)}>
                  ✏️ Edit Profile
                </button>
                <button className="logout-btn" onClick={handleLogout}>
                  🚪 Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="profile-edit">
              <h2>Edit Your Profile</h2>
              <form onSubmit={handleSave}>
                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled
                  />
                  <small>Email cannot be changed</small>
                </div>

                <div className="form-group">
                  <label htmlFor="favoriteTeam">Favorite Team</label>
                  <select
                    id="favoriteTeam"
                    name="favoriteTeam"
                    value={formData.favoriteTeam}
                    onChange={handleChange}
                  >
                    <option value="">Select a team...</option>
                    {teams.map((team) => (
                      <option key={team} value={team}>
                        {team}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="bio">Bio</label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Tell us about yourself..."
                    rows="4"
                  ></textarea>
                </div>

                <div className="form-actions">
                  <button type="submit" className="save-btn">
                    ✓ Save Changes
                  </button>
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setIsEditing(false)}
                  >
                    ✕ Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile

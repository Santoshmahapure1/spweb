import { useState } from 'react'
import './Register.css'

function Register({ setCurrentPage, setIsLoggedIn, setUser }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    favoriteTeam: '',
  })
  const [error, setError] = useState('')

  const teams = ['Manchester United', 'Liverpool', 'Real Madrid', 'Barcelona', 'Bayern Munich', 'PSG', 'Juventus']

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setError('')
  }

  const handleRegister = (e) => {
    e.preventDefault()

    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields')
      return
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (!formData.favoriteTeam) {
      setError('Please select a favorite team')
      return
    }

    // Success - set logged in and user data
    setUser({
      fullName: formData.fullName,
      email: formData.email,
      favoriteTeam: formData.favoriteTeam,
      bio: '',
    })
    setIsLoggedIn(true)
    setCurrentPage('home')
    setError('')
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card register-card">
          <h1>⚽ SportHub</h1>
          <h2>Create Account</h2>

          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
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

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="auth-btn">
              Register
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => setCurrentPage('login')}
              >
                Login here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register

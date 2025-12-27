import { useState } from 'react'
import './Login.css'

function Login({ setCurrentPage, setIsLoggedIn, setUser }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email')
      return
    }

    // Simple validation - in real app, this would authenticate with backend
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    // Success - set logged in and user data
    setUser({
      fullName: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
      email: email,
      favoriteTeam: '',
      bio: '',
    })
    setIsLoggedIn(true)
    setCurrentPage('home')
    setError('')
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <h1>⚽ SportHub</h1>
          <h2>Login</h2>
          
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError('')
                }}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError('')
                }}
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="auth-btn">
              Login
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Don't have an account?{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => setCurrentPage('register')}
              >
                Register here
              </button>
            </p>
          </div>

          <div className="demo-info">
            <p><strong>Demo Credentials:</strong></p>
            <p>Email: demo@sports.com</p>
            <p>Password: demo123</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login

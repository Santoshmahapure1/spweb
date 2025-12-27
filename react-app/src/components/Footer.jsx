import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>About SportHub</h4>
          <p>Your ultimate destination for sports news, scores, and updates from around the world.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#news">News</a></li>
            <li><a href="#scores">Scores</a></li>
            <li><a href="#standings">Standings</a></li>
            <li><a href="#players">Players</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#twitter">🐦 Twitter</a>
            <a href="#facebook">📘 Facebook</a>
            <a href="#instagram">📸 Instagram</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 SportHub. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer

import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Welcome to SportHub</h2>
        <p>Your Ultimate Source for Sports News, Scores & Updates</p>
        <button className="cta-btn">Get Latest Updates</button>
      </div>
      <div className="hero-overlay"></div>
    </section>
  )
}

export default Hero

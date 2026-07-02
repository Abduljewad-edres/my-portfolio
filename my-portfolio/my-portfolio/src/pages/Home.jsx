import { Link } from 'react-router-dom'
// Replace this import with your own profile image file in src/assets/
import profileImg from '../assets/hero.png'

function Home() {
  return (
    <section className="home-page">
      <div className="hero-panel">
        <div className="hero-copy-block">
          <p className="eyebrow">Full-Stack Developer</p>
          <h1>Crafting secure, scalable, high-performance web applications for modern teams.</h1>
          <p className="hero-copy">
            I design polished React experiences backed by strong APIs, secure authentication,
            and intuitive flows that make every project stand out professionally.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="button button-primary">
              View projects
            </Link>
            <Link to="/contact" className="button button-secondary">
              Contact me
            </Link>
          </div>
          <div className="hero-highlights">
            <div>
              <strong>Security-first builds</strong>
              <span>Secure token-based auth, protected APIs, and polished user experiences.</span>
            </div>
            <div>
              <strong>Fast and responsive</strong>
              <span>Optimized React interfaces that feel smooth on desktop, tablet, and mobile.</span>
            </div>
            <div>
              <strong>Clear project storytelling</strong>
              <span>Each case study highlights the problem, technologies used, and real results.</span>
            </div>
          </div>
        </div>
        <aside className="hero-profile-card">
          <div className="profile-header">
            <div>
              <p className="eyebrow"></p>
              <h2>My main focous</h2>
            
            </div>
            <div className="profile-avatar">
              <img src={profileImg} alt="Profile placeholder" />
            </div>
          </div>
          <div className="profile-copy">
            <p>
              I’m focused on building secure full-stack websites with React, Node.js,Express, and
              structured databases. This portfolio is designed to highlight my best work clearly and professionally.
            </p>
          </div>
          <div className="profile-stat-grid">
            <div>
              <span>2+</span>
              <p>Featured projects</p>
            </div>
            <div>
              <span>3x</span>
              <p>Faster first impressions</p>
            </div>
            <div>
              <span>100%</span>
              <p>Responsive across devices</p>
            </div>
          </div>
        </aside>
      </div>
      <div className="feature-grid">
        <article>
          <h2>MISSION</h2>
          <p>Deliver modern, dependable web applications that prioritize security, performance, and usability.</p>
        </article>
        <article>
          <h2>VISION</h2>
          <p>Build products that earn trust through polished interfaces, meaningful functionality, and strong engineering.</p>
        </article>
        <article>
          <h2>GOAL</h2>
          <p>Create professional solutions that make clients happy, solve real problems, and scale gracefully.</p>
        </article>
      </div>
    </section>
  )
}

export default Home

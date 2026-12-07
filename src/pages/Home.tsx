import { Link } from "react-router-dom"
function Home() {
  return (
    <section className="hero">
      <img src="/public/hero-image.jpg" alt="butterfly" />
      <div className="hero-content">
        <h1>
          Gulnar
          <br />
          <span>Feyzullayeva</span>
        </h1>
        <h2>Frontend Developer</h2>
        <p className="hero-description">
          IT student focused on frontend development, building responsive websites and exploring modern web technologies.
        </p>
        <div className="hero-buttons">
          <Link to="/projects" className="btn-project">View My Projects</Link>
          <Link to="/contact" className="btn-contact">Get in Touch</Link>
        </div>
      </div>
    </section>
  )
}

export default Home

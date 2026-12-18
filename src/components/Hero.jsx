import { profile } from '../data'
import headshot from '../assets/headshot.jpg'

const currentYear = new Date().getFullYear()

export default function Hero() {
  const [firstName, ...restOfName] = profile.name.split(' ')

  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="resume-masthead">
          <span>Curriculum vitae</span>
          <span>{profile.location} · {currentYear}</span>
        </div>
        <div className="hero-inner">
          <div className="hero-content">
            <p className="hero-eyebrow">
              <span className="status-dot" />
              {profile.role}
            </p>
            <h1 className="hero-title">
              {firstName} <em>{restOfName.join(' ')}</em>
            </h1>
            <p className="hero-sub">{profile.tagline}</p>
            <div className="hero-links">
              <a href={`mailto:${profile.email}`}><span>Email</span>{profile.email} ↗</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span>Profile ↗</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><span>GitHub</span>Projects ↗</a>
            </div>
          </div>
          <figure className="hero-portrait">
            <div className="portrait-frame">
              <img src={headshot} alt={`Portrait of ${profile.name}`} />
              <span className="portrait-marker" aria-hidden="true" />
            </div>
          </figure>
        </div>
        <div className="hero-bottomline">
          <a href="#experience">Explore experience ↓</a>
        </div>
      </div>
    </section>
  )
}

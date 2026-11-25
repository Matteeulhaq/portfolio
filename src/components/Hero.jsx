import { profile } from '../data'
import headshot from '../assets/headshot.jpg'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="status-dot" />
            {profile.role} · {profile.location}
          </p>
          <h1 className="hero-title">
            Hi, I&apos;m <span className="accent">{profile.name}</span>.
            <span className="hero-tagline">{profile.tagline}</span>
          </h1>
          <p className="hero-sub">
            From LLM-powered research assistants to localized multi-region platforms — I take
            products from idea to deployed, production-ready software.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View my work
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              GitHub profile
            </a>
          </div>
          <div className="hero-stats">
            {profile.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-photo">
          <img src={headshot} alt={`Portrait of ${profile.name}`} />
        </div>
      </div>
    </section>
  )
}

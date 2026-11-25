import Reveal from './Reveal'
import { profile } from '../data'

const year = new Date().getFullYear()

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-title">Let&apos;s build something together</h2>
          <p className="section-sub">
            I&apos;m open to AI engineering roles, freelance web projects, and open-source
            collaboration. Reach out — I usually reply within a day.
          </p>
          <div className="hero-actions contact-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              {profile.email}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              GitHub
            </a>
          </div>
          <p className="contact-phone">{profile.phone} · {profile.location}</p>
        </Reveal>
      </div>
      <footer className="footer">
        <div className="container footer-inner">
          <p>
            © {year} {profile.name}
          </p>
          <p className="footer-note">Built with React + Vite</p>
        </div>
      </footer>
    </section>
  )
}

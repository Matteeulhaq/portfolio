import Reveal from './Reveal'
import { profile } from '../data'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="I"
            label="Profile"
            title={<>What I <em>build.</em></>}
            description="AI, healthcare, and product engineering."
          />
        </Reveal>
        <div className="about-grid">
          <Reveal delay={80}>
            <div className="about-text">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="about-card">
              <p className="card-kicker">Working across the stack</p>
              <h3>From concept to production.</h3>
              <ul>
                <li>Build AI applications, RAG pipelines, and Voice AI workflows.</li>
                <li>Ship mobile, web, and backend products on AWS.</li>
                <li>Lead client delivery and contribute to open-source projects.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

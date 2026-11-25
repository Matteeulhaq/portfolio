import Reveal from './Reveal'
import { experience, education, languages } from '../data'

export default function Experience() {
  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Experience</p>
          <h2 className="section-title">Where I&apos;ve worked</h2>
          <p className="section-sub">
            Voice AI, backend engineering, and project leadership across startups — plus the
            education behind it.
          </p>
        </Reveal>
        <div className="experience-grid">
          <div className="timeline">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 80}>
                <article className="timeline-item">
                  <div className="timeline-marker" aria-hidden="true" />
                  <div className="timeline-card">
                    <div className="timeline-head">
                      <div>
                        <h3>{job.role}</h3>
                        <p className="timeline-company">{job.company}</p>
                      </div>
                      <div className="timeline-meta">
                        <span>{job.period}</span>
                        <span>{job.location}</span>
                      </div>
                    </div>
                    <ul>
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="education-col">
            <Reveal delay={120}>
              <h3 className="side-heading">Education</h3>
              {education.map((edu) => (
                <div className="edu-card" key={edu.degree}>
                  <h4>{edu.degree}</h4>
                  <p className="edu-school">{edu.school}</p>
                  <p className="edu-meta">
                    {edu.period} · {edu.location}
                  </p>
                </div>
              ))}
            </Reveal>
            <Reveal delay={200}>
              <h3 className="side-heading">Languages</h3>
              <div className="edu-card">
                {languages.map((lang) => (
                  <p className="lang-row" key={lang.name}>
                    <span>{lang.name}</span>
                    <span className="lang-level">{lang.level}</span>
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

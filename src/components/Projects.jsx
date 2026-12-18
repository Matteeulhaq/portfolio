import Reveal from './Reveal'
import { projects } from '../data'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="III"
            label="Projects"
            title={<>Selected <em>work.</em></>}
            description="Products and contributions spanning AI, healthcare, full-stack engineering, and open source."
          />
        </Reveal>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 100}>
              <article className="project-card">
                {project.image && (
                  <div className="project-image">
                    <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
                  </div>
                )}
                <div className="project-top">
                  <span className="project-kind">{project.kind}</span>
                  <div className="project-links">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">
                        Live demo ↗
                      </a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noreferrer">
                        {project.repoLabel ?? 'Code ↗'}
                      </a>
                    )}
                    {project.private && <span className="private-badge">Internal</span>}
                  </div>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <ul className="project-highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                {project.details?.length > 0 && (
                  <details className="project-details">
                    <summary>More details</summary>
                    <ul className="project-highlights">
                      {project.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </details>
                )}
                <div className="tag-row">
                  {project.tech.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

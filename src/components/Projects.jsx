import Reveal from './Reveal'
import { projects } from '../data'

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Projects</p>
          <h2 className="section-title">Things I&apos;ve built and contributed to</h2>
          <p className="section-sub">
            AI platforms, full-stack applications, and open-source work — with code on GitHub
            where it&apos;s public.
          </p>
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

import Reveal from './Reveal'
import { experience } from '../data'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="II"
            label="Experience"
            title={<>Where I&apos;ve <em>shipped.</em></>}
            description="Selected roles, products, and outcomes."
          />
        </Reveal>
        <div className="experience-list">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 70}>
              <article className="experience-row">
                <div className="experience-date">
                  <span>{job.period}</span>
                  <span>{job.location}</span>
                </div>
                <div className="experience-detail">
                  <div className="experience-title">
                    <div>
                      <h3>{job.role}</h3>
                      <p>{job.company}</p>
                    </div>
                    <span className="experience-index">0{i + 1}</span>
                  </div>
                  <ul>
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

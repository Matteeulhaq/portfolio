import Reveal from './Reveal'
import { skills } from '../data'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="V"
            label="Toolkit"
            title={<>The <em>toolkit.</em></>}
            description="The technologies and disciplines I use to design, build, and ship."
          />
        </Reveal>
        <div className="skills-grid">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={i * 80}>
              <div className="skill-card">
                <h3>{group.group}</h3>
                <div className="tag-row">
                  {group.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

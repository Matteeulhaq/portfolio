import Reveal from './Reveal'
import { education, languages } from '../data'
import SectionHeading from './SectionHeading'

export default function Credentials() {
  return (
    <section className="section section-alt" id="credentials">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="VI"
            label="Credentials"
            title={<>The <em>foundations.</em></>}
            description="Education, communication, and healthcare technology experience."
          />
        </Reveal>
        <div className="credentials-grid">
          {education.slice(0, 1).map((item) => (
            <Reveal key={item.degree}>
              <article className="credential-item">
                <p className="credential-label">Education</p>
                <h3>{item.degree.split(' — ')[0]}</h3>
                <p>{item.school}</p>
                <span>{item.period} · {item.location}</span>
              </article>
            </Reveal>
          ))}
          <Reveal delay={80}>
            <article className="credential-item">
              <p className="credential-label">Healthcare work</p>
              <h3>Care-focused software</h3>
              <p>Contributed to a hospice EHR and a six-region patient-referral network.</p>
              <span>Flutter · AWS Amplify · Next.js</span>
            </article>
          </Reveal>
          <Reveal delay={160}>
            <article className="credential-item">
              <p className="credential-label">Languages</p>
              {languages.map((language) => (
                <p className="credential-language" key={language.name}>
                  <strong>{language.name}</strong>
                  <span>{language.level}</span>
                </p>
              ))}
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import Reveal from './Reveal'
import { clientWork } from '../data'

function RegionSwitcher({ regions }) {
  const [active, setActive] = useState(0)
  const region = regions[active]

  return (
    <div className="region-switcher">
      <div className="region-tabs" role="tablist" aria-label="Pallatus Health regions">
        {regions.map((r, i) => (
          <button
            key={r.name}
            role="tab"
            aria-selected={i === active}
            className={`region-tab ${i === active ? 'active' : ''}`}
            onClick={() => setActive(i)}
          >
            {r.name}
          </button>
        ))}
      </div>
      <div className="region-panel" key={region.name}>
        <h4>{region.title}</h4>
        <p>{region.blurb}</p>
        <a href={region.url} target="_blank" rel="noreferrer" className="region-link">
          Visit {region.name} site ↗
        </a>
      </div>
    </div>
  )
}

export default function ClientWork() {
  return (
    <section className="section section-alt" id="client-work">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Client Work</p>
          <h2 className="section-title">Websites in production</h2>
          <p className="section-sub">
            Client sites designed and shipped for real businesses — including a six-site
            localized regional network.
          </p>
        </Reveal>
        <div className="client-list">
          {clientWork.map((work, i) => (
            <Reveal key={work.title} delay={i * 100}>
              <article className={`client-card ${i % 2 === 1 ? 'reversed' : ''}`}>
                <a
                  className="client-image"
                  href={work.url ?? work.regions?.[0].url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${work.title} website`}
                >
                  <img src={work.image} alt={`${work.title} website preview`} loading="lazy" />
                </a>
                <div className="client-body">
                  <h3 className="client-title">{work.title}</h3>
                  <p className="client-subtitle">{work.subtitle}</p>
                  {work.role && <p className="client-role">{work.role}</p>}
                  <p className="client-desc">{work.description}</p>
                  <div className="tag-row">
                    {work.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  {work.regions ? (
                    <RegionSwitcher regions={work.regions} />
                  ) : (
                    <a href={work.url} target="_blank" rel="noreferrer" className="client-link">
                      Visit live site ↗
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

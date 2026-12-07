import Reveal from './Reveal'
import { profile } from '../data'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">About</p>
          <h2 className="section-title">Engineering AI-native products</h2>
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
              <h3>What I do</h3>
              <ul>
                <li>Design and ship LLM-powered applications, RAG pipelines, fine-tuned models, and MCP integrations</li>
                <li>Build Voice AI automation workflows and Make.com integrations for clients</li>
                <li>Architect full-stack web, mobile, and internal CRM products with Next.js, React, Flutter, Django, and AWS</li>
                <li>Establish CI/CD pipelines, staged preview environments, and AI-assisted team engineering workflows</li>
                <li>Contribute to open-source platforms like CVAT and ship localized multi-region client websites</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

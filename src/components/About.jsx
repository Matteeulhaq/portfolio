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
                <li>Design and ship LLM-powered applications, RAG pipelines, and fine-tuned models</li>
                <li>Build Voice AI automation workflows and Make.com integrations for clients</li>
                <li>Build full-stack products with React, Next.js, Django, Flask, and Flutter</li>
                <li>Contribute features to open-source platforms like CVAT</li>
                <li>Deliver client websites — from single sites to localized regional networks</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import './WhyUs.css'

const reasons = [
  {
    stat: '24+',
    statLabel: 'vrats per year tracked',
    title: 'Calendar-Aware, Not Generic',
    description:
      'Most fasting apps ignore Hindu tithi calendars. HinduFastTrack is built around Ekadashi, Pradosh, Navratri, and festival vrats — with the correct fast type for each day.',
  },
  {
    stat: '2K+',
    statLabel: 'devotees observing',
    title: 'Trusted by Practitioners',
    description:
      'Devotees across India and the diaspora use HinduFastTrack to stay consistent with their vrat practice — with clear dates, reminders, and guidance.',
  },
  {
    stat: '100%',
    statLabel: 'location-aware parana',
    title: 'Parana Times That Matter',
    description:
      'Breaking your fast at the wrong time affects the merit of your vrat. Our parana calculator uses your location and the specific tithi to show the correct window.',
  },
  {
    stat: '4.9',
    statLabel: 'app rating',
    title: 'Respectful and Simple',
    description:
      'No clutter, no confusion. Just a calm, modern interface designed for spiritual practice — clear enough for beginners, detailed enough for lifelong observers.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="why-us section-dark">
      <div className="container">
        <ScrollReveal className="section-header">
          <span className="section-label">Why Us</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Why HinduFastTrack?"
          className="section-title section-title--light section-header-title"
        />
        <ScrollReveal className="section-header" delay={100}>
          <p className="section-subtitle section-subtitle--light">
            The only vrat tracker built specifically for Hindu fasting traditions —
            not repurposed from generic diet apps.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="why-grid" stagger={100}>
          {reasons.map((reason) => (
            <article key={reason.title} className="why-card scroll-reveal-item">
              <div className="why-stat">
                <strong>{reason.stat}</strong>
                <span>{reason.statLabel}</span>
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </ScrollRevealGroup>

        <ScrollReveal className="why-cta" delay={200}>
          <a href="#download" className="btn btn-primary">
            Download Free App
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </ScrollReveal>
      </div>
    </section>
  )
}

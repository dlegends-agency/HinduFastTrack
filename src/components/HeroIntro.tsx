import ScrollReveal from './ScrollReveal'
import './HeroIntro.css'

export default function HeroIntro() {
  return (
    <section className="hero-intro section-dark">
      <div className="container hero-intro-grid">
        <ScrollReveal as="article" className="intro-card" delay={0}>
          <h2>What is a Hindu vrat?</h2>
          <p>
            A <strong className="intro-highlight">vrat</strong> is a sacred fast observed on
            specific days — Ekadashi, Pradosh, Navratri, and many others — as an act of devotion,
            discipline, and spiritual purification.
          </p>
          <p>
            Each vrat has its own rules: some allow fruits and milk (phalahar), others require
            complete abstinence (nirjala). HinduFastTrack helps you know{' '}
            <strong className="intro-highlight">which fast to observe</strong> and when to break it
            at the correct parana time.
          </p>
        </ScrollReveal>

        <ScrollReveal as="article" className="intro-about" delay={120}>
          <h2>
            About <span className="intro-accent">HinduFastTrack</span>
          </h2>
          <p>
            HinduFastTrack is a dedicated vrat and fasting tracker built for devotees who want
            clarity without confusion. Instead of searching calendars and guessing fast types,
            our app gives you upcoming vrats, reminder schedules, and parana windows — all in one place.
          </p>
          <p>
            Whether you observe monthly Ekadashi or the full nine days of Navratri, every fast
            becomes intentional, informed, and consistent with your spiritual practice.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}

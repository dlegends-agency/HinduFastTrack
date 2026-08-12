import ScrollReveal from './ScrollReveal'
import StoreBadges from './StoreBadges'
import './DownloadCTA.css'

export default function DownloadCTA() {
  return (
    <section id="download" className="download-cta section-dark">
      <div className="container download-cta-inner">
        <ScrollReveal className="download-cta-content">
          <span className="section-label">Begin your practice</span>
          <h2 className="section-title">
            Download the app and never miss a sacred vrat again.
          </h2>
          <p className="section-subtitle">
            Get your personalized vrat calendar, fast type guide, parana reminders,
            and consistency tracker — all in one app.
          </p>
          <StoreBadges />
        </ScrollReveal>

        <ScrollReveal className="download-cta-visual" delay={150}>
          <img
            src="/images/download-devices.png"
            alt="Hindu FastTrack app on phone and tablet"
            className="download-cta-image"
          />
        </ScrollReveal>
      </div>
    </section>
  )
}

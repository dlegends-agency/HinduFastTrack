import ScrollReveal from './ScrollReveal'
import StoreBadges from './StoreBadges'
import './DownloadCTA.css'

export default function DownloadCTA() {
  return (
    <section id="download" className="download-cta section-dark">
      <div className="container download-cta-inner">
        <ScrollReveal className="download-cta-content">
          <span className="section-label">Free on iOS &amp; Android</span>
          <h2 className="section-title">
            Wake Up Ready Before Sunrise. <em>Keep Every Sacred Vrat</em>.
          </h2>
          <p className="section-subtitle">
            You&apos;re probably thinking you don&apos;t need another noisy app crowding
            your screen. Here&apos;s the good news: when you{' '}
            <em>hear one calm parana chime</em> tied to your local sunrise, nothing feels
            rushed—you might find yourself <em>tasting that first mindful sip of water</em>{' '}
            at the true minute in quiet morning light. Free to download. Zero clutter.{' '}
            <strong>Keep every promise whole</strong>.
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

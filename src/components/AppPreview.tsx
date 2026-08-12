import ScrollReveal, { ScrollRevealText } from './ScrollReveal'
import './AppPreview.css'

interface PreviewItem {
  step: string
  label: string
  title: string
  description: string
  image: string
}

const previews: PreviewItem[] = [
  {
    step: '01',
    label: 'Vrat Calendar',
    title: 'Every Sacred Day, Clearly Mapped',
    description:
      'Browse upcoming Ekadashi, Pradosh, Navratri, and festival vrats for the year. Each entry shows the fast type, tithi, and parana window — no more searching multiple calendars.',
    image: '/images/preview/vrat-calendar.png',
  },
  {
    step: '02',
    label: 'Fast Type Guide',
    title: 'Know Exactly What to Observe',
    description:
      'Nirjala, phalahar, or partial — each vrat has different rules. The guide explains what is permitted, what to avoid, and how to prepare for your chosen fast.',
    image: '/images/preview/fast-guide.png',
  },
  {
    step: '03',
    label: 'Daily Tracking',
    title: 'Stay Consistent, Every Vrat',
    description:
      'Active fast timers, sankalp reminders, sandhya alerts, and parana notifications — so you never miss a step in your spiritual practice.',
    image: '/images/preview/daily-tracking.png',
  },
  {
    step: '04',
    label: 'Personal Dashboard',
    title: 'Your Spiritual Fasting Hub',
    description:
      'See your next vrat, current streak, and monthly observance summary at a glance. HinduFastTrack keeps your practice organized and intentional.',
    image: '/images/preview/dashboard.png',
  },
]

export default function AppPreview() {
  return (
    <section id="preview" className="app-preview section-dark">
      <div className="container">
        <ScrollReveal className="section-header">
          <span className="section-label">App Preview</span>
        </ScrollReveal>
        <ScrollRevealText
          text="See the App. Honor the Tradition."
          className="section-title section-header-title"
        />
        <ScrollReveal className="section-header" delay={100}>
          <p className="section-subtitle">
            A closer look at the tools that make HinduFastTrack the clearest way to observe vrats.
          </p>
        </ScrollReveal>

        <div className="preview-rows">
          {previews.map((item, index) => (
            <ScrollReveal
              key={item.step}
              as="article"
              className={`preview-row ${index % 2 === 1 ? 'reverse' : ''}`}
              delay={index * 80}
            >
              <div className="preview-visual">
                <img src={item.image} alt={item.label} className="preview-image" />
              </div>
              <div className="preview-content">
                <span className="preview-step">{item.step}</span>
                <span className="preview-label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

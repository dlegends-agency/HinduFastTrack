import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ScrollReveal from '../components/ScrollReveal'
import PageMeta from '../components/PageMeta'
import { getDayOfMonth, monthNames, vratCalendar2027 } from '../data/vratCalendar2027'
import { pageMeta } from '../data/pageMeta'
import { toolPageSchema } from '../data/schema'
import './VratCalendarPage.css'

export default function VratCalendarPage() {
  const [activeMonth, setActiveMonth] = useState(0)

  useEffect(() => {
    const now = new Date()
    if (now.getFullYear() === 2027) {
      setActiveMonth(now.getMonth())
    }
  }, [])

  const monthVrats = vratCalendar2027.filter((v) => v.month === activeMonth)

  return (
    <>
      <PageMeta
        title={pageMeta.vratCalendar.title}
        description={pageMeta.vratCalendar.description}
        path={pageMeta.vratCalendar.path}
        jsonLd={toolPageSchema({
          path: pageMeta.vratCalendar.path,
          name: '2027 Ekadashi & Vrat Calendar',
          title: pageMeta.vratCalendar.title,
          description: pageMeta.vratCalendar.description,
        })}
      />
      <Header />
      <div className="calendar-page">
        <section className="calendar-hero">
          <div className="container">
            <ScrollReveal>
              <span className="section-label">2027 Ekadashi &amp; Vrat Calendar</span>
              <h1>
                Wrong Date, Broken Parana? <em>Keep Every 2027 Vrat</em> on Schedule
              </h1>
              <p className="calendar-hero-desc">
                It feels defeating when you fast from dawn to dusk in sincere devotion, only
                to realize later that a shifting lunar tithi moved the day—leaving you feeling
                like you quietly broke the vow you promised God. Here&apos;s the good news: as
                you <em>check your 2027 dates</em> below, every Ekadashi and major Hindu vrat
                is laid out by month before sunrise even begins. Dates follow IST (Smarta
                panchang); outside India, open the HinduFastTrack app to calculate your
                local sunrise and <strong>exact city parana window</strong>.
              </p>
            </ScrollReveal>
          </div>
        </section>

        <section className="container calendar-body">
          <ScrollReveal delay={80}>
            <div className="calendar-months" role="tablist" aria-label="Select month">
              {monthNames.map((name, index) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={activeMonth === index}
                  className={`calendar-month-btn${activeMonth === index ? ' active' : ''}`}
                  onClick={() => setActiveMonth(index)}
                >
                  {name.slice(0, 3)}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className="calendar-list-header">
              <h2>{monthNames[activeMonth]} 2027</h2>
              <span>{monthVrats.length} vrat{monthVrats.length !== 1 ? 's' : ''}</span>
            </div>

            {monthVrats.length === 0 ? (
              <p className="calendar-empty">No major vrats listed for this month.</p>
            ) : (
              <ul className="calendar-list">
                {monthVrats.map((vrat) => (
                  <li key={vrat.id} className="calendar-item">
                    <div className="calendar-item-date">
                      <strong>{getDayOfMonth(vrat.date)}</strong>
                      <span>{monthNames[vrat.month]!.slice(0, 3)}</span>
                    </div>
                    <div className="calendar-item-body">
                      <h3>{vrat.name}</h3>
                      {vrat.paksha && <span className="calendar-paksha">{vrat.paksha}</span>}
                      {vrat.notes && <p className="calendar-notes">{vrat.notes}</p>}
                    </div>
                    <span className={`calendar-fast-type calendar-fast-type--${vrat.fastType.toLowerCase().replace(/\s+/g, '-')}`}>
                      {vrat.fastType}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <p className="calendar-panchang-note">
              <strong>Note on regional &amp; sampradaya differences:</strong> Dates above follow
              the Smarta panchang in Indian Standard Time (IST). Vaishnava (ISKCON) dates and
              local sunrises in North America, Europe, or Australia can differ by one day—use the
              HinduFastTrack app for location-aware parana alerts.
            </p>

            <div className="calendar-crosslinks">
              <Link to="/tools/parana-calculator">Calculate Your Local Parana Window →</Link>
              <Link to="/fasting-guide">Read the Nirjala &amp; Phalahar Fasting Guide →</Link>
              <Link to="/blog/understanding-parana-when-to-break-your-fast">
                How Parana Timing Works →
              </Link>
              <Link to="/blog/what-is-ekadashi-and-how-to-observe-it">
                How to Observe Ekadashi →
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </div>
      <Footer />
    </>
  )
}

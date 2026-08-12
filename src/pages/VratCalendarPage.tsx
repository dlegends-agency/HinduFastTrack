import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ScrollReveal from '../components/ScrollReveal'
import PageMeta from '../components/PageMeta'
import { monthNames, vratCalendar2026 } from '../data/vratCalendar2026'
import { pageMeta } from '../data/pageMeta'
import { toolPageSchema } from '../data/schema'
import './VratCalendarPage.css'

export default function VratCalendarPage() {
  const [activeMonth, setActiveMonth] = useState(new Date().getMonth())

  const monthVrats = vratCalendar2026.filter((v) => v.month === activeMonth)

  return (
    <>
      <PageMeta
        title={pageMeta.vratCalendar.title}
        description={pageMeta.vratCalendar.description}
        path={pageMeta.vratCalendar.path}
        jsonLd={toolPageSchema({
          path: pageMeta.vratCalendar.path,
          name: '2026 Vrat Calendar',
          title: pageMeta.vratCalendar.title,
          description: pageMeta.vratCalendar.description,
        })}
      />
      <Header />
      <div className="calendar-page">
        <section className="calendar-hero">
          <div className="container">
            <ScrollReveal>
              <span className="section-label">2026 Vrat Calendar</span>
              <h1>Upcoming Sacred Fasting Days</h1>
              <p className="calendar-hero-desc">
                Browse Hindu vrats by month — Ekadashi, Pradosh, Navratri, festival fasts,
                and more. Tap a month to see what lies ahead.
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
              <h2>{monthNames[activeMonth]} 2026</h2>
              <span>{monthVrats.length} vrat{monthVrats.length !== 1 ? 's' : ''}</span>
            </div>

            {monthVrats.length === 0 ? (
              <p className="calendar-empty">No major vrats listed for this month in our 2026 sample calendar.</p>
            ) : (
              <ul className="calendar-list">
                {monthVrats.map((vrat) => (
                  <li key={vrat.id} className="calendar-item">
                    <div className="calendar-item-date">
                      <strong>{new Date(vrat.date).getDate()}</strong>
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
          </ScrollReveal>
        </section>
      </div>
      <Footer />
    </>
  )
}

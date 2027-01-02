import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal, { ScrollRevealText } from './ScrollReveal'
import './VratTimeline.css'

const STAGE_DURATION = 5000

interface VratStage {
  id: string
  label: string
  time: string
  progress: number
  color: string
  headline: string
  explanation: string
  tip: string
  icon: ReactNode
}

const stages: VratStage[] = [
  {
    id: 'sankalp',
    label: 'Sunrise Sankalp',
    time: 'Dawn',
    progress: 0,
    color: '#f5e081',
    headline: 'Begin with intention at sunrise',
    explanation:
      'Many vrats begin with a sankalp — a spoken vow taken at sunrise. You declare your purpose, the deity you honor, and the type of fast you will observe throughout the day.',
    tip: 'Set a sunrise reminder the night before so you never miss the opening of your vrat.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2" />
      </svg>
    ),
  },
  {
    id: 'fast-day',
    label: 'Fast Day',
    time: 'Daytime',
    progress: 33.33,
    color: '#e07a5f',
    headline: 'Observe your chosen fast type',
    explanation:
      'During the vrat, you follow the rules of your fast — nirjala (no food or water), phalahar (fruits and milk), or partial abstinence. HinduFastTrack shows exactly what is permitted for each vrat.',
    tip: 'Phalahar vrats typically allow fruits, milk, and sendha namak — but not grains or pulses.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 2c1 3 3 5 3 8a3 3 0 1 1-6 0c0-3 2-5 3-8z" />
        <path d="M8 22h8M12 14v8" />
      </svg>
    ),
  },
  {
    id: 'sandhya',
    label: 'Sandhya',
    time: 'Evening',
    progress: 66.66,
    color: '#6b3fa0',
    headline: 'Evening prayers and reflection',
    explanation:
      'Sandhya is the twilight period when many devotees perform evening puja, read scriptures, or meditate. For some vrats, the strict fast continues through sandhya until parana.',
    tip: 'Use the evening reminder to pause for prayer — even a few minutes of stillness deepens the vrat.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
  },
  {
    id: 'parana',
    label: 'Parana',
    time: 'Next sunrise / tithi end',
    progress: 100,
    color: '#c299a6',
    headline: 'Break the fast at the correct time',
    explanation:
      'Parana is when you end your fast — usually at a specific muhurat after sunrise or when the tithi ends. Breaking the fast too early or too late can affect the spiritual merit of the vrat.',
    tip: 'HinduFastTrack calculates parana windows based on your location and the vrat calendar.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z" />
      </svg>
    ),
  },
]

export default function VratTimeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [timerKey, setTimerKey] = useState(0)

  const stage = stages[current]!

  const goToStage = useCallback((index: number) => {
    setCurrent(index)
    setTimerKey((k) => k + 1)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return

    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % stages.length)
      setTimerKey((k) => k + 1)
    }, STAGE_DURATION)

    return () => clearTimeout(timer)
  }, [started, current, timerKey])

  return (
    <section
      ref={sectionRef}
      className={`timeline-tracker${started ? ' timeline-tracker--started' : ''}`}
      aria-label="Vrat Day Timeline"
    >
      <div className="container">
        <ScrollReveal className="timeline-header">
          <span className="section-label">Your Vrat Journey</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Vrat Day Timeline"
          className="timeline-title timeline-header-title"
        />
        <ScrollReveal className="timeline-header" delay={100}>
          <p className="timeline-subtitle">
            Follow each phase of a sacred fast — from sunrise sankalp to parana
          </p>
        </ScrollReveal>

        <ScrollReveal className="timeline-panel" delay={100}>
          <div className="timeline-bar-wrap">
            <div className="timeline-bar-track">
              <div className="timeline-bar-fill" style={{ width: `${stage.progress}%` }} />
              <div className="timeline-bar-thumb" style={{ left: `${stage.progress}%` }} />
              {stages.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`timeline-marker${i === current ? ' active' : ''}${i < current ? ' done' : ''}`}
                  style={{ left: `${s.progress}%` }}
                  onClick={() => goToStage(i)}
                  aria-label={`Go to ${s.label}`}
                />
              ))}
            </div>
          </div>

          <div className="timeline-stages">
            {stages.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`timeline-stage${i === current ? ' timeline-stage--active' : ''}${i < current ? ' timeline-stage--done' : ''}`}
                onClick={() => goToStage(i)}
                style={{ '--stage-color': s.color } as CSSProperties}
              >
                <div className="timeline-stage-icon">{s.icon}</div>
                <span className="timeline-stage-label">{s.label}</span>
                <span className="timeline-stage-time">{s.time}</span>
              </button>
            ))}
          </div>

          <div className="timeline-explainer" key={stage.id}>
            <div className="timeline-explainer-glow" style={{ background: stage.color }} />
            <div className="timeline-explainer-inner">
              <div
                className="timeline-explainer-icon"
                style={{ color: stage.color, background: `${stage.color}18` }}
              >
                {stage.icon}
              </div>
              <div className="timeline-explainer-body">
                <div className="timeline-explainer-meta">
                  <span className="timeline-explainer-badge">{stage.label}</span>
                  <span className="timeline-explainer-time">{stage.time}</span>
                </div>
                <h3 className="timeline-explainer-headline">{stage.headline}</h3>
                <p className="timeline-explainer-text">{stage.explanation}</p>
                <p className="timeline-explainer-tip">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  {stage.tip}
                </p>
              </div>
            </div>

            <div className="timeline-timer" key={timerKey}>
              <div className="timeline-timer-fill" />
            </div>
          </div>

          <p className="timeline-hint">
            Auto-advances every 5 seconds · Tap a stage to jump ·{' '}
            <Link to="/tools/parana-calculator" style={{ textDecoration: 'underline' }}>
              Calculate your city&apos;s parana window
            </Link>
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}

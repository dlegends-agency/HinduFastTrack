import type { ReactNode } from 'react'
import { heroPhoneImages } from '../config/heroImages'
import StoreBadges from './StoreBadges'
import './Hero.css'

interface FloatingCard {
  className: string
  blur?: boolean
  content: ReactNode
}

const floatingCards: FloatingCard[] = [
  {
    className: 'float-card float-card-1',
    content: (
      <>
        <span className="float-label">Next Vrat</span>
        <strong>Ekadashi</strong>
        <span className="float-sub">Aug 12 · Phalahar</span>
      </>
    ),
  },
  {
    className: 'float-card float-card-2',
    blur: true,
    content: (
      <>
        <span className="float-label">Vrat Streak</span>
        <strong>12 days</strong>
      </>
    ),
  },
  {
    className: 'float-card float-card-3',
    blur: true,
    content: (
      <>
        <span className="float-label">Parana Window</span>
        <strong>6:42 AM</strong>
      </>
    ),
  },
  {
    className: 'float-card float-card-4',
    content: (
      <>
        <span className="float-label">This Month</span>
        <strong>4 vrats</strong>
        <span className="float-sub">All on schedule</span>
      </>
    ),
  },
  {
    className: 'float-card float-card-5',
    blur: true,
    content: (
      <>
        <span className="float-label">Fast Type</span>
        <strong>Nirjala</strong>
      </>
    ),
  },
  {
    className: 'float-card float-card-6',
    content: (
      <>
        <span className="float-label">Sandhya Reminder</span>
        <strong>6:15 PM</strong>
      </>
    ),
  },
]

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-glow hero-glow-1" aria-hidden="true" />
      <div className="hero-glow hero-glow-2" aria-hidden="true" />

      <div className="hero-floats" aria-hidden="true">
        {floatingCards.map((card, i) => (
          <div
            key={i}
            className={`${card.className}${card.blur ? ' float-card--blur' : ''}`}
          >
            {card.content}
          </div>
        ))}
      </div>

      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-title-line">Never Miss Ekadashi</span>
          <span className="hero-title-line hero-title-accent">or Any Sacred Vrat Again.</span>
        </h1>
        <p className="hero-subtitle">
          Track Hindu fasting days — Ekadashi, Navratri, Pradosh, Karva Chauth, and more.
          Know your fast type, get reminder schedules, and stay consistent with spiritual fasting.
        </p>

        <div className="hero-actions">
          <StoreBadges />
        </div>
      </div>

      <div className="hero-phones-clip">
        <img
          src={heroPhoneImages.main}
          alt="HinduFastTrack app — home, calculator, and lunar calendar screens"
          className="hero-phones-mockup"
        />
      </div>
    </section>
  )
}

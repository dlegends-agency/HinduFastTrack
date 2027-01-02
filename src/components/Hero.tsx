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
        <strong>Saphala Ekadashi</strong>
        <span className="float-sub">Jan 3 · Phalahar</span>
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
          <span className="hero-title-line">Never Miss Ekadashi.</span>
          <span className="hero-title-line hero-title-accent">
            Wake Up Serene Before Sunrise.
          </span>
        </h1>
        <p className="hero-subtitle">
          It feels like another month slips by when you smell morning chai and realize
          you quietly broke your Ekadashi vow. When you <em>open HinduFastTrack</em> before
          dawn, your local tithi, fast type, and parana window meet you in one calm
          glance. Free on iOS and Android—<em>take back your sunrise</em> and{' '}
          <strong>keep every promise whole</strong>.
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

import './PhoneMockup.css'

export type PhoneMockupVariant = 'dashboard' | 'calendar' | 'splash' | 'guide'

interface PhoneMockupProps {
  variant?: PhoneMockupVariant
  className?: string
}

export default function PhoneMockup({ variant = 'dashboard', className = '' }: PhoneMockupProps) {
  return (
    <div className={`phone-mockup ${className}`.trim()}>
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="phone-screen">
          {variant === 'splash' && (
            <div className="phone-splash">
              <div className="splash-logo">HFT</div>
              <p>
                HinduFast
                <br />
                Track
              </p>
            </div>
          )}
          {variant === 'calendar' && (
            <div className="phone-calendar">
              <p className="screen-title">Upcoming Vrats</p>
              <div className="cal-item cal-item--active">
                <span>Ekadashi</span>
                <strong>Aug 12</strong>
              </div>
              <div className="cal-item">
                <span>Pradosh</span>
                <strong>Aug 18</strong>
              </div>
              <div className="cal-item">
                <span>Navratri</span>
                <strong>Sep 22</strong>
              </div>
              <div className="cal-badge">Phalahar</div>
            </div>
          )}
          {variant === 'guide' && (
            <div className="phone-guide">
              <p className="screen-title">Fast Types</p>
              <div className="guide-chip guide-chip--active">Nirjala</div>
              <div className="guide-chip">Phalahar</div>
              <div className="guide-chip">Partial</div>
              <p className="guide-desc">No food or water until parana time.</p>
            </div>
          )}
          {variant === 'dashboard' && (
            <div className="phone-app">
              <p className="app-greeting">Namaste, Guest</p>
              <div className="app-card">
                <span className="app-card-label">Next Vrat</span>
                <strong>Ekadashi · Aug 12</strong>
              </div>
              <ul className="app-menu">
                <li>Vrat Calendar</li>
                <li>Fast Type Guide</li>
                <li>Reminder Schedule</li>
                <li>Parana Times</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

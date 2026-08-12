import PhoneMockup from './PhoneMockup'
import './HeroPhoneCluster.css'

export default function HeroPhoneCluster() {
  return (
    <div className="hero-phone-cluster" aria-hidden="true">
      <div className="hero-phone hero-phone--left">
        <PhoneMockup variant="calendar" />
      </div>
      <div className="hero-phone hero-phone--center">
        <PhoneMockup variant="dashboard" />
      </div>
      <div className="hero-phone hero-phone--right">
        <PhoneMockup variant="guide" />
      </div>
    </div>
  )
}

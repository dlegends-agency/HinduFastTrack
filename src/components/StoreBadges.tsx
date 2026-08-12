import './StoreBadges.css'

const badges = [
  {
    href: '#download',
    src: '/images/badges/google-play.png',
    label: 'Get it on Google Play',
  },
  {
    href: '#download',
    src: '/images/badges/app-store.png',
    label: 'Download on the App Store',
  },
]

interface StoreBadgesProps {
  className?: string
}

export default function StoreBadges({ className = '' }: StoreBadgesProps) {
  return (
    <div className={`store-badges${className ? ` ${className}` : ''}`}>
      {badges.map((badge) => (
        <a
          key={badge.label}
          href={badge.href}
          className="store-badge"
          aria-label={badge.label}
        >
          <img src={badge.src} alt="" className="store-badge-img" />
        </a>
      ))}
    </div>
  )
}

import { Link } from 'react-router-dom'
import './Footer.css'

interface FooterLinkItem {
  label: string
  href?: string
  to?: string
}

const footerLinks: Record<string, FooterLinkItem[]> = {
  app: [
    { label: 'Vrat Tracker', href: '/#features' },
    { label: 'Download App', href: '/#download' },
    { label: 'Vrat Calendar', to: '/vrat-calendar' },
    { label: 'Parana Calculator', to: '/tools/parana-calculator' },
    { label: 'Fasting Guide', to: '/fasting-guide' },
  ],
  explore: [
    { label: 'App Features', href: '/#features' },
    { label: 'App Preview', href: '/#preview' },
    { label: 'Blog', to: '/blog' },
    { label: 'Why Us', href: '/#why-us' },
  ],
  support: [
    { label: 'FAQ', href: '/#faq' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  ],
}

function FooterLink({ link }: { link: FooterLinkItem }) {
  if (link.to) {
    return <Link to={link.to}>{link.label}</Link>
  }
  return <a href={link.href}>{link.label}</a>
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-tagline">Sacred days, clearly marked. Devotion, consistently practiced.</p>

        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-brand-link">
              <img src="/logo.png" alt="Hindu FastTrack" />
            </Link>
          </div>

          <div className="footer-links">
            <div>
              <h4>Get App</h4>
              <ul>
                {footerLinks.app.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                {footerLinks.explore.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul>
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} HinduFastTrack. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

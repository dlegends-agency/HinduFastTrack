import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import './LegalPage.css'

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.notFound.title}
        description={pageMeta.notFound.description}
        path={pageMeta.notFound.path}
        noindex
      />
      <Header />
      <main className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Page not found</h1>
            <p className="legal-updated">
              The page you requested could not be found on HinduFastTrack.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <p>
              Try one of these starting points to check upcoming 2027 Ekadashi dates,
              review fast-type rules, or read our vrat guides:
            </p>
            <ul>
              <li>
                <Link to="/">HinduFastTrack Home</Link>
              </li>
              <li>
                <Link to="/vrat-calendar">2027 Ekadashi &amp; Vrat Calendar</Link>
              </li>
              <li>
                <Link to="/fasting-guide">Nirjala &amp; Phalahar Fasting Guide</Link>
              </li>
              <li>
                <Link to="/blog">Ekadashi &amp; Vrat Blog</Link>
              </li>
              <li>
                <Link to="/contact">Contact Support</Link>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

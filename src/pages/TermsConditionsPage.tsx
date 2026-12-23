import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import { webPageSchema } from '../data/schema'
import './LegalPage.css'

export default function TermsConditionsPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.terms.title}
        description={pageMeta.terms.description}
        path={pageMeta.terms.path}
        jsonLd={webPageSchema({
          path: pageMeta.terms.path,
          name: pageMeta.terms.title,
          description: pageMeta.terms.description,
        })}
      />
      <Header />
      <div className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Terms &amp; Conditions</h1>
            <p className="legal-updated">Updated: August 5, 2026</p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <p>
              By using HinduFastTrack (&ldquo;the App&rdquo;) and our website, you agree to these
              Terms &amp; Conditions. Please read them carefully.
            </p>

            <h2>Use of the App</h2>
            <p>
              HinduFastTrack provides vrat calendars, fasting guides, and reminder tools for
              informational and devotional support. The App is not a substitute for guidance from
              qualified spiritual advisors, pandits, or your family tradition.
            </p>

            <h2>Accuracy of Information</h2>
            <p>
              Vrat dates, parana times, and fasting rules are calculated based on published
              panchang data and general traditions. Regional and sampradaya-specific variations
              may apply. We strive for accuracy but cannot guarantee that all dates and times
              match every local custom.
            </p>

            <h2>Health Disclaimer</h2>
            <p>
              Fasting affects everyone differently. Consult a healthcare provider before
              undertaking strict fasts such as nirjala, especially if you have medical conditions,
              are pregnant, or take regular medication. You are responsible for your own health
              during any fast.
            </p>

            <h2>Intellectual Property</h2>
            <p>
              All content, design, and branding in HinduFastTrack are owned by us or our licensors.
              You may not copy, modify, or distribute App content without permission.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              HinduFastTrack is provided &ldquo;as is.&rdquo; We are not liable for any damages
              arising from use of the App, including missed vrats, incorrect parana times, or
              health effects of fasting.
            </p>

            <h2>Changes to Terms</h2>
            <p>
              We may update these terms from time to time. Continued use of the App after changes
              constitutes acceptance of the updated terms.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about these terms? Email{' '}
              <a href="mailto:team@digitallegendsagency.com">team@digitallegendsagency.com</a>.
            </p>

            <Link to="/" className="legal-back">
              ← Back to homepage
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}

import AppDataDisclosure from '../components/AppDataDisclosure'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import { webPageSchema } from '../data/schema'
import './LegalPage.css'

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.privacy.title}
        description={pageMeta.privacy.description}
        path={pageMeta.privacy.path}
        jsonLd={webPageSchema({
          path: pageMeta.privacy.path,
          name: pageMeta.privacy.title,
          description: pageMeta.privacy.description,
        })}
      />
      <Header />
      <div className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Privacy Policy</h1>
            <p className="legal-updated">Updated: December 22, 2026</p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <p>
              This Privacy Policy describes how HinduFastTrack (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or
              &ldquo;our&rdquo;) collects, uses, and protects information when you use our website
              and mobile applications.
            </p>

            <h2>Information We Collect</h2>
            <p>We may collect the following types of information:</p>
            <ul>
              <li>Account information such as name and email address</li>
              <li>Location data to calculate parana times and vrat schedules</li>
              <li>App usage data including features used and reminder preferences</li>
              <li>Device type, operating system, and analytics data</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <ul>
              <li>To provide vrat calendars, reminders, and parana calculations</li>
              <li>To personalize your fasting schedule and notification preferences</li>
              <li>To improve our app and website experience</li>
              <li>To respond to support requests</li>
            </ul>

            <h2>Data Sharing</h2>
            <p>
              We do not sell your personal information. We may share data with trusted service
              providers who help us operate the app (hosting, analytics, push notifications),
              subject to confidentiality agreements.
            </p>

            <h2>Data Security</h2>
            <p>
              We implement reasonable technical and organizational measures to protect your
              information. No method of transmission over the internet is completely secure.
            </p>

            <h2>Your Choices</h2>
            <p>
              You can manage notification preferences in the app settings. You may request
              deletion of your account data by contacting us at{' '}
              <a href="mailto:team@digitallegendsagency.com">team@digitallegendsagency.com</a>.
            </p>

            <AppDataDisclosure />

            <h2>Contact Us</h2>
            <p>
              For privacy-related questions, contact{' '}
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

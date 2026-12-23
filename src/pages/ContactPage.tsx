import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import { contactSchema } from '../data/schema'
import { CONTACT_EMAIL } from '../data/site'
import './ContactPage.css'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('general')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Previously this only flipped `submitted`, so every message was silently
    // discarded while the visitor was told it had been received. There is no
    // form backend, so hand the message to the visitor's mail client, as the
    // sister sites do.
    const subject = encodeURIComponent(
      `HinduFastTrack ${topic} inquiry from ${name.trim() || 'website visitor'}`,
    )
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`,
    )
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <>
      <PageMeta
        title={pageMeta.contact.title}
        description={pageMeta.contact.description}
        path={pageMeta.contact.path}
        jsonLd={contactSchema()}
      />
      <Header />
      <div className="contact-page">
        <section className="contact-hero">
          <div className="container">
            <span className="section-label">Support</span>
            <h1>Contact Us</h1>
            <p>
              Questions about vrats, the app, or your account? Send a message and
              we&apos;ll get back to you.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="contact-layout">
            <aside className="contact-info">
              <h2>We&apos;re here to help</h2>
              <p>
                Reach out for product support, partnership ideas, or feedback on
                HinduFastTrack. We usually reply within 1–2 business days.
              </p>

              <div className="contact-channels">
                <div className="contact-channel">
                  <span>Email</span>
                  <a href="mailto:team@digitallegendsagency.com">team@digitallegendsagency.com</a>
                </div>
                <div className="contact-channel">
                  <span>Hours</span>
                  <strong>Mon–Fri · 9:00 AM – 6:00 PM IST</strong>
                </div>
              </div>

              <p className="contact-note">
                For urgent account issues, include your registered email and a short
                description of the problem so we can help faster.
              </p>
            </aside>

            <div className="contact-form-card">
              <h2>Send a message</h2>

              {submitted ? (
                <div className="contact-success" role="status">
                  Thank you{name ? `, ${name}` : ''}. Your email app should have opened with
                  your message — press send there. If it didn&apos;t, write to us at{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-topic">Topic</label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={topic}
                      onChange={(event) => setTopic(event.target.value)}
                    >
                      <option value="general">General question</option>
                      <option value="app-support">App support</option>
                      <option value="vrat-calendar">Vrat calendar</option>
                      <option value="feedback">Feedback</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="How can we help?"
                    />
                  </div>

                  <button type="submit" className="btn btn-primary contact-submit">
                    Send message
                  </button>
                </form>
              )}
            </div>
          </div>

          <Link to="/" className="contact-back">
            ← Back to homepage
          </Link>
        </section>
      </div>
      <Footer />
    </>
  )
}

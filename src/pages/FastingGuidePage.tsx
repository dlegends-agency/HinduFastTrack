import Header from '../components/Header'
import Footer from '../components/Footer'
import ScrollReveal, { ScrollRevealGroup } from '../components/ScrollReveal'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import { toolPageSchema } from '../data/schema'
import './FastingGuidePage.css'

interface FastType {
  id: string
  name: string
  sanskrit?: string
  description: string
  permitted: string[]
  avoided: string[]
  commonVrats: string[]
}

const fastTypes: FastType[] = [
  {
    id: 'nirjala',
    name: 'Nirjala',
    sanskrit: 'निर्जल',
    description:
      'The strictest form of fasting — no food and no water from sankalp until parana. Observed on Nirjala Ekadashi, Karva Chauth, and certain festival vrats.',
    permitted: ['Nothing until parana muhurat'],
    avoided: ['All food', 'All water', 'Any consumption'],
    commonVrats: ['Nirjala Ekadashi', 'Karva Chauth', 'Some Shivratri observances'],
  },
  {
    id: 'phalahar',
    name: 'Phalahar',
    sanskrit: 'फलाहार',
    description:
      'A fruit-based fast allowing specific sattvic foods. Grains, pulses, and regular salt are avoided. Common for most Ekadashi and Pradosh vrats.',
    permitted: ['Fresh fruits', 'Milk and curd', 'Nuts', 'Sendha namak (rock salt)', 'Sabudana', 'Singhara atta'],
    avoided: ['Grains (rice, wheat)', 'Pulses and lentils', 'Regular table salt', 'Onion and garlic'],
    commonVrats: ['Ekadashi', 'Pradosh', 'Navratri (initial days)'],
  },
  {
    id: 'partial',
    name: 'Partial / Ekabhukt',
    description:
      'A moderated fast where one meal is taken at a prescribed time — often after sunset or at midday depending on the vrat. Still excludes certain foods.',
    permitted: ['One sattvic meal', 'Fruits and milk', 'Vrat-specific ingredients'],
    avoided: ['Multiple meals', 'Tamasic foods', 'Grains (varies by vrat)'],
    commonVrats: ['Sankashti Chaturthi', 'Teej (some traditions)', 'Festival partial vrats'],
  },
  {
    id: 'navratri',
    name: 'Navratri Fast',
    description:
      'Nine days of devotion to the Divine Mother. Many observe phalahar throughout; some eat one meal daily. Fasting intensifies spiritual focus during this period.',
    permitted: ['Kuttu atta', 'Singhara atta', 'Sabudana', 'Fruits', 'Milk products', 'Sendha namak'],
    avoided: ['Grains', 'Non-vegetarian food', 'Onion and garlic', 'Alcohol'],
    commonVrats: ['Chaitra Navratri', 'Sharad Navratri'],
  },
]

export default function FastingGuidePage() {
  return (
    <>
      <PageMeta
        title={pageMeta.fastingGuide.title}
        description={pageMeta.fastingGuide.description}
        path={pageMeta.fastingGuide.path}
        jsonLd={toolPageSchema({
          path: pageMeta.fastingGuide.path,
          name: 'Hindu Fasting Guide',
          title: pageMeta.fastingGuide.title,
          description: pageMeta.fastingGuide.description,
        })}
      />
      <Header />
      <div className="guide-page">
        <section className="guide-hero">
          <div className="container">
            <ScrollReveal>
              <span className="section-label">Fasting Guide</span>
              <h1>Understanding Hindu Fast Types</h1>
              <p className="guide-hero-desc">
                Each vrat has its own rules. This guide explains the most common fast types —
                what is permitted, what to avoid, and which vrats they apply to.
              </p>
            </ScrollReveal>
          </div>
        </section>

        <section className="container guide-body">
          <ScrollRevealGroup className="guide-grid" stagger={100}>
            {fastTypes.map((type) => (
              <article key={type.id} className="guide-card scroll-reveal-item">
                <div className="guide-card-header">
                  <h2>{type.name}</h2>
                  {type.sanskrit && <span className="guide-sanskrit">{type.sanskrit}</span>}
                </div>
                <p className="guide-desc">{type.description}</p>

                <div className="guide-columns">
                  <div>
                    <h3>Permitted</h3>
                    <ul>
                      {type.permitted.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>Avoid</h3>
                    <ul>
                      {type.avoided.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="guide-vrats">
                  <span className="guide-vrats-label">Common vrats</span>
                  <div className="guide-vrats-tags">
                    {type.commonVrats.map((vrat) => (
                      <span key={vrat} className="guide-vrat-tag">{vrat}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </ScrollRevealGroup>

          <ScrollReveal className="guide-note" delay={200}>
            <p>
              <strong>Note:</strong> Fasting traditions vary by region, sampradaya, and family custom.
              HinduFastTrack provides general guidance — consult your local panchang and spiritual advisor
              for observances specific to your tradition.
            </p>
          </ScrollReveal>
        </section>
      </div>
      <Footer />
    </>
  )
}

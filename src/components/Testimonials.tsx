import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import ScrollReveal from './ScrollReveal'
import './Testimonials.css'

interface Testimonial {
  name: string
  role: string
  quote: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Ananya R.',
    role: 'Ekadashi Observer',
    quote:
      'I used to forget Ekadashi dates every month. HinduFastTrack sends me reminders with the correct fast type — phalahar or nirjala — so I can prepare the night before.',
  },
  {
    name: 'Rajesh M.',
    role: 'Navratri Faster',
    quote:
      'During Navratri, keeping track of all nine days and what to eat was overwhelming. This app made it simple and respectful — exactly what I needed.',
  },
  {
    name: 'Priya S.',
    role: 'App Store Reviewer',
    quote:
      'Finally an app that understands Hindu fasting. The parana times are accurate for my city, and the vrat calendar covers every major observance.',
  },
  {
    name: 'Deepak K.',
    role: 'Pradosh Vrat',
    quote:
      'The sankalp and sandhya reminders keep me present throughout the day. My vrat practice has become more consistent than ever before.',
  },
]

const SWIPE_THRESHOLD = 72

function Stars() {
  return (
    <div className="testimonial-stars" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const total = testimonials.length
  const dragStartX = useRef(0)
  const isPointerDown = useRef(false)
  const autoPauseUntil = useRef(0)

  useEffect(() => {
    const timer = setInterval(() => {
      if (Date.now() < autoPauseUntil.current) return
      setActive((current) => (current + 1) % total)
    }, 6000)
    return () => clearInterval(timer)
  }, [total])

  function pauseAutoAdvance() {
    autoPauseUntil.current = Date.now() + 8000
  }

  function goTo(index: number) {
    setActive(index)
    pauseAutoAdvance()
  }

  function goNext() {
    setActive((current) => (current + 1) % total)
    pauseAutoAdvance()
  }

  function goPrev() {
    setActive((current) => (current - 1 + total) % total)
    pauseAutoAdvance()
  }

  function getStackPosition(index: number) {
    const position = (index - active + total) % total
    return position > 3 ? -1 : position
  }

  function getDragOffsetForCard(position: number) {
    if (position === 0) return dragOffset
    if (position === 1) return dragOffset * 0.35
    return 0
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    isPointerDown.current = true
    dragStartX.current = event.clientX
    setIsDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!isPointerDown.current) return
    setDragOffset(event.clientX - dragStartX.current)
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (!isPointerDown.current) return

    const offset = dragOffset
    isPointerDown.current = false
    setIsDragging(false)
    setDragOffset(0)

    if (offset < -SWIPE_THRESHOLD) {
      goNext()
    } else if (offset > SWIPE_THRESHOLD) {
      goPrev()
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  function handlePointerCancel(event: PointerEvent<HTMLDivElement>) {
    isPointerDown.current = false
    setIsDragging(false)
    setDragOffset(0)

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <section id="testimonials" className="testimonials section-dark">
      <div className="container">
        <div className="testimonials-layout">
          <ScrollReveal className="testimonials-intro">
            <span className="section-label">Testimonials</span>
            <h2 className="testimonials-title">Why Devotees Trust Us</h2>
            <p className="testimonials-desc">
              Practitioners choose HinduFastTrack because it honors tradition with clarity —
              accurate dates, correct fast types, and reminders that support real observance.
            </p>
            <div className="testimonials-stat">
              <strong className="testimonials-stat-value">98%</strong>
              <div className="testimonials-stat-meta">
                <span>Positive Reviews</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="testimonials-slider-wrap" delay={120}>
            <div
              className={`testimonial-stack${isDragging ? ' is-dragging' : ''}`}
              aria-live="polite"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={handlePointerCancel}
            >
              {testimonials.map((item, index) => {
                const position = getStackPosition(index)
                if (position < 0) return null

                return (
                  <article
                    key={item.name}
                    className={`testimonial-card${position === 0 ? ' active' : ''}`}
                    style={
                      {
                        '--stack-index': position,
                        '--drag-offset': `${getDragOffsetForCard(position)}px`,
                      } as CSSProperties
                    }
                    aria-hidden={position !== 0}
                  >
                    <div className="testimonial-rating">
                      <span className="testimonial-rating-label">Rating</span>
                      <Stars />
                      <span className="testimonial-rating-value">5.0</span>
                    </div>
                    <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                    <div className="testimonial-author">
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="testimonial-dots">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  className={`testimonial-dot${index === active ? ' active' : ''}`}
                  onClick={() => goTo(index)}
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-current={index === active ? 'true' : undefined}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

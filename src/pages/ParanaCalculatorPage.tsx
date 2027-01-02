import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ScrollReveal from '../components/ScrollReveal'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import { paranaCalculatorSchema } from '../data/schema'
import {
  addDaysToIsoDate,
  CITIES,
  COMMON_TIMEZONES,
  computeParanaResult,
  ekadashis2027,
  formatDateShort,
  formatDurationMinutes,
  formatTimeInZone,
  paranaFaqs,
  type TraditionMode,
} from '../utils/paranaCalculator'
import './ParanaCalculatorPage.css'

const CUSTOM_CITY_ID = 'custom'

export default function ParanaCalculatorPage() {
  const [selectedEkadashiId, setSelectedEkadashiId] = useState(ekadashis2027[0]!.id)
  const [cityId, setCityId] = useState('delhi')
  const [customLat, setCustomLat] = useState('28.6139')
  const [customLon, setCustomLon] = useState('77.209')
  const [customTz, setCustomTz] = useState('Asia/Kolkata')
  const [tradition, setTradition] = useState<TraditionMode>('smarta')
  const [useTithiOverride, setUseTithiOverride] = useState(false)
  const [ekadashiEndDate, setEkadashiEndDate] = useState(ekadashis2027[0]!.date)
  const [ekadashiEndTime, setEkadashiEndTime] = useState('16:08')
  const [dwadashiEndDate, setDwadashiEndDate] = useState(addDaysToIsoDate(ekadashis2027[0]!.date, 1))
  const [dwadashiEndTime, setDwadashiEndTime] = useState('18:16')
  const [copied, setCopied] = useState(false)

  // On client mount, select the next upcoming 2027 Ekadashi and keep SSR deterministic.
  useEffect(() => {
    const now = new Date()
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
    const upcoming = ekadashis2027.find((e) => e.date >= todayIso)
    if (upcoming) {
      setSelectedEkadashiId(upcoming.id)
      setEkadashiEndDate(upcoming.date)
      setDwadashiEndDate(addDaysToIsoDate(upcoming.date, 1))
    }
    try {
      const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone
      if (browserTz && COMMON_TIMEZONES.includes(browserTz)) {
        setCustomTz(browserTz)
        const matchingCity = CITIES.find((c) => c.timeZone === browserTz)
        if (matchingCity) {
          setCityId(matchingCity.id)
        }
      }
    } catch {
      // Ignore environments without resolvedOptions timeZone
    }
  }, [])

  const selectedEkadashi = useMemo(
    () => ekadashis2027.find((e) => e.id === selectedEkadashiId) ?? ekadashis2027[0]!,
    [selectedEkadashiId],
  )

  const activeLocation = useMemo(() => {
    if (cityId === CUSTOM_CITY_ID) {
      const latNum = Number(customLat)
      const lonNum = Number(customLon)
      const validLat = Number.isFinite(latNum) && latNum >= -60 && latNum <= 60 ? latNum : 28.6139
      const validLon = Number.isFinite(lonNum) && lonNum >= -180 && lonNum <= 180 ? lonNum : 77.209
      return {
        label: `Custom (${validLat.toFixed(2)}°, ${validLon.toFixed(2)}°)`,
        lat: validLat,
        lon: validLon,
        timeZone: customTz,
        coordsValid:
          Number.isFinite(latNum) &&
          latNum >= -60 &&
          latNum <= 60 &&
          Number.isFinite(lonNum) &&
          lonNum >= -180 &&
          lonNum <= 180,
      }
    }
    const city = CITIES.find((c) => c.id === cityId) ?? CITIES[0]!
    return {
      label: `${city.name}, ${city.region}`,
      lat: city.lat,
      lon: city.lon,
      timeZone: city.timeZone,
      coordsValid: true,
    }
  }, [cityId, customLat, customLon, customTz])

  function handleEkadashiChange(newId: string) {
    setSelectedEkadashiId(newId)
    const found = ekadashis2027.find((e) => e.id === newId)
    if (found) {
      const base = tradition === 'vaishnava-shift' ? addDaysToIsoDate(found.date, 1) : found.date
      setEkadashiEndDate(base)
      setDwadashiEndDate(addDaysToIsoDate(base, 1))
    }
  }

  function handleTraditionChange(next: TraditionMode) {
    setTradition(next)
    const base =
      next === 'vaishnava-shift'
        ? addDaysToIsoDate(selectedEkadashi.date, 1)
        : selectedEkadashi.date
    setEkadashiEndDate(base)
    setDwadashiEndDate(addDaysToIsoDate(base, 1))
  }

  const calc = useMemo(
    () =>
      computeParanaResult({
        ekadashiDateIso: selectedEkadashi.date,
        tradition,
        lat: activeLocation.lat,
        lon: activeLocation.lon,
        timeZone: activeLocation.timeZone,
        useTithiOverride,
        ekadashiEndDate,
        ekadashiEndTime,
        dwadashiEndDate,
        dwadashiEndTime,
      }),
    [
      selectedEkadashi.date,
      tradition,
      activeLocation.lat,
      activeLocation.lon,
      activeLocation.timeZone,
      useTithiOverride,
      ekadashiEndDate,
      ekadashiEndTime,
      dwadashiEndDate,
      dwadashiEndTime,
    ],
  )

  const tz = activeLocation.timeZone
  const fastSunriseStr = formatTimeInZone(calc.fastSun.sunriseUtcMs, tz)
  const fastSunsetStr = formatTimeInZone(calc.fastSun.sunsetUtcMs, tz)
  const paranaSunriseStr = formatTimeInZone(calc.paranaSun.sunriseUtcMs, tz)
  const pratahkalEndStr = formatTimeInZone(calc.paranaSun.pratahkalEndUtcMs, tz)
  const daylightStr = formatDurationMinutes(calc.paranaSun.daylightMinutes)

  const effectiveWindowLabel =
    calc.tithiAdjusted.active &&
    calc.tithiAdjusted.valid &&
    calc.tithiAdjusted.windowStartUtcMs &&
    calc.tithiAdjusted.windowEndUtcMs
      ? `${formatTimeInZone(calc.tithiAdjusted.windowStartUtcMs, tz)} – ${formatTimeInZone(calc.tithiAdjusted.windowEndUtcMs, tz)}`
      : `${paranaSunriseStr} – ${pratahkalEndStr}`

  async function handleCopySchedule() {
    const lines = [
      `${selectedEkadashi.name} (${selectedEkadashi.paksha ?? 'Ekadashi'}) — ${activeLocation.label}`,
      `Timezone: ${tz}`,
      `Fast Day (${formatDateShort(calc.fastDateIso)}): Sunrise Sankalp ${fastSunriseStr} · Evening Sandhya ${fastSunsetStr}`,
      `Parana Day (${formatDateShort(calc.paranaDateIso)}): Local Sunrise ${paranaSunriseStr}`,
      `${calc.tithiAdjusted.active && calc.tithiAdjusted.valid ? 'Hari Vasara-Adjusted Parana Window' : 'Standard Pratahkal Parana Window'}: ${effectiveWindowLabel}`,
      'Note: Pratahkal equals the first 1/5th of local daytime. Confirm regional tithi end & Hari Vasara in the HinduFastTrack app.',
    ]
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <PageMeta
        title={pageMeta.paranaCalculator.title}
        description={pageMeta.paranaCalculator.description}
        path={pageMeta.paranaCalculator.path}
        jsonLd={paranaCalculatorSchema()}
      />
      <Header />
      <div className="parana-page">
        <section className="parana-hero">
          <div className="container">
            <ScrollReveal>
              <span className="section-label">Free 2027 Parana Time Calculator</span>
              <h1>
                Fast All of Ekadashi—And Undo It Over <em>One Wrong Minute</em>?
              </h1>
              <p className="parana-hero-desc">
                It feels heavy holding a dry throat at dawn, listening to the quiet street,
                watching sunlight hit the floor, and fearing one early sip left your sacred vow
                unaccepted. Static IST charts miss your horizon and never explain why Smarta and
                Vaishnava dates split. Here&apos;s the good news:{' '}
                <strong>one local sunrise changes everything.</strong> As you{' '}
                <em>check your city below</em>, you get your true astronomical sunrise,
                Pratahkal window, and optional Hari Vasara cutoff in seconds—so you{' '}
                <em>break your fast cleanly</em> and <em>trust every 2027 Ekadashi morning</em>.
              </p>
            </ScrollReveal>
          </div>
        </section>

        <section className="container parana-workspace">
          <div className="parana-grid">
            <div className="parana-panel">
              <h2>1. Choose Your Ekadashi &amp; Horizon</h2>

              <div className="parana-field">
                <label htmlFor="parana-ekadashi">2027 Ekadashi (Smarta IST baseline)</label>
                <select
                  id="parana-ekadashi"
                  value={selectedEkadashi.id}
                  onChange={(e) => handleEkadashiChange(e.target.value)}
                >
                  {ekadashis2027.map((item) => (
                    <option key={item.id} value={item.id}>
                      {formatDateShort(item.date)} — {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="parana-field">
                <label htmlFor="parana-city">City &amp; Timezone</label>
                <select
                  id="parana-city"
                  value={cityId}
                  onChange={(e) => setCityId(e.target.value)}
                >
                  {CITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}, {c.region} ({c.timeZone})
                    </option>
                  ))}
                  <option value={CUSTOM_CITY_ID}>Custom Coordinates &amp; Timezone...</option>
                </select>
              </div>

              {cityId === CUSTOM_CITY_ID && (
                <div className="parana-custom-coords">
                  <div className="parana-field-row">
                    <div className="parana-field">
                      <label htmlFor="parana-lat">Latitude (-60 to 60)</label>
                      <input
                        id="parana-lat"
                        type="number"
                        step="0.01"
                        min="-60"
                        max="60"
                        value={customLat}
                        onChange={(e) => setCustomLat(e.target.value)}
                      />
                    </div>
                    <div className="parana-field">
                      <label htmlFor="parana-lon">Longitude (-180 to 180)</label>
                      <input
                        id="parana-lon"
                        type="number"
                        step="0.01"
                        min="-180"
                        max="180"
                        value={customLon}
                        onChange={(e) => setCustomLon(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="parana-field">
                    <label htmlFor="parana-tz">Timezone (IANA)</label>
                    <select
                      id="parana-tz"
                      value={customTz}
                      onChange={(e) => setCustomTz(e.target.value)}
                    >
                      {COMMON_TIMEZONES.map((zone) => (
                        <option key={zone} value={zone}>
                          {zone}
                        </option>
                      ))}
                    </select>
                  </div>
                  {!activeLocation.coordsValid && (
                    <p className="parana-error" role="alert">
                      Enter latitude between -60 and 60 and longitude between -180 and 180.
                    </p>
                  )}
                </div>
              )}

              <div className="parana-field">
                <span className="parana-label">Observance Tradition</span>
                <div className="parana-tradition-toggle" role="group" aria-label="Observance Tradition">
                  <button
                    type="button"
                    className={`parana-tradition-btn${tradition === 'smarta' ? ' active' : ''}`}
                    onClick={() => handleTraditionChange('smarta')}
                  >
                    Smarta Baseline
                  </button>
                  <button
                    type="button"
                    className={`parana-tradition-btn${tradition === 'vaishnava-shift' ? ' active' : ''}`}
                    onClick={() => handleTraditionChange('vaishnava-shift')}
                  >
                    Vaishnava (+1 Day Check)
                  </button>
                </div>
                <p className="parana-hint">
                  Use <strong>+1 Day Check</strong> when your Vaishnava panchang observes Ekadashi
                  the following sunrise due to Dashami Viddha.
                </p>
              </div>

              <div className="parana-tithi-box">
                <label className="parana-checkbox-label" htmlFor="parana-tithi-toggle">
                  <input
                    id="parana-tithi-toggle"
                    type="checkbox"
                    checked={useTithiOverride}
                    onChange={(e) => setUseTithiOverride(e.target.checked)}
                  />
                  <span>Refine with Panchang Tithi End Times (Hari Vasara)</span>
                </label>

                {useTithiOverride && (
                  <div className="parana-tithi-inputs">
                    <p className="parana-hint">
                      Enter your local panchang&apos;s Ekadashi and Dwadashi end times to calculate
                      Hari Vasara (the first 25% of Dwadashi tithi).
                    </p>
                    <div className="parana-field-row">
                      <div className="parana-field">
                        <label htmlFor="ek-end-date">Ekadashi Ends (Date)</label>
                        <input
                          id="ek-end-date"
                          type="date"
                          value={ekadashiEndDate}
                          onChange={(e) => setEkadashiEndDate(e.target.value)}
                        />
                      </div>
                      <div className="parana-field">
                        <label htmlFor="ek-end-time">Ekadashi Ends (Time)</label>
                        <input
                          id="ek-end-time"
                          type="time"
                          value={ekadashiEndTime}
                          onChange={(e) => setEkadashiEndTime(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="parana-field-row">
                      <div className="parana-field">
                        <label htmlFor="dw-end-date">Dwadashi Ends (Date)</label>
                        <input
                          id="dw-end-date"
                          type="date"
                          value={dwadashiEndDate}
                          onChange={(e) => setDwadashiEndDate(e.target.value)}
                        />
                      </div>
                      <div className="parana-field">
                        <label htmlFor="dw-end-time">Dwadashi Ends (Time)</label>
                        <input
                          id="dw-end-time"
                          type="time"
                          value={dwadashiEndTime}
                          onChange={(e) => setDwadashiEndTime(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="parana-result-panel" aria-live="polite">
              <div className="parana-result-header">
                <div>
                  <span className="parana-result-kicker">
                    {selectedEkadashi.paksha ?? 'Ekadashi'} · {selectedEkadashi.fastType}
                  </span>
                  <h2>{selectedEkadashi.name}</h2>
                  <p className="parana-result-loc">
                    {activeLocation.label} · <span>{tz}</span>
                  </p>
                </div>
                <button
                  type="button"
                  className="parana-copy-btn"
                  onClick={handleCopySchedule}
                >
                  {copied ? 'Copied Schedule' : 'Copy Schedule'}
                </button>
              </div>

              <div className="parana-highlight-card">
                <span className="parana-highlight-label">
                  {calc.tithiAdjusted.active && calc.tithiAdjusted.valid && calc.tithiAdjusted.windowStartUtcMs
                    ? 'Hari Vasara–Adjusted Parana Window'
                    : 'Standard Pratahkal Parana Window'}
                </span>
                <strong className="parana-highlight-time">{effectiveWindowLabel}</strong>
                <span className="parana-highlight-date">
                  On Dwadashi morning · {formatDateShort(calc.paranaDateIso)}
                </span>
              </div>

              {calc.tithiAdjusted.active && calc.tithiAdjusted.error && (
                <p className="parana-error" role="alert">
                  {calc.tithiAdjusted.error}
                </p>
              )}

              {calc.tithiAdjusted.active && calc.tithiAdjusted.warning && (
                <p className="parana-warning">{calc.tithiAdjusted.warning}</p>
              )}

              <dl className="parana-timeline-stats">
                <div className="parana-stat-row">
                  <dt>Ekadashi Sankalp (Sunrise)</dt>
                  <dd>
                    {fastSunriseStr} · <span>{formatDateShort(calc.fastDateIso)}</span>
                  </dd>
                </div>
                <div className="parana-stat-row">
                  <dt>Ekadashi Sandhya (Sunset)</dt>
                  <dd>{fastSunsetStr}</dd>
                </div>
                <div className="parana-stat-row">
                  <dt>Dwadashi Sunrise (Earliest)</dt>
                  <dd>
                    {paranaSunriseStr} · <span>{formatDateShort(calc.paranaDateIso)}</span>
                  </dd>
                </div>
                <div className="parana-stat-row">
                  <dt>Dwadashi Dinamana (Daylight)</dt>
                  <dd>
                    {daylightStr} (Pratahkal = 1/5th)
                  </dd>
                </div>
                {calc.tithiAdjusted.active &&
                  calc.tithiAdjusted.valid &&
                  calc.tithiAdjusted.hariVasaraEndUtcMs && (
                    <div className="parana-stat-row">
                      <dt>Calculated Hari Vasara Ends</dt>
                      <dd>{formatTimeInZone(calc.tithiAdjusted.hariVasaraEndUtcMs, tz)}</dd>
                    </div>
                  )}
              </dl>

              <div className="parana-app-callout">
                <p>
                  Want automatic sunrise, sandhya, and city-level Hari Vasara push chimes before
                  every fast? When you{' '}
                  <a href="/#download">
                    <em>get the free HinduFastTrack app</em>
                  </a>{' '}
                  on iOS and Android, every 2027 parana window arrives on time—without opening a
                  spreadsheet.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="container parana-rules-section">
          <h2>How Parana Timing Works (And Why Two Dates Split)</h2>
          <div className="parana-rules-grid">
            <article className="parana-rule-card">
              <h3>1. Wait for Local Sunrise on Dwadashi</h3>
              <p>
                Parana happens on Dwadashi—the morning after Ekadashi—only after the sun crosses
                your local horizon. That is why a single IST time cannot serve New York, London,
                Mumbai, and Sydney equally.
              </p>
            </article>
            <article className="parana-rule-card">
              <h3>2. Wait Past Hari Vasara</h3>
              <p>
                Traditional texts advise completing <em>Hari Vasara</em>—the first one-quarter of
                Dwadashi tithi—before breaking the fast. Use the Hari Vasara toggle above whenever
                you have exact tithi end times from your panchang.
              </p>
            </article>
            <article className="parana-rule-card">
              <h3>3. Smarta vs. Vaishnava Sunrise Rules</h3>
              <p>
                When Ekadashi overlaps Arunodaya (about 96 minutes before sunrise), Smarta and
                Vaishnava calendars can land one day apart. Toggle{' '}
                <strong>Vaishnava (+1 Day Check)</strong> above to preview the next sunrise&apos;s
                parana window cleanly.
              </p>
            </article>
          </div>
        </section>

        <section className="container parana-faq-section">
          <h2>Parana Timing Questions Answered</h2>
          <div className="parana-faq-list">
            {paranaFaqs.map((item) => (
              <article key={item.q} className="parana-faq-card">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>

          <p className="parana-cta-line">
            Ready to <em>step away from clock anxiety</em> at dawn? Browse all 25 dates on our{' '}
            <Link to="/vrat-calendar">2027 Ekadashi &amp; Vrat Calendar</Link> or review{' '}
            <Link to="/fasting-guide">Nirjala &amp; Phalahar food rules</Link>.
          </p>

          <div className="parana-note">
            <p>
              <strong>Calculation &amp; Health Note:</strong> Local sunrise, sunset, and
              Pratahkal (first 1/5th of local daytime) are computed astronomically using NOAA solar
              equations for your chosen coordinates and timezone. Exact lunar tithi end times
              depend on your regional panchang or the HinduFastTrack mobile app. This tool is for
              devotional planning only and is <strong>not medical advice</strong>—talk to your
              doctor before fasting, especially if observing <em>nirjala</em> or managing a medical
              condition.
            </p>
          </div>

          <div className="parana-crosslinks">
            <Link to="/vrat-calendar">2027 Ekadashi &amp; Vrat Calendar →</Link>
            <Link to="/fasting-guide">Nirjala &amp; Phalahar Fasting Guide →</Link>
            <Link to="/blog/understanding-parana-when-to-break-your-fast">
              Understanding Parana &amp; Breaking Your Fast →
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}

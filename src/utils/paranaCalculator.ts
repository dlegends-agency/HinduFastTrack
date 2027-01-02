import { vratCalendar2027, type VratEntry } from '../data/vratCalendar2027'

export interface CityPreset {
  id: string
  name: string
  region: string
  lat: number
  lon: number
  timeZone: string
}

export const CITIES: CityPreset[] = [
  { id: 'delhi', name: 'New Delhi', region: 'India', lat: 28.6139, lon: 77.209, timeZone: 'Asia/Kolkata' },
  { id: 'mumbai', name: 'Mumbai', region: 'India', lat: 19.076, lon: 72.8777, timeZone: 'Asia/Kolkata' },
  { id: 'bengaluru', name: 'Bengaluru', region: 'India', lat: 12.9716, lon: 77.5946, timeZone: 'Asia/Kolkata' },
  { id: 'varanasi', name: 'Varanasi', region: 'India', lat: 25.3176, lon: 82.9739, timeZone: 'Asia/Kolkata' },
  { id: 'kolkata', name: 'Kolkata', region: 'India', lat: 22.5726, lon: 88.3639, timeZone: 'Asia/Kolkata' },
  { id: 'chennai', name: 'Chennai', region: 'India', lat: 13.0827, lon: 80.2707, timeZone: 'Asia/Kolkata' },
  { id: 'hyderabad', name: 'Hyderabad', region: 'India', lat: 17.385, lon: 78.4867, timeZone: 'Asia/Kolkata' },
  { id: 'ahmedabad', name: 'Ahmedabad', region: 'India', lat: 23.0225, lon: 72.5714, timeZone: 'Asia/Kolkata' },
  { id: 'pune', name: 'Pune', region: 'India', lat: 18.5204, lon: 73.8567, timeZone: 'Asia/Kolkata' },
  { id: 'jaipur', name: 'Jaipur', region: 'India', lat: 26.9124, lon: 75.7873, timeZone: 'Asia/Kolkata' },
  { id: 'nyc', name: 'New York', region: 'USA', lat: 40.7128, lon: -74.006, timeZone: 'America/New_York' },
  { id: 'chicago', name: 'Chicago', region: 'USA', lat: 41.8781, lon: -87.6298, timeZone: 'America/Chicago' },
  { id: 'dallas', name: 'Dallas', region: 'USA', lat: 32.7767, lon: -96.797, timeZone: 'America/Chicago' },
  { id: 'sanjose', name: 'San Jose', region: 'USA', lat: 37.3382, lon: -121.8863, timeZone: 'America/Los_Angeles' },
  { id: 'toronto', name: 'Toronto', region: 'Canada', lat: 43.6532, lon: -79.3832, timeZone: 'America/Toronto' },
  { id: 'london', name: 'London', region: 'UK', lat: 51.5074, lon: -0.1278, timeZone: 'Europe/London' },
  { id: 'dubai', name: 'Dubai', region: 'UAE', lat: 25.2048, lon: 55.2708, timeZone: 'Asia/Dubai' },
  { id: 'singapore', name: 'Singapore', region: 'Singapore', lat: 1.3521, lon: 103.8198, timeZone: 'Asia/Singapore' },
  { id: 'sydney', name: 'Sydney', region: 'Australia', lat: -33.8688, lon: 151.2093, timeZone: 'Australia/Sydney' },
  { id: 'auckland', name: 'Auckland', region: 'New Zealand', lat: -36.8485, lon: 174.7633, timeZone: 'Pacific/Auckland' },
]

export const COMMON_TIMEZONES = [
  'Asia/Kolkata',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Toronto',
  'Europe/London',
  'Europe/Berlin',
  'Asia/Dubai',
  'Asia/Singapore',
  'Australia/Sydney',
  'Pacific/Auckland',
]

export const ekadashis2027: VratEntry[] = vratCalendar2027.filter((entry) =>
  entry.id.includes('-ek'),
)

export type TraditionMode = 'smarta' | 'vaishnava-shift'

export interface SunEventResult {
  sunriseUtcMs: number | null
  sunsetUtcMs: number | null
  daylightMinutes: number | null
  pratahkalEndUtcMs: number | null
}

const DEG_TO_RAD = Math.PI / 180
const RAD_TO_DEG = 180 / Math.PI

function julianDayFromUtcMs(utcMs: number): number {
  return utcMs / 86400000 + 2440587.5
}

function solarEventUtcMinutes(jdMidnight: number, lat: number, lon: number, isSunrise: boolean): number | null {
  // NOAA solar equations at 90.833 deg zenith (includes atmospheric refraction & solar radius)
  const calcForFraction = (approxDayFraction: number): number | null => {
    const t = (jdMidnight + approxDayFraction - 2451545.0) / 36525.0
    const geomMeanLongSun = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360
    const geomMeanAnonSun = 357.52911 + t * (35999.05029 - 0.0001537 * t)
    const eccentEarthOrbit = 0.016708634 - t * (0.000042037 + 0.0000001267 * t)

    const sunEqOfCenter =
      Math.sin(geomMeanAnonSun * DEG_TO_RAD) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
      Math.sin(2 * geomMeanAnonSun * DEG_TO_RAD) * (0.019993 - 0.000101 * t) +
      Math.sin(3 * geomMeanAnonSun * DEG_TO_RAD) * 0.000289

    const sunTrueLong = geomMeanLongSun + sunEqOfCenter
    const sunAppLong =
      sunTrueLong - 0.00569 - 0.00478 * Math.sin((125.04 - 1934.136 * t) * DEG_TO_RAD)

    const meanObliqEcliptic =
      23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60
    const obliqCorr =
      meanObliqEcliptic + 0.00256 * Math.cos((125.04 - 1934.136 * t) * DEG_TO_RAD)

    const sunDeclinRad = Math.asin(
      Math.sin(obliqCorr * DEG_TO_RAD) * Math.sin(sunAppLong * DEG_TO_RAD),
    )

    const y = Math.tan((obliqCorr / 2) * DEG_TO_RAD) ** 2
    const eqOfTime =
      4 *
      RAD_TO_DEG *
      (y * Math.sin(2 * geomMeanLongSun * DEG_TO_RAD) -
        2 * eccentEarthOrbit * Math.sin(geomMeanAnonSun * DEG_TO_RAD) +
        4 *
          eccentEarthOrbit *
          y *
          Math.sin(geomMeanAnonSun * DEG_TO_RAD) *
          Math.cos(2 * geomMeanLongSun * DEG_TO_RAD) -
        0.5 * y * y * Math.sin(4 * geomMeanLongSun * DEG_TO_RAD) -
        1.25 * eccentEarthOrbit * eccentEarthOrbit * Math.sin(2 * geomMeanAnonSun * DEG_TO_RAD))

    const latRad = lat * DEG_TO_RAD
    const cosHa =
      Math.cos(90.833 * DEG_TO_RAD) / (Math.cos(latRad) * Math.cos(sunDeclinRad)) -
      Math.tan(latRad) * Math.tan(sunDeclinRad)

    if (cosHa < -1 || cosHa > 1) return null

    const haDeg = Math.acos(cosHa) * RAD_TO_DEG
    return isSunrise
      ? 720 - 4 * (lon + haDeg) - eqOfTime
      : 720 - 4 * (lon - haDeg) - eqOfTime
  }

  // First pass at local solar noon estimate, second pass refined at estimated event
  const firstGuess = (isSunrise ? 6 : 18) / 24 - lon / 360
  const mins1 = calcForFraction(firstGuess)
  if (mins1 === null) return null
  return calcForFraction(mins1 / 1440)
}

export function addDaysToIsoDate(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number)
  const dt = new Date(Date.UTC(y!, m! - 1, d! + days))
  return dt.toISOString().slice(0, 10)
}

function getLocalIsoDateInZone(utcMs: number, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(utcMs))
  const map: Record<string, string> = {}
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = p.value
  }
  return `${map.year}-${map.month}-${map.day}`
}

/**
 * Compute sunrise, sunset, Dinamana (daylight length), and Pratahkal (first 1/5th of daylight)
 * for a local calendar date in `timeZone` at `(lat, lon)`.
 */
export function calculateSunTimes(
  isoDate: string,
  lat: number,
  lon: number,
  timeZone: string,
): SunEventResult {
  const [y, m, d] = isoDate.split('-').map(Number)

  for (const dayShift of [0, -1, 1]) {
    const utcDayMidnight = Date.UTC(y!, m! - 1, d! + dayShift, 0, 0, 0)
    const jd = julianDayFromUtcMs(utcDayMidnight)
    const sunriseMins = solarEventUtcMinutes(jd, lat, lon, true)
    const sunsetMins = solarEventUtcMinutes(jd, lat, lon, false)

    if (sunriseMins === null || sunsetMins === null) {
      return { sunriseUtcMs: null, sunsetUtcMs: null, daylightMinutes: null, pratahkalEndUtcMs: null }
    }

    const sunriseUtcMs = utcDayMidnight + sunriseMins * 60000
    const sunsetUtcMs = utcDayMidnight + sunsetMins * 60000

    if (getLocalIsoDateInZone(sunriseUtcMs, timeZone) === isoDate) {
      const daylightMinutes = Math.round((sunsetUtcMs - sunriseUtcMs) / 60000)
      // Vedic Pratahkal = first 3 Muhurtas = 1/5th of Dinamana (daylight duration)
      const pratahkalEndUtcMs = sunriseUtcMs + (sunsetUtcMs - sunriseUtcMs) / 5

      return {
        sunriseUtcMs,
        sunsetUtcMs,
        daylightMinutes,
        pratahkalEndUtcMs,
      }
    }
  }

  return { sunriseUtcMs: null, sunsetUtcMs: null, daylightMinutes: null, pratahkalEndUtcMs: null }
}

export function getTimeZoneOffsetMinutes(utcMs: number, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
  const parts = dtf.formatToParts(new Date(utcMs))
  const map: Record<string, number> = {}
  for (const p of parts) {
    if (p.type !== 'literal') {
      map[p.type] = Number(p.value)
    }
  }
  const hour = map.hour === 24 ? 0 : map.hour!
  const asUtc = Date.UTC(map.year!, map.month! - 1, map.day!, hour, map.minute!, map.second!)
  return Math.round((asUtc - utcMs) / 60000)
}

export function parseLocalDateTimeInZone(
  isoDate: string,
  hhmm: string,
  timeZone: string,
): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate) || !/^\d{2}:\d{2}$/.test(hhmm)) {
    return null
  }
  const [y, m, d] = isoDate.split('-').map(Number)
  const [hh, mm] = hhmm.split(':').map(Number)
  const wallUtc = Date.UTC(y!, m! - 1, d!, hh!, mm!, 0)
  // Two-pass offset refinement handles DST transitions cleanly
  const off1 = getTimeZoneOffsetMinutes(wallUtc, timeZone)
  const guess1 = wallUtc - off1 * 60000
  const off2 = getTimeZoneOffsetMinutes(guess1, timeZone)
  return wallUtc - off2 * 60000
}

export function formatTimeInZone(utcMs: number | null, timeZone: string): string {
  if (utcMs === null) return 'N/A'
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(utcMs))
}

export function formatDateShort(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number)
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(Date.UTC(y!, m! - 1, d!)))
}

export function formatDurationMinutes(minutes: number | null): string {
  if (minutes === null || minutes <= 0) return 'N/A'
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h}h ${m}m`
}

export interface ParanaCalculation {
  fastDateIso: string
  paranaDateIso: string
  fastSun: SunEventResult
  paranaSun: SunEventResult
  tithiAdjusted: {
    active: boolean
    valid: boolean
    error?: string
    hariVasaraEndUtcMs?: number
    windowStartUtcMs?: number
    windowEndUtcMs?: number
    warning?: string
  }
}

export function computeParanaResult(opts: {
  ekadashiDateIso: string
  tradition: TraditionMode
  lat: number
  lon: number
  timeZone: string
  useTithiOverride: boolean
  ekadashiEndDate: string
  ekadashiEndTime: string
  dwadashiEndDate: string
  dwadashiEndTime: string
}): ParanaCalculation {
  const fastDateIso =
    opts.tradition === 'vaishnava-shift'
      ? addDaysToIsoDate(opts.ekadashiDateIso, 1)
      : opts.ekadashiDateIso
  const paranaDateIso = addDaysToIsoDate(fastDateIso, 1)

  const fastSun = calculateSunTimes(fastDateIso, opts.lat, opts.lon, opts.timeZone)
  const paranaSun = calculateSunTimes(paranaDateIso, opts.lat, opts.lon, opts.timeZone)

  if (!opts.useTithiOverride) {
    return {
      fastDateIso,
      paranaDateIso,
      fastSun,
      paranaSun,
      tithiAdjusted: { active: false, valid: false },
    }
  }

  const ekEnd = parseLocalDateTimeInZone(opts.ekadashiEndDate, opts.ekadashiEndTime, opts.timeZone)
  const dwEnd = parseLocalDateTimeInZone(opts.dwadashiEndDate, opts.dwadashiEndTime, opts.timeZone)

  if (ekEnd === null || dwEnd === null) {
    return {
      fastDateIso,
      paranaDateIso,
      fastSun,
      paranaSun,
      tithiAdjusted: {
        active: true,
        valid: false,
        error: 'Enter valid Ekadashi and Dwadashi tithi end dates and times.',
      },
    }
  }

  if (dwEnd <= ekEnd) {
    return {
      fastDateIso,
      paranaDateIso,
      fastSun,
      paranaSun,
      tithiAdjusted: {
        active: true,
        valid: false,
        error: 'Dwadashi tithi end must be after Ekadashi tithi end.',
      },
    }
  }

  const dwDuration = dwEnd - ekEnd
  const hariVasaraEndUtcMs = ekEnd + dwDuration * 0.25

  if (paranaSun.sunriseUtcMs === null || paranaSun.pratahkalEndUtcMs === null) {
    return {
      fastDateIso,
      paranaDateIso,
      fastSun,
      paranaSun,
      tithiAdjusted: {
        active: true,
        valid: false,
        error: 'Local sunrise could not be computed for these coordinates on this date.',
      },
    }
  }

  if (dwEnd <= paranaSun.sunriseUtcMs) {
    return {
      fastDateIso,
      paranaDateIso,
      fastSun,
      paranaSun,
      tithiAdjusted: {
        active: true,
        valid: true,
        hariVasaraEndUtcMs,
        warning:
          'Dwadashi ends before Dwadashi sunrise in this timezone. In this edge case, check your regional panchang or the HinduFastTrack app for Gauna/Atirikta parana guidance.',
      },
    }
  }

  const windowStartUtcMs = Math.max(paranaSun.sunriseUtcMs, hariVasaraEndUtcMs)
  if (windowStartUtcMs >= dwEnd) {
    return {
      fastDateIso,
      paranaDateIso,
      fastSun,
      paranaSun,
      tithiAdjusted: {
        active: true,
        valid: true,
        hariVasaraEndUtcMs,
        warning:
          'Hari Vasara extends past the entered Dwadashi end time. Double-check the entered tithi times against your panchang.',
      },
    }
  }

  // Standard rule: break fast within Pratahkal if possible; if Hari Vasara ends after Pratahkal, break before Dwadashi ends (Madhyahna is normally avoided unless Dwadashi is short).
  const preferredEnd = Math.min(dwEnd, paranaSun.pratahkalEndUtcMs)
  const windowEndUtcMs = preferredEnd > windowStartUtcMs ? preferredEnd : dwEnd

  let warning: string | undefined
  if (hariVasaraEndUtcMs > paranaSun.sunriseUtcMs) {
    warning =
      'Hari Vasara ends after Dwadashi sunrise, so parana waits until Hari Vasara completes.'
  } else if (dwEnd < paranaSun.pratahkalEndUtcMs) {
    warning =
      'Dwadashi ends inside Pratahkal—complete parana before the Dwadashi cutoff shown below.'
  }

  return {
    fastDateIso,
    paranaDateIso,
    fastSun,
    paranaSun,
    tithiAdjusted: {
      active: true,
      valid: true,
      hariVasaraEndUtcMs,
      windowStartUtcMs,
      windowEndUtcMs,
      warning,
    },
  }
}

export const paranaFaqs: Array<{ q: string; a: string }> = [
  {
    q: 'Why does an Ekadashi parana calculator need my city instead of a single time chart?',
    a: 'Parana starts after local sunrise on Dwadashi, not on a single universal clock. Because sunrise shifts by longitude and season, a printed IST chart can lag or lead your actual horizon by hours. When you pick your city above, the calculator computes astronomical sunrise and Pratahkal (first fifth of daytime) for your exact timezone.',
  },
  {
    q: 'What are the traditional rules for when to break an Ekadashi fast?',
    a: 'Traditional parana follows three rules on Dwadashi, the morning after Ekadashi: wait until after local sunrise, wait until Hari Vasara (the first quarter of Dwadashi tithi) finishes, and break the fast before Dwadashi tithi ends—ideally during Pratahkal (the first three Muhurtas after sunrise).',
  },
  {
    q: 'What if I only know the Ekadashi date and not the exact tithi end times?',
    a: 'You still get your exact local sunrise sankalp, evening sandhya sunset, Dwadashi sunrise, and the standard Pratahkal parana window. If you have Ekadashi and Dwadashi tithi end times from a panchang or the HinduFastTrack app, open the optional Hari Vasara adjustment to narrow the window down to the minute.',
  },
  {
    q: 'Why do Smarta and Vaishnava Ekadashi dates sometimes differ by a day?',
    a: 'Smarta and Vaishnava traditions apply different sunrise (Arunodaya / Dashami Viddha) rules when the Ekadashi tithi spans two mornings. HinduFastTrack lists the verified 2027 Smarta IST baseline on the web and lets you preview a +1 day Vaishnava shift here—while the free mobile app computes city-level tithi and Hari Vasara alerts automatically.',
  },
]

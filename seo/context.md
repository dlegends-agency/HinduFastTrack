# HinduFastTrack — SEO Context

## 1. Product Overview

- **Product Name:** HinduFastTrack (also referenced as **Hindu Fast** / **Hindu Fasting Tracker**)
- **Live URL:** https://hindufast.com (`www.hindufast.com` currently returns HTTP `522`)
- **Repository:** `dlegends-agency/HinduFastTrack`
- **Tech Stack & Hosting:** Vite 8 + React 19 + TypeScript + `react-router-dom` v7, deployed on Vercel
- **Contact Email:** `team@digitallegendsagency.com` (`src/data/site.ts`)
  - *Note:* `AppDataDisclosure.tsx` and `ReportAuditPage.tsx` still reference the old, dead `support@hindufasttrack.com` — fixing in this PR.
- **Summary:** HinduFastTrack is a mobile application (iOS and Android) with a web marketing presence at `https://hindufast.com` designed to help devotees plan, observe, and track Hindu *vrats* (fasts) with lunar calendars, fast-type food guidance, sunrise-to-parana timelines, location-aware *parana muhurat* calculations, smart reminders, streak tracking, and Gemini-powered AI fasting insights.

---

## 2. Buyer Persona & Pain Points

*(Grounded strictly in the product's verified feature set; no unverified demographic or market stats assumed.)*

- **Primary Persona:** Practicing Hindu devotees—including diaspora users in US/non-IST timezones who need location-aware lunar and sunrise timing—observing recurring lunar *vrats* (Ekadashi, Pradosh, Sankashti Chaturthi) and major festival *vrats* (Navratri, Karva Chauth, Shivratri, Janmashtami) on iOS or Android.
- **Core Pain Points:**
  1. **Lunar Calendar Complexity:** Tracking shifting *tithi* dates across Krishna and Shukla paksha, monthly *vrats*, and festival *vrats* without timezone off-by-one errors or conflicting dates.
  2. **Dietary Rule Uncertainty:** Knowing which foods are permitted vs. avoided across fasting levels (*Nirjala*, *Phalahar*, *Partial/Ekabhukt*, and *Navratri Fast*).
  3. **Timing Accuracy (*Sankalp*, *Sandhya*, *Parana*):** Calculating the valid *parana muhurat* window based on local sunrise and *tithi* end time, and remembering morning *sankalp* and evening *sandhya* checkpoints.
  4. **Consistency & Accountability:** Keeping a record of *vrat* streaks, monthly observances, and fasting history without slipping back into autopilot.
  5. **On-Demand Guidance:** Accessing practical fasting insights and tips while planning or observing a fast.

---

## 3. Core Features (with Source File Citations)

| Feature | Details | Source Citation(s) |
| --- | --- | --- |
| **Vrat Calendar** | Covers Ekadashi (Krishna & Shukla paksha), Pradosh, Sankashti Chaturthi, Navratri, Karva Chauth, Shivratri, Janmashtami, and festival *vrats*. | `src/components/AppFeatures.tsx`, `src/data/faqs.ts` |
| **Fast Type Guide** | Permitted and avoided food guidance for *Nirjala*, *Phalahar*, *Partial/Ekabhukt*, and *Navratri Fast*. | `src/components/AppFeatures.tsx`, `src/data/faqs.ts` |
| **Smart Reminders** | Notifications for *sankalp* at sunrise, *sandhya* in the evening, and *parana muhurat*. | `src/components/AppFeatures.tsx`, `src/data/faqs.ts` |
| **Vrat Day Timeline** | Full-day observance timeline from sunrise *sankalp* through *parana*. | `src/components/AppFeatures.tsx`, `src/data/faqs.ts` |
| **Parana Calculator** | Location-aware *muhurat* window calculated from local sunrise and *tithi* end time. | `src/components/AppFeatures.tsx`, `src/data/faqs.ts` |
| **Consistency Tracker** | Tracks *vrat* streaks, monthly observances, and fasting history. | `src/components/AppFeatures.tsx`, `src/data/faqs.ts` |
| **AI Fasting Insights & Tips** | Google Gemini 2.5 Flash powers AI fasting insights and AI tips inside the mobile app's fasting calculator. | `src/components/AppDataDisclosure.tsx` |

---

## 4. Pricing & Conversion Goal

- **Pricing Model:**
  - **Free Download** on iOS and Android (`src/data/faqs.ts`, `src/data/schema.ts`).
  - **Optional In-App Subscriptions** processed via Apple, Google, and RevenueCat (`src/components/AppDataDisclosure.tsx`). *(Exact subscription tier prices are not stored in this website repo.)*
- **Primary Conversion Goal:**
  - Convert organic and AI-search traffic on `https://hindufast.com` into free iOS and Android app installs.
- **Current Conversion Blocker:**
  - `src/components/StoreBadges.tsx` uses `href="#download"` placeholders—no live Apple App Store or Google Play Store URLs are wired yet.

---

## 5. Unverified Claims & Blockers (Flagged for Cy / Vincent)

### Unverified Marketing Claims (Do Not Repeat in New SEO Copy Until Verified)
- **`src/components/WhyUs.tsx`:** Claims `"2K+ devotees observing"` and `"4.9 app rating"` with no backing source in the repo, while store download badges are still `#download` placeholders.
- **`src/components/Testimonials.tsx`:** Displays 4 named testimonials (`Ananya R.`, `Rajesh M.`, `Priya S.`, `Deepak K.`) while live App Store / Google Play URLs are still unlinked placeholders.

### Technical, Data & Compliance Blockers
- **`src/data/vratCalendar2026.ts` (Data & Timezone Bugs):** Outdated 2026 sample calendar with incorrect dates (e.g., Varuthini Ekadashi `2026-04-28` with `month: 4` = May; Hartalika Teej `2026-04-04`; Karva Chauth `2026-08-27`) and a US-timezone off-by-one bug (`new Date(vrat.date).getDate()`). *(Replacing with verified 2027 calendar + safe date parser in this setup run.)*
- **`src/components/StoreBadges.tsx`:** App Store and Google Play buttons link to `#download` placeholders instead of live store listings.
- **`www.hindufast.com`:** Returns HTTP `522` (needs Cloudflare redirect rule to `https://hindufast.com`).
- **Analytics & Search Console:** No GA4 / Cloudflare Web Analytics installed (`ReportAuditPage.tsx`); no Search Console access in this environment.

---

## 6. Competitors (Checked Live Search — 2026-12-30)

| Competitor | URL / Platform | Key Angle / Gap |
| --- | --- | --- |
| **Hindu AI** | https://hinduai.app | Free city-based parana times + paid plans; lacks integrated vrat streak tracker |
| **Vrat Calendar / VRAT** | https://vrat-app.com | 480+ vrats across Hindu/Jain/Sikh; cluttered UI, no Ekadashi streak focus |
| **iVratGuru** | https://www.ivratguru.com | AI food checker + meditation + panchang; feature-heavy vs. clean parana/reminder flow |
| **Drik Panchang** | https://www.drikpanchang.com | Authoritative panchang reference; web-heavy, no dedicated fasting streak/tracker |
| **JyotishDrishti** | https://jyotishdrishti.com/en/fasting-calendar | Large programmatic almanac (42k+ URLs); no mobile app habit/streak workflow |
| **Ishvaram** | https://ishvaram.com/vrat-calendar | Multi-language vrat calendar + AI astrologer; thin on fasting-specific guidance |
| **Niyam: The Vrat Companion** | https://apps.apple.com/us/app/niyam-the-vrat-companion/id6826754896 | City-specific timings for 23+ vrats, no ads/account; lacks streak tracking |
| **Ekadashi Alarm** | https://apps.apple.com/us/app/ekadashi-alarm/id6777604021 | 1-3 day alerts + parana times; basic alerts only |
| **Ekadashi Vrats For Vaishnava** | https://apps.apple.com/us/app/ekadashi-vrats-for-vaishnava/id1406243705 | Vaishnava Ekadashi calendar/katha; single-sampradaya scope |

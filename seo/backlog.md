# HinduFastTrack SEO & Conversion Backlog (`seo/backlog.md`)

**Audit Date:** 2026-12-30  
**Data Caveat:** `monthly_volume`, `difficulty`, and `current_position` are `unverified` (no Search Console or Ahrefs connected yet).  
**Ordering Criterion:** Expected **app installs/conversions per hour of work** (unlocking broken install paths and indexability first, then verified 2027 dates, trust/legal fixes, and high-intent gap tools).

---

### 1. [BLOCKED ON OWNER] Wire Live App Store / Google Play URLs & Audit Unverified Social Proof
- **Query:** `hindu fasting tracker app` (all sitewide install CTAs)
- **Target URL:** `https://hindufast.com/` (`StoreBadges.tsx`, `WhyUs.tsx`, `Testimonials.tsx`)
- **Owner:** Cy / Vincent (requires real App Store & Google Play URLs and review verification)
- **Exact Fix:**
  1. Replace `href="#download"` placeholders in `src/components/StoreBadges.tsx` with live Apple App Store and Google Play Store URLs.
  2. Verify or replace `"2K+ devotees observing"` and `"4.9 app rating"` in `src/components/WhyUs.tsx` with sourced metrics (or factual product claims).
  3. Confirm whether the 4 quotes in `src/components/Testimonials.tsx` are real user reviews; remove or replace any placeholders.

### 2. [BLOCKED ON INFRA] Fix `www.hindufast.com` HTTP 522 with 301 Redirect
- **Query:** `hindufasttrack` / `www.hindufast.com` lookups
- **Target URL:** `https://www.hindufast.com/*` -> `https://hindufast.com/$1`
- **Owner:** Cy (Cloudflare DNS / Redirect Rule)
- **Exact Fix:**
  1. Fix `www` DNS / origin routing in Cloudflare so `https://www.hindufast.com/` stops returning HTTP `522`.
  2. Add a permanent `301` Cloudflare Redirect Rule from `www.hindufast.com/*` to `https://hindufast.com/$1`.

### 3. [SHIPPING 2026-12-30] Pre-Render All SPA Routes, Per-Route Meta/Canonical/JSON-LD, Real 404s, `/report-audit` Noindex & `/llms.txt`
- **Query:** All 13 live routes (`hindu fasting tracker app`, `ekadashi vrat calendar 2027`, `hindu fasting rules nirjala phalahar`, all 6 `/blog/*` guides)
- **Target URL:** `https://hindufast.com/*`
- **Exact Fix:**
  1. Add Vite SSR build-time prerendering (`src/entry-server.tsx`, `src/data/routeHead.ts`, `scripts/prerender.mjs`) and `vercel.json` `cleanUrls: true` so every route serves full semantic HTML, unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, OG/Twitter tags, and JSON-LD in initial server HTML.
  2. Add `NotFoundPage.tsx` (`dist/404.html`) so unknown URLs return real HTTP `404` instead of soft-404 `200`.
  3. Ensure `/report-audit` outputs `<meta name="robots" content="noindex, nofollow" />` in server HTML.
  4. Publish `public/llms.txt` for AI search crawlers.

### 4. [SHIPPING 2026-12-30] Upgrade `/vrat-calendar` to Verified 2027 Ekadashi & Vrat Calendar + Fix Timezone Bug
- **Query:** `ekadashi vrat calendar 2027`
- **Target URL:** `https://hindufast.com/vrat-calendar`
- **Exact Fix:**
  1. Replace the stale/inaccurate 2026 sample calendar (`vratCalendar2026.ts`) with verified full-year **2027** dates covering all 25 Ekadashis and major Hindu fasting festivals (`vratCalendar2027.ts`).
  2. Fix the US-timezone off-by-one bug caused by `new Date(vrat.date).getDate()`.
  3. Add IST / local sunrise panchang note, BTB-voice intro copy, and internal links to `/fasting-guide` and `/blog/understanding-parana-when-to-break-your-fast`.

### 5. [SHIPPING 2026-12-30] BTB Copy Upgrade, Blog Internal Links, Dead Email Fix & Medical Disclaimer
- **Query:** `hindu fasting tracker app`, `hindu fasting rules nirjala phalahar`, all 6 `/blog/*` guides
- **Target URL:** `https://hindufast.com/`, `https://hindufast.com/fasting-guide`, `https://hindufast.com/blog/*`, `https://hindufast.com/privacy-policy`
- **Exact Fix:**
  1. Rewrite meta titles/descriptions (`pageMeta.ts`) and key Hero / DownloadCTA / FastingGuide / VratCalendar copy in Better Than Benson voice (pain ladder, Voss label, Chase Hughes need/decision style, BANG beat, VAKOG cues, mandatory embedded commands).
  2. Add `"not medical advice; talk to your doctor before fasting"` disclaimer on `/fasting-guide` (`legal-launch-gate #21`).
  3. Fix dead `support@hindufasttrack.com` in `AppDataDisclosure.tsx` and `ReportAuditPage.tsx` -> `team@digitallegendsagency.com`.
  4. Add contextual internal links on every blog post (`BlogPostPage.tsx`) pointing to `/vrat-calendar`, `/fasting-guide`, and related guides.

### 6. [SHIPPING 2027-01-01] Build Interactive Parana Time Calculator Web Tool
- **Query:** `parana time calculator`
- **Target URL:** `https://hindufast.com/tools/parana-calculator`
- **Exact Fix:** Build a free client-side calculator where devotees pick their city/timezone and tradition (Smarta/Vaishnava) to estimate sunrise, Hari Vasara, and Parana window, with `WebApplication` + `FAQPage` JSON-LD and BTB app-reminder CTA.

### 7. Publish Smarta vs. Vaishnava Ekadashi & Ekadashi Food List Guides
- **Query:** `smarta vs vaishnava ekadashi`, `ekadashi food list phalahar`
- **Target URL:** `https://hindufast.com/guides/smarta-vs-vaishnava-ekadashi`, `https://hindufast.com/guides/ekadashi-food-list`
- **Exact Fix:** Explain Dashami Viddha / Arunodaya rules and provide a scannable Phalahar vs. prohibited-food reference with internal links to `/vrat-calendar` and `/fasting-guide`.

### 8. Launch Transactional App Landing Pages (`ekadashi fasting app` & `vrat reminder app`)
- **Query:** `ekadashi fasting app`, `vrat reminder app`
- **Target URL:** `https://hindufast.com/ekadashi-fasting-app`, `https://hindufast.com/vrat-reminder-app`
- **Exact Fix:** Bottom-of-funnel pages in BTB voice with `SoftwareApplication` JSON-LD, verified screenshots, and live store badges (once item #1 is unblocked).

### 9. Publish Competitor Comparison Pages (`drik panchang alternative app`, `niyam ivratguru alternative`)
- **Query:** `drik panchang alternative app`, `niyam ivratguru alternative`
- **Target URL:** `https://hindufast.com/compare/drik-panchang-alternative`, `https://hindufast.com/compare/niyam-alternative`
- **Exact Fix:** Fair, sourced, dated comparison tables highlighting HinduFastTrack's focused vrat tracker, reminders, and streak flow vs. dense web panchangs and competing apps.

### 10. Publish 2027 Major Vrat Cluster (Chronological Order)
- **Query:** `mahashivratri 2027 fasting guide`, `pradosh vrat dates 2027`, `sankashti chaturthi 2027 dates`, `nirjala ekadashi 2027 date and rules`, `karva chauth 2027 fasting guide`
- **Target URL:** `https://hindufast.com/vrat/mahashivratri-2027`, `/vrat/pradosh-vrat-2027`, `/vrat/sankashti-chaturthi-2027`, `/ekadashi/nirjala-ekadashi-2027`, `/vrat/karva-chauth-2027`
- **Exact Fix:** Seasonal, prerendered 2027 guides starting with Q1 (Maha Shivratri Mar 6, 2027 + monthly Pradosh/Sankashti) and Q2 (Nirjala Ekadashi Jun 14, 2027), each cross-linked to `/vrat-calendar` and `/fasting-guide`.

### 11. Install Analytics (With Consent Gate If Non-Essential) & Verify Search Console
- **Query:** Sitewide measurement
- **Owner:** Cy
- **Exact Fix:** Connect Google Search Console for `https://hindufast.com`, submit `/sitemap.xml`, and decide on privacy-friendly analytics (e.g., Cloudflare Web Analytics or GA4 behind consent gate).

### 12. Untrack `dist/` Build Artefact & Clean Up `oxlint` Configuration
- **Query:** Engineering hygiene
- **Owner:** Cy
- **Exact Fix:** Remove `dist/` from git tracking (as noted in `.gitignore`) so `oxlint` stops warning on minified `dist/assets/*.js` and PR diffs stay clean.

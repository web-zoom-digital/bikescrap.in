# BikeScrap (`bikescrap.com`) — SEO, AEO, GEO Audit & Keyword Architecture

## 1. Phase 1 Audit Highlights (Resolved vs Remaining)

### Issues Identified & Fixed in Codebase
1. **4 Broken Blog URLs (404s)**: `sitemap.ts` and `/blog` listed 6 slugs while `app/blog/[slug]/page.tsx` only implemented 2. Unified all 6 articles in `lib/blog.ts` with valid ISO 8601 dates and full answer-first content.
2. **10 Sitemap City URLs Marked `noindex` + Soft-404s**: `sitemap.ts` listed 18 cities while `locations/[city]` only had 8 valid slugs and returned HTTP 200 on unknown slugs. Unified all 18 cities in `lib/locations.ts` and enforced `notFound()` (HTTP 404) for invalid city slugs.
3. **Missing `/contact` Metadata**: Split `app/contact/page.tsx` into Server metadata + schema wrapper and `app/contact/ContactClient.tsx`.
4. **Duplicate `| BikeScrap | BikeScrap` Titles & Missing Subpage OG/Twitter**: Standardized all pages on `createPageMetadata()` in `lib/metadata.ts`.
5. **Broken Layout Assets**: Replaced nonexistent `/og-image.jpg` with `/images/bikescrap-pickup-service.jpg`, added `public/icon.svg` and `app/manifest.ts` (`/manifest.webmanifest`), and moved viewport/themeColor to Next.js `viewport` export.
6. **Invalid Homepage `SearchAction` JSON-LD**: Removed non-existent `/search?q=...` schema and replaced with connected `@graph` (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `FAQPage`).
7. **Render-Blocking Font Import & Unoptimized Hero Image**: Removed duplicate Google Fonts `@import` in `app/globals.css`, removed `unoptimized` and `quality={100}` from hero `<Image>`, and added `sizes` across all `<Image fill />` components.
8. **Homepage Internal Linking & Heading Hierarchy**: Converted non-clickable city cards to `<Link href="/locations/...">`, rendered `FAQ_HOME`, and fixed heading skips (`<h3>` stat labels -> `<p>`, `<h4>` reviewer names -> `<p>`).

---

## 2. Phase 3 Keyword Mapping System

> **Note**: Search volumes and keyword difficulty scores are intentionally omitted because no third-party keyword API (Semrush/Ahrefs/Google Keyword Planner) is connected in this environment. Mappings below are based on search intent and topic-cluster architecture without fabricated metrics.

| Page URL | Primary Keyword | Secondary Keywords | Search Intent | Content & Internal Link Strategy |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `bike scrap` | `scrap old bike`, `two wheeler scrap india`, `bike scrap pickup` | Transactional / Commercial | Hero + calculator CTA, bike type cards, city links, FAQs, connected `WebSite` + `FAQPage` schema. |
| `/bike-scrap` | `bike scrapping service` | `old motorcycle scrap`, `non running bike scrap`, `accident bike scrap` | Commercial / Transactional | Answer-First overview, accepted vehicle matrix, embedded calculator, `Service` + `FAQPage` schema. |
| `/bike-scrap-value` | `bike scrap value` | `bike scrap value calculator`, `old bike scrap price`, `how much is scrap bike worth` | Commercial Investigation | Answer-First price ranges, 6 valuation factors, model-tier reference table, embedded calculator, `FAQPage`. |
| `/scrap-rate` | `bike scrap rate today` | `bike scrap price per kg india`, `motorcycle steel aluminium scrap rate` | Informational / Commercial | Metal-wise rate cards, city rate comparison table, weight-tier estimates, `FAQPage` schema. |
| `/bike-scrap-process` | `bike scrap process` | `how to scrap a bike step by step`, `two wheeler scrapping procedure` | Informational | Detailed 7-step timeline, obligation-free disclaimers, `HowTo` schema, links to `/documents-required`. |
| `/how-it-works` | `how bike scrapping works` | `online bike scrap pickup steps`, `easy bike scrap process` | Informational | Fast 6-step overview + `HowTo` schema + link to full 7-step guide & calculator. |
| `/documents-required` | `documents required for bike scrapping` | `bike scrap rc rules`, `rto bike deregistration documents`, `bike scrap noc` | Informational | Core vs situational checklist, RTO de-registration notes, legal disclaimer. |
| `/locations` | `bike scrap service locations` | `bike scrap near me`, `two wheeler scrap cities india` | Local / Navigational | Hub linking to all 18 city landing pages with `ItemList` + `CollectionPage` schema. |
| `/locations/[city]` | `bike scrap in [city]` | `scrap bike pickup [city]`, `old bike scrap value [city]` | Local Transactional | City-specific Answer-First overview, localities covered, embedded calculator, localized FAQs, `LocalBusiness` schema, nearby city links. |
| `/faq` | `bike scrap faq` | `two wheeler scrapping questions`, `bike scrap eligibility faq` | Informational | Categorized Q&As covering value, eligibility, pickup, RTO documents, recycling + `FAQPage` schema. |
| `/blog` | `bike scrap blog` | `bike scrapping guides`, `two wheeler recycling articles` | Informational | Topic cluster hub linking to all 6 evergreen guides. |
| `/blog/how-is-bike-scrap-value-calculated` | `how is bike scrap value calculated` | `bike scrap formula india`, `motorcycle scrap weight rate` | Informational | Weight × metal rate × condition formula + practical example + links to `/bike-scrap-value` & `/scrap-rate`. |
| `/blog/what-documents-needed-to-scrap-a-bike` | `documents needed to scrap an old bike` | `rc required for bike scrap`, `loan noc bike scrap` | Informational | RC, photo ID, NOC, deceased/company owner notes + link to `/documents-required`. |
| `/blog/can-non-running-bike-be-scrapped` | `can a non running bike be scrapped` | `scrap seized engine bike`, `scrap dead scooter pickup` | Informational | Covers dead battery/seized engine valuation drop (20–35%) and immobile pickup support. |
| `/blog/what-happens-after-bike-is-scrapped` | `what happens after bike is scrapped` | `motorcycle recycling process india`, `bike dismantling steps` | Informational | Depollution, fluid/battery safety, steel/aluminium/copper sorting, chassis disposal. |
| `/blog/old-bike-vs-scrap-bike-difference` | `old bike vs scrap bike` | `sell or scrap old motorcycle`, `when to scrap old bike` | Commercial Investigation | Clear repair-cost vs resale comparison framework linking to calculator. |
| `/blog/electric-scooter-scrapping-in-india` | `electric scooter scrapping india` | `scrap ev scooter battery`, `dead e-scooter scrap value` | Informational | Lithium/lead-acid battery safety, hub motor copper, registration nuances. |
| `/about` | `about bikescrap` | `bike scrapping platform india`, `responsible two wheeler recycling` | Navigational / Trust | Mission, scope boundaries, principles, `AboutPage` schema. |
| `/contact` | `contact bikescrap` | `book bike scrap pickup`, `bike scrap phone whatsapp` | Transactional | Phone, WhatsApp, email, working hours, inquiry form, `ContactPage` schema. |

---

## 3. External Integration Runbook (GSC, GA4, Bing IndexNow)

1. **Google Search Console**:
   - Meta verification fallback `wX2p3ZzYbILMRjswCzXnv2ejtJ5mkUC3deYDf2Uj5A0` is configured in `app/layout.tsx` (or set `GOOGLE_SITE_VERIFICATION` env var).
   - Once deployed to `https://bikescrap.com`, open GSC -> Add Property (`https://bikescrap.com`) -> Verify via HTML Tag -> Submit `https://bikescrap.com/sitemap.xml`.
2. **Google Analytics 4 (`GA4`)**:
   - Set `NEXT_PUBLIC_GA_MEASUREMENT_ID="G-XXXXXXXXXX"` in production `.env`.
   - `components/AnalyticsScripts.tsx` loads `gtag.js` afterInteractive with `send_page_view: false` and fires a single SPA `page_view` per route, plus `view_item` (calculator estimate), `generate_lead`, `form_submit`, and `contact_click` events without PII.
   - Note: GTM container `GTM-T4ZFSWNT` is also loaded in `app/layout.tsx`; ensure GA4 tag inside GTM does not fire a duplicate `page_view` if `NEXT_PUBLIC_GA_MEASUREMENT_ID` is also enabled.
3. **Bing IndexNow**:
   - Generate a random key (e.g., 32-char hex/UUID without spaces) and set `INDEXNOW_KEY="<your-key>"` in `.env`.
   - `proxy.ts` automatically serves `<INDEXNOW_KEY>` at `https://bikescrap.com/<INDEXNOW_KEY>.txt`.
   - After deploying, authenticate to `/admin/login` and call `POST /api/admin/indexnow` with `{ "submitAllSitemap": true }` (or specific `{ "urls": [...] }`) to notify Bing/IndexNow endpoints.

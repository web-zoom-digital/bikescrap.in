export interface BlogArticle {
  slug: string
  title: string
  metaTitle: string
  excerpt: string
  quickAnswer: string
  category: string
  readTime: string
  publishDate: string
  modifiedDate: string
  displayDate: string
  img: string
  imgAlt: string
  keywords: string[]
  relatedSlugs: string[]
  relatedServiceLinks: Array<{ label: string; href: string }>
  faqs: Array<{ q: string; a: string }>
  content: string
}

export const BLOG_ARTICLES_LIST: BlogArticle[] = [
  {
    slug: 'how-is-bike-scrap-value-calculated',
    title: 'How Is Bike Scrap Value Calculated?',
    metaTitle: 'How Is Bike Scrap Value Calculated? Formula & Factors',
    excerpt:
      'Understanding what goes into calculating scrap value for motorcycles and scooters — from weight and metal rates to condition adjustments.',
    quickAnswer:
      'Bike scrap value is primarily calculated from the two-wheeler’s kerb weight, prevailing scrap metal rates (steel and aluminium), overall physical condition (running vs non-running or damaged), and city logistics. Online tools give an indicative range, while the final offer is set after physical inspection.',
    category: 'Bike Scrap Value',
    readTime: '4 min read',
    publishDate: '2026-08-15',
    modifiedDate: '2026-12-16',
    displayDate: '15 August 2026',
    img: '/images/bikescrap-blog-scrap-value.jpg',
    imgAlt: 'Technician with clipboard inspecting a motorcycle for scrap valuation',
    keywords: [
      'how bike scrap value is calculated',
      'bike scrap price formula india',
      'motorcycle scrap rate per kg',
    ],
    relatedSlugs: [
      'can-non-running-bike-be-scrapped',
      'old-bike-vs-scrap-bike-difference',
    ],
    relatedServiceLinks: [
      { label: 'Bike Scrap Value Calculator', href: '/bike-scrap-value' },
      { label: 'Today’s Scrap Metal Rates', href: '/scrap-rate' },
    ],
    faqs: [
      {
        q: 'Does bike weight matter more than brand for scrap?',
        a: 'Yes. Scrap valuation is driven primarily by recoverable steel, aluminium, and copper weight rather than brand prestige.',
      },
      {
        q: 'Is an online bike scrap calculation a guaranteed offer?',
        a: 'No. Online estimates are indicative ranges; the final price is confirmed only after physical inspection and document verification.',
      },
    ],
    content: `
## The Short Answer

Bike scrap value is primarily determined by **how much the bike weighs** and **the current rate for scrap metal**. Everything else — condition, age, location — adjusts the final number up or down.

## The Core Formula

The basic calculation looks something like this:

**Estimated Scrap Value ≈ Bike Weight (kg) × Scrap Metal Rate (₹/kg) × Condition Factor × Location Adjustment**

### Bike Weight
A standard commuter motorcycle weighs roughly 100–140 kg. A scooter tends to weigh 90–120 kg. Heavier bikes — like Royal Enfield motorcycles — can weigh 180–200 kg or more.

More weight = more scrap metal = higher base value.

### Scrap Metal Rate
Steel and aluminium are the primary materials in a two-wheeler. Scrap rates fluctuate based on commodity markets. As a general reference, steel scrap rates in India have typically been in the ₹20–₹34/kg range, while aluminium scrap is significantly higher per kg.

### Condition Factor
A running bike is worth more than a non-running one. A slightly damaged bike is worth more than a severely damaged one. Condition multipliers typically range from around 0.35 (severely damaged) to 1.0 (fully running).

### Location Adjustment
Scrap rates vary city to city. Larger metros with more active recycling markets may offer slightly different rates depending on transport and processing costs.

## What This Means in Practice

For a typical commuter motorcycle weighing around 130 kg in running condition:
- Raw metal baseline forms the floor value
- Adjusted for condition, location, and recoverable parts: an indicative estimate might fall around ₹6,000–₹12,000

This is why the **estimated range matters** — precise weight, exact condition, and local market rates all vary.

## The Important Caveat

**Online estimates are not guaranteed final prices.** The actual scrap value is determined after:
1. Physical inspection of the bike
2. Verification of the actual weight and condition
3. Confirmation of documentation
4. Current market rates at the time of inspection

Use estimates as a guide to understand the realistic range, not as a binding offer.
    `,
  },
  {
    slug: 'what-documents-needed-to-scrap-a-bike',
    title: 'What Documents Are Needed to Scrap an Old Bike?',
    metaTitle: 'Documents Required to Scrap an Old Bike in India',
    excerpt:
      'A practical overview of the paperwork typically required when scrapping a motorcycle or scooter in India.',
    quickAnswer:
      'To scrap a bike or scooter in India, owners typically need the original Registration Certificate (RC), a valid government-issued photo ID (Aadhaar, PAN, or Driving Licence), and—if the vehicle was financed—a No Objection Certificate (NOC) from the lender.',
    category: 'RTO & Documentation',
    readTime: '5 min read',
    publishDate: '2026-08-10',
    modifiedDate: '2026-12-16',
    displayDate: '10 August 2026',
    img: '/images/bikescrap-blog-documents.jpg',
    imgAlt: 'Vehicle RC book and insurance documents on a wooden desk',
    keywords: [
      'documents required to scrap a bike',
      'bike scrap rc deregistration',
      'two wheeler scrapping paperwork india',
    ],
    relatedSlugs: [
      'what-happens-after-bike-is-scrapped',
      'how-is-bike-scrap-value-calculated',
    ],
    relatedServiceLinks: [
      { label: 'Full Documentation Guide', href: '/documents-required' },
      { label: 'Step-by-Step Scrap Process', href: '/bike-scrap-process' },
    ],
    faqs: [
      {
        q: 'Can I scrap a bike if I lost the original RC?',
        a: 'Requirements vary by state RTO. Usually you may need a duplicate RC, FIR/missing report, or alternative ownership proof verified by your local RTO.',
      },
      {
        q: 'Why is a bank NOC needed before scrapping?',
        a: 'If your RC still shows hypothecation to a bank or finance company, a closed-loan NOC proves there is no active financial claim on the vehicle.',
      },
    ],
    content: `
## Core Documents Commonly Requested

Before handing over your motorcycle or scooter for scrapping, keeping basic ownership paperwork ready prevents delays and supports clean vehicle de-registration.

### 1. Registration Certificate (RC)
The RC proves legal ownership and links the chassis number and engine number to the registered owner.

### 2. Government Photo ID & Address Proof
A valid photo ID such as Aadhaar Card, PAN Card, Passport, or Driving Licence matching the owner name on the RC is standard.

### 3. Loan NOC (If Financed)
If the bike was purchased on loan and hypothecation has not yet been removed on the RC, keep the lender’s No Objection Certificate (NOC) and Form 35 handy.

### 4. Insurance & PUC Copies (If Available)
While expired policies do not block scrapping, keeping older copies helps establish vehicle history if requested.

## Special Ownership Cases

- **Deceased owner**: Death certificate, legal heir proof, and authorization letter may be required depending on RTO rules.
- **Company-owned two-wheeler**: Company authorization letter, GST/PAN details, and signatory ID.
- **Missing RC**: Consult your local RTO for duplicate RC or missing-document procedures before dismantling.

## Important Disclaimer

Document requirements differ across Indian states and RTO jurisdictions. Always confirm specific compliance requirements with your local RTO for legal certainty.
    `,
  },
  {
    slug: 'can-non-running-bike-be-scrapped',
    title: 'Can a Non-Running Bike Be Scrapped?',
    metaTitle: 'Can a Non-Running Bike Be Scrapped? Value & Pickup Guide',
    excerpt:
      'If your bike does not start or run, you still have options. Here is what you need to know about scrapping a non-functional motorcycle or scooter.',
    quickAnswer:
      'Yes, a non-running, seized, or long-abandoned bike or scooter can be scrapped. Scrap value comes primarily from recoverable steel, aluminium, and copper—not whether the engine starts—and pickup teams can load immobile two-wheelers.',
    category: 'Bike Scrapping',
    readTime: '3 min read',
    publishDate: '2026-08-05',
    modifiedDate: '2026-12-16',
    displayDate: '5 August 2026',
    img: '/images/bikescrap-blog-nonrunning.jpg',
    imgAlt: 'Old unused motorcycle parked in an Indian residential building stairwell',
    keywords: [
      'scrap non running bike',
      'scrap dead motorcycle india',
      'non starting scooter scrap pickup',
    ],
    relatedSlugs: [
      'how-is-bike-scrap-value-calculated',
      'old-bike-vs-scrap-bike-difference',
    ],
    relatedServiceLinks: [
      { label: 'Non-Running Bike Scrap Service', href: '/bike-scrap' },
      { label: 'Book Doorstep Pickup', href: '/contact' },
    ],
    faqs: [
      {
        q: 'How much less is a non-running bike worth in scrap?',
        a: 'Depending on completeness and corrosion, a non-running bike typically estimates around 20–35% lower than a running bike of the same model.',
      },
      {
        q: 'Do I have to push or transport a dead bike to a scrapyard?',
        a: 'No. When requesting pickup, mention that the bike does not start or roll so the team brings appropriate loading support.',
      },
    ],
    content: `
## Yes — A Non-Running Bike Can Be Scrapped

One of the most common questions we receive is whether a bike that doesn't start or run can be scrapped. The short answer is **yes**.

A bike's ability to run does not determine whether it can be scrapped. Scrap value is based on the bike's **material content** — primarily the metals in its frame, engine, and body — not its functional status.

## What "Non-Running" Includes

Non-running bikes typically fall into these categories:

- **Engine seized** — the engine has locked up and won't turn over
- **Dead battery** — electrical system has failed
- **Fuel system failure** — fuel pump or carburetor issues
- **Broken transmission or gearbox**
- **Accident damage** that rendered the bike inoperable
- **Long-abandoned bikes** — sitting unused for years

All of these can be scrapped.

## How Does It Affect Scrap Value?

Non-running bikes typically receive a lower scrap value estimate than a running bike of the same model and year. This is because:

1. A running bike may have more parts in usable/sellable condition
2. Certain functional components are more recoverable from a working engine
3. The condition of internal components is harder to assess without the bike running

In practice, the value reduction for a non-running bike is typically in the 20–35% range compared to an equivalent running bike — but this varies based on the specific situation.

## Pickup for Non-Running Bikes

If the bike cannot be started, moved or ridden, that's not a problem for pickup scheduling. We handle non-running bikes regularly. When booking a pickup, simply mention that the bike is non-running so the team comes prepared.

## The Bottom Line

Don't let a non-running bike sit gathering dust. Even a bike that hasn't started in years has scrap metal value. Get an estimated value, understand your options, and proceed when you're ready.
    `,
  },
  {
    slug: 'what-happens-after-bike-is-scrapped',
    title: 'What Happens to a Bike After It Is Scrapped?',
    metaTitle: 'What Happens After a Bike Is Scrapped? Recycling Process',
    excerpt:
      'A look at the actual recycling process — from dismantling to metal recovery — and why responsible scrapping matters.',
    quickAnswer:
      'After a bike is picked up for scrapping, hazardous fluids and batteries are safely drained and removed first, usable components are separated, steel and aluminium frames/casings are sorted for metal recycling, and applicable chassis/RC de-registration steps are followed.',
    category: 'Bike Recycling',
    readTime: '4 min read',
    publishDate: '2026-07-28',
    modifiedDate: '2026-12-16',
    displayDate: '28 July 2026',
    img: '/images/bikescrap-blog-recycling.jpg',
    imgAlt: 'Sorted motorcycle components laid out in an Indian industrial workshop',
    keywords: [
      'what happens when a bike is scrapped',
      'motorcycle recycling process india',
      'bike dismantling metal recovery',
    ],
    relatedSlugs: [
      'what-documents-needed-to-scrap-a-bike',
      'electric-scooter-scrapping-in-india',
    ],
    relatedServiceLinks: [
      { label: 'How BikeScrapping Works', href: '/how-it-works' },
      { label: 'Detailed Scrap Process', href: '/bike-scrap-process' },
    ],
    faqs: [
      {
        q: 'Are engine oil and batteries disposed of safely?',
        a: 'Yes. Responsible scrapping drains engine oil, fuel residues, and brake fluids and isolates lead-acid or lithium batteries before metal shredding.',
      },
    ],
    content: `
## Step-by-Step Inside Bike Recycling

Scrapping a two-wheeler properly is very different from abandoning a bike or breaking it in an informal alley. A structured scrapping flow recovers materials safely.

### 1. Verification & Intake
The vehicle’s chassis number, engine number, and owner documentation are matched before dismantling begins.

### 2. Depollution (Fluids & Battery Removal)
Engine oil, fuel remnants, coolant, and brake fluid are drained into sealed containers. The battery is disconnected and routed to battery recycling channels so heavy metals and acids do not contaminate soil or water.

### 3. Component Dismantling
Tyres, rubber hoses, plastics, wiring harnesses, and intact components are separated from the main frame and engine block.

### 4. Metal Sorting & Recycling
- **Steel & Iron** (frame, forks, exhaust, rims): sent to steel furnaces for remelting.
- **Aluminium** (engine cases, alloy wheels, cylinder heads): separated because aluminium carries higher per-kg value.
- **Copper** (wiring loom, stator coils): recovered from electrical assemblies.

### 5. Chassis Handling & De-Registration Guidance
Once dismantled, the vehicle frame is rendered unusable for road re-registration, helping protect the previous owner from misuse of old number plates or chassis IDs.
    `,
  },
  {
    slug: 'old-bike-vs-scrap-bike-difference',
    title: 'Old Bike vs Scrap Bike: What Is the Difference?',
    metaTitle: 'Old Bike vs Scrap Bike: When to Sell vs Scrap in India',
    excerpt:
      'Not every old bike is a scrap bike, and not every scrap bike is necessarily old. Understanding when scrapping makes more sense than selling.',
    quickAnswer:
      'An old bike still has roadworthy resale demand higher than its raw metal value, whereas a scrap bike costs more to repair, renew registration, or insure than its market worth—making scrapping the faster, safer financial choice.',
    category: 'Old Bike Guide',
    readTime: '3 min read',
    publishDate: '2026-07-20',
    modifiedDate: '2026-12-16',
    displayDate: '20 July 2026',
    img: '/images/bikescrap-blog-oldvsnew.jpg',
    imgAlt: 'Old rusted motorcycle next to a newer clean motorcycle on an Indian street',
    keywords: [
      'old bike vs scrap bike',
      'sell or scrap old motorcycle',
      'when to scrap a bike india',
    ],
    relatedSlugs: [
      'how-is-bike-scrap-value-calculated',
      'can-non-running-bike-be-scrapped',
    ],
    relatedServiceLinks: [
      { label: 'Calculate Your Bike Scrap Value', href: '/bike-scrap-value' },
      { label: 'Check Scrap Metal Rates', href: '/scrap-rate' },
    ],
    faqs: [
      {
        q: 'When does scrapping make more sense than selling?',
        a: 'Scrapping is usually better when engine overhaul, tyres, battery, and pending fitness/RTO renewal exceed or equal the bike’s realistic resale price.',
      },
    ],
    content: `
## Resale Value vs Scrap Value

Many owners hesitate between listing a two-wheeler on classifieds and scrapping it. The decision comes down to **repair cost vs resale demand**.

### When Your Bike Is Still an "Old Bike" (Consider Resale)
- Engine runs cleanly without heavy smoke or knocking
- Frame has no structural bend or severe rust
- RC, insurance, and fitness validity are straightforward to transfer
- Buyers in your city are willing to pay clearly above scrap value

### When Your Bike Is a "Scrap Bike" (Consider Scrapping)
- Engine rebuild, gearbox, or electrical repairs cost ₹10,000+ on a low-resale bike
- The bike has been parked unused for years with seized parts and rusted tank/chassis
- Post-accident structural damage makes repair unsafe or uneconomical
- Regional 15-year end-of-life restrictions limit re-registration

## Why Leaving a Scrap Bike Parked Costs You

Parking an unused bike outdoors leads to further rust, battery leakage, tyre rot, and society parking clutter—lowering its recoverable metal value every few months. Checking an online scrap estimate lets you compare options clearly with zero obligation.
    `,
  },
  {
    slug: 'electric-scooter-scrapping-in-india',
    title: 'What to Know About Scrapping an Electric Scooter',
    metaTitle: 'Scrapping an Electric Scooter in India: Battery & Value Guide',
    excerpt:
      'Electric two-wheelers need special handling during scrapping — particularly for battery disposal. Here is what owners should know.',
    quickAnswer:
      'Yes, electric scooters and e-bikes can be scrapped in India, but their value and dismantling process differ from petrol scooters because lithium-ion or lead-acid battery packs, hub motors, and controllers require specialized safe handling.',
    category: 'Scooter Scrapping',
    readTime: '5 min read',
    publishDate: '2026-07-12',
    modifiedDate: '2026-12-16',
    displayDate: '12 July 2026',
    img: '/images/bikescrap-blog-evscooter.jpg',
    imgAlt: 'Technician inspecting battery compartment of an electric scooter',
    keywords: [
      'electric scooter scrapping india',
      'scrap ev two wheeler',
      'dead e scooter battery disposal',
    ],
    relatedSlugs: [
      'what-happens-after-bike-is-scrapped',
      'can-non-running-bike-be-scrapped',
    ],
    relatedServiceLinks: [
      { label: 'Two-Wheeler Scrapping Service', href: '/bike-scrap' },
      { label: 'Contact BikeScrap Team', href: '/contact' },
    ],
    faqs: [
      {
        q: 'Can an electric scooter with a dead battery be scrapped?',
        a: 'Yes. Even if the battery no longer holds a charge, the scooter chassis, hub motor copper windings, controller, and battery pack can be processed responsibly.',
      },
    ],
    content: `
## How EV Scooter Scrapping Differs From Petrol Scooters

Electric scooters lack a heavy cast-iron/aluminium petrol engine block, gearbox, and exhaust pipe—but they contain valuable **copper motor windings**, **aluminium frames**, and **high-energy battery packs**.

### 1. Battery Safety Comes First
Whether your scooter uses a **lead-acid** pack (common in older low-speed EVs) or a **lithium-ion** pack, batteries must never be punctured, burned, or tossed in regular waste. Safe isolation and routing to authorized battery recyclers prevents fire and toxic leakage hazards.

### 2. What Affects EV Scrap Value?
- **Battery presence & type**: A scooter missing its battery pack yields less than one with an intact unit.
- **Frame & body**: Steel or aluminium chassis weight.
- **Hub motor & wiring**: Copper content inside the BLDC motor and harness.
- **Registration status**: High-speed registered EVs require RC documentation just like petrol scooters; low-speed unregistered EVs still need basic owner ID verification.

### 3. Preparing an EV Scooter for Pickup
Do not attempt to pry open a swollen or damaged lithium battery pack at home. Note the scooter brand, approximate age, and whether the battery is intact when requesting an estimate or pickup.
    `,
  },
]

export const BLOG_BY_SLUG: Record<string, BlogArticle> = Object.fromEntries(
  BLOG_ARTICLES_LIST.map((article) => [article.slug, article])
)

export const BLOG_SLUGS = BLOG_ARTICLES_LIST.map((article) => article.slug)

export function getBlogArticle(slug: string): BlogArticle | null {
  return BLOG_BY_SLUG[slug] || null
}

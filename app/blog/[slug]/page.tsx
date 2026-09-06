import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import { ArrowLeft, Clock, Calendar, ArrowRight } from 'lucide-react'

// Blog content — in production, these come from the DB CMS
const BLOG_ARTICLES: Record<string, {
  title: string
  excerpt: string
  category: string
  readTime: string
  publishDate: string
  content: string
}> = {
  'how-is-bike-scrap-value-calculated': {
    title: 'How Is Bike Scrap Value Calculated?',
    excerpt: 'Understanding what goes into calculating scrap value for motorcycles and scooters — from weight and metal rates to condition adjustments.',
    category: 'Bike Scrap Value',
    readTime: '4 min read',
    publishDate: '15 August 2026',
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
Steel and aluminium are the primary materials in a two-wheeler. Scrap rates fluctuate based on commodity markets. As a general reference, steel scrap rates in India have typically been in the ₹20–₹30/kg range, while aluminium scrap can be significantly higher per kg.

### Condition Factor
A running bike is worth more than a non-running one. A slightly damaged bike more than a severely damaged one. Condition multipliers typically range from around 0.35 (severely damaged) to 1.0 (fully running).

### Location Adjustment
Scrap rates vary city to city. Larger metros with more active recycling markets may offer slightly better rates.

## What This Means in Practice

For a typical commuter motorcycle weighing around 130 kg in running condition:
- Base: 130 kg × ₹24/kg = ₹3,120
- Adjusted for other factors and recoverable parts: estimate might range ₹6,000–₹12,000

This is why the **estimated range matters** — precise weight, exact condition, and specific market rates all vary.

## The Important Caveat

**Online estimates are not guaranteed final prices.** The actual scrap value is determined after:
1. Physical inspection of the bike
2. Verification of the actual weight and condition
3. Confirmation of documentation
4. Current market rates at the time

Use estimates as a guide to understand the ballpark, not as a binding offer.

## Related Questions

- **Does bike age affect scrap value?** Not directly — age affects condition, which affects value.
- **Does brand matter for scrap?** Brand matters less than weight and condition.
- **Can I get more by selling parts?** Possibly, but it requires time and finding buyers for each part.
    `,
  },
  'can-non-running-bike-be-scrapped': {
    title: 'Can a Non-Running Bike Be Scrapped?',
    excerpt: 'If your bike does not start or run, you still have options. Here\'s what you need to know about scrapping a non-functional motorcycle or scooter.',
    category: 'Bike Scrapping',
    readTime: '3 min read',
    publishDate: '5 August 2026',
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
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = BLOG_ARTICLES[slug]
  if (!article) return { title: 'Article Not Found' }

  return {
    title: `${article.title} | BikeScrap Blog`,
    description: article.excerpt,
    alternates: { canonical: `https://bikescrap.in/blog/${slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishDate,
    },
  }
}

export async function generateStaticParams() {
  return Object.keys(BLOG_ARTICLES).map((slug) => ({ slug }))
}

function renderMarkdown(content: string) {
  const lines = content.trim().split('\n')
  const elements: React.ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="font-display font-700 text-xl text-gray-900 mt-8 mb-3">
          {line.slice(3)}
        </h2>
      )
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="font-display font-600 text-base text-gray-900 mt-5 mb-2">
          {line.slice(4)}
        </h3>
      )
    } else if (line.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(lines[i].slice(2))
        i++
      }
      elements.push(
        <ul key={`ul-${i}`} className="space-y-1.5 my-3">
          {items.map((item, j) => (
            <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-green-400 mt-1">•</span>
              <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900">$1</strong>') }} />
            </li>
          ))}
        </ul>
      )
      continue
    } else if (/^\d+\./.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\./.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s*/, ''))
        i++
      }
      elements.push(
        <ol key={`ol-${i}`} className="space-y-1.5 my-3 list-decimal list-inside">
          {items.map((item, j) => (
            <li key={j} className="text-sm text-gray-700"
              dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900">$1</strong>') }} />
          ))}
        </ol>
      )
      continue
    } else if (line.trim() !== '') {
      elements.push(
        <p key={i} className="text-sm text-gray-700 leading-relaxed my-3"
          dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900">$1</strong>') }} />
      )
    }

    i++
  }

  return elements
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const article = BLOG_ARTICLES[slug]
  if (!article) notFound()

  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        <section
          className="pt-[calc(var(--nav-height)+3rem)] pb-10"
          style={{ background: 'linear-gradient(135deg, #f9fafb 0%, #f0fdf4 100%)' }}
        >
          <div className="container-wide max-w-3xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-gray-700">Blog</Link>
              <span>/</span>
              <span className="text-gray-700 truncate max-w-[200px]">{article.title}</span>
            </nav>

            <span className="badge badge-green text-xs mb-4 inline-flex">{article.category}</span>

            <h1 className="font-display font-800 text-3xl md:text-4xl text-gray-900 leading-tight mb-4">
              {article.title}
            </h1>

            <p className="text-gray-600 text-base leading-relaxed mb-5">{article.excerpt}</p>

            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> {article.publishDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> {article.readTime}
              </span>
              <span>BikeScrap Team</span>
            </div>
          </div>
        </section>

        <section className="py-10">
          <div className="container-wide max-w-3xl">
            <article>
              {renderMarkdown(article.content)}
            </article>

            {/* Disclaimer */}
            <div className="mt-10 p-4 bg-white border border-gray-200 rounded-xl">
              <p className="text-xs text-gray-500 leading-relaxed">
                <strong className="text-gray-600">Disclaimer:</strong> This article is for informational purposes only. Scrap values, document requirements, and processes vary by location, situation, and applicable rules. Always verify specific information with appropriate authorities.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-8 card-surface p-6">
              <h3 className="font-display font-700 text-lg text-gray-900 mb-2">Ready to get your bike scrap value?</h3>
              <p className="text-sm text-gray-600 mb-4">Use our free calculator for an estimated range.</p>
              <Link href="/bike-scrap-value#calculator" id={`blog-${slug}-cta`} className="btn btn-primary">
                Get Scrap Value
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Back link */}
            <div className="mt-6">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800 transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
            </div>
          </div>
        </section>

        {/* Article schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: article.title,
              description: article.excerpt,
              author: { '@type': 'Organization', name: 'BikeScrap' },
              publisher: { '@type': 'Organization', name: 'BikeScrap', url: 'https://bikescrap.in' },
              datePublished: article.publishDate,
              url: `https://bikescrap.in/blog/${slug}`,
            }),
          }}
        />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}

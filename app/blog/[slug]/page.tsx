import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import JsonLd from '@/components/JsonLd'
import { BLOG_ARTICLES_LIST, BLOG_SLUGS, getBlogArticle } from '@/lib/blog'
import { createPageMetadata } from '@/lib/metadata'
import {
  buildBlogPostingNode,
  buildFaqNode,
  buildWebPageGraph,
} from '@/lib/schema'
import { ArrowLeft, Clock, Calendar, ArrowRight, ChevronDown } from 'lucide-react'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getBlogArticle(slug)
  if (!article) {
    return createPageMetadata({
      title: 'Article Not Found',
      description: 'The requested article could not be found.',
      path: `/blog/${slug}`,
      noIndex: true,
    })
  }

  return createPageMetadata({
    title: `${article.metaTitle}`,
    description: article.excerpt,
    path: `/blog/${slug}`,
    ogImage: article.img,
    ogImageAlt: article.imgAlt,
    type: 'article',
    publishedTime: article.publishDate,
    modifiedTime: article.modifiedDate,
    keywords: article.keywords,
  })
}

export async function generateStaticParams() {
  return BLOG_SLUGS.map((slug) => ({ slug }))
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
              <span className="text-[#c62828] mt-1">•</span>
              <span
                dangerouslySetInnerHTML={{
                  __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900">$1</strong>'),
                }}
              />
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
            <li
              key={j}
              className="text-sm text-gray-700"
              dangerouslySetInnerHTML={{
                __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900">$1</strong>'),
              }}
            />
          ))}
        </ol>
      )
      continue
    } else if (line.trim() !== '') {
      elements.push(
        <p
          key={i}
          className="text-sm text-gray-700 leading-relaxed my-3"
          dangerouslySetInnerHTML={{
            __html: line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900">$1</strong>'),
          }}
        />
      )
    }

    i++
  }

  return elements
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const article = getBlogArticle(slug)
  if (!article) notFound()

  const relatedArticles = article.relatedSlugs
    .map((relSlug) => BLOG_ARTICLES_LIST.find((item) => item.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  const extraNodes: Array<Record<string, unknown>> = [
    buildBlogPostingNode(article),
  ]
  if (article.faqs.length > 0) {
    extraNodes.push(buildFaqNode(article.faqs, `/blog/${slug}`))
  }

  const schema = buildWebPageGraph({
    path: `/blog/${slug}`,
    name: article.title,
    description: article.excerpt,
    dateModified: article.modifiedDate,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: article.title, path: `/blog/${slug}` },
    ],
    extraNodes,
  })

  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        <section
          className="pt-[calc(var(--nav-height)+3rem)] pb-10"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eef2f6 65%, #fef2f2 100%)' }}
        >
          <div className="container-wide max-w-3xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-gray-700">Blog</Link>
              <span>/</span>
              <span className="text-gray-700 truncate max-w-[220px]">{article.title}</span>
            </nav>

            <span className="badge badge-green text-xs mb-4 inline-flex">{article.category}</span>

            <h1 className="font-display font-800 text-3xl md:text-4xl text-gray-900 leading-tight mb-4">
              {article.title}
            </h1>

            <p className="text-gray-600 text-base leading-relaxed mb-5">{article.excerpt}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
              <time dateTime={article.publishDate} className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Published {article.displayDate}
              </time>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> {article.readTime}
              </span>
              <span>BikeScrap Editorial Team</span>
            </div>
          </div>
        </section>

        <section className="py-10">
          <div className="container-wide max-w-3xl">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8 border border-gray-200">
              <Image
                src={article.img}
                alt={article.imgAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>

            {/* Answer-First AEO Summary */}
            <aside
              aria-label="Quick answer"
              className="mb-8 p-5 rounded-2xl bg-white border border-slate-200 border-l-4 border-l-[#c62828] shadow-sm"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#b91c1c] mb-1.5">
                Quick Answer
              </p>
              <p className="text-sm text-gray-800 leading-relaxed">{article.quickAnswer}</p>
            </aside>

            <article>{renderMarkdown(article.content)}</article>

            {article.faqs.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display font-700 text-xl text-gray-900 mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-2">
                  {article.faqs.map((faq) => (
                    <details
                      key={faq.q}
                      className="group bg-white border border-gray-200 rounded-xl overflow-hidden"
                    >
                      <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none">
                        <h3 className="font-display font-600 text-sm text-gray-900 pr-4">{faq.q}</h3>
                        <ChevronDown className="w-4 h-4 text-gray-600 group-open:rotate-180 transition-transform flex-shrink-0" />
                      </summary>
                      <div className="px-5 pb-4 border-t border-gray-200">
                        <p className="text-sm text-gray-700 leading-relaxed pt-3">{faq.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )}

            {/* Topic Cluster Links */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedArticles.length > 0 && (
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                  <h2 className="font-display font-700 text-sm text-gray-900 uppercase tracking-wider mb-3">
                    Related Guides
                  </h2>
                  <ul className="space-y-2">
                    {relatedArticles.map((rel) => (
                      <li key={rel.slug}>
                        <Link
                          href={`/blog/${rel.slug}`}
                          className="text-sm text-[#c62828] hover:text-[#a31b1b] font-medium flex items-center gap-1.5"
                        >
                          <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{rel.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                <h2 className="font-display font-700 text-sm text-gray-900 uppercase tracking-wider mb-3">
                  Useful Tools & Pages
                </h2>
                <ul className="space-y-2">
                  {article.relatedServiceLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-[#c62828] hover:text-[#a31b1b] font-medium flex items-center gap-1.5"
                      >
                        <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-8 p-4 bg-white border border-gray-200 rounded-xl">
              <p className="text-xs text-gray-500 leading-relaxed">
                <strong className="text-gray-600">Disclaimer:</strong> This article is for informational purposes only. Scrap values, document requirements, and processes vary by location, situation, and applicable rules. Always verify specific information with appropriate authorities.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-8 card-surface p-6">
              <h2 className="font-display font-700 text-lg text-gray-900 mb-2">
                Ready to get your bike scrap value?
              </h2>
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

        <JsonLd data={schema} />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}

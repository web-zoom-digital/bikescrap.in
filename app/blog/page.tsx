import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import JsonLd from '@/components/JsonLd'
import { BLOG_ARTICLES_LIST } from '@/lib/blog'
import { createPageMetadata } from '@/lib/metadata'
import { buildWebPageGraph } from '@/lib/schema'
import { ArrowRight, BookOpen, Clock } from 'lucide-react'

const PAGE_TITLE = 'Bike Scrap Blog — Guides, Tips & Resources'
const PAGE_DESCRIPTION =
  'Read helpful articles about bike scrapping, scrap value calculation, RTO processes, electric scooter disposal, and responsible two-wheeler recycling in India.'

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/blog',
  keywords: ['bike scrap blog', 'bike scrapping guides', 'two wheeler recycling tips'],
})

export default function BlogPage() {
  const schema = buildWebPageGraph({
    path: '/blog',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ],
  })

  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        <section
          className="pt-[calc(var(--nav-height)+4rem)] pb-16"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eef2f6 65%, #fef2f2 100%)' }}
        >
          <div className="container-wide max-w-4xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <span className="text-gray-700">Blog</span>
            </nav>
            <div className="section-label mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              Resources & Guides
            </div>
            <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
              Bike Scrap Blog
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed">
              Practical guides on bike scrapping, scrap value, documentation, and responsible recycling.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-wide max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {BLOG_ARTICLES_LIST.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden group hover:border-[#c62828]/40 transition-all hover:shadow-md flex flex-col"
                >
                  <div className="relative aspect-[16/9] overflow-hidden shrink-0">
                    <Image
                      src={post.img}
                      alt={post.imgAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 440px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="badge badge-green text-xs">{post.category}</span>
                      <span className="text-xs text-gray-500">{post.displayDate}</span>
                    </div>
                    <h2 className="font-display font-700 text-gray-900 text-base mb-2 group-hover:text-[#c62828] transition-colors leading-snug flex-grow">
                      {post.title}
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </div>
                      <span className="flex items-center gap-1 text-[#c62828] group-hover:gap-2 transition-all">
                        Read article <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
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

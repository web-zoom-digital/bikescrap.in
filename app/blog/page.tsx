import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import { ArrowRight, BookOpen, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Bike Scrap Blog — Guides, Tips & Resources | BikeScrap',
  description:
    'Read helpful articles about bike scrapping, scrap value calculation, RTO processes, and responsible two-wheeler recycling.',
  alternates: { canonical: 'https://bikescrap.in/blog' },
}

// Static blog posts — in production these come from the DB
const BLOG_POSTS = [
  {
    slug: 'how-is-bike-scrap-value-calculated',
    title: 'How Is Bike Scrap Value Calculated?',
    excerpt: 'Understanding what goes into calculating scrap value for motorcycles and scooters — from weight and metal rates to condition adjustments.',
    category: 'Bike Scrap Value',
    readTime: '4 min read',
    publishDate: '2026-08-15',
    img: '/images/bikescrap-blog-scrap-value.jpg',
    imgAlt: 'Technician with clipboard inspecting a motorcycle for scrap valuation',
  },
  {
    slug: 'what-documents-needed-to-scrap-a-bike',
    title: 'What Documents Are Needed to Scrap an Old Bike?',
    excerpt: 'A practical overview of the paperwork typically required when scrapping a motorcycle or scooter in India.',
    category: 'RTO & Documentation',
    readTime: '5 min read',
    publishDate: '2026-08-10',
    img: '/images/bikescrap-blog-documents.jpg',
    imgAlt: 'Vehicle RC book and insurance documents on a wooden desk',
  },
  {
    slug: 'can-non-running-bike-be-scrapped',
    title: 'Can a Non-Running Bike Be Scrapped?',
    excerpt: 'If your bike does not start or run, you still have options. Here\'s what you need to know about scrapping a non-functional motorcycle or scooter.',
    category: 'Bike Scrapping',
    readTime: '3 min read',
    publishDate: '2026-08-05',
    img: '/images/bikescrap-blog-nonrunning.jpg',
    imgAlt: 'Old unused motorcycle parked in an Indian residential building stairwell',
  },
  {
    slug: 'what-happens-after-bike-is-scrapped',
    title: 'What Happens to a Bike After It Is Scrapped?',
    excerpt: 'A look at the actual recycling process — from dismantling to metal recovery — and why responsible scrapping matters.',
    category: 'Bike Recycling',
    readTime: '4 min read',
    publishDate: '2026-07-28',
    img: '/images/bikescrap-blog-recycling.jpg',
    imgAlt: 'Sorted motorcycle components laid out in an Indian industrial workshop',
  },
  {
    slug: 'old-bike-vs-scrap-bike-difference',
    title: 'Old Bike vs Scrap Bike: What Is the Difference?',
    excerpt: 'Not every old bike is a scrap bike, and not every scrap bike is necessarily old. Understanding when scrapping makes more sense than selling.',
    category: 'Old Bike Guide',
    readTime: '3 min read',
    publishDate: '2026-07-20',
    img: '/images/bikescrap-blog-oldvsnew.jpg',
    imgAlt: 'Old rusted motorcycle next to a newer clean motorcycle on an Indian street',
  },
  {
    slug: 'electric-scooter-scrapping-in-india',
    title: 'What to Know About Scrapping an Electric Scooter',
    excerpt: 'Electric two-wheelers need special handling during scrapping — particularly for battery disposal. Here\'s what owners should know.',
    category: 'Scooter Scrapping',
    readTime: '5 min read',
    publishDate: '2026-07-12',
    img: '/images/bikescrap-blog-evscooter.jpg',
    imgAlt: 'Technician inspecting battery compartment of an electric scooter',
  },
]

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        <section
          className="pt-[calc(var(--nav-height)+4rem)] pb-16"
          style={{ background: 'linear-gradient(135deg, #f9fafb 0%, #f0fdf4 100%)' }}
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
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden group hover:border-green-600/30 transition-all hover:shadow-md flex flex-col"
                >
                  <div className="relative aspect-[16/9] overflow-hidden shrink-0">
                    <Image
                      src={post.img}
                      alt={post.imgAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="badge badge-green text-xs">{post.category}</span>
                    </div>
                    <h2 className="font-display font-700 text-gray-900 text-base mb-2 group-hover:text-green-700 transition-colors leading-snug flex-grow">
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
                      <span className="flex items-center gap-1 text-green-600 group-hover:gap-2 transition-all">
                        Read article <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}

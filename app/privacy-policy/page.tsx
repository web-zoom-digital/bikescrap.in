import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildWebPageGraph } from '@/lib/schema'

const PAGE_TITLE = 'Privacy Policy'
const PAGE_DESCRIPTION =
  "Read BikeScrap's privacy policy to understand how we collect, use and protect your personal information."

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/privacy-policy',
})

export default function PrivacyPolicyPage() {
  const lastUpdated = 'September 2026'
  return (
    <>
      <Navbar />
      <main>
        <section className="pt-[calc(var(--nav-height)+3rem)] pb-16 bg-white">
          <div className="container-wide max-w-3xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <span className="text-gray-700">Privacy Policy</span>
            </nav>
            <h1 className="font-display font-800 text-4xl text-gray-900 mb-2">Privacy Policy</h1>
            <p className="text-xs text-gray-500">Last updated: {lastUpdated}</p>
          </div>
        </section>

        <section className="pb-20">
          <div className="container-wide max-w-3xl prose-custom">
            <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
              {[
                {
                  heading: '1. Information We Collect',
                  content: 'When you use BikeScrap, we may collect personal information you voluntarily provide, including: your name, phone number, email address, city/address, bike details (type, brand, model, year, condition), and any messages you send us through our contact or inquiry forms.',
                },
                {
                  heading: '2. How We Use Your Information',
                  content: 'We use the information you provide to: respond to your bike scrap inquiry or calculator request, coordinate pickup scheduling in your area, contact you with relevant updates about your inquiry, and improve our platform and services. We do not sell your personal information to third parties.',
                },
                {
                  heading: '3. Data Storage & Security',
                  content: 'Your information is stored securely on our servers. We implement reasonable security measures to protect against unauthorized access. However, no method of internet transmission is 100% secure, and we cannot guarantee absolute security.',
                },
                {
                  heading: '4. Cookies & Analytics',
                  content: 'Our website may use cookies or analytics tools (such as Google Analytics) to understand how visitors use our platform. These tools may collect anonymized usage data. You can disable cookies in your browser settings, though this may affect some functionality.',
                },
                {
                  heading: '5. Third-Party Services',
                  content: 'Our website may include links to third-party services such as WhatsApp for communication. These services have their own privacy policies, which we encourage you to review.',
                },
                {
                  heading: '6. Data Retention',
                  content: 'We retain personal information for as long as necessary to fulfill the purposes for which it was collected, or as required by law. You may request deletion of your data by contacting us.',
                },
                {
                  heading: '7. Your Rights',
                  content: 'You have the right to access the personal information we hold about you, request corrections, and request deletion of your data. To exercise these rights, contact us at contact@bikescrap.com.',
                },
                {
                  heading: '8. Changes to This Policy',
                  content: 'We may update this Privacy Policy periodically. We will indicate the date of the latest revision at the top of this page. Continued use of our platform after any changes constitutes acceptance of the updated policy.',
                },
                {
                  heading: '9. Contact',
                  content: 'If you have questions about this Privacy Policy, please contact us at contact@bikescrap.com.',
                },
              ].map((section) => (
                <div key={section.heading} className="border-b border-gray-200 pb-6">
                  <h2 className="font-display font-700 text-base text-gray-900 mb-2">{section.heading}</h2>
                  <p>{section.content}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <JsonLd
          data={buildWebPageGraph({
            path: '/privacy-policy',
            name: `${PAGE_TITLE} | BikeScrap`,
            description: PAGE_DESCRIPTION,
            breadcrumbs: [
              { name: 'Home', path: '/' },
              { name: 'Privacy Policy', path: '/privacy-policy' },
            ],
          })}
        />
      </main>
      <Footer />
    </>
  )
}

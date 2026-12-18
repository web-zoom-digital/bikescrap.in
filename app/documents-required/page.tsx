import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildWebPageGraph } from '@/lib/schema'
import { FileText, AlertCircle, CheckCircle2, ArrowRight, ChevronDown } from 'lucide-react'

const PAGE_TITLE = 'Documents Required for Bike Scrapping'
const PAGE_DESCRIPTION =
  'Learn what documents are typically needed when scrapping a motorcycle or scooter in India. RC, ID proof, insurance, NOC and more — explained clearly.'

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/documents-required',
  keywords: ['documents required for bike scrapping', 'bike scrap rc rules', 'rto bike deregistration documents'],
})

export default function DocumentsPage() {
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
              <span className="text-gray-700">Documents Required</span>
            </nav>
            <div className="section-label mb-4">
              <FileText className="w-3.5 h-3.5" />
              Documentation Guide
            </div>
            <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
              Documents Needed to Scrap a Bike
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mb-5">
              Understanding what paperwork may be required before you begin the scrapping process helps avoid delays.
            </p>
            <aside aria-label="Quick answer" className="bg-white border border-slate-200 border-l-4 border-l-[#c62828] rounded-xl p-4 mb-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b91c1c] mb-1">Quick Answer</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                You typically need two core documents to scrap a bike in India: the original Registration Certificate (RC) and a valid government photo ID (Aadhaar, PAN, or Driving Licence). Financed bikes also require a lender NOC.
              </p>
            </aside>
            <div className="mt-6 bg-white border border-yellow-700/20 rounded-xl p-4 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-700">
                <strong className="text-gray-900">Important disclaimer:</strong> Document requirements for vehicle scrapping vary by state, situation, and applicable rules. The information below is general guidance. Always verify requirements with your local RTO or consult a professional for legal advice specific to your situation.
              </p>
            </div>
          </div>
        </section>

        {/* Commonly Required */}
        <section className="section" aria-labelledby="common-docs-heading">
          <div className="container-wide max-w-4xl">
            <h2 id="common-docs-heading" className="font-display font-800 text-2xl text-gray-900 mb-6">
              Commonly Required Documents
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  doc: 'Registration Certificate (RC)',
                  desc: 'The primary document proving ownership of the vehicle. This is typically essential. Keep the original handy.',
                  required: true,
                },
                {
                  doc: 'Valid Photo ID Proof',
                  desc: 'Government-issued ID such as Aadhar card, PAN card, Driving Licence, or Passport.',
                  required: true,
                },
                {
                  doc: 'Address Proof',
                  desc: 'In some cases, an address proof document may be requested. This could be the same as your ID document.',
                  required: false,
                },
                {
                  doc: 'Insurance Document',
                  desc: 'If available, the current or most recent insurance certificate may be requested.',
                  required: false,
                },
              ].map((d) => (
                <div key={d.doc} className="card-surface p-5">
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${d.required ? 'bg-red-50' : 'bg-gray-50'}`}>
                      <FileText className={`w-4 h-4 ${d.required ? 'text-[#c62828]' : 'text-gray-500'}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display font-600 text-gray-900 text-sm">{d.doc}</h3>
                        <span className={`badge text-xs ${d.required ? 'badge-green' : 'badge-gray'}`}>
                          {d.required ? 'Commonly Required' : 'May Be Needed'}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">{d.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Situation-Dependent */}
        <section className="section bg-gray-50" aria-labelledby="situational-docs-heading">
          <div className="container-wide max-w-4xl">
            <h2 id="situational-docs-heading" className="font-display font-800 text-2xl text-gray-900 mb-2">
              Situation-Dependent Documents
            </h2>
            <p className="text-gray-600 text-sm mb-6">
              These may or may not be needed depending on your specific circumstances.
            </p>
            <div className="space-y-3">
              {[
                {
                  situation: 'Bike Under Finance / Loan',
                  doc: 'No Objection Certificate (NOC)',
                  desc: 'If the bike has an active or recently closed loan, a NOC from the lender (bank or NBFC) confirming the loan is cleared may be required.',
                },
                {
                  situation: 'Lost RC Book',
                  doc: 'Duplicate RC Application / Indemnity Bond',
                  desc: 'If the RC is lost, you may need to apply for a duplicate RC from the RTO, or provide an indemnity bond. This process and requirements vary by state.',
                },
                {
                  situation: 'Inherited or Gifted Bike',
                  doc: 'Succession Certificate or Gift Deed',
                  desc: 'If you inherited the bike or received it as a gift and the RC is in another person\'s name, additional documents proving transfer may be needed.',
                },
                {
                  situation: 'Accident-Damaged Bike',
                  doc: 'Insurance Claim Papers / Survey Report',
                  desc: 'For bikes that were in an accident and have insurance claims involved, relevant insurance documents may be requested.',
                },
              ].map((s) => (
                <details key={s.situation} className="group bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none">
                    <div>
                      <span className="font-display font-600 text-sm text-gray-900">{s.situation}</span>
                      <span className="block text-xs text-gray-500 mt-0.5">Required: {s.doc}</span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-600 group-open:rotate-180 transition-transform flex-shrink-0" />
                  </summary>
                  <div className="px-5 pb-4 border-t border-gray-200">
                    <p className="text-sm text-gray-700 leading-relaxed pt-3">{s.desc}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* RTO Section */}
        <section className="section" aria-labelledby="rto-heading">
          <div className="container-wide max-w-4xl">
            <h2 id="rto-heading" className="font-display font-800 text-2xl text-gray-900 mb-4">
              RTO & De-Registration
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              In India, scrapping a vehicle ideally involves notifying the Regional Transport Office (RTO) so the vehicle is formally de-registered. This is important to ensure you are not held responsible for any violations or taxes related to the vehicle after it is scrapped.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  point: 'De-registration Process',
                  desc: 'The process for de-registering a scrapped vehicle varies by state. Some states have formalized processes, others may require a visit to the RTO.',
                },
                {
                  point: 'Certificate of Deposit',
                  desc: 'For registered vehicle scrapping facilities, a Certificate of Deposit may be issued. Requirements depend on applicable rules in your state.',
                },
                {
                  point: 'Scrappage Policy',
                  desc: 'India\'s vehicle scrappage policy includes provisions for end-of-life vehicles. Requirements and benefits depend on the vehicle age and type.',
                },
                {
                  point: 'State-Level Variations',
                  desc: 'Document requirements and RTO procedures differ across states. Always check with your local RTO or consult a professional.',
                },
              ].map((p) => (
                <div key={p.point} className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4">
                  <CheckCircle2 className="w-4 h-4 text-[#c62828] flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-600 text-sm text-gray-900 mb-1">{p.point}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-white border border-red-800/20 rounded-xl p-5">
              <h3 className="font-display font-600 text-gray-900 mb-2">Legal Disclaimer</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                The information on this page is provided for general guidance only. It does not constitute legal advice. Document requirements for vehicle scrapping are subject to applicable central and state laws, RTO rules, and individual circumstances. We strongly recommend verifying requirements with your local RTO or consulting a legal professional before proceeding.
              </p>
            </div>

            <div className="mt-6">
              <Link href="/contact" id="documents-contact-cta" className="btn btn-primary">
                Contact Us With Questions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <JsonLd
          data={buildWebPageGraph({
            path: '/documents-required',
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            breadcrumbs: [
              { name: 'Home', path: '/' },
              { name: 'Documents Required', path: '/documents-required' },
            ],
          })}
        />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}

import { useState } from 'react'
import { X, Search, BookOpen, ShieldCheck, HelpCircle, ChevronRight, FileText } from 'lucide-react'
import { useDashboard } from '@/context/DashboardContext'
import { toast } from 'sonner'

const FAQS = [
  {
    question: 'How do I add or import new orders in bulk?',
    answer:
      'You can add single orders using the "+ New Order" button on the Order List section or import CSV files directly by going to Products > Inventory or Orders > All Orders.',
  },
  {
    question: 'How are the monthly/yearly revenue projections calculated?',
    answer:
      'Projections are aggregated in real time from all marked delivered orders plus historical offline and online sales trends displayed in the Orders Analytics chart.',
  },
  {
    question: 'What is the policy for processing customer refunds?',
    answer:
      'When an order status is marked as "Returned", our automated system triggers an internal settlement workflow and updates your key metrics overview instantly.',
  },
  {
    question: 'Can I customize the concentric ring chart in Earnings Breakdown?',
    answer:
      'Yes, you can click on the three dots (...) menu on the Earnings card to filter revenue channels or download custom data export formats.',
  },
]

export default function HelpCentreModal() {
  const { helpOpen, setHelpOpen } = useDashboard()
  const [search, setSearch] = useState('')
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  if (!helpOpen) return null

  const filteredFaqs = FAQS.filter(
    (f) =>
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase()),
  )

  const handleArticleClick = (title: string) => {
    toast.info(`Opened guide: "${title}"`)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-sm transition-opacity"
        onClick={() => setHelpOpen(false)}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-dialog-title"
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E6EDFF] bg-white p-6 shadow-[0_20px_50px_-12px_rgba(27,29,41,0.25)] sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-[#F0F3FC] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 id="help-dialog-title" className="text-xl font-bold tracking-tight text-ink">
                Aeon Help Centre & Docs
              </h3>
              <p className="text-xs text-steel">Find answers, tutorials, and system documentation</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setHelpOpen(false)}
            aria-label="Close dialog"
            className="focus-ring rounded-lg p-2 text-steel hover:bg-brand-50 hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search input */}
        <div className="relative mt-5">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search FAQs, documentation, or keywords..."
            className="focus-ring w-full rounded-xl border border-[#EDF2FC] bg-[#FAFBFD] py-2.5 pl-10 pr-4 text-sm font-medium text-ink outline-none transition-colors hover:border-brand-600/40 focus:border-brand-600 focus:bg-white"
          />
        </div>

        {/* Quick Categories */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => handleArticleClick('Order Fulfillment Workflow')}
            className="focus-ring flex flex-col items-start rounded-xl border border-[#EDF2FC] bg-[#FAFBFD] p-3 text-left transition-colors hover:border-brand-600/40 hover:bg-brand-50/50"
          >
            <BookOpen className="h-5 w-5 text-brand-600" />
            <span className="mt-2 text-xs font-semibold text-ink">Order Fulfillment</span>
            <span className="text-[11px] text-steel">4 articles</span>
          </button>

          <button
            type="button"
            onClick={() => handleArticleClick('Payment Gateway & Settlements')}
            className="focus-ring flex flex-col items-start rounded-xl border border-[#EDF2FC] bg-[#FAFBFD] p-3 text-left transition-colors hover:border-brand-600/40 hover:bg-brand-50/50"
          >
            <ShieldCheck className="h-5 w-5 text-success" />
            <span className="mt-2 text-xs font-semibold text-ink">Billing & Payouts</span>
            <span className="text-[11px] text-steel">6 articles</span>
          </button>

          <button
            type="button"
            onClick={() => handleArticleClick('Inventory Synchronization Guide')}
            className="focus-ring flex flex-col items-start rounded-xl border border-[#EDF2FC] bg-[#FAFBFD] p-3 text-left transition-colors hover:border-brand-600/40 hover:bg-brand-50/50"
          >
            <FileText className="h-5 w-5 text-warning" />
            <span className="mt-2 text-xs font-semibold text-ink">Stock & Inventory</span>
            <span className="text-[11px] text-steel">3 articles</span>
          </button>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-steel">Frequently Asked Questions</h4>
          <div className="mt-3 space-y-2">
            {filteredFaqs.length === 0 ? (
              <p className="py-6 text-center text-sm text-steel">No matching help articles found.</p>
            ) : (
              filteredFaqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#EDF2FC] bg-white transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="focus-ring flex w-full items-center justify-between p-4 text-left text-sm font-semibold text-ink"
                  >
                    <span>{faq.question}</span>
                    <ChevronRight
                      className={`h-4 w-4 text-steel transition-transform duration-200 ${
                        openIndex === i ? 'rotate-90 text-brand-600' : ''
                      }`}
                    />
                  </button>
                  {openIndex === i && (
                    <div className="border-t border-[#F2F5FC] px-4 pb-4 pt-2 text-xs leading-relaxed text-steel">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end border-t border-[#F0F3FC] pt-4">
          <button
            type="button"
            onClick={() => setHelpOpen(false)}
            className="focus-ring rounded-xl bg-ink px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-soft"
          >
            Close Help Centre
          </button>
        </div>
      </div>
    </div>
  )
}

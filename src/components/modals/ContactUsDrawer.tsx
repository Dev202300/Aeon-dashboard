import React, { useState } from 'react'
import { X, Send, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react'
import { useDashboard } from '@/context/DashboardContext'
import { toast } from 'sonner'

export default function ContactUsDrawer() {
  const { contactOpen, setContactOpen } = useDashboard()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('General Support')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  if (!contactOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !message) {
      toast.error('Please fill in all required fields.')
      return
    }

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSent(true)
      toast.success('Your message has been sent to our customer success team!')
      setTimeout(() => {
        setSent(false)
        setName('')
        setEmail('')
        setMessage('')
        setContactOpen(false)
      }, 1500)
    }, 600)
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-sm transition-opacity"
        onClick={() => setContactOpen(false)}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md bg-white p-6 shadow-2xl sm:p-8">
          <div className="flex items-center justify-between border-b border-[#F0F3FC] pb-4">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-ink">Contact Support</h3>
              <p className="mt-1 text-xs text-steel">We typically reply in under 15 minutes.</p>
            </div>
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              className="focus-ring rounded-lg p-2 text-steel hover:bg-brand-50 hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {sent ? (
            <div className="mt-16 flex flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h4 className="mt-4 text-lg font-bold text-ink">Message Sent!</h4>
              <p className="mt-2 text-sm text-steel">Thank you. An agent will follow up shortly with your ticket.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-steel">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Marci Fumons"
                  className="focus-ring mt-1.5 w-full rounded-xl border border-[#EDF2FC] bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none transition-colors hover:border-brand-600/50 focus:border-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-steel">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="marci.fumons@aeon.design"
                  className="focus-ring mt-1.5 w-full rounded-xl border border-[#EDF2FC] bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none transition-colors hover:border-brand-600/50 focus:border-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-steel">
                  Department / Topic
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="focus-ring mt-1.5 w-full rounded-xl border border-[#EDF2FC] bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none transition-colors hover:border-brand-600/50 focus:border-brand-600"
                >
                  <option value="General Support">General Support</option>
                  <option value="Billing & Orders">Billing & Orders</option>
                  <option value="Inventory & Warehousing">Inventory & Warehousing</option>
                  <option value="Technical Issue">Technical Issue</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-steel">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your inquiry in detail..."
                  className="focus-ring mt-1.5 w-full rounded-xl border border-[#EDF2FC] bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none transition-colors hover:border-brand-600/50 focus:border-brand-600"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="focus-ring flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_-2px_rgba(52,122,226,0.4)] transition-colors hover:bg-brand-700 disabled:opacity-70"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>

              <div className="mt-8 space-y-3 rounded-xl border border-[#EDF2FC] bg-[#FAFBFD] p-4 text-xs text-steel">
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-brand-600" />
                  support@aeon-platform.com
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-brand-600" />
                  +1 (800) 555-0199 (Toll-Free)
                </p>
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-brand-600" />
                  San Francisco, CA 94107
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

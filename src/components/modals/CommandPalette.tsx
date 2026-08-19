import { useEffect, useState } from 'react'
import {
  Search,
  Package,
  ShoppingBag,
  BarChart3,
  Settings,
  HelpCircle,
  Plus,
  ArrowRight,
  ReceiptText,
} from 'lucide-react'
import { useDashboard } from '@/context/DashboardContext'

export default function CommandPalette() {
  const {
    commandOpen,
    setCommandOpen,
    setActiveSection,
    setOrderModalOpen,
    setSettingsOpen,
    setHelpOpen,
    orders,
    setViewingOrder,
  } = useDashboard()

  const [query, setQuery] = useState('')

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandOpen(!commandOpen)
      }
      if (e.key === 'Escape' && commandOpen) {
        setCommandOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [commandOpen, setCommandOpen])

  if (!commandOpen) return null

  const filteredOrders = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(query.toLowerCase()) ||
      o.customer.toLowerCase().includes(query.toLowerCase()) ||
      o.location.toLowerCase().includes(query.toLowerCase()),
  )

  const handleSelectNav = (section: any) => {
    setActiveSection(section)
    setCommandOpen(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-sm transition-opacity"
        onClick={() => setCommandOpen(false)}
        aria-hidden="true"
      />

      {/* Palette box */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#E6EDFF] bg-white shadow-[0_25px_60px_-15px_rgba(27,29,41,0.3)]"
      >
        <div className="flex items-center border-b border-[#F0F3FC] px-4 py-3.5">
          <Search className="h-5 w-5 text-steel" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, search orders, or jump to a section..."
            className="w-full bg-transparent px-3 text-sm font-medium text-ink outline-none placeholder:text-steel/70"
          />
          <kbd className="hidden sm:inline-flex items-center rounded-md border border-[#EDF2FC] bg-[#FAFBFD] px-2 py-0.5 text-[11px] font-semibold text-steel">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-3 space-y-4 text-xs">
          {/* Quick Actions */}
          <div>
            <p className="px-2 font-bold uppercase tracking-wider text-steel">Quick Actions</p>
            <div className="mt-1 space-y-1">
              <button
                type="button"
                onClick={() => {
                  setCommandOpen(false)
                  setOrderModalOpen(true)
                }}
                className="focus-ring flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium text-ink transition-colors hover:bg-brand-50"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <Plus className="h-4 w-4" />
                  </span>
                  <span>Create New Order</span>
                </div>
                <ArrowRight className="h-4 w-4 text-steel" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setCommandOpen(false)
                  setSettingsOpen(true)
                }}
                className="focus-ring flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium text-ink transition-colors hover:bg-brand-50"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <Settings className="h-4 w-4" />
                  </span>
                  <span>Open Store Settings</span>
                </div>
                <ArrowRight className="h-4 w-4 text-steel" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setCommandOpen(false)
                  setHelpOpen(true)
                }}
                className="focus-ring flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium text-ink transition-colors hover:bg-brand-50"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <HelpCircle className="h-4 w-4" />
                  </span>
                  <span>Open Help Centre FAQs</span>
                </div>
                <ArrowRight className="h-4 w-4 text-steel" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="px-2 font-bold uppercase tracking-wider text-steel">Navigation</p>
            <div className="mt-1 space-y-1">
              <button
                type="button"
                onClick={() => handleSelectNav('overview')}
                className="focus-ring flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-ink hover:bg-brand-50"
              >
                <BarChart3 className="h-4 w-4 text-steel" />
                <span>Overview Dashboard</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectNav('product-list')}
                className="focus-ring flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-ink hover:bg-brand-50"
              >
                <ShoppingBag className="h-4 w-4 text-steel" />
                <span>Product List & Catalog</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectNav('checkout')}
                className="focus-ring flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-ink hover:bg-brand-50"
              >
                <ReceiptText className="h-4 w-4 text-steel" />
                <span>Checkout Management</span>
              </button>
            </div>
          </div>

          {/* Filtered Orders Matching */}
          {query.trim() && (
            <div>
              <p className="px-2 font-bold uppercase tracking-wider text-steel">Orders ({filteredOrders.length})</p>
              <div className="mt-1 space-y-1">
                {filteredOrders.length === 0 ? (
                  <p className="px-3 py-2 text-steel">No orders found matching "{query}"</p>
                ) : (
                  filteredOrders.slice(0, 4).map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => {
                        setViewingOrder(o)
                        setCommandOpen(false)
                      }}
                      className="focus-ring flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium text-ink hover:bg-brand-50"
                    >
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4 text-brand-600" />
                        <span className="font-semibold">{o.id}</span>
                        <span className="text-steel">- {o.customer}</span>
                      </div>
                      <span className="text-xs text-brand-600 font-semibold">{o.status}</span>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

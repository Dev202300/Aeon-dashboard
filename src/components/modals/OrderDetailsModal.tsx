import { X, CheckCircle2, Truck, Package, Clock, Download, Printer } from 'lucide-react'
import { useDashboard } from '@/context/DashboardContext'
import { currency, type OrderStatus } from '@/data/dashboard'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

const STATUS_STYLES: Record<OrderStatus, { dot: string; pill: string }> = {
  'New Order': { dot: 'bg-success', pill: 'bg-success/10 text-success' },
  'In Progress': { dot: 'bg-warning', pill: 'bg-warning/10 text-warning' },
  Delivered: { dot: 'bg-brand-600', pill: 'bg-brand-50 text-brand-600' },
  Returned: { dot: 'bg-danger', pill: 'bg-danger/10 text-danger' },
}

export default function OrderDetailsModal() {
  const { viewingOrder, setViewingOrder, updateOrderStatus } = useDashboard()

  if (!viewingOrder) return null

  const status = STATUS_STYLES[viewingOrder.status]

  const handleDownloadInvoice = () => {
    toast.success(`Invoice for order ${viewingOrder.id} generated and downloaded!`)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-sm transition-opacity"
        onClick={() => setViewingOrder(null)}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-details-title"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E6EDFF] bg-white p-6 shadow-[0_20px_50px_-12px_rgba(27,29,41,0.25)] sm:p-8"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#F0F3FC] pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <Package className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h3 id="order-details-title" className="text-xl font-bold tracking-tight text-ink">
                  Order {viewingOrder.id}
                </h3>
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
                    status.pill,
                  )}
                >
                  <span className={cn('h-1.5 w-1.5 rounded-full', status.dot)} />
                  {viewingOrder.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-steel">Placed on {viewingOrder.date} • Reference #AEON-{viewingOrder.id.replace('#', '')}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setViewingOrder(null)}
            aria-label="Close dialog"
            className="focus-ring rounded-lg p-2 text-steel hover:bg-brand-50 hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Customer & Address Details */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#EDF2FC] bg-[#FAFBFD] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-steel">Customer Information</p>
            <p className="mt-2 text-base font-bold text-ink">{viewingOrder.customer}</p>
            <p className="text-xs text-steel">Verified Buyer</p>
            <p className="mt-2 text-xs text-ink-soft">Email: {viewingOrder.customer.toLowerCase().replace(/\s+/g, '.')}@example.com</p>
          </div>

          <div className="rounded-xl border border-[#EDF2FC] bg-[#FAFBFD] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-steel">Shipping Destination</p>
            <p className="mt-2 text-sm font-semibold text-ink">{viewingOrder.location}</p>
            <p className="text-xs text-steel">Standard Express Delivery (2-3 Days)</p>
            <p className="mt-2 text-xs font-medium text-brand-600">Tracking: TRK-982739482</p>
          </div>
        </div>

        {/* Order Timeline Progress */}
        <div className="mt-6 rounded-xl border border-[#EDF2FC] p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-steel">Order Timeline</p>
          <div className="mt-4 flex items-center justify-between gap-2 text-xs">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-white">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <span className="font-semibold text-ink">Created</span>
              <span className="text-[11px] text-steel">{viewingOrder.date}</span>
            </div>
            <div className="h-0.5 flex-1 bg-brand-600" />
            <div className="flex flex-col items-center gap-1.5 text-center">
              <div className={cn('flex h-8 w-8 items-center justify-center rounded-full text-white', viewingOrder.status !== 'New Order' ? 'bg-brand-600' : 'bg-steel/30')}>
                <Clock className="h-4 w-4" />
              </div>
              <span className="font-semibold text-ink">Processing</span>
              <span className="text-[11px] text-steel">In Progress</span>
            </div>
            <div className={cn('h-0.5 flex-1', viewingOrder.status === 'Delivered' ? 'bg-brand-600' : 'bg-steel/20')} />
            <div className="flex flex-col items-center gap-1.5 text-center">
              <div className={cn('flex h-8 w-8 items-center justify-center rounded-full text-white', viewingOrder.status === 'Delivered' ? 'bg-brand-600' : 'bg-steel/30')}>
                <Truck className="h-4 w-4" />
              </div>
              <span className="font-semibold text-ink">Shipped</span>
              <span className="text-[11px] text-steel">Carrier</span>
            </div>
          </div>
        </div>

        {/* Items and Financial Summary */}
        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-steel">Package Items Breakdown</p>
          <div className="mt-3 divide-y divide-[#F2F5FC] rounded-xl border border-[#EDF2FC]">
            <div className="flex items-center justify-between p-3.5 text-sm">
              <div>
                <p className="font-semibold text-ink">Selected Store Items (Order #{viewingOrder.id.replace('#', '')})</p>
                <p className="text-xs text-steel">Qty: 2 items • Express shipping</p>
              </div>
              <p className="font-bold text-ink">{currency.format(viewingOrder.amount)}</p>
            </div>
            <div className="flex items-center justify-between bg-[#FAFBFD] p-3.5 text-sm">
              <span className="font-medium text-steel">Subtotal</span>
              <span className="font-semibold text-ink">{currency.format(viewingOrder.amount * 0.9)}</span>
            </div>
            <div className="flex items-center justify-between bg-[#FAFBFD] p-3.5 text-sm">
              <span className="font-medium text-steel">Estimated Tax & Delivery</span>
              <span className="font-semibold text-ink">{currency.format(viewingOrder.amount * 0.1)}</span>
            </div>
            <div className="flex items-center justify-between bg-brand-50/50 p-4 text-base font-bold text-ink">
              <span>Total Paid</span>
              <span className="text-brand-600">{currency.format(viewingOrder.amount)}</span>
            </div>
          </div>
        </div>

        {/* Quick Status Change */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EDF2FC] bg-[#FAFBFD] p-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-steel">Quick Status Update</p>
            <p className="text-xs text-ink-soft">Change live state directly from this viewer</p>
          </div>
          <div className="flex items-center gap-2">
            {(['New Order', 'In Progress', 'Delivered', 'Returned'] as OrderStatus[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => updateOrderStatus(viewingOrder.id, s)}
                className={cn(
                  'focus-ring rounded-lg px-2.5 py-1 text-xs font-medium transition-colors',
                  viewingOrder.status === s
                    ? 'bg-brand-600 text-white'
                    : 'border border-[#EDF2FC] bg-white text-ink hover:bg-brand-50',
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F3FC] pt-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="focus-ring flex items-center gap-2 rounded-xl border border-[#EDF2FC] px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-brand-50"
            >
              <Printer className="h-4 w-4" />
              Print
            </button>
            <button
              type="button"
              onClick={handleDownloadInvoice}
              className="focus-ring flex items-center gap-2 rounded-xl border border-[#EDF2FC] px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-brand-50"
            >
              <Download className="h-4 w-4" />
              Download Invoice PDF
            </button>
          </div>
          <button
            type="button"
            onClick={() => setViewingOrder(null)}
            className="focus-ring rounded-xl bg-ink px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-soft"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  )
}

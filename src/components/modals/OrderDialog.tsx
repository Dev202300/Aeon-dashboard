import { useEffect, useState } from 'react'
import { X, AlertCircle } from 'lucide-react'
import { useDashboard } from '@/context/DashboardContext'
import { type OrderStatus } from '@/data/dashboard'
import { cn } from '@/lib/utils'

const STATUSES: OrderStatus[] = ['New Order', 'In Progress', 'Delivered', 'Returned']

export default function OrderDialog() {
  const { orderModalOpen, setOrderModalOpen, editingOrder, setEditingOrder, addOrder, updateOrder } =
    useDashboard()

  const [id, setId] = useState('')
  const [customer, setCustomer] = useState('')
  const [location, setLocation] = useState('')
  const [amount, setAmount] = useState('')
  const [status, setStatus] = useState<OrderStatus>('New Order')
  const [date, setDate] = useState('')
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  useEffect(() => {
    if (editingOrder) {
      setId(editingOrder.id)
      setCustomer(editingOrder.customer)
      setLocation(editingOrder.location)
      setAmount(editingOrder.amount.toString())
      setStatus(editingOrder.status)
      setDate(editingOrder.date)
    } else {
      const randomId = '#' + Math.floor(12600 + Math.random() * 900)
      const now = new Date()
      const formattedDate = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      setId(randomId)
      setCustomer('')
      setLocation('')
      setAmount('')
      setStatus('New Order')
      setDate(formattedDate)
    }
    setErrors({})
  }, [editingOrder, orderModalOpen])

  if (!orderModalOpen) return null

  const handleClose = () => {
    setOrderModalOpen(false)
    setEditingOrder(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: { [key: string]: string } = {}

    if (!customer.trim()) newErrors.customer = 'Customer name is required'
    if (!location.trim()) newErrors.location = 'Location / delivery address is required'
    const numAmount = parseFloat(amount)
    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      newErrors.amount = 'Please enter a valid positive amount'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    if (editingOrder) {
      updateOrder(editingOrder.id, {
        customer: customer.trim(),
        location: location.trim(),
        amount: numAmount,
        status,
        date: date || editingOrder.date,
      })
    } else {
      addOrder({
        id,
        customer: customer.trim(),
        location: location.trim(),
        amount: numAmount,
        status,
        date: date || 'Dec 22, 2021',
      })
    }

    handleClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-dialog-title"
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#E6EDFF] bg-white p-6 shadow-[0_20px_50px_-12px_rgba(27,29,41,0.25)] sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-[#F0F3FC] pb-4">
          <div>
            <h3 id="order-dialog-title" className="text-xl font-bold tracking-tight text-ink">
              {editingOrder ? 'Edit Order Details' : 'Create New Order'}
            </h3>
            <p className="mt-1 text-sm text-steel">
              {editingOrder ? `Modify order information for ${editingOrder.id}` : 'Fill in the customer and shipping details below.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close dialog"
            className="focus-ring rounded-lg p-2 text-steel hover:bg-brand-50 hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="order-id" className="block text-xs font-semibold uppercase tracking-wider text-steel">
                Order ID
              </label>
              <input
                id="order-id"
                type="text"
                disabled
                value={id}
                className="mt-1.5 w-full rounded-xl border border-[#EDF2FC] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-ink outline-none"
              />
            </div>
            <div>
              <label htmlFor="order-date" className="block text-xs font-semibold uppercase tracking-wider text-steel">
                Date
              </label>
              <input
                id="order-date"
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g. Dec 22, 2021"
                className="focus-ring mt-1.5 w-full rounded-xl border border-[#EDF2FC] bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none transition-colors hover:border-brand-600/50 focus:border-brand-600"
              />
            </div>
          </div>

          <div>
            <label htmlFor="order-customer" className="block text-xs font-semibold uppercase tracking-wider text-steel">
              Customer Name *
            </label>
            <input
              id="order-customer"
              type="text"
              value={customer}
              onChange={(e) => {
                setCustomer(e.target.value)
                if (errors.customer) setErrors((prev) => ({ ...prev, customer: '' }))
              }}
              placeholder="e.g. Sarah Jenkins"
              className={cn(
                'focus-ring mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none transition-colors',
                errors.customer ? 'border-danger focus:border-danger' : 'border-[#EDF2FC] hover:border-brand-600/50 focus:border-brand-600',
              )}
            />
            {errors.customer ? (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.customer}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="order-location" className="block text-xs font-semibold uppercase tracking-wider text-steel">
              Delivery Address / Location *
            </label>
            <input
              id="order-location"
              type="text"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value)
                if (errors.location) setErrors((prev) => ({ ...prev, location: '' }))
              }}
              placeholder="e.g. 742 Evergreen Terrace"
              className={cn(
                'focus-ring mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none transition-colors',
                errors.location ? 'border-danger focus:border-danger' : 'border-[#EDF2FC] hover:border-brand-600/50 focus:border-brand-600',
              )}
            />
            {errors.location ? (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.location}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="order-amount" className="block text-xs font-semibold uppercase tracking-wider text-steel">
                Amount ($ USD) *
              </label>
              <input
                id="order-amount"
                type="number"
                step="0.01"
                min="0"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  if (errors.amount) setErrors((prev) => ({ ...prev, amount: '' }))
                }}
                placeholder="249.99"
                className={cn(
                  'focus-ring mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none transition-colors',
                  errors.amount ? 'border-danger focus:border-danger' : 'border-[#EDF2FC] hover:border-brand-600/50 focus:border-brand-600',
                )}
              />
              {errors.amount ? (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.amount}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="order-status" className="block text-xs font-semibold uppercase tracking-wider text-steel">
                Order Status
              </label>
              <select
                id="order-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as OrderStatus)}
                className="focus-ring mt-1.5 w-full rounded-xl border border-[#EDF2FC] bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none transition-colors hover:border-brand-600/50 focus:border-brand-600"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-end gap-3 pt-4 border-t border-[#F0F3FC]">
            <button
              type="button"
              onClick={handleClose}
              className="focus-ring rounded-xl border border-[#EDF2FC] px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-brand-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="focus-ring rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_-2px_rgba(52,122,226,0.4)] transition-colors hover:bg-brand-700"
            >
              {editingOrder ? 'Save Changes' : 'Create Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

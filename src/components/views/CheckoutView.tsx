import { useState } from 'react'
import { ShoppingCart, CreditCard, CheckCircle2 } from 'lucide-react'
import { currency } from '@/data/dashboard'
import { toast } from 'sonner'

export default function CheckoutView() {
  const [items, setItems] = useState([
    { id: '1', name: 'Ultra-Comfort Wool Sweater (Size M)', price: 89.99, qty: 1 },
    { id: '2', name: 'Minimalist Leather Watch - Black Dial', price: 149.5, qty: 1 },
  ])
  const [completed, setCompleted] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'paypal'>('card')

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const shipping = items.length > 0 ? 15.0 : 0
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item))
        .filter((item) => item.qty > 0),
    )
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) {
      toast.error('Your cart is empty!')
      return
    }

    setCompleted(true)
    toast.success('Simulation order placed successfully!')
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-ink">Checkout Terminal</h2>
        <p className="mt-1 text-sm text-steel">Simulate POS point of sale, online cart processing, and invoice generation.</p>
      </div>

      {completed ? (
        <div className="card-surface p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h3 className="mt-4 text-xl font-bold text-ink">Order #12639 Processed!</h3>
          <p className="mt-2 text-sm text-steel">Payment verified via {paymentMethod.toUpperCase()}. Customer receipt generated.</p>
          <button
            type="button"
            onClick={() => {
              setCompleted(false)
              setItems([
                { id: '1', name: 'Ultra-Comfort Wool Sweater (Size M)', price: 89.99, qty: 1 },
                { id: '2', name: 'Minimalist Leather Watch - Black Dial', price: 149.5, qty: 1 },
              ])
            }}
            className="focus-ring mt-6 rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Start New Checkout
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1fr)_380px]">
          {/* Cart items */}
          <div className="card-surface p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-ink">
              <ShoppingCart className="h-5 w-5 text-brand-600" />
              Customer Cart Items ({items.length})
            </h3>

            <div className="mt-5 divide-y divide-[#F2F5FC]">
              {items.length === 0 ? (
                <p className="py-8 text-center text-sm text-steel">Cart is empty.</p>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-4">
                    <div>
                      <p className="text-sm font-semibold text-ink">{item.name}</p>
                      <p className="text-xs text-steel">{currency.format(item.price)} each</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center rounded-lg border border-[#EDF2FC]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="px-2.5 py-1 text-xs font-bold text-steel hover:text-ink"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-semibold text-ink">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="px-2.5 py-1 text-xs font-bold text-steel hover:text-ink"
                        >
                          +
                        </button>
                      </div>
                      <p className="min-w-[70px] text-right text-sm font-bold text-ink">
                        {currency.format(item.price * item.qty)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Payment & Summary */}
          <div className="card-surface flex flex-col justify-between p-6">
            <div>
              <h3 className="text-base font-bold text-ink">Order Summary</h3>

              <div className="mt-4 space-y-2 text-xs">
                <div className="flex justify-between text-steel">
                  <span>Subtotal</span>
                  <span className="font-semibold text-ink">{currency.format(subtotal)}</span>
                </div>
                <div className="flex justify-between text-steel">
                  <span>Standard Delivery</span>
                  <span className="font-semibold text-ink">{currency.format(shipping)}</span>
                </div>
                <div className="flex justify-between text-steel">
                  <span>Estimated Sales Tax (8%)</span>
                  <span className="font-semibold text-ink">{currency.format(tax)}</span>
                </div>
                <div className="flex justify-between border-t border-[#F0F3FC] pt-3 text-sm font-bold text-ink">
                  <span>Total Amount</span>
                  <span className="text-brand-600">{currency.format(total)}</span>
                </div>
              </div>

              {/* Payment selection */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-steel">Payment Method</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(['card', 'apple', 'paypal'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`focus-ring rounded-xl border p-2.5 text-center text-xs font-semibold transition-colors ${
                        paymentMethod === method
                          ? 'border-brand-600 bg-brand-50 text-brand-600'
                          : 'border-[#EDF2FC] bg-white text-steel hover:bg-brand-50/50'
                      }`}
                    >
                      {method === 'card' ? 'Credit Card' : method === 'apple' ? 'Apple Pay' : 'PayPal'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={items.length === 0}
              className="focus-ring mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_-2px_rgba(52,122,226,0.4)] transition-colors hover:bg-brand-700 disabled:opacity-50"
            >
              <CreditCard className="h-4 w-4" />
              Complete Payment ({currency.format(total)})
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

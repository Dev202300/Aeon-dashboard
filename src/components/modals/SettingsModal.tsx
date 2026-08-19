import { useState } from 'react'
import { X, Save, RotateCcw, Sliders, BellRing, Store } from 'lucide-react'
import { useDashboard } from '@/context/DashboardContext'
import { toast } from 'sonner'

export default function SettingsModal() {
  const { settingsOpen, setSettingsOpen, resetDemoData } = useDashboard()

  const [storeName, setStoreName] = useState('Aeon Boutique Flagship')
  const [currencyCode, setCurrencyCode] = useState('USD ($)')
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [refundAlerts, setRefundAlerts] = useState(true)
  const [lowStockAlerts, setLowStockAlerts] = useState(true)
  const [saving, setSaving] = useState(false)

  if (!settingsOpen) return null

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      toast.success('Store preferences saved successfully!')
      setSettingsOpen(false)
    }, 400)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-sm transition-opacity"
        onClick={() => setSettingsOpen(false)}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-dialog-title"
        className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E6EDFF] bg-white p-6 shadow-[0_20px_50px_-12px_rgba(27,29,41,0.25)] sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-[#F0F3FC] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Sliders className="h-5 w-5" />
            </div>
            <div>
              <h3 id="settings-dialog-title" className="text-xl font-bold tracking-tight text-ink">
                Dashboard & Store Settings
              </h3>
              <p className="text-xs text-steel">Manage your store details and notification preferences</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSettingsOpen(false)}
            aria-label="Close dialog"
            className="focus-ring rounded-lg p-2 text-steel hover:bg-brand-50 hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-6">
          {/* General Section */}
          <div className="space-y-4">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-steel">
              <Store className="h-4 w-4 text-brand-600" />
              General Store Info
            </h4>

            <div>
              <label className="block text-xs font-medium text-steel">Store Display Name</label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="focus-ring mt-1.5 w-full rounded-xl border border-[#EDF2FC] bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none transition-colors hover:border-brand-600/40 focus:border-brand-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-steel">Display Currency</label>
              <select
                value={currencyCode}
                onChange={(e) => setCurrencyCode(e.target.value)}
                className="focus-ring mt-1.5 w-full rounded-xl border border-[#EDF2FC] bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none transition-colors hover:border-brand-600/40 focus:border-brand-600"
              >
                <option value="USD ($)">USD ($) - United States Dollar</option>
                <option value="EUR (€)">EUR (€) - Euro</option>
                <option value="GBP (£)">GBP (£) - British Pound</option>
                <option value="CAD ($)">CAD ($) - Canadian Dollar</option>
              </select>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="space-y-3 border-t border-[#F0F3FC] pt-5">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-steel">
              <BellRing className="h-4 w-4 text-brand-600" />
              Notification Triggers
            </h4>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#EDF2FC] p-3.5 hover:bg-[#FAFBFD]">
              <div>
                <p className="text-sm font-semibold text-ink">New Order Alerts</p>
                <p className="text-xs text-steel">Receive real-time push notifications when orders are placed</p>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="h-4 w-4 rounded accent-brand-600"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#EDF2FC] p-3.5 hover:bg-[#FAFBFD]">
              <div>
                <p className="text-sm font-semibold text-ink">Customer Refund Alerts</p>
                <p className="text-xs text-steel">Notify management when items are marked returned</p>
              </div>
              <input
                type="checkbox"
                checked={refundAlerts}
                onChange={(e) => setRefundAlerts(e.target.checked)}
                className="h-4 w-4 rounded accent-brand-600"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#EDF2FC] p-3.5 hover:bg-[#FAFBFD]">
              <div>
                <p className="text-sm font-semibold text-ink">Low Stock Reminders</p>
                <p className="text-xs text-steel">Trigger alert when inventory drops below 10 units</p>
              </div>
              <input
                type="checkbox"
                checked={lowStockAlerts}
                onChange={(e) => setLowStockAlerts(e.target.checked)}
                className="h-4 w-4 rounded accent-brand-600"
              />
            </label>
          </div>

          {/* Reset Demo Data Section */}
          <div className="rounded-xl border border-dashed border-steel/30 bg-[#FAFBFD] p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-ink">Reset Demo Data</p>
                <p className="text-[11px] text-steel">Revert all modified orders and metrics to factory defaults</p>
              </div>
              <button
                type="button"
                onClick={resetDemoData}
                className="focus-ring flex items-center gap-1.5 rounded-lg border border-[#EDF2FC] bg-white px-3 py-1.5 text-xs font-semibold text-danger transition-colors hover:bg-danger/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Data
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 border-t border-[#F0F3FC] pt-4">
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="focus-ring rounded-xl border border-[#EDF2FC] px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-brand-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="focus-ring flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_-2px_rgba(52,122,226,0.4)] transition-colors hover:bg-brand-700 disabled:opacity-70"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Preferences'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

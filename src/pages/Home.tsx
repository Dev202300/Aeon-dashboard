import { useEffect, useState } from 'react'
import Sidebar, { SidebarContent } from '@/components/Sidebar'
import PageHeader from '@/components/PageHeader'
import StatsOverview from '@/components/StatsOverview'
import OrdersAnalytics from '@/components/OrdersAnalytics'
import EarningsCard from '@/components/EarningsCard'
import OrderTable from '@/components/OrderTable'
import ProductView from '@/components/views/ProductView'
import CheckoutView from '@/components/views/CheckoutView'
import OrderDialog from '@/components/modals/OrderDialog'
import OrderDetailsModal from '@/components/modals/OrderDetailsModal'
import ContactUsDrawer from '@/components/modals/ContactUsDrawer'
import HelpCentreModal from '@/components/modals/HelpCentreModal'
import SettingsModal from '@/components/modals/SettingsModal'
import CommandPalette from '@/components/modals/CommandPalette'
import DeleteConfirmDialog from '@/components/modals/DeleteConfirmDialog'
import { useDashboard } from '@/context/DashboardContext'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const {
    activeSection,
    logoutConfirmOpen,
    setLogoutConfirmOpen,
  } = useDashboard()

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleConfirmLogout = () => {
    setLogoutConfirmOpen(false)
    toast.info('You have logged out of Aeon Platform.')
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'product-list':
      case 'categories':
      case 'inventory':
        return <ProductView />
      case 'checkout':
        return <CheckoutView />
      case 'all-orders':
      case 'refunds':
      case 'shipments':
      case 'overview':
      default:
        return (
          <>
            <StatsOverview />
            <div className="grid grid-cols-1 gap-7 xl:grid-cols-[minmax(0,1fr)_360px]">
              <OrdersAnalytics />
              <EarningsCard />
            </div>
            <OrderTable />
          </>
        )
    }
  }

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />

      {/* Mobile navigation drawer */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-ink/40 transition-opacity duration-300 lg:hidden',
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-[280px] bg-white shadow-2xl transition-transform duration-300 lg:hidden',
          menuOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <SidebarContent onNavigate={() => setMenuOpen(false)} />
      </div>

      <main className="min-w-0 flex-1 px-4 pb-10 pt-8 sm:px-8 lg:px-12 lg:pt-12">
        <div className="mx-auto max-w-[1380px] space-y-7">
          <PageHeader onMenuClick={() => setMenuOpen(true)} />
          {renderContent()}
        </div>
      </main>

      {/* Global Interactive Overlays */}
      <OrderDialog />
      <OrderDetailsModal />
      <ContactUsDrawer />
      <HelpCentreModal />
      <SettingsModal />
      <CommandPalette />

      {/* Log Out Confirm Modal */}
      <DeleteConfirmDialog
        open={logoutConfirmOpen}
        title="Confirm Log Out"
        description="Are you sure you want to log out of the Aeon dashboard? You will be redirected to the sign-in screen."
        confirmLabel="Log Out"
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutConfirmOpen(false)}
      />
    </div>
  )
}

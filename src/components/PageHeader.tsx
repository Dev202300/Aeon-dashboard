import { useState, useRef, useEffect } from 'react'
import {
  Bell,
  ChevronDown,
  Menu,
  Search,
  Trash2,
  User,
  Settings,
  LogOut,
  Command,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import avatarImg from '@/assets/avatar.png'
import { useDashboard } from '@/context/DashboardContext'
import { toast } from 'sonner'

interface PageHeaderProps {
  onMenuClick: () => void
}

export default function PageHeader({ onMenuClick }: PageHeaderProps) {
  const {
    searchQuery,
    setSearchQuery,
    setCommandOpen,
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotifications,
    setSettingsOpen,
    setLogoutConfirmOpen,
    activeSection,
  } = useDashboard()

  const [searchOpen, setSearchOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const notifRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false)
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  const getHeaderTitle = () => {
    switch (activeSection) {
      case 'product-list':
        return 'Product Catalog'
      case 'categories':
        return 'Categories & Classification'
      case 'inventory':
        return 'Inventory & Stock Logistics'
      case 'all-orders':
        return 'All Customer Orders'
      case 'refunds':
        return 'Customer Return & Refunds'
      case 'shipments':
        return 'Shipments & Logistics'
      case 'checkout':
        return 'Checkout Terminal'
      default:
        return 'Welcome Back, Marci'
    }
  }

  const getHeaderSubtitle = () => {
    switch (activeSection) {
      case 'product-list':
      case 'categories':
      case 'inventory':
        return 'Monitor SKUs, inventory replenishment, and active catalog items'
      case 'checkout':
        return 'Manage live point-of-sale transactions and pending basket checkouts'
      default:
        return 'Here is the information about all your orders'
    }
  }

  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="focus-ring mt-1.5 rounded-lg p-2 text-ink hover:bg-brand-50 lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
        <div>
          <h1 className="text-[28px] font-bold leading-tight tracking-tight text-ink sm:text-[32px]">
            {getHeaderTitle()}
          </h1>
          <p className="mt-2 text-[15px] font-medium text-steel">
            {getHeaderSubtitle()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Search */}
        <div
          className={cn(
            'flex items-center overflow-hidden rounded-full transition-all duration-300',
            searchOpen ? 'w-56 border border-[#E6EDFF] bg-white pl-3 sm:w-72' : 'w-10',
          )}
        >
          <button
            type="button"
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            onClick={() => setSearchOpen((v) => !v)}
            className="focus-ring shrink-0 rounded-full p-2.5 text-ink transition-colors hover:bg-brand-50"
          >
            <Search className="h-[22px] w-[22px]" strokeWidth={1.8} />
          </button>
          {searchOpen ? (
            <div className="flex flex-1 items-center pr-2">
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search orders, customers..."
                aria-label="Search orders"
                className="w-full bg-transparent py-2 pr-2 text-sm text-ink outline-none placeholder:text-steel/70"
              />
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                title="Command Palette (Ctrl+K / Cmd+K)"
                className="hidden rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-bold text-brand-600 sm:inline-block"
              >
                ⌘K
              </button>
            </div>
          ) : null}
        </div>

        {/* Notifications Popover */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            aria-label={`Notifications, ${unreadCount} unread`}
            onClick={() => setNotifOpen((v) => !v)}
            className="focus-ring relative rounded-full p-2.5 text-ink transition-colors hover:bg-brand-50"
          >
            <Bell className="h-[22px] w-[22px]" strokeWidth={1.8} />
            {unreadCount > 0 ? (
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-danger ring-2 ring-white"
              />
            ) : null}
          </button>

          {notifOpen && (
            <div className="absolute right-0 z-40 mt-2 w-80 sm:w-96 overflow-hidden rounded-2xl border border-[#E6EDFF] bg-white shadow-[0_15px_40px_-10px_rgba(27,29,41,0.2)]">
              <div className="flex items-center justify-between border-b border-[#F0F3FC] px-4 py-3 bg-[#FAFBFD]">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-ink">Notifications</h4>
                  {unreadCount > 0 && (
                    <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-600">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs">
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllAsRead}
                      className="text-xs font-semibold text-brand-600 hover:underline"
                    >
                      Mark read
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={clearNotifications}
                    className="p-1 text-steel hover:text-danger"
                    title="Clear all"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="max-h-72 divide-y divide-[#F2F5FC] overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="py-8 text-center text-xs text-steel">No notifications right now.</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markAsRead(n.id)}
                      className={cn(
                        'flex cursor-pointer items-start gap-3 p-3.5 text-left transition-colors hover:bg-brand-50/40',
                        n.unread ? 'bg-brand-50/20' : '',
                      )}
                    >
                      <span
                        className={cn(
                          'mt-1.5 h-2 w-2 shrink-0 rounded-full',
                          n.unread ? 'bg-brand-600' : 'bg-steel/30',
                        )}
                      />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-ink">{n.title}</p>
                        <p className="mt-0.5 text-xs text-steel">{n.description}</p>
                        <span className="mt-1 block text-[10px] text-steel/80">{n.time}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User profile dropdown */}
        <div ref={profileRef} className="relative">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((v) => !v)}
            aria-label="Account menu for Marci Fumons"
            className="focus-ring flex items-center gap-3 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-brand-50"
          >
            <img
              src={avatarImg}
              alt=""
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[#E6EDFF]"
            />
            <span className="hidden text-[15px] font-medium text-ink sm:block">Marci Fumons</span>
            <ChevronDown
              className={cn(
                'hidden h-4 w-4 text-steel transition-transform sm:block',
                profileOpen ? 'rotate-180' : '',
              )}
            />
          </button>

          {profileOpen && (
            <div className="absolute right-0 z-40 mt-2 w-56 overflow-hidden rounded-2xl border border-[#E6EDFF] bg-white py-1.5 shadow-[0_15px_40px_-10px_rgba(27,29,41,0.2)]">
              <div className="border-b border-[#F0F3FC] px-4 py-3">
                <p className="text-sm font-bold text-ink">Marci Fumons</p>
                <p className="text-xs text-steel">marci.fumons@aeon.design</p>
              </div>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false)
                    toast.info('Profile: Marci Fumons (Store Administrator)')
                  }}
                  className="focus-ring flex w-full items-center gap-3 px-4 py-2.5 text-left text-xs font-medium text-ink transition-colors hover:bg-brand-50"
                >
                  <User className="h-4 w-4 text-steel" />
                  My Profile
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false)
                    setSettingsOpen(true)
                  }}
                  className="focus-ring flex w-full items-center gap-3 px-4 py-2.5 text-left text-xs font-medium text-ink transition-colors hover:bg-brand-50"
                >
                  <Settings className="h-4 w-4 text-steel" />
                  Store Settings
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false)
                    setCommandOpen(true)
                  }}
                  className="focus-ring flex w-full items-center justify-between px-4 py-2.5 text-left text-xs font-medium text-ink transition-colors hover:bg-brand-50"
                >
                  <div className="flex items-center gap-3">
                    <Command className="h-4 w-4 text-steel" />
                    Command Menu
                  </div>
                  <span className="text-[10px] text-steel font-semibold">⌘K</span>
                </button>
              </div>

              <div className="border-t border-[#F0F3FC] pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false)
                    setLogoutConfirmOpen(true)
                  }}
                  className="focus-ring flex w-full items-center gap-3 px-4 py-2.5 text-left text-xs font-semibold text-danger transition-colors hover:bg-danger/5"
                >
                  <LogOut className="h-4 w-4" />
                  Log out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

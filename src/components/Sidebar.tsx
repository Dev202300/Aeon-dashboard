import { useState } from 'react'
import {
  BarChart3,
  ShoppingBag,
  User,
  ReceiptText,
  Settings,
  ChevronDown,
  CircleAlert,
  MessageCircleMore,
  LogOut,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useDashboard, type ActiveNavSection } from '@/context/DashboardContext'

interface NavSubItem {
  label: string
  section: ActiveNavSection
}

interface NavItem {
  label: string
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  section?: ActiveNavSection
  badge?: number
  children?: NavSubItem[]
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="focus-ring flex items-center gap-3 rounded-lg text-left"
      aria-label="Aeon home"
    >
      <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
        <span className="h-[13px] w-[13px] rounded-[4px] bg-brand-600" />
        <span className="h-[13px] w-[13px]" />
        <span className="h-[13px] w-[13px] rounded-[4px] bg-brand-600" />
        <span className="h-[13px] w-[13px] rounded-[4px] bg-brand-600" />
      </span>
      <span className="text-[26px] font-bold tracking-tight text-ink">Aeon</span>
    </button>
  )
}

function NavRow({
  item,
  activeSection,
  onSelect,
}: {
  item: NavItem
  activeSection: ActiveNavSection
  onSelect: (sec: ActiveNavSection) => void
}) {
  const hasChildren = Boolean(item.children?.length)
  const isChildActive = item.children?.some((c) => c.section === activeSection)
  const isSelfActive = item.section === activeSection || (item.label === 'Overview' && activeSection === 'overview')
  const isActive = isSelfActive || isChildActive

  const [open, setOpen] = useState(isActive)

  const base =
    'focus-ring group flex w-full items-center gap-4 rounded-xl px-3 py-3 text-[15px] font-medium transition-colors'
  const color = isActive
    ? 'text-brand-600 font-semibold'
    : 'text-steel hover:bg-brand-50/60 hover:text-ink'

  const handleClick = () => {
    if (hasChildren) {
      setOpen((v) => !v)
      if (item.children?.[0]) {
        onSelect(item.children[0].section)
      }
    } else if (item.section) {
      onSelect(item.section)
    }
  }

  return (
    <li>
      <div className="relative">
        <button
          type="button"
          aria-current={isActive ? 'page' : undefined}
          aria-expanded={hasChildren ? open : undefined}
          onClick={handleClick}
          className={cn(base, color)}
        >
          <item.icon className="h-[22px] w-[22px]" strokeWidth={1.8} />
          <span className="flex-1 text-left">{item.label}</span>
          {item.badge ? (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[11px] font-semibold text-white">
              {item.badge}
            </span>
          ) : null}
          {hasChildren ? (
            <ChevronDown
              className={cn('h-4 w-4 transition-transform duration-200', open && 'rotate-180')}
            />
          ) : null}
        </button>
        {isActive ? (
          <span
            aria-hidden="true"
            className="absolute -right-3 top-1/2 h-8 w-[5px] -translate-y-1/2 rounded-l-full bg-brand-600"
          />
        ) : null}
      </div>

      {hasChildren && open ? (
        <ul className="mt-1 space-y-1 pl-12">
          {item.children!.map((child) => {
            const childActive = activeSection === child.section
            return (
              <li key={child.label}>
                <button
                  type="button"
                  onClick={() => onSelect(child.section)}
                  className={cn(
                    'focus-ring block w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
                    childActive
                      ? 'bg-brand-50/80 font-semibold text-brand-600'
                      : 'text-steel hover:bg-brand-50/60 hover:text-ink',
                  )}
                >
                  {child.label}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </li>
  )
}

function FooterLink({
  icon: Icon,
  label,
  danger,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  label: string
  danger?: boolean
  onClick?: () => void
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className={cn(
          'focus-ring flex w-full items-center gap-4 rounded-xl px-3 py-3 text-[15px] font-medium transition-colors text-left',
          danger
            ? 'text-danger hover:bg-danger/5'
            : 'text-steel hover:bg-brand-50/60 hover:text-ink',
        )}
      >
        <Icon className="h-[22px] w-[22px]" strokeWidth={1.8} />
        {label}
      </button>
    </li>
  )
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const {
    activeSection,
    setActiveSection,
    setHelpOpen,
    setContactOpen,
    setSettingsOpen,
    setLogoutConfirmOpen,
  } = useDashboard()

  const navItems: NavItem[] = [
    { label: 'Overview', icon: BarChart3, section: 'overview' },
    {
      label: 'Product',
      icon: ShoppingBag,
      children: [
        { label: 'Product List', section: 'product-list' },
        { label: 'Categories', section: 'categories' },
        { label: 'Inventory', section: 'inventory' },
      ],
    },
    {
      label: 'Orders',
      icon: User,
      children: [
        { label: 'All Orders', section: 'all-orders' },
        { label: 'Refunds', section: 'refunds' },
        { label: 'Shipments', section: 'shipments' },
      ],
    },
    { label: 'Checkout', icon: ReceiptText, section: 'checkout', badge: 2 },
    { label: 'Setting', icon: Settings, section: 'settings' },
  ]

  const handleNav = (section: ActiveNavSection) => {
    if (section === 'settings') {
      setSettingsOpen(true)
    } else {
      setActiveSection(section)
    }
    if (onNavigate) onNavigate()
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-8 pt-10">
        <Logo onClick={() => handleNav('overview')} />
        {onNavigate ? (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close menu"
            className="focus-ring rounded-lg p-2 text-steel hover:bg-brand-50 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        ) : null}
      </div>

      <nav aria-label="Primary" className="mt-14 flex-1 px-5">
        <ul className="space-y-1.5">
          {navItems.map((item) => (
            <NavRow
              key={item.label}
              item={item}
              activeSection={activeSection}
              onSelect={handleNav}
            />
          ))}
        </ul>
      </nav>

      <nav aria-label="Support" className="px-5 pb-8">
        <ul className="space-y-1.5 border-t border-[#F0F3FC] pt-6">
          <FooterLink
            icon={CircleAlert}
            label="Help Centre"
            onClick={() => {
              setHelpOpen(true)
              if (onNavigate) onNavigate()
            }}
          />
          <FooterLink
            icon={MessageCircleMore}
            label="Contact us"
            onClick={() => {
              setContactOpen(true)
              if (onNavigate) onNavigate()
            }}
          />
          <FooterLink
            icon={LogOut}
            label="Log out"
            danger
            onClick={() => {
              setLogoutConfirmOpen(true)
              if (onNavigate) onNavigate()
            }}
          />
        </ul>
      </nav>
    </div>
  )
}

export default function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-[280px] shrink-0 border-r border-[#F0F3FC] bg-white lg:block">
      <SidebarContent />
    </aside>
  )
}

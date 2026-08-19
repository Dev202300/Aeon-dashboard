import React, { createContext, useContext, useEffect, useState, useMemo } from 'react'
import {
  orders as initialOrders,
  stats as initialStats,
  ordersAnalytics as initialAnalytics,
  type Order,
  type OrderStatus,
  type StatItemData,
  type OrderPoint,
} from '@/data/dashboard'
import { type Period } from '@/components/PeriodSelect'
import { toast } from 'sonner'

export interface NotificationItem {
  id: string
  title: string
  description: string
  time: string
  unread: boolean
  type: 'order' | 'refund' | 'user' | 'system'
}

export interface ProductItem {
  id: string
  sku: string
  name: string
  category: string
  stock: number
  price: number
  status: 'In Stock' | 'Low Stock' | 'Out of Stock'
  salesCount: number
}

const INITIAL_PRODUCTS: ProductItem[] = [
  { id: 'p1', sku: 'AEO-9921', name: 'Ultra-Comfort Wool Sweater', category: 'Apparel', stock: 45, price: 89.99, status: 'In Stock', salesCount: 312 },
  { id: 'p2', sku: 'AEO-9922', name: 'Minimalist Leather Watch', category: 'Accessories', stock: 12, price: 149.5, status: 'Low Stock', salesCount: 184 },
  { id: 'p3', sku: 'AEO-9923', name: 'Wireless Noise-Cancelling Buds', category: 'Electronics', stock: 88, price: 129.0, status: 'In Stock', salesCount: 540 },
  { id: 'p4', sku: 'AEO-9924', name: 'Ergonomic Desk Chair V2', category: 'Furniture', stock: 6, price: 299.0, status: 'Low Stock', salesCount: 95 },
  { id: 'p5', sku: 'AEO-9925', name: 'Organic Cotton Oxford Shirt', category: 'Apparel', stock: 0, price: 54.0, status: 'Out of Stock', salesCount: 420 },
  { id: 'p6', sku: 'AEO-9926', name: 'Matte Ceramic Coffee Mug (Set of 2)', category: 'Home', stock: 120, price: 32.0, status: 'In Stock', salesCount: 680 },
]

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: 'n1', title: 'New order received', description: 'Order #12638 was placed by Emma Watson ($320.00)', time: '5 mins ago', unread: true, type: 'order' },
  { id: 'n2', title: 'Refund request completed', description: 'Refund for order #12618 ($92.20) was processed', time: '1 hour ago', unread: true, type: 'refund' },
  { id: 'n3', title: 'Low stock alert', description: 'Ergonomic Desk Chair V2 is down to 6 units in inventory', time: '3 hours ago', unread: false, type: 'system' },
  { id: 'n4', title: 'New customer registration', description: 'David Miller created an account from Chicago', time: '1 day ago', unread: false, type: 'user' },
]

export type ActiveNavSection =
  | 'overview'
  | 'product-list'
  | 'categories'
  | 'inventory'
  | 'all-orders'
  | 'refunds'
  | 'shipments'
  | 'checkout'
  | 'settings'

interface DashboardContextType {
  // Navigation & View
  activeSection: ActiveNavSection
  setActiveSection: (section: ActiveNavSection) => void

  // Period
  period: Period
  setPeriod: (period: Period) => void

  // Global Search
  searchQuery: string
  setSearchQuery: (query: string) => void
  commandOpen: boolean
  setCommandOpen: (open: boolean) => void

  // Orders
  orders: Order[]
  addOrder: (order: Omit<Order, 'no'>) => void
  updateOrder: (id: string, updated: Partial<Order>) => void
  deleteOrder: (id: string) => void
  deleteMultipleOrders: (ids: string[]) => void
  updateOrderStatus: (id: string, status: OrderStatus) => void
  bulkUpdateStatus: (ids: string[], status: OrderStatus) => void

  // Products
  products: ProductItem[]
  addProduct: (product: ProductItem) => void
  deleteProduct: (id: string) => void

  // Notifications
  notifications: NotificationItem[]
  unreadCount: number
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  clearNotifications: () => void

  // Modals & Panels
  orderModalOpen: boolean
  setOrderModalOpen: (open: boolean) => void
  editingOrder: Order | null
  setEditingOrder: (order: Order | null) => void
  viewingOrder: Order | null
  setViewingOrder: (order: Order | null) => void
  contactOpen: boolean
  setContactOpen: (open: boolean) => void
  helpOpen: boolean
  setHelpOpen: (open: boolean) => void
  settingsOpen: boolean
  setSettingsOpen: (open: boolean) => void
  logoutConfirmOpen: boolean
  setLogoutConfirmOpen: (open: boolean) => void

  // Computed Stats & Analytics
  stats: StatItemData[]
  analyticsData: OrderPoint[]

  // Reset to demo data
  resetDemoData: () => void
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activeSection, setActiveSection] = useState<ActiveNavSection>('overview')
  const [period, setPeriod] = useState<Period>('Monthly')
  const [searchQuery, setSearchQuery] = useState('')
  const [commandOpen, setCommandOpen] = useState(false)

  // Modals & Drawers
  const [orderModalOpen, setOrderModalOpen] = useState(false)
  const [editingOrder, setEditingOrder] = useState<Order | null>(null)
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false)

  // Orders State with localStorage
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('aeon_orders')
      if (saved) return JSON.parse(saved)
    } catch {
      // ignore
    }
    return initialOrders
  })

  // Products State
  const [products, setProducts] = useState<ProductItem[]>(() => {
    try {
      const saved = localStorage.getItem('aeon_products')
      if (saved) return JSON.parse(saved)
    } catch {
      // ignore
    }
    return INITIAL_PRODUCTS
  })

  // Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    try {
      const saved = localStorage.getItem('aeon_notifications')
      if (saved) return JSON.parse(saved)
    } catch {
      // ignore
    }
    return INITIAL_NOTIFICATIONS
  })

  // Save to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('aeon_orders', JSON.stringify(orders))
    } catch {
      // ignore
    }
  }, [orders])

  useEffect(() => {
    try {
      localStorage.setItem('aeon_products', JSON.stringify(products))
    } catch {
      // ignore
    }
  }, [products])

  useEffect(() => {
    try {
      localStorage.setItem('aeon_notifications', JSON.stringify(notifications))
    } catch {
      // ignore
    }
  }, [notifications])

  // Order Actions
  const addOrder = (orderData: Omit<Order, 'no'>) => {
    const newOrder: Order = {
      ...orderData,
      no: 1,
    }
    setOrders((prev) => [newOrder, ...prev.map((o, idx) => ({ ...o, no: idx + 2 }))])
    
    // Add notification
    const newNotif: NotificationItem = {
      id: 'n_' + Date.now(),
      title: 'Order Created',
      description: `Order ${newOrder.id} for ${newOrder.customer} created successfully`,
      time: 'Just now',
      unread: true,
      type: 'order',
    }
    setNotifications((prev) => [newNotif, ...prev])
    toast.success(`Order ${newOrder.id} has been created successfully!`)
  }

  const updateOrder = (id: string, updated: Partial<Order>) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, ...updated } : o))
    )
    toast.success(`Order ${id} updated`)
  }

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    )
    toast.success(`Order ${id} status changed to ${status}`)
  }

  const deleteOrder = (id: string) => {
    setOrders((prev) => {
      const filtered = prev.filter((o) => o.id !== id)
      return filtered.map((o, idx) => ({ ...o, no: idx + 1 }))
    })
    toast.error(`Order ${id} has been deleted`)
  }

  const deleteMultipleOrders = (ids: string[]) => {
    setOrders((prev) => {
      const filtered = prev.filter((o) => !ids.includes(o.id))
      return filtered.map((o, idx) => ({ ...o, no: idx + 1 }))
    })
    toast.success(`${ids.length} orders deleted`)
  }

  const bulkUpdateStatus = (ids: string[], status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (ids.includes(o.id) ? { ...o, status } : o))
    )
    toast.success(`Updated ${ids.length} orders to ${status}`)
  }

  // Product Actions
  const addProduct = (product: ProductItem) => {
    setProducts((prev) => [product, ...prev])
    toast.success(`Product ${product.name} added`)
  }

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
    toast.success('Product deleted')
  }

  // Notification Actions
  const unreadCount = useMemo(() => {
    return notifications.filter((n) => n.unread).length
  }, [notifications])

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    )
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
    toast.info('All notifications marked as read')
  }

  const clearNotifications = () => {
    setNotifications([])
    toast.info('Notifications cleared')
  }

  // Dynamic Stats Overview computed based on live orders & period
  const stats = useMemo<StatItemData[]>(() => {
    const totalOrderCount = orders.length
    const refundedCount = orders.filter((o) => o.status === 'Returned').length

    return [
      {
        id: 'total-users',
        value: period === 'Daily' ? '12,420' : period === 'Weekly' ? '34,180' : period === 'Yearly' ? '340,920' : initialStats[0].value,
        label: 'Total users',
        icon: 'users',
        trendValue: period === 'Daily' ? '4.8' : '10.2',
        trendPercent: '+1.01% this ' + period.toLowerCase().replace('ly', ''),
        trend: 'up',
      },
      {
        id: 'total-products',
        value: period === 'Daily' ? '23,283.5' : (23000 + products.length * 100).toLocaleString('en-US'),
        label: 'Total products',
        icon: 'product',
        trendValue: '3.1',
        trendPercent: '+0.49% this ' + period.toLowerCase().replace('ly', ''),
        trend: 'up',
      },
      {
        id: 'total-orders',
        value: totalOrderCount > 0 ? (totalOrderCount * 5853).toLocaleString('en-US') : '0',
        label: 'Total orders',
        icon: 'check',
        trendValue: '2.56',
        trendPercent: totalOrderCount >= 8 ? '+3.4% this week' : '−0.91% this week',
        trend: totalOrderCount >= 8 ? 'up' : 'down',
      },
      {
        id: 'refunded',
        value: refundedCount > 0 ? (refundedCount * 31213).toLocaleString('en-US') : '0',
        label: 'Refunded',
        icon: 'refund',
        trendValue: '7.2',
        trendPercent: '+1.51% this ' + period.toLowerCase().replace('ly', ''),
        trend: 'up',
      },
    ]
  }, [orders, products, period])

  // Dynamic Chart Analytics based on period
  const analyticsData = useMemo<OrderPoint[]>(() => {
    if (period === 'Daily') {
      return [
        { date: 'Mon', month: 'Mon', offline: 18, online: 35, amount: 4800 },
        { date: 'Tue', month: 'Tue', offline: 26, online: 42, amount: 6200 },
        { date: 'Wed', month: 'Wed', offline: 34, online: 50, amount: 8100 },
        { date: 'Thu', month: 'Thu', offline: 40, online: 58, amount: 9600 },
        { date: 'Fri', month: 'Fri', offline: 55, online: 72, amount: 13200 },
        { date: 'Sat', month: 'Sat', offline: 65, online: 80, amount: 16400 },
        { date: 'Sun', month: 'Sun', offline: 48, online: 64, amount: 11000 },
      ]
    }
    if (period === 'Weekly') {
      return [
        { date: 'Week 1', month: 'W1', offline: 30, online: 45, amount: 24500 },
        { date: 'Week 2', month: 'W2', offline: 42, online: 60, amount: 38200 },
        { date: 'Week 3', month: 'W3', offline: 48, online: 65, amount: 42100 },
        { date: 'Week 4', month: 'W4', offline: 56, online: 74, amount: 52900 },
      ]
    }
    if (period === 'Yearly') {
      return [
        { date: '2020', month: '2020', offline: 25, online: 35, amount: 145000 },
        { date: '2021', month: '2021', offline: 38, online: 52, amount: 280000 },
        { date: '2022', month: '2022', offline: 52, online: 68, amount: 430000 },
        { date: '2023', month: '2023', offline: 64, online: 82, amount: 590000 },
      ]
    }
    return initialAnalytics
  }, [period])

  const resetDemoData = () => {
    localStorage.removeItem('aeon_orders')
    localStorage.removeItem('aeon_products')
    localStorage.removeItem('aeon_notifications')
    setOrders(initialOrders)
    setProducts(INITIAL_PRODUCTS)
    setNotifications(INITIAL_NOTIFICATIONS)
    toast.success('Demo data reset to default!')
  }

  return (
    <DashboardContext.Provider
      value={{
        activeSection,
        setActiveSection,
        period,
        setPeriod,
        searchQuery,
        setSearchQuery,
        commandOpen,
        setCommandOpen,
        orders,
        addOrder,
        updateOrder,
        deleteOrder,
        deleteMultipleOrders,
        updateOrderStatus,
        bulkUpdateStatus,
        products,
        addProduct,
        deleteProduct,
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        clearNotifications,
        orderModalOpen,
        setOrderModalOpen,
        editingOrder,
        setEditingOrder,
        viewingOrder,
        setViewingOrder,
        contactOpen,
        setContactOpen,
        helpOpen,
        setHelpOpen,
        settingsOpen,
        setSettingsOpen,
        logoutConfirmOpen,
        setLogoutConfirmOpen,
        stats,
        analyticsData,
        resetDemoData,
      }}
    >
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider')
  }
  return context
}

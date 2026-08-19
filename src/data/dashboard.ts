export type TrendDirection = 'up' | 'down'

export interface StatItemData {
  id: string
  value: string
  label: string
  icon: 'users' | 'product' | 'check' | 'refund'
  trendValue: string
  trendPercent: string
  trend: TrendDirection
}

export const stats: StatItemData[] = [
  {
    id: 'total-users',
    value: '89,935',
    label: 'Total users',
    icon: 'users',
    trendValue: '10.2',
    trendPercent: '+1.01% this week',
    trend: 'up',
  },
  {
    id: 'total-products',
    value: '23,283.5',
    label: 'Total products',
    icon: 'product',
    trendValue: '3.1',
    trendPercent: '+0.49% this week',
    trend: 'up',
  },
  {
    id: 'total-orders',
    value: '46,827',
    label: 'Total users',
    icon: 'check',
    trendValue: '2.56',
    trendPercent: '−0.91% this week',
    trend: 'down',
  },
  {
    id: 'refunded',
    value: '124,854',
    label: 'Refunded',
    icon: 'refund',
    trendValue: '7.2',
    trendPercent: '+1.51% this week',
    trend: 'up',
  },
]

export interface OrderPoint {
  date: string
  month: string
  offline: number
  online: number
  amount: number
}

/** Weekly points, Jan → Jul, shaped to match the reference curves. */
export const ordersAnalytics: OrderPoint[] = [
  { date: '3 Jan 2022', month: 'Jan', offline: 15, online: 33, amount: 24120.4 },
  { date: '10 Jan 2022', month: 'Jan', offline: 22, online: 31, amount: 31084.75 },
  { date: '17 Jan 2022', month: 'Jan', offline: 21, online: 26, amount: 28410.1 },
  { date: '24 Jan 2022', month: 'Jan', offline: 27, online: 22, amount: 26990.0 },
  { date: '31 Jan 2022', month: 'Jan', offline: 30, online: 27, amount: 33520.9 },
  { date: '7 Feb 2022', month: 'Feb', offline: 28, online: 24, amount: 30150.35 },
  { date: '14 Feb 2022', month: 'Feb', offline: 29, online: 36, amount: 41260.6 },
  { date: '21 Feb 2022', month: 'Feb', offline: 28, online: 32, amount: 36780.2 },
  { date: '28 Feb 2022', month: 'Feb', offline: 26, online: 31, amount: 35045.85 },
  { date: '7 Mar 2022', month: 'Mar', offline: 22, online: 40, amount: 44310.5 },
  { date: '14 Mar 2022', month: 'Mar', offline: 36, online: 48, amount: 52870.3 },
  { date: '21 Mar 2022', month: 'Mar', offline: 37, online: 48, amount: 52415.9 },
  { date: '28 Mar 2022', month: 'Mar', offline: 41, online: 55, amount: 56930.15 },
  { date: '4 Apr 2022', month: 'Apr', offline: 44, online: 58, amount: 58710.0 },
  { date: '15 Aug 2022', month: 'Apr', offline: 60, online: 57, amount: 59492.1 },
  { date: '11 Apr 2022', month: 'Apr', offline: 58, online: 60, amount: 61220.45 },
  { date: '18 Apr 2022', month: 'Apr', offline: 47, online: 61, amount: 60875.6 },
  { date: '25 Apr 2022', month: 'Apr', offline: 46, online: 68, amount: 68440.25 },
  { date: '2 May 2022', month: 'May', offline: 50, online: 72, amount: 72105.8 },
  { date: '9 May 2022', month: 'May', offline: 46, online: 65, amount: 65310.1 },
  { date: '16 May 2022', month: 'May', offline: 42, online: 66, amount: 64980.55 },
  { date: '23 May 2022', month: 'May', offline: 38, online: 61, amount: 59230.7 },
  { date: '30 May 2022', month: 'May', offline: 41, online: 65, amount: 63085.4 },
  { date: '6 Jun 2022', month: 'Jun', offline: 43, online: 62, amount: 61740.95 },
  { date: '13 Jun 2022', month: 'Jun', offline: 44, online: 69, amount: 67410.2 },
  { date: '20 Jun 2022', month: 'Jun', offline: 40, online: 60, amount: 57890.65 },
  { date: '27 Jun 2022', month: 'Jun', offline: 39, online: 50, amount: 50315.3 },
  { date: '4 Jul 2022', month: 'Jul', offline: 47, online: 49, amount: 51420.85 },
  { date: '11 Jul 2022', month: 'Jul', offline: 50, online: 51, amount: 53775.5 },
  { date: '18 Jul 2022', month: 'Jul', offline: 58, online: 52, amount: 55960.1 },
  { date: '25 Jul 2022', month: 'Jul', offline: 65, online: 50, amount: 58140.75 },
]

export interface EarningsSlice {
  id: string
  label: string
  value: number // percent of ring filled
  color: string
  trackColor: string
  gradient: [string, string]
}

export const earnings: EarningsSlice[] = [
  {
    id: 'trade',
    label: 'Trade',
    value: 78,
    color: '#347AE2',
    trackColor: '#E9F0FE',
    gradient: ['#347AE2', '#7DA9F2'],
  },
  {
    id: 'online',
    label: 'Online',
    value: 64,
    color: '#FF9500',
    trackColor: '#F4F6FF',
    gradient: ['#FF9500', '#FFC98A'],
  },
  {
    id: 'offline',
    label: 'Offline',
    value: 56,
    color: '#34C759',
    trackColor: '#F0F3FC',
    gradient: ['#34C759', '#A9E5BC'],
  },
]

export type OrderStatus = 'New Order' | 'In Progress' | 'Delivered' | 'Returned'

export interface Order {
  no: number
  id: string
  date: string
  customer: string
  location: string
  amount: number
  status: OrderStatus
}

export const orders: Order[] = [
  { no: 1, id: '#12594', date: 'Dec 1, 2021', customer: 'Frank Murlo', location: '312 S Wilmette Ave', amount: 847.69, status: 'New Order' },
  { no: 2, id: '#12595', date: 'Dec 3, 2021', customer: 'Sofia Delgado', location: '88 Meadowbrook Ln', amount: 129.99, status: 'In Progress' },
  { no: 3, id: '#12604', date: 'Dec 6, 2021', customer: 'James Whitfield', location: '904 Cedar Ridge Rd', amount: 2140.0, status: 'Delivered' },
  { no: 4, id: '#12611', date: 'Dec 9, 2021', customer: 'Priya Raman', location: '17 Harbor View Blvd', amount: 356.45, status: 'New Order' },
  { no: 5, id: '#12618', date: 'Dec 12, 2021', customer: 'Tomasz Nowak', location: '650 N Milwaukee Ave', amount: 92.2, status: 'Returned' },
  { no: 6, id: '#12623', date: 'Dec 15, 2021', customer: 'Amara Okafor', location: '221B Bakerston St', amount: 1510.75, status: 'Delivered' },
  { no: 7, id: '#12630', date: 'Dec 18, 2021', customer: 'Lena Fischer', location: '45 Elm Grove Way', amount: 678.3, status: 'In Progress' },
  { no: 8, id: '#12637', date: 'Dec 21, 2021', customer: 'Rafael Mendes', location: '10 Sunset Strip, Apt 4', amount: 243.58, status: 'New Order' },
]

export const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

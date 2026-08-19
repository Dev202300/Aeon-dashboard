import { useMemo, useState, useRef, useEffect } from 'react'
import {
  ArrowDownUp,
  MoreHorizontal,
  Plus,
  Eye,
  Edit2,
  Trash2,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import PeriodSelect from '@/components/PeriodSelect'
import { currency, type Order, type OrderStatus } from '@/data/dashboard'
import { useDashboard } from '@/context/DashboardContext'
import DeleteConfirmDialog from '@/components/modals/DeleteConfirmDialog'

type SortKey = 'no' | 'id' | 'date' | 'customer' | 'location' | 'amount' | 'status'
type SortDir = 'asc' | 'desc'

const STATUS_STYLES: Record<OrderStatus, { dot: string; pill: string }> = {
  'New Order': { dot: 'bg-success', pill: 'bg-success/10 text-success' },
  'In Progress': { dot: 'bg-warning', pill: 'bg-warning/10 text-warning' },
  Delivered: { dot: 'bg-brand-600', pill: 'bg-brand-50 text-brand-600' },
  Returned: { dot: 'bg-danger', pill: 'bg-danger/10 text-danger' },
}

const COMPARATORS: Record<SortKey, (a: Order, b: Order) => number> = {
  no: (a, b) => a.no - b.no,
  id: (a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }),
  date: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  customer: (a, b) => a.customer.localeCompare(b.customer),
  location: (a, b) => a.location.localeCompare(b.location),
  amount: (a, b) => a.amount - b.amount,
  status: (a, b) => a.status.localeCompare(b.status),
}

function SortableHeader({
  label,
  sortKey,
  activeKey,
  direction,
  onSort,
  className,
}: {
  label: string
  sortKey: SortKey
  activeKey: SortKey | null
  direction: SortDir
  onSort: (key: SortKey) => void
  className?: string
}) {
  return (
    <th scope="col" className={cn('px-4 py-4 font-medium', className)}>
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        aria-label={`Sort by ${label}`}
        className={cn(
          'focus-ring inline-flex items-center gap-1.5 rounded-md text-[15px] font-medium transition-colors hover:text-brand-600',
          activeKey === sortKey ? 'text-brand-600 font-semibold' : 'text-ink',
        )}
      >
        {label}
        <ArrowDownUp
          className={cn(
            'h-3.5 w-3.5 transition-transform duration-200',
            activeKey === sortKey && direction === 'desc' && 'rotate-180',
          )}
        />
      </button>
    </th>
  )
}

function RowActionMenu({
  order,
  onView,
  onEdit,
  onDelete,
  onStatusChange,
}: {
  order: Order
  onView: () => void
  onEdit: () => void
  onDelete: () => void
  onStatusChange: (status: OrderStatus) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={`Actions for order ${order.id}`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="focus-ring rounded-lg p-1.5 text-ink transition-colors hover:bg-brand-100"
      >
        <MoreHorizontal className="h-5 w-5" />
      </button>

      {open && (
        <div className="absolute right-0 z-30 mt-1 w-48 overflow-hidden rounded-xl border border-[#E6EDFF] bg-white py-1.5 shadow-[0_12px_32px_-8px_rgba(27,29,41,0.2)]">
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              onView()
            }}
            className="focus-ring flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-ink hover:bg-brand-50"
          >
            <Eye className="h-3.5 w-3.5 text-steel" />
            View Order Details
          </button>

          <button
            type="button"
            onClick={() => {
              setOpen(false)
              onEdit()
            }}
            className="focus-ring flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-ink hover:bg-brand-50"
          >
            <Edit2 className="h-3.5 w-3.5 text-steel" />
            Edit Order Info
          </button>

          <div className="my-1 border-t border-[#F2F5FC] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-steel">
            Change Status
          </div>

          {(['New Order', 'In Progress', 'Delivered', 'Returned'] as OrderStatus[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setOpen(false)
                onStatusChange(s)
              }}
              className="focus-ring flex w-full items-center justify-between px-3.5 py-1.5 text-left text-xs font-medium text-ink hover:bg-brand-50"
            >
              <span className="flex items-center gap-2">
                <span className={cn('h-2 w-2 rounded-full', STATUS_STYLES[s].dot)} />
                {s}
              </span>
              {order.status === s && <Check className="h-3 w-3 text-brand-600" />}
            </button>
          ))}

          <div className="my-1 border-t border-[#F2F5FC]" />

          <button
            type="button"
            onClick={() => {
              setOpen(false)
              onDelete()
            }}
            className="focus-ring flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-semibold text-danger hover:bg-danger/5"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete Order
          </button>
        </div>
      )}
    </div>
  )
}

export default function OrderTable() {
  const {
    orders,
    period,
    setPeriod,
    searchQuery,
    setSearchQuery,
    setOrderModalOpen,
    setEditingOrder,
    setViewingOrder,
    deleteOrder,
    deleteMultipleOrders,
    updateOrderStatus,
    bulkUpdateStatus,
    activeSection,
  } = useDashboard()

  const [sortKey, setSortKey] = useState<SortKey | null>(null)
  const [direction, setDirection] = useState<SortDir>('asc')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)
  const [showBulkDelete, setShowBulkDelete] = useState(false)

  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 6

  // Sync section filter
  useEffect(() => {
    if (activeSection === 'refunds') {
      setStatusFilter('Returned')
    } else if (activeSection === 'shipments') {
      setStatusFilter('In Progress')
    } else if (activeSection === 'all-orders' || activeSection === 'overview') {
      setStatusFilter('All')
    }
  }, [activeSection])

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setDirection((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setDirection('asc')
    }
  }

  // Filtered & Sorted orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.amount.toString().includes(searchQuery)

      const matchesStatus =
        statusFilter === 'All' ? true : order.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [orders, searchQuery, statusFilter])

  const sortedOrders = useMemo(() => {
    if (!sortKey) return filteredOrders
    const compare = COMPARATORS[sortKey]
    return [...filteredOrders].sort((a, b) =>
      direction === 'asc' ? compare(a, b) : compare(b, a),
    )
  }, [filteredOrders, sortKey, direction])

  // Paginated orders
  const totalPages = Math.max(1, Math.ceil(sortedOrders.length / pageSize))
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return sortedOrders.slice(start, start + pageSize)
  }, [sortedOrders, currentPage, pageSize])

  // Select all handler
  const allSelectedOnPage =
    paginatedOrders.length > 0 &&
    paginatedOrders.every((o) => selectedIds.includes(o.id))

  const toggleSelectAll = () => {
    if (allSelectedOnPage) {
      setSelectedIds((prev) =>
        prev.filter((id) => !paginatedOrders.some((o) => o.id === id)),
      )
    } else {
      const newIds = paginatedOrders.map((o) => o.id)
      setSelectedIds((prev) => Array.from(new Set([...prev, ...newIds])))
    }
  }

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    )
  }

  const handleConfirmSingleDelete = () => {
    if (deleteTarget) {
      deleteOrder(deleteTarget)
      setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget))
      setDeleteTarget(null)
    }
  }

  const handleConfirmBulkDelete = () => {
    deleteMultipleOrders(selectedIds)
    setSelectedIds([])
    setShowBulkDelete(false)
  }

  return (
    <section aria-label="Order list" className="card-surface p-5 sm:p-7">
      {/* Header controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-bold tracking-tight text-ink">Order List</h2>
          <button
            type="button"
            onClick={() => {
              setEditingOrder(null)
              setOrderModalOpen(true)
            }}
            className="focus-ring flex items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_3px_10px_-2px_rgba(52,122,226,0.4)] transition-colors hover:bg-brand-700"
          >
            <Plus className="h-4 w-4" />
            New Order
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Status Filter Pills */}
          <div className="flex items-center gap-1 overflow-x-auto rounded-xl border border-[#EDF2FC] bg-[#FAFBFD] p-1">
            {['All', 'New Order', 'In Progress', 'Delivered', 'Returned'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setStatusFilter(s)
                  setCurrentPage(1)
                }}
                className={cn(
                  'focus-ring rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors',
                  statusFilter === s
                    ? 'bg-white text-brand-600 shadow-[0_2px_6px_rgba(52,122,226,0.12)]'
                    : 'text-steel hover:text-ink',
                )}
              >
                {s}
              </button>
            ))}
          </div>

          <PeriodSelect value={period} onChange={setPeriod} />
        </div>
      </div>

      {/* Bulk action toolbar when items selected */}
      {selectedIds.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-100 bg-brand-50/70 px-4 py-2.5 text-xs">
          <span className="font-bold text-brand-700">
            {selectedIds.length} order{selectedIds.length > 1 ? 's' : ''} selected
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => bulkUpdateStatus(selectedIds, 'Delivered')}
              className="focus-ring rounded-lg bg-white px-2.5 py-1 font-semibold text-brand-600 shadow-xs hover:bg-brand-50"
            >
              Mark Delivered
            </button>
            <button
              type="button"
              onClick={() => bulkUpdateStatus(selectedIds, 'In Progress')}
              className="focus-ring rounded-lg bg-white px-2.5 py-1 font-semibold text-warning shadow-xs hover:bg-brand-50"
            >
              Mark In Progress
            </button>
            <button
              type="button"
              onClick={() => setShowBulkDelete(true)}
              className="focus-ring rounded-lg bg-danger px-2.5 py-1 font-semibold text-white shadow-xs hover:bg-danger/90"
            >
              Delete Selected
            </button>
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="text-steel hover:text-ink"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="-mx-5 mt-4 overflow-x-auto sm:-mx-7">
        <table className="w-full min-w-[920px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#EDF2FC]">
              <th scope="col" className="w-10 px-4 py-4 pl-8">
                <input
                  type="checkbox"
                  aria-label="Select all orders on page"
                  checked={allSelectedOnPage}
                  onChange={toggleSelectAll}
                  className="h-4 w-4 rounded accent-brand-600"
                />
              </th>
              <SortableHeader label="No" sortKey="no" activeKey={sortKey} direction={direction} onSort={handleSort} />
              <SortableHeader label="ID" sortKey="id" activeKey={sortKey} direction={direction} onSort={handleSort} />
              <SortableHeader label="Date" sortKey="date" activeKey={sortKey} direction={direction} onSort={handleSort} />
              <SortableHeader label="Customer Name" sortKey="customer" activeKey={sortKey} direction={direction} onSort={handleSort} />
              <SortableHeader label="Location" sortKey="location" activeKey={sortKey} direction={direction} onSort={handleSort} />
              <SortableHeader label="Amount" sortKey="amount" activeKey={sortKey} direction={direction} onSort={handleSort} />
              <SortableHeader label="Status Order" sortKey="status" activeKey={sortKey} direction={direction} onSort={handleSort} />
              <th scope="col" className="px-4 py-4 pr-9 text-[15px] font-medium text-ink">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedOrders.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-14 text-center">
                  <div className="mx-auto max-w-sm">
                    <p className="text-base font-semibold text-ink">No orders found</p>
                    <p className="mt-1 text-xs text-steel">
                      {searchQuery
                        ? `No records matching "${searchQuery}" in ${statusFilter} category.`
                        : 'There are currently no orders in this list.'}
                    </p>
                    {(searchQuery || statusFilter !== 'All') && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('')
                          setStatusFilter('All')
                        }}
                        className="focus-ring mt-3 rounded-lg border border-[#EDF2FC] bg-white px-3 py-1.5 text-xs font-semibold text-brand-600 hover:bg-brand-50"
                      >
                        Reset All Filters
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              paginatedOrders.map((order) => {
                const status = STATUS_STYLES[order.status]
                const isSelected = selectedIds.includes(order.id)

                return (
                  <tr
                    key={order.id}
                    className={cn(
                      'border-b border-[#F2F5FC] transition-colors last:border-0 hover:bg-brand-50/40',
                      isSelected ? 'bg-brand-50/30' : '',
                    )}
                  >
                    <td className="w-10 px-4 py-5 pl-8">
                      <input
                        type="checkbox"
                        aria-label={`Select order ${order.id}`}
                        checked={isSelected}
                        onChange={() => toggleSelectRow(order.id)}
                        className="h-4 w-4 rounded accent-brand-600"
                      />
                    </td>
                    <td className="px-4 py-5 text-[15px] text-ink">{order.no}</td>
                    <td className="px-4 py-5">
                      <button
                        type="button"
                        onClick={() => setViewingOrder(order)}
                        className="font-semibold text-brand-600 hover:underline"
                      >
                        {order.id}
                      </button>
                    </td>
                    <td className="px-4 py-5 text-[15px] text-ink">{order.date}</td>
                    <td className="px-4 py-5 text-[15px] font-medium text-ink">{order.customer}</td>
                    <td className="px-4 py-5 text-[15px] text-steel">{order.location}</td>
                    <td className="px-4 py-5 text-[15px] font-semibold text-ink">
                      {currency.format(order.amount)}
                    </td>
                    <td className="px-4 py-5">
                      <span
                        className={cn(
                          'inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold',
                          status.pill,
                        )}
                      >
                        <span className={cn('h-2 w-2 rounded-full', status.dot)} aria-hidden="true" />
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-5 pr-9">
                      <RowActionMenu
                        order={order}
                        onView={() => setViewingOrder(order)}
                        onEdit={() => {
                          setEditingOrder(order)
                          setOrderModalOpen(true)
                        }}
                        onDelete={() => setDeleteTarget(order.id)}
                        onStatusChange={(newStatus) => updateOrderStatus(order.id, newStatus)}
                      />
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0F3FC] pt-4 text-xs font-medium text-steel">
        <p>
          Showing <span className="font-semibold text-ink">{Math.min(sortedOrders.length, (currentPage - 1) * pageSize + 1)}</span> to{' '}
          <span className="font-semibold text-ink">{Math.min(sortedOrders.length, currentPage * pageSize)}</span> of{' '}
          <span className="font-semibold text-ink">{sortedOrders.length}</span> orders
        </p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="focus-ring flex h-8 w-8 items-center justify-center rounded-lg border border-[#EDF2FC] bg-white text-ink transition-colors hover:bg-brand-50 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setCurrentPage(p)}
              className={cn(
                'focus-ring flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold transition-colors',
                currentPage === p
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'border border-[#EDF2FC] bg-white text-ink hover:bg-brand-50',
              )}
            >
              {p}
            </button>
          ))}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="focus-ring flex h-8 w-8 items-center justify-center rounded-lg border border-[#EDF2FC] bg-white text-ink transition-colors hover:bg-brand-50 disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Delete Single Order Confirmation */}
      <DeleteConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Order Record"
        description={`Are you sure you want to permanently delete order ${deleteTarget}? This will remove it from all sales analytics.`}
        confirmLabel="Delete Order"
        onConfirm={handleConfirmSingleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {/* Bulk Delete Confirmation */}
      <DeleteConfirmDialog
        open={showBulkDelete}
        title="Delete Multiple Orders"
        description={`Are you sure you want to permanently delete ${selectedIds.length} selected orders?`}
        confirmLabel={`Delete ${selectedIds.length} Orders`}
        onConfirm={handleConfirmBulkDelete}
        onCancel={() => setShowBulkDelete(false)}
      />
    </section>
  )
}

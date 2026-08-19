import React, { useState } from 'react'
import { Plus, Search, Trash2 } from 'lucide-react'
import { useDashboard } from '@/context/DashboardContext'
import { currency } from '@/data/dashboard'
import { toast } from 'sonner'

export default function ProductView() {
  const { products, addProduct, deleteProduct, activeSection } = useDashboard()
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [showAddModal, setShowAddModal] = useState(false)
  const [newSku, setNewSku] = useState('')
  const [newName, setNewName] = useState('')
  const [newCategory, setNewCategory] = useState('Apparel')
  const [newPrice, setNewPrice] = useState('')
  const [newStock, setNewStock] = useState('')

  const categories = ['All', 'Apparel', 'Accessories', 'Electronics', 'Furniture', 'Home']

  const filteredProducts = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    const matchCategory = selectedCategory === 'All' || p.category === selectedCategory
    return matchSearch && matchCategory
  })

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName || !newPrice || !newStock) {
      toast.error('Please enter product name, price, and stock count.')
      return
    }

    const priceNum = parseFloat(newPrice)
    const stockNum = parseInt(newStock, 10)
    const sku = newSku || `AEO-${Math.floor(1000 + Math.random() * 9000)}`

    addProduct({
      id: 'p_' + Date.now(),
      sku,
      name: newName,
      category: newCategory,
      price: priceNum,
      stock: stockNum,
      status: stockNum > 10 ? 'In Stock' : stockNum > 0 ? 'Low Stock' : 'Out of Stock',
      salesCount: 0,
    })

    setShowAddModal(false)
    setNewName('')
    setNewSku('')
    setNewPrice('')
    setNewStock('')
  }

  const getSectionTitle = () => {
    switch (activeSection) {
      case 'categories':
        return 'Product Categories & Catalog Structure'
      case 'inventory':
        return 'Inventory & Warehousing Stock'
      default:
        return 'Product Catalog Management'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-ink">{getSectionTitle()}</h2>
          <p className="mt-1 text-sm text-steel">Manage your product catalog, real-time inventory levels, and SKUs.</p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="focus-ring flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_-2px_rgba(52,122,226,0.4)] transition-colors hover:bg-brand-700"
        >
          <Plus className="h-4 w-4" />
          Add New Product
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="card-surface flex flex-wrap items-center justify-between gap-4 p-4">
        <div className="relative min-w-[240px] flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, SKU, or category..."
            className="focus-ring w-full rounded-xl border border-[#EDF2FC] bg-[#FAFBFD] py-2 pl-10 pr-4 text-sm font-medium text-ink outline-none transition-colors hover:border-brand-600/40 focus:border-brand-600 focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`focus-ring rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-brand-600 text-white'
                  : 'border border-[#EDF2FC] bg-white text-ink-soft hover:bg-brand-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product List Table */}
      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#EDF2FC] bg-[#FAFBFD] text-xs font-semibold text-steel">
                <th className="px-6 py-4">SKU / Item</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Price</th>
                <th className="px-4 py-4">Stock Level</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Total Sales</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F5FC] text-sm">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-steel">
                    No products found matching your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-brand-50/30">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-ink">{p.name}</p>
                        <p className="text-xs text-steel">{p.sku}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="rounded-lg bg-[#FAFBFD] border border-[#EDF2FC] px-2.5 py-1 text-xs font-medium text-ink-soft">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-semibold text-ink">{currency.format(p.price)}</td>
                    <td className="px-4 py-4 font-medium text-ink">{p.stock} units</td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                          p.status === 'In Stock'
                            ? 'bg-success/10 text-success'
                            : p.status === 'Low Stock'
                            ? 'bg-warning/10 text-warning'
                            : 'bg-danger/10 text-danger'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-steel">{p.salesCount} sold</td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => deleteProduct(p.id)}
                        aria-label={`Delete ${p.name}`}
                        className="focus-ring rounded-lg p-1.5 text-steel hover:bg-danger/10 hover:text-danger"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          />
          <div className="relative w-full max-w-md rounded-2xl border border-[#E6EDFF] bg-white p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-ink">Add New Product</h3>
            <p className="mt-1 text-xs text-steel">Create a new SKU in your catalog inventory.</p>

            <form onSubmit={handleCreateProduct} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-steel">Product Name *</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Linen Button-Down Shirt"
                  className="focus-ring mt-1 w-full rounded-xl border border-[#EDF2FC] px-3 py-2 text-sm text-ink outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-steel">SKU Code</label>
                  <input
                    type="text"
                    value={newSku}
                    onChange={(e) => setNewSku(e.target.value)}
                    placeholder="Auto-generated if blank"
                    className="focus-ring mt-1 w-full rounded-xl border border-[#EDF2FC] px-3 py-2 text-sm text-ink outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-steel">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="focus-ring mt-1 w-full rounded-xl border border-[#EDF2FC] bg-white px-3 py-2 text-sm text-ink outline-none"
                  >
                    {categories.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-steel">Price ($ USD) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="79.99"
                    className="focus-ring mt-1 w-full rounded-xl border border-[#EDF2FC] px-3 py-2 text-sm text-ink outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-steel">Stock Count *</label>
                  <input
                    type="number"
                    required
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    placeholder="50"
                    className="focus-ring mt-1 w-full rounded-xl border border-[#EDF2FC] px-3 py-2 text-sm text-ink outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 pt-3 border-t border-[#F0F3FC]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl border border-[#EDF2FC] px-4 py-2 text-xs font-medium text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

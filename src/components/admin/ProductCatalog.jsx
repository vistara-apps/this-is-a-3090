import React, { useState } from 'react'
import { Search, Plus, Edit, Trash2, Package } from 'lucide-react'
import { useStore } from '../../store/useStore'

export default function ProductCatalog() {
  const { products, addProduct, updateProduct } = useStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [newProduct, setNewProduct] = useState({
    sku: '',
    name: '',
    category: '',
    brand: '',
    aisle: '',
    section: ''
  })

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.sku) {
      addProduct({
        ...newProduct,
        storeId: 1,
        aisle: parseInt(newProduct.aisle),
        currentShelfLocationId: 1
      })
      setNewProduct({
        sku: '',
        name: '',
        category: '',
        brand: '',
        aisle: '',
        section: ''
      })
      setShowAddModal(false)
    }
  }

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-text mb-2">Product Catalog</h1>
          <p className="text-textMuted">{products.length} products configured</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary px-4 py-2 flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="card p-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-textMuted" />
            <input
              type="text"
              placeholder="Search products, SKUs, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-md"
            />
          </div>
          <select className="px-3 py-2 border border-border rounded-md">
            <option>All Categories</option>
            <option>Dairy</option>
            <option>Produce</option>
            <option>Canned Goods</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surfaceAlt">
              <tr>
                <th className="text-left p-4 font-medium text-text">Product</th>
                <th className="text-left p-4 font-medium text-text">SKU</th>
                <th className="text-left p-4 font-medium text-text">Category</th>
                <th className="text-left p-4 font-medium text-text">Location</th>
                <th className="text-left p-4 font-medium text-text">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-border">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-surfaceAlt rounded flex items-center justify-center">
                        <Package className="h-5 w-5 text-textMuted" />
                      </div>
                      <div>
                        <div className="font-medium text-text">{product.name}</div>
                        <div className="text-sm text-textMuted">{product.brand}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-textMuted">{product.sku}</td>
                  <td className="p-4 text-textMuted">{product.category}</td>
                  <td className="p-4 text-textMuted">
                    Aisle {product.aisle}, Section {product.section}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <button className="btn-ghost p-2">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="btn-ghost p-2 text-error">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-text mb-4">Add New Product</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-1">Product Name</label>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text mb-1">SKU</label>
                <input
                  type="text"
                  value={newProduct.sku}
                  onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Category</label>
                  <input
                    type="text"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Brand</label>
                  <input
                    type="text"
                    value={newProduct.brand}
                    onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Aisle</label>
                  <input
                    type="number"
                    value={newProduct.aisle}
                    onChange={(e) => setNewProduct({ ...newProduct, aisle: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Section</label>
                  <input
                    type="text"
                    value={newProduct.section}
                    onChange={(e) => setNewProduct({ ...newProduct, section: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="btn-secondary px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProduct}
                className="btn-primary px-4 py-2"
              >
                Add Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
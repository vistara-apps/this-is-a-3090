import React from 'react'
import { Navigation, Plus, Package } from 'lucide-react'
import { useStore } from '../store/useStore'

export default function ProductCard({ product, variant = 'list' }) {
  const { startNavigation, addToShoppingList } = useStore()

  const handleNavigate = () => {
    startNavigation(product)
  }

  const handleAddToList = (e) => {
    e.stopPropagation()
    addToShoppingList(product)
  }

  if (variant === 'grid') {
    return (
      <div className="card p-4 hover:shadow-cardHover transition-all duration-150">
        <div className="w-full h-32 bg-surfaceAlt rounded-md mb-3 flex items-center justify-center">
          <Package className="h-8 w-8 text-textMuted" />
        </div>
        <h4 className="font-medium text-text mb-1">{product.name}</h4>
        <p className="text-sm text-textMuted mb-3">{product.brand}</p>
        <button onClick={handleNavigate} className="btn-primary w-full py-2 text-sm">
          Navigate
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center p-4 card hover:shadow-cardHover transition-all duration-150">
      <div className="w-16 h-16 bg-surfaceAlt rounded-md flex items-center justify-center mr-4">
        <Package className="h-8 w-8 text-textMuted" />
      </div>
      
      <div className="flex-1">
        <h4 className="font-medium text-text">{product.name}</h4>
        <p className="text-sm text-textMuted">{product.brand}</p>
        <p className="text-xs text-textMuted mt-1">Aisle {product.aisle}, Section {product.section}</p>
      </div>
      
      <div className="flex items-center space-x-2">
        <button
          onClick={handleAddToList}
          className="btn-ghost p-2"
          title="Add to shopping list"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          onClick={handleNavigate}
          className="btn-primary px-4 py-2 flex items-center space-x-2"
        >
          <Navigation className="h-4 w-4" />
          <span>Navigate</span>
        </button>
      </div>
    </div>
  )
}
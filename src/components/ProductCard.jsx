import React from 'react'
import { Navigation, Plus, MapPin, AlertCircle } from 'lucide-react'

export default function ProductCard({ product, onNavigate, onAddToList, isInList = false, variant = 'list' }) {
  if (variant === 'grid') {
    return (
      <div className="bg-surface border border-border rounded-lg p-4 hover:shadow-card-hover transition-all duration-200">
        <div className="text-center">
          <div className="text-4xl mb-3">{product.image}</div>
          <h3 className="font-medium text-sm mb-2">{product.name}</h3>
          <p className="text-xs text-text-muted mb-3">Aisle {product.aisle}</p>
          <button
            onClick={onNavigate}
            disabled={!product.inStock}
            className={`w-full py-2 px-3 rounded-lg text-xs font-medium transition-colors duration-200 ${
              product.inStock
                ? 'bg-primary text-white hover:bg-primary-hover'
                : 'bg-surface-alt text-text-muted cursor-not-allowed'
            }`}
          >
            {product.inStock ? 'Navigate' : 'Out of Stock'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface border border-border rounded-lg p-4 hover:shadow-card-hover transition-all duration-200">
      <div className="flex items-center space-x-4">
        {/* Product Image */}
        <div className="w-16 h-16 bg-surface-alt rounded-lg flex items-center justify-center text-2xl">
          {product.image}
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base mb-1 truncate">{product.name}</h3>
          <p className="text-sm text-text-muted mb-2">{product.category}</p>
          
          <div className="flex items-center space-x-4 text-xs text-text-muted">
            <div className="flex items-center space-x-1">
              <MapPin className="w-3 h-3" />
              <span>Aisle {product.aisle}</span>
            </div>
            <div className="flex items-center space-x-1">
              {product.inStock ? (
                <>
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span>In Stock</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-3 h-3 text-error" />
                  <span className="text-error">Out of Stock</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col space-y-2">
          <button
            onClick={onNavigate}
            disabled={!product.inStock}
            className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
              product.inStock
                ? 'bg-primary text-white hover:bg-primary-hover'
                : 'bg-surface-alt text-text-muted cursor-not-allowed'
            }`}
          >
            <Navigation className="w-4 h-4" />
            <span>Go</span>
          </button>
          
          <button
            onClick={onAddToList}
            disabled={isInList || !product.inStock}
            className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
              isInList 
                ? 'bg-success text-white cursor-default'
                : product.inStock
                ? 'bg-surface-alt text-text hover:bg-border'
                : 'bg-surface-alt text-text-muted cursor-not-allowed'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>{isInList ? 'Added' : 'List'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
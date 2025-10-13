import React from 'react'
import { useStore } from '../store/useStore'
import ProductCard from './ProductCard'

export default function SearchResults() {
  const { searchResults, searchQuery } = useStore()

  if (!searchQuery.trim() || searchResults.length === 0) {
    return null
  }

  return (
    <div className="card p-6 animate-fade-in">
      <h3 className="text-xl font-medium text-text mb-4">
        Search Results ({searchResults.length})
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {searchResults.map((product) => (
          <ProductCard key={product.id} product={product} variant="list" />
        ))}
      </div>
    </div>
  )
}
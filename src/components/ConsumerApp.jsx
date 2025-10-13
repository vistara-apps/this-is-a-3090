import React from 'react'
import { useStore } from '../store/useStore'
import SearchBar from './SearchBar'
import SearchResults from './SearchResults'
import ARNavigation from './ARNavigation'
import ShoppingList from './ShoppingList'
import StoreSelector from './StoreSelector'

export default function ConsumerApp() {
  const { isNavigating, currentNavigation } = useStore()

  if (isNavigating && currentNavigation) {
    return <ARNavigation />
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h1 className="text-4xl font-semibold text-text mb-2">
              Never get lost in a store again
            </h1>
            <p className="text-lg text-textMuted mb-6">
              AR navigation straight to your cart
            </p>
            <SearchBar />
          </div>
          
          <StoreSelector />
          <SearchResults />
        </div>
        
        <div className="space-y-6">
          <ShoppingList />
        </div>
      </div>
    </div>
  )
}
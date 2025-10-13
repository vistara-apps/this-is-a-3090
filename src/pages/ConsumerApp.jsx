import React, { useState, useEffect } from 'react'
import { Search, Mic, ArrowRight, MapPin, Clock, ShoppingCart, Navigation, Camera, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import SearchBar from '../components/SearchBar'
import ProductCard from '../components/ProductCard'
import ARCanvas from '../components/ARCanvas'
import RoutePreview from '../components/RoutePreview'

export default function ConsumerApp() {
  const [currentView, setCurrentView] = useState('search') // search, ar, route-preview
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [shoppingList, setShoppingList] = useState([])
  const [isNavigating, setIsNavigating] = useState(false)
  const [navigationComplete, setNavigationComplete] = useState(false)

  // Mock product data
  const products = [
    { id: 1, name: 'Organic Almond Butter', category: 'Condiments', aisle: 7, shelf: 'A3', image: '🥜', inStock: true },
    { id: 2, name: 'Canned Tomatoes', category: 'Canned Goods', aisle: 3, shelf: 'B2', image: '🍅', inStock: true },
    { id: 3, name: 'Tahini Paste', category: 'International', aisle: 12, shelf: 'C1', image: '🫙', inStock: true },
    { id: 4, name: 'Gluten-Free Pasta', category: 'Pasta', aisle: 5, shelf: 'A1', image: '🍝', inStock: false },
    { id: 5, name: 'Greek Yogurt', category: 'Dairy', aisle: 1, shelf: 'B3', image: '🥛', inStock: true },
    { id: 6, name: 'Quinoa', category: 'Grains', aisle: 8, shelf: 'C2', image: '🌾', inStock: true },
  ]

  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  const handleProductSelect = (product) => {
    setSelectedProduct(product)
    setCurrentView('ar')
    setIsNavigating(true)
    
    // Simulate navigation completion after 5 seconds
    setTimeout(() => {
      setNavigationComplete(true)
      setIsNavigating(false)
    }, 5000)
  }

  const handleAddToList = (product) => {
    if (!shoppingList.find(item => item.id === product.id)) {
      setShoppingList([...shoppingList, product])
    }
  }

  const handleStartRoute = () => {
    setCurrentView('route-preview')
  }

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-bg">
      {/* App Header */}
      <div className="bg-surface border-b border-border">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold">Pathfinder</h1>
              <p className="text-sm text-text-muted">SuperMart Downtown</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <ShoppingCart className="w-6 h-6 text-text-muted" />
                {shoppingList.length > 0 && (
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-white text-xs rounded-full flex items-center justify-center">
                    {shoppingList.length}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {/* Search View */}
          {currentView === 'search' && (
            <motion.div
              key="search"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="p-4"
            >
              <SearchBar 
                value={searchQuery}
                onChange={handleSearch}
                placeholder="Search for products..."
              />

              {/* Shopping List Preview */}
              {shoppingList.length > 0 && (
                <div className="mt-6 bg-surface rounded-lg p-4 border border-border">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">Shopping List ({shoppingList.length})</h3>
                    <button 
                      onClick={handleStartRoute}
                      className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors duration-200"
                    >
                      Optimize Route
                    </button>
                  </div>
                  <div className="space-y-2">
                    {shoppingList.slice(0, 3).map(item => (
                      <div key={item.id} className="flex items-center space-x-3">
                        <span className="text-2xl">{item.image}</span>
                        <span className="text-sm">{item.name}</span>
                      </div>
                    ))}
                    {shoppingList.length > 3 && (
                      <p className="text-xs text-text-muted">+{shoppingList.length - 3} more items</p>
                    )}
                  </div>
                </div>
              )}

              {/* Search Results */}
              <div className="mt-6">
                <h2 className="text-lg font-semibold mb-4">
                  {searchQuery ? `Results for "${searchQuery}"` : 'Popular Products'}
                </h2>
                
                <div className="space-y-3">
                  {(searchQuery ? filteredProducts : products.slice(0, 4)).map(product => (
                    <ProductCard 
                      key={product.id}
                      product={product}
                      onNavigate={() => handleProductSelect(product)}
                      onAddToList={() => handleAddToList(product)}
                      isInList={shoppingList.some(item => item.id === product.id)}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* AR Navigation View */}
          {currentView === 'ar' && selectedProduct && (
            <motion.div
              key="ar"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="h-screen relative"
            >
              <ARCanvas 
                product={selectedProduct}
                isNavigating={isNavigating}
                navigationComplete={navigationComplete}
              />
              
              {/* Navigation Header */}
              <div className="absolute top-4 left-4 right-4 z-10">
                <div className="bg-surface/90 backdrop-blur rounded-lg p-4 border border-border">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{selectedProduct.image}</span>
                    <div>
                      <h3 className="font-semibold">{selectedProduct.name}</h3>
                      <p className="text-sm text-text-muted">
                        Aisle {selectedProduct.aisle} • Shelf {selectedProduct.shelf}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Status */}
              <div className="absolute bottom-4 left-4 right-4 z-10">
                {navigationComplete ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-success text-white rounded-lg p-4 text-center"
                  >
                    <Check className="w-6 h-6 mx-auto mb-2" />
                    <p className="font-semibold">You've arrived!</p>
                    <p className="text-sm opacity-90">Product found on shelf {selectedProduct.shelf}</p>
                    <div className="flex space-x-2 mt-3">
                      <button 
                        onClick={() => {
                          setCurrentView('search')
                          setSelectedProduct(null)
                          setNavigationComplete(false)
                        }}
                        className="flex-1 bg-white text-success px-4 py-2 rounded-lg font-medium"
                      >
                        Search More
                      </button>
                      <button 
                        onClick={() => handleAddToList(selectedProduct)}
                        className="flex-1 bg-white/20 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Add to List
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="bg-ar-overlay text-white rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <div className="animate-pulse">
                        <Navigation className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold">Navigating to product...</p>
                        <p className="text-sm opacity-90">Follow the blue arrows</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Exit Button */}
              <button 
                onClick={() => {
                  setCurrentView('search')
                  setSelectedProduct(null)
                  setIsNavigating(false)
                  setNavigationComplete(false)
                }}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center"
              >
                ×
              </button>
            </motion.div>
          )}

          {/* Route Preview View */}
          {currentView === 'route-preview' && (
            <motion.div
              key="route"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="p-4"
            >
              <RoutePreview 
                items={shoppingList}
                onStartNavigation={() => setCurrentView('ar')}
                onBack={() => setCurrentView('search')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
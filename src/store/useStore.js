import { create } from 'zustand'

// Mock data
const mockStores = [
  {
    id: 1,
    name: "SuperMart Downtown",
    address: "123 Main St, Downtown",
    isActive: true,
    subscriptionTier: "premium"
  },
  {
    id: 2,
    name: "Fresh Foods Market",
    address: "456 Oak Ave, Uptown",
    isActive: true,
    subscriptionTier: "basic"
  }
]

const mockProducts = [
  { id: 1, storeId: 1, sku: "TOM001", name: "Canned Tomatoes", category: "Canned Goods", brand: "DelMonte", aisle: 3, section: "A" },
  { id: 2, storeId: 1, sku: "ALM001", name: "Almond Butter", category: "Spreads", brand: "Jif", aisle: 7, section: "B" },
  { id: 3, storeId: 1, sku: "MIL001", name: "Whole Milk", category: "Dairy", brand: "Organic Valley", aisle: 12, section: "C" },
  { id: 4, storeId: 1, sku: "BRD001", name: "Whole Wheat Bread", category: "Bakery", brand: "Wonder", aisle: 1, section: "A" },
  { id: 5, storeId: 1, sku: "TAH001", name: "Tahini", category: "International", brand: "Soom", aisle: 9, section: "D" },
  { id: 6, storeId: 1, sku: "SOD001", name: "Baking Soda", category: "Baking", brand: "Arm & Hammer", aisle: 5, section: "B" },
  { id: 7, storeId: 1, sku: "PST001", name: "Gluten-Free Pasta", category: "Pasta", brand: "Barilla", aisle: 4, section: "C" },
]

const mockAnalytics = [
  { productName: "Gluten-Free Pasta", searches: 145, foundRate: 60 },
  { productName: "Tahini", searches: 89, foundRate: 75 },
  { productName: "Almond Butter", searches: 156, foundRate: 95 },
  { productName: "Organic Quinoa", searches: 67, foundRate: 45 },
]

export const useStore = create((set, get) => ({
  // Current user state
  currentStore: mockStores[0],
  userSubscription: 'premium',
  
  // Stores data
  stores: mockStores,
  products: mockProducts,
  
  // Navigation state
  searchQuery: '',
  searchResults: [],
  currentNavigation: null,
  shoppingList: [],
  optimizedRoute: null,
  isNavigating: false,
  
  // Admin state
  analytics: mockAnalytics,
  selectedStore: mockStores[0],
  
  // Actions
  setSearchQuery: (query) => {
    set({ searchQuery: query })
    if (query.trim()) {
      const results = get().products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) &&
        product.storeId === get().currentStore.id
      )
      set({ searchResults: results })
    } else {
      set({ searchResults: [] })
    }
  },
  
  startNavigation: (product) => {
    set({ 
      currentNavigation: product,
      isNavigating: true,
      searchQuery: '',
      searchResults: []
    })
  },
  
  completeNavigation: () => {
    set({ 
      currentNavigation: null,
      isNavigating: false
    })
  },
  
  addToShoppingList: (product) => {
    const currentList = get().shoppingList
    if (!currentList.find(item => item.id === product.id)) {
      set({ shoppingList: [...currentList, product] })
    }
  },
  
  removeFromShoppingList: (productId) => {
    set({ 
      shoppingList: get().shoppingList.filter(item => item.id !== productId)
    })
  },
  
  optimizeRoute: () => {
    const list = get().shoppingList
    if (list.length === 0) return
    
    // Simple optimization - sort by aisle number
    const optimized = [...list].sort((a, b) => a.aisle - b.aisle)
    set({ optimizedRoute: optimized })
  },
  
  clearShoppingList: () => {
    set({ shoppingList: [], optimizedRoute: null })
  },
  
  setCurrentStore: (store) => {
    set({ currentStore: store })
  },
  
  addProduct: (product) => {
    set({ 
      products: [...get().products, { ...product, id: Date.now() }]
    })
  },
  
  updateProduct: (productId, updates) => {
    set({
      products: get().products.map(p => 
        p.id === productId ? { ...p, ...updates } : p
      )
    })
  }
}))
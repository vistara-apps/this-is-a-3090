import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { Store, BarChart3, Package, Settings } from 'lucide-react'
import StoreManagement from './admin/StoreManagement'
import Analytics from './admin/Analytics'
import ProductCatalog from './admin/ProductCatalog'

export default function AdminPortal() {
  const location = useLocation()
  
  const navItems = [
    { path: '/admin', icon: Store, label: 'Store Management', exact: true },
    { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/admin/products', icon: Package, label: 'Product Catalog' },
  ]

  return (
    <div className="flex min-h-screen bg-bg">
      {/* Sidebar */}
      <div className="w-64 bg-surface border-r border-border">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-text">Store Admin</h2>
          <p className="text-sm text-textMuted">SuperMart Downtown</p>
        </div>
        
        <nav className="px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = item.exact 
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path)
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-primary text-white' 
                    : 'text-textMuted hover:text-text hover:bg-surfaceAlt'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<StoreManagement />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/products" element={<ProductCatalog />} />
        </Routes>
      </div>
    </div>
  )
}
import React, { useState } from 'react'
import { BarChart3, Map, Users, Settings, Menu, X } from 'lucide-react'

export default function AdminSidebar({ activeTab, onTabChange, variant = 'expanded' }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(variant === 'collapsed')

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'heatmap', label: 'Heatmap', icon: Map },
    { id: 'map-builder', label: 'Map Builder', icon: Settings },
    { id: 'users', label: 'Users', icon: Users },
  ]

  const sidebarContent = (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <h2 className={`font-semibold ${isCollapsed ? 'text-center' : ''}`}>
          {isCollapsed ? 'PF' : 'Pathfinder Admin'}
        </h2>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => {
                    onTabChange(item.id)
                    setIsMobileOpen(false)
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                    isActive 
                      ? 'bg-primary text-white' 
                      : 'text-text-muted hover:bg-surface-alt hover:text-text'
                  } ${isCollapsed ? 'justify-center' : ''}`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!isCollapsed && <span>{item.label}</span>}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Collapse Toggle (Desktop) */}
      {!isMobileOpen && (
        <div className="p-4 border-t border-border">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-full flex items-center justify-center p-2 text-text-muted hover:text-text transition-colors duration-200"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-20 left-4 z-50 w-10 h-10 bg-surface border border-border rounded-lg flex items-center justify-center shadow-card"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setIsMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-16 left-0 h-full bg-surface border-r border-border z-50 transition-transform duration-300
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${isCollapsed ? 'w-16' : 'w-64'}
      `}>
        {/* Mobile Close Button */}
        <button
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-text-muted hover:text-text"
        >
          <X className="w-5 h-5" />
        </button>

        {sidebarContent}
      </div>
    </>
  )
}
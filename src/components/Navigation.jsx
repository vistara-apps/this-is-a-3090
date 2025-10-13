import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Settings } from 'lucide-react'

export default function Navigation() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <nav className="bg-surface border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <MapPin className="h-8 w-8 text-primary" />
            <span className="text-xl font-semibold text-text">Pathfinder</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            {!isAdmin ? (
              <Link 
                to="/admin" 
                className="flex items-center space-x-1 btn-ghost px-3 py-2"
              >
                <Settings className="h-4 w-4" />
                <span className="hidden sm:inline">Store Admin</span>
              </Link>
            ) : (
              <Link 
                to="/" 
                className="btn-secondary px-4 py-2"
              >
                Consumer App
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
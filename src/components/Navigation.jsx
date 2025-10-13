import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, MapPin, Settings, Smartphone } from 'lucide-react'

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-surface border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Pathfinder</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`text-base ${isActive('/') ? 'text-primary font-medium' : 'text-text-muted hover:text-text'} transition-colors duration-150`}
            >
              Home
            </Link>
            <Link 
              to="/app" 
              className={`flex items-center space-x-1 text-base ${isActive('/app') ? 'text-primary font-medium' : 'text-text-muted hover:text-text'} transition-colors duration-150`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Consumer App</span>
            </Link>
            <Link 
              to="/admin" 
              className={`flex items-center space-x-1 text-base ${isActive('/admin') ? 'text-primary font-medium' : 'text-text-muted hover:text-text'} transition-colors duration-150`}
            >
              <Settings className="w-4 h-4" />
              <span>Admin Portal</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-surface-alt transition-colors duration-150"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-base ${isActive('/') ? 'text-primary font-medium' : 'text-text-muted'}`}
              >
                Home
              </Link>
              <Link 
                to="/app" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-2 text-base ${isActive('/app') ? 'text-primary font-medium' : 'text-text-muted'}`}
              >
                <Smartphone className="w-4 h-4" />
                <span>Consumer App</span>
              </Link>
              <Link 
                to="/admin" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-2 text-base ${isActive('/admin') ? 'text-primary font-medium' : 'text-text-muted'}`}
              >
                <Settings className="w-4 h-4" />
                <span>Admin Portal</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
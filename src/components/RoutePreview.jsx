import React from 'react'
import { ArrowLeft, Navigation, Clock, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

export default function RoutePreview({ items, onStartNavigation, onBack, variant = 'map' }) {
  const totalTime = Math.ceil(items.length * 2.5) // 2.5 minutes per item average
  const savings = Math.max(0, items.length * 4 - totalTime) // vs random order

  if (variant === 'list') {
    return (
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Optimized Route</h3>
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={item.id} className="flex items-center space-x-3 bg-surface p-3 rounded-lg border border-border">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                {index + 1}
              </div>
              <span className="text-xl">{item.image}</span>
              <div className="flex-1">
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-text-muted">Aisle {item.aisle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button 
          onClick={onBack}
          className="w-10 h-10 bg-surface-alt rounded-full flex items-center justify-center hover:bg-border transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-xl font-semibold">Route Optimization</h2>
          <p className="text-text-muted">{items.length} items • {totalTime} min route</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-surface rounded-lg p-4 border border-border text-center">
          <Clock className="w-5 h-5 mx-auto mb-2 text-primary" />
          <div className="text-lg font-semibold">{totalTime}m</div>
          <div className="text-xs text-text-muted">Total Time</div>
        </div>
        <div className="bg-surface rounded-lg p-4 border border-border text-center">
          <TrendingUp className="w-5 h-5 mx-auto mb-2 text-success" />
          <div className="text-lg font-semibold">{savings}m</div>
          <div className="text-xs text-text-muted">Time Saved</div>
        </div>
        <div className="bg-surface rounded-lg p-4 border border-border text-center">
          <Navigation className="w-5 h-5 mx-auto mb-2 text-accent" />
          <div className="text-lg font-semibold">{items.length}</div>
          <div className="text-xs text-text-muted">Stops</div>
        </div>
      </div>

      {/* Store Map Preview */}
      <div className="bg-surface rounded-lg border border-border overflow-hidden">
        <div className="h-64 relative bg-surface-alt">
          {/* Simplified Store Layout */}
          <svg viewBox="0 0 300 200" className="w-full h-full">
            {/* Store outline */}
            <rect x="10" y="10" width="280" height="180" fill="none" stroke="#e5e7eb" strokeWidth="2" />
            
            {/* Aisles */}
            {[1, 2, 3, 4, 5, 6].map((aisle, i) => (
              <g key={aisle}>
                <rect 
                  x={30 + i * 40} 
                  y="30" 
                  width="30" 
                  height="140" 
                  fill="#f3f4f6" 
                  stroke="#d1d5db"
                />
                <text 
                  x={45 + i * 40} 
                  y="25" 
                  textAnchor="middle" 
                  className="text-xs fill-current text-text-muted"
                >
                  {aisle}
                </text>
              </g>
            ))}
            
            {/* Optimized Path */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              d="M20,100 L50,100 L50,50 L90,50 L90,150 L130,150 L130,80 L170,80"
              stroke="#3b82f6"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
            />
            
            {/* Item locations */}
            {items.slice(0, 6).map((item, index) => {
              const positions = [
                { x: 45, y: 50 },
                { x: 85, y: 150 },
                { x: 125, y: 80 },
                { x: 165, y: 120 },
                { x: 205, y: 60 },
                { x: 245, y: 100 }
              ]
              const pos = positions[index] || positions[0]
              
              return (
                <motion.g
                  key={item.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <circle 
                    cx={pos.x} 
                    cy={pos.y} 
                    r="8" 
                    fill="#10b981"
                    className="drop-shadow-sm"
                  />
                  <text 
                    x={pos.x} 
                    y={pos.y + 4} 
                    textAnchor="middle" 
                    className="text-xs fill-white font-medium"
                  >
                    {index + 1}
                  </text>
                </motion.g>
              )
            })}
          </svg>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold mb-3">Route Order</h3>
          <div className="space-y-2">
            {items.slice(0, 3).map((item, index) => (
              <div key={item.id} className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-success text-white rounded-full flex items-center justify-center text-xs font-medium">
                  {index + 1}
                </div>
                <span className="text-lg">{item.image}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium">{item.name}</div>
                  <div className="text-xs text-text-muted">Aisle {item.aisle}</div>
                </div>
              </div>
            ))}
            {items.length > 3 && (
              <div className="text-xs text-text-muted pl-9">
                +{items.length - 3} more stops...
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Start Navigation Button */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={onStartNavigation}
        className="w-full bg-primary text-white py-4 rounded-lg font-semibold hover:bg-primary-hover transition-colors duration-200 flex items-center justify-center space-x-2"
      >
        <Navigation className="w-5 h-5" />
        <span>Start AR Navigation</span>
      </motion.button>
    </div>
  )
}
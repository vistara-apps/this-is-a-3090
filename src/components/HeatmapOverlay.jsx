import React from 'react'
import { motion } from 'framer-motion'

export default function HeatmapOverlay({ variant = 'traffic' }) {
  if (variant === 'search') {
    return (
      <div className="relative h-80 bg-surface-alt rounded-lg overflow-hidden">
        {/* Store layout background */}
        <svg viewBox="0 0 400 300" className="w-full h-full">
          {/* Store outline */}
          <rect x="20" y="20" width="360" height="260" fill="white" stroke="#e5e7eb" strokeWidth="2" />
          
          {/* Aisles */}
          {[1, 2, 3, 4, 5, 6, 7, 8].map((aisle, i) => (
            <rect 
              key={aisle}
              x={40 + i * 40} 
              y="50" 
              width="30" 
              height="200" 
              fill="#f9fafb" 
              stroke="#d1d5db"
            />
          ))}
          
          {/* Search density dots */}
          {Array.from({ length: 20 }).map((_, i) => {
            const x = 50 + Math.random() * 300
            const y = 60 + Math.random() * 180
            const intensity = Math.random()
            
            return (
              <motion.circle
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.6 }}
                transition={{ delay: i * 0.1 }}
                cx={x}
                cy={y}
                r={4 + intensity * 6}
                fill={intensity > 0.7 ? '#ef4444' : intensity > 0.4 ? '#f59e0b' : '#10b981'}
                className="drop-shadow-sm"
              />
            )
          })}
        </svg>
        
        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur rounded-lg p-3 border border-border">
          <div className="text-xs font-medium mb-2">Search Density</div>
          <div className="flex items-center space-x-3 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span>Low</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
              <span>Med</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-error rounded-full"></div>
              <span>High</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'detailed') {
    return (
      <div className="space-y-6">
        {/* Main Heatmap */}
        <div className="relative h-96 bg-surface-alt rounded-lg overflow-hidden">
          <svg viewBox="0 0 500 400" className="w-full h-full">
            {/* Store outline */}
            <rect x="20" y="20" width="460" height="360" fill="white" stroke="#e5e7eb" strokeWidth="2" />
            
            {/* Entrance */}
            <rect x="220" y="15" width="60" height="10" fill="#3b82f6" />
            <text x="250" y="12" textAnchor="middle" className="text-xs fill-current text-primary">Entrance</text>
            
            {/* Aisles with heat zones */}
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((aisle, i) => {
              const x = 40 + i * 42
              const heatIntensity = Math.random()
              
              return (
                <g key={aisle}>
                  <rect 
                    x={x} 
                    y="50" 
                    width="35" 
                    height="300" 
                    fill={heatIntensity > 0.7 ? '#fef3c7' : heatIntensity > 0.4 ? '#fef9e3' : '#f0fdf4'}
                    stroke="#d1d5db"
                  />
                  <text 
                    x={x + 17.5} 
                    y="45" 
                    textAnchor="middle" 
                    className="text-xs fill-current text-text-muted"
                  >
                    {aisle}
                  </text>
                  
                  {/* Heat overlay */}
                  <rect 
                    x={x} 
                    y="50" 
                    width="35" 
                    height="300" 
                    fill={heatIntensity > 0.7 ? '#ef4444' : heatIntensity > 0.4 ? '#f59e0b' : '#10b981'}
                    opacity={0.3}
                  />
                </g>
              )
            })}
            
            {/* Checkout area */}
            <rect x="40" y="360" width="400" height="15" fill="#e5e7eb" />
            <text x="240" y="372" textAnchor="middle" className="text-xs fill-current text-text-muted">Checkout</text>
          </svg>
          
          {/* Legend */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-lg p-4 border border-border">
            <div className="text-sm font-medium mb-3">Traffic Intensity</div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-4 h-4 bg-success/30 border border-success rounded"></div>
                <span>Low (0-33%)</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-4 h-4 bg-amber-500/30 border border-amber-500 rounded"></div>
                <span>Medium (34-66%)</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-4 h-4 bg-error/30 border border-error rounded"></div>
                <span>High (67-100%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-surface rounded-lg p-4 border border-border">
            <h4 className="font-semibold mb-2">Peak Hours</h4>
            <div className="text-2xl font-bold text-primary mb-1">2-4 PM</div>
            <div className="text-sm text-text-muted">Highest traffic period</div>
          </div>
          
          <div className="bg-surface rounded-lg p-4 border border-border">
            <h4 className="font-semibold mb-2">Most Visited</h4>
            <div className="text-2xl font-bold text-success mb-1">Aisle 3</div>
            <div className="text-sm text-text-muted">Dairy & refrigerated</div>
          </div>
          
          <div className="bg-surface rounded-lg p-4 border border-border">
            <h4 className="font-semibold mb-2">Avg. Dwell Time</h4>
            <div className="text-2xl font-bold text-accent mb-1">3.2 min</div>
            <div className="text-sm text-text-muted">Per aisle visit</div>
          </div>
        </div>
      </div>
    )
  }

  // Default traffic variant
  return (
    <div className="relative h-64 bg-surface-alt rounded-lg overflow-hidden">
      <svg viewBox="0 0 300 200" className="w-full h-full">
        {/* Store outline */}
        <rect x="10" y="10" width="280" height="180" fill="white" stroke="#e5e7eb" strokeWidth="2" />
        
        {/* Aisles with varying traffic intensity */}
        {[1, 2, 3, 4, 5, 6].map((aisle, i) => {
          const trafficLevel = [0.9, 0.6, 0.8, 0.3, 0.7, 0.4][i] // Simulated traffic data
          
          return (
            <g key={aisle}>
              <rect 
                x={30 + i * 40} 
                y="30" 
                width="30" 
                height="140" 
                fill="#f9fafb" 
                stroke="#d1d5db"
              />
              <rect 
                x={30 + i * 40} 
                y="30" 
                width="30" 
                height="140" 
                fill={trafficLevel > 0.7 ? '#ef4444' : trafficLevel > 0.4 ? '#f59e0b' : '#10b981'}
                opacity={0.6}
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
          )
        })}
      </svg>
      
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-lg p-3 border border-border">
        <div className="text-xs font-medium mb-2">Traffic Level</div>
        <div className="flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span>Low</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
            <span>Med</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-error rounded-full"></div>
            <span>High</span>
          </div>
        </div>
      </div>
    </div>
  )
}
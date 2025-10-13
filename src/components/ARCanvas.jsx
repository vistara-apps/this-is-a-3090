import React, { useEffect, useState } from 'react'
import { ArrowRight, MapPin, Camera } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ARCanvas({ product, isNavigating, navigationComplete }) {
  const [arrows, setArrows] = useState([])

  useEffect(() => {
    if (isNavigating && !navigationComplete) {
      // Generate animated arrows for path
      const arrowPositions = [
        { x: 30, y: 70, delay: 0 },
        { x: 50, y: 60, delay: 0.3 },
        { x: 70, y: 50, delay: 0.6 },
      ]
      setArrows(arrowPositions)
    }
  }, [isNavigating, navigationComplete])

  return (
    <div className="relative w-full h-full ar-canvas overflow-hidden">
      {/* Simulated Camera Feed Background */}
      <div className="absolute inset-0">
        {/* Store Shelves Simulation */}
        <div className="grid grid-cols-6 h-full gap-2 p-4 opacity-20">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="bg-white/30 rounded-sm"></div>
          ))}
        </div>
      </div>

      {/* AR Elements Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Navigation Arrows */}
        {isNavigating && !navigationComplete && arrows.map((arrow, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.5, 
              delay: arrow.delay,
              repeat: Infinity,
              repeatType: "reverse",
              repeatDelay: 1
            }}
            style={{
              position: 'absolute',
              left: `${arrow.x}%`,
              top: `${arrow.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
            className="w-12 h-12 bg-ar-overlay rounded-full flex items-center justify-center shadow-ar-element"
          >
            <ArrowRight className="w-6 h-6 text-white" />
          </motion.div>
        ))}

        {/* Destination Marker */}
        {isNavigating && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: navigationComplete ? 1.2 : 1, 
              opacity: 1 
            }}
            transition={{ duration: 0.5, delay: 1 }}
            className="absolute top-1/3 right-1/4 transform -translate-y-1/2"
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-ar-element ${
              navigationComplete ? 'bg-success' : 'bg-accent'
            }`}>
              <MapPin className="w-8 h-8 text-white" />
            </div>
            
            {/* Product Info Bubble */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-surface/90 backdrop-blur rounded-lg p-2 min-w-max">
              <div className="text-xs font-medium">{product?.name}</div>
              <div className="text-xs text-text-muted">Shelf {product?.shelf}</div>
            </div>
          </motion.div>
        )}

        {/* Distance Indicator */}
        {isNavigating && !navigationComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          >
            <div className="bg-surface/90 backdrop-blur rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-primary">42ft</div>
              <div className="text-xs text-text-muted">to destination</div>
            </div>
          </motion.div>
        )}

        {/* AR Calibration Indicator */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-surface/90 backdrop-blur rounded-full px-3 py-1 flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-xs font-medium">AR Active</span>
          </div>
        </div>

        {/* Camera Frame Overlay */}
        <div className="absolute inset-4 border-2 border-white/30 rounded-lg pointer-events-none">
          <div className="absolute top-2 left-2">
            <Camera className="w-4 h-4 text-white/60" />
          </div>
        </div>
      </div>

      {/* Walking Animation Effect */}
      {isNavigating && !navigationComplete && (
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-blue-500/10"
        />
      )}
    </div>
  )
}
import React, { useState, useEffect } from 'react'
import { ArrowUp, ArrowLeft, ArrowRight, CheckCircle, X } from 'lucide-react'
import { useStore } from '../store/useStore'

export default function ARNavigation() {
  const { currentNavigation, completeNavigation } = useStore()
  const [progress, setProgress] = useState(0)
  const [direction, setDirection] = useState('straight')
  const [distance, setDistance] = useState(45)

  useEffect(() => {
    // Simulate navigation progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
      
      setDistance(prev => Math.max(0, prev - 1))
      
      // Simulate direction changes
      if (progress > 30 && progress < 35) setDirection('left')
      else if (progress > 60 && progress < 65) setDirection('right')
      else setDirection('straight')
    }, 100)

    return () => clearInterval(interval)
  }, [progress])

  const getDirectionIcon = () => {
    switch (direction) {
      case 'left': return <ArrowLeft className="h-12 w-12" />
      case 'right': return <ArrowRight className="h-12 w-12" />
      default: return <ArrowUp className="h-12 w-12" />
    }
  }

  const getDirectionText = () => {
    switch (direction) {
      case 'left': return 'Turn left'
      case 'right': return 'Turn right'
      default: return 'Continue straight'
    }
  }

  if (progress >= 100) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="text-center text-white">
          <CheckCircle className="h-24 w-24 text-success mx-auto mb-4" />
          <h2 className="text-3xl font-semibold mb-2">You've Arrived!</h2>
          <p className="text-xl mb-6">Found {currentNavigation?.name}</p>
          <button
            onClick={completeNavigation}
            className="btn-primary px-8 py-3 text-lg"
          >
            Complete Navigation
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black z-50">
      {/* Simulated camera view */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-r from-blue-500/10 to-purple-500/10"></div>
        </div>
      </div>
      
      {/* AR Overlay */}
      <div className="absolute inset-0 flex flex-col">
        {/* Top UI */}
        <div className="flex items-center justify-between p-4 bg-black/50">
          <div className="text-white">
            <h3 className="text-lg font-medium">Navigating to</h3>
            <p className="text-2xl font-semibold">{currentNavigation?.name}</p>
          </div>
          <button
            onClick={completeNavigation}
            className="p-2 text-white hover:bg-white/20 rounded-full"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        {/* Center - AR Direction Arrow */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="mb-6 p-6 bg-arOverlay rounded-full animate-pulse-slow shadow-arElement">
              {getDirectionIcon()}
            </div>
            <p className="text-white text-xl font-medium mb-2">{getDirectionText()}</p>
            <p className="text-white/80 text-lg">{distance} feet to destination</p>
          </div>
        </div>
        
        {/* Bottom UI */}
        <div className="p-4 bg-black/50">
          <div className="flex items-center justify-between text-white mb-2">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-white/80 text-sm">
              Aisle {currentNavigation?.aisle}, Section {currentNavigation?.section}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
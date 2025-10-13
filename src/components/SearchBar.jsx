import React, { useState } from 'react'
import { Search, Mic } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder = "Search..." }) {
  const [isFocused, setIsFocused] = useState(false)
  const [isListening, setIsListening] = useState(false)

  const handleVoiceSearch = () => {
    setIsListening(true)
    // Simulate voice recognition
    setTimeout(() => {
      setIsListening(false)
      onChange('almond butter')
    }, 2000)
  }

  return (
    <div className={`relative transition-all duration-200 ${isFocused ? 'shadow-card-hover' : 'shadow-card'}`}>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`w-full pl-12 pr-12 py-4 bg-surface border-2 rounded-full text-base transition-all duration-200 ${
            isFocused ? 'border-primary' : 'border-border'
          } focus:outline-none focus:ring-0`}
        />
        <button
          onClick={handleVoiceSearch}
          className={`absolute right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            isListening 
              ? 'bg-primary text-white animate-pulse' 
              : 'bg-surface-alt text-text-muted hover:bg-primary hover:text-white'
          }`}
        >
          <Mic className="w-4 h-4" />
        </button>
      </div>
      
      {isListening && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-lg p-3 shadow-card">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="text-sm text-text-muted">Listening for voice input...</span>
          </div>
        </div>
      )}
    </div>
  )
}
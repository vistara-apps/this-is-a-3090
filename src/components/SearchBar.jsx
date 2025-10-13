import React, { useState } from 'react'
import { Search, Mic } from 'lucide-react'
import { useStore } from '../store/useStore'

export default function SearchBar() {
  const [isFocused, setIsFocused] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const { searchQuery, setSearchQuery } = useStore()

  const handleVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = 'en-US'
      
      recognition.onstart = () => setIsListening(true)
      recognition.onend = () => setIsListening(false)
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setSearchQuery(transcript)
      }
      
      recognition.start()
    } else {
      alert('Voice search not supported in this browser')
    }
  }

  return (
    <div className={`relative transition-all duration-150 ${
      isFocused ? 'transform scale-102' : ''
    }`}>
      <div className={`flex items-center bg-surface rounded-full border-2 transition-all duration-150 ${
        isFocused ? 'border-primary shadow-cardHover' : 'border-border shadow-card'
      }`}>
        <Search className="h-5 w-5 text-textMuted ml-4" />
        <input
          type="text"
          placeholder="Search for any product (e.g., 'almond butter', 'tahini')"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="flex-1 px-4 py-3 bg-transparent border-0 outline-none text-text placeholder-textMuted"
        />
        <button
          onClick={handleVoiceSearch}
          className={`p-3 mr-2 rounded-full transition-all duration-150 ${
            isListening 
              ? 'bg-primary text-white animate-pulse-slow' 
              : 'hover:bg-surfaceAlt text-textMuted hover:text-text'
          }`}
          title="Voice search"
        >
          <Mic className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
import React from 'react'
import { MapPin, ChevronDown } from 'lucide-react'
import { useStore } from '../store/useStore'

export default function StoreSelector() {
  const { currentStore, stores, setCurrentStore } = useStore()

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <MapPin className="h-5 w-5 text-textMuted" />
          <div>
            <h4 className="font-medium text-text">{currentStore.name}</h4>
            <p className="text-sm text-textMuted">{currentStore.address}</p>
          </div>
        </div>
        
        <div className="relative">
          <select
            value={currentStore.id}
            onChange={(e) => {
              const store = stores.find(s => s.id === parseInt(e.target.value))
              if (store) setCurrentStore(store)
            }}
            className="appearance-none bg-surfaceAlt border border-border rounded-md px-3 py-2 text-sm pr-8"
          >
            {stores.map(store => (
              <option key={store.id} value={store.id}>
                {store.name}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-textMuted pointer-events-none" />
        </div>
      </div>
    </div>
  )
}
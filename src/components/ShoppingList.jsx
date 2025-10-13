import React from 'react'
import { ShoppingCart, Route, Trash2, Crown } from 'lucide-react'
import { useStore } from '../store/useStore'

export default function ShoppingList() {
  const { 
    shoppingList, 
    optimizedRoute, 
    userSubscription,
    removeFromShoppingList, 
    optimizeRoute, 
    clearShoppingList,
    startNavigation
  } = useStore()

  const isPremium = userSubscription === 'premium'

  if (shoppingList.length === 0) {
    return (
      <div className="card p-6">
        <div className="flex items-center space-x-2 mb-4">
          <ShoppingCart className="h-5 w-5 text-textMuted" />
          <h3 className="text-lg font-medium text-text">Shopping List</h3>
        </div>
        <p className="text-textMuted text-center py-8">
          Add items to your shopping list to get started
        </p>
      </div>
    )
  }

  const estimatedTime = shoppingList.length * 2.5 // 2.5 minutes per item
  const optimizedTime = optimizedRoute ? estimatedTime * 0.6 : estimatedTime

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <ShoppingCart className="h-5 w-5 text-textMuted" />
          <h3 className="text-lg font-medium text-text">Shopping List</h3>
        </div>
        <button
          onClick={clearShoppingList}
          className="btn-ghost p-2 text-error"
          title="Clear list"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-4 p-3 bg-surfaceAlt rounded-md">
        <p className="text-sm text-text">
          <span className="font-medium">{shoppingList.length} items</span>
          <span className="text-textMuted"> • ~{Math.round(optimizedTime)} min</span>
        </p>
        {optimizedRoute && (
          <p className="text-xs text-success mt-1">
            Route optimized! Saving ~{Math.round(estimatedTime - optimizedTime)} minutes
          </p>
        )}
      </div>

      <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
        {(optimizedRoute || shoppingList).map((product, index) => (
          <div key={product.id} className="flex items-center justify-between p-3 bg-surfaceAlt rounded-md">
            <div className="flex-1">
              {optimizedRoute && (
                <span className="text-xs bg-primary text-white px-2 py-1 rounded-full mr-2">
                  {index + 1}
                </span>
              )}
              <span className="font-medium text-text">{product.name}</span>
              <p className="text-xs text-textMuted">Aisle {product.aisle}</p>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={() => startNavigation(product)}
                className="btn-ghost p-1 text-primary"
                title="Navigate to this item"
              >
                <Route className="h-4 w-4" />
              </button>
              <button
                onClick={() => removeFromShoppingList(product.id)}
                className="btn-ghost p-1 text-error"
                title="Remove from list"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {!optimizedRoute && (
        <div className="space-y-3">
          {isPremium ? (
            <button
              onClick={optimizeRoute}
              className="btn-primary w-full py-3 flex items-center justify-center space-x-2"
            >
              <Route className="h-4 w-4" />
              <span>Optimize Route</span>
            </button>
          ) : (
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-2">
                <Crown className="h-4 w-4 text-yellow-500" />
                <span className="text-sm font-medium text-text">Premium Feature</span>
              </div>
              <p className="text-xs text-textMuted mb-3">
                Upgrade to optimize your route and save time
              </p>
              <button className="btn-primary w-full py-2 text-sm">
                Upgrade to Premium - $4.99/mo
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
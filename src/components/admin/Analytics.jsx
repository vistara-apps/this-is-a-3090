import React from 'react'
import { TrendingUp, Search, MapPin, Clock } from 'lucide-react'
import { useStore } from '../../store/useStore'

export default function Analytics() {
  const { analytics } = useStore()

  const metrics = [
    { label: 'Daily Active Users', value: '1,247', change: '+12%', icon: TrendingUp },
    { label: 'Avg. Search Time', value: '2.3s', change: '-15%', icon: Search },
    { label: 'Navigation Success Rate', value: '94%', change: '+3%', icon: MapPin },
    { label: 'Avg. Shopping Time', value: '18 min', change: '-22%', icon: Clock },
  ]

  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-text mb-2">Store Analytics</h1>
        <p className="text-textMuted">Last 7 days performance overview</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-textMuted">{metric.label}</p>
                <p className="text-2xl font-semibold text-text">{metric.value}</p>
                <p className="text-sm text-success">{metric.change} vs last week</p>
              </div>
              <metric.icon className="h-8 w-8 text-primary" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Search Insights */}
        <div className="card p-6">
          <h3 className="text-lg font-medium text-text mb-4">Top Search Queries</h3>
          <div className="space-y-3">
            {analytics.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-text">{item.productName}</span>
                    <span className="text-sm text-textMuted">{item.searches} searches</span>
                  </div>
                  <div className="mt-1">
                    <div className="flex items-center justify-between text-xs text-textMuted mb-1">
                      <span>Success Rate</span>
                      <span>{item.foundRate}%</span>
                    </div>
                    <div className="w-full bg-surfaceAlt rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          item.foundRate >= 80 ? 'bg-success' : 
                          item.foundRate >= 60 ? 'bg-yellow-500' : 'bg-error'
                        }`}
                        style={{ width: `${item.foundRate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Heatmap */}
        <div className="card p-6">
          <h3 className="text-lg font-medium text-text mb-4">Store Traffic Heatmap</h3>
          <div className="relative bg-surfaceAlt rounded-lg h-64 overflow-hidden">
            {/* Simulated store layout */}
            <div className="absolute inset-4 grid grid-cols-4 gap-2">
              {Array.from({ length: 16 }, (_, i) => (
                <div 
                  key={i} 
                  className={`rounded ${
                    [0, 3, 4, 7].includes(i) ? 'bg-red-400' : // High traffic
                    [1, 2, 5, 6].includes(i) ? 'bg-yellow-400' : // Medium traffic
                    'bg-blue-400' // Low traffic
                  } opacity-60`}
                ></div>
              ))}
            </div>
            
            {/* Legend */}
            <div className="absolute bottom-2 left-2 flex items-center space-x-4 text-xs">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-red-400 rounded"></div>
                <span>High</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-yellow-400 rounded"></div>
                <span>Medium</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-blue-400 rounded"></div>
                <span>Low</span>
              </div>
            </div>
          </div>
          
          <div className="mt-4">
            <h4 className="font-medium text-text mb-2">Insights</h4>
            <ul className="text-sm text-textMuted space-y-1">
              <li>• Entrance area shows highest traffic (red zones)</li>
              <li>• Back corner aisles underutilized</li>
              <li>• Consider moving high-demand items to blue zones</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="mt-6 card p-6">
        <h3 className="text-lg font-medium text-text mb-4">Optimization Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h4 className="font-medium text-yellow-800 mb-2">⚠️ Low Find Rate Alert</h4>
            <p className="text-sm text-yellow-700">
              Gluten-Free Pasta has 40% not-found rate. Consider moving to more prominent location.
            </p>
          </div>
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <h4 className="font-medium text-green-800 mb-2">✅ Optimization Opportunity</h4>
            <p className="text-sm text-green-700">
              Moving organic products to aisle 2 could increase revenue by 8%.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
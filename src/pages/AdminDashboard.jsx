import React, { useState } from 'react'
import { BarChart3, Users, TrendingUp, MapPin, Upload, Download, Settings, Store, Search, Eye } from 'lucide-react'
import { motion } from 'framer-motion'
import AdminSidebar from '../components/AdminSidebar'
import HeatmapOverlay from '../components/HeatmapOverlay'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedStore] = useState('SuperMart Downtown')

  const stats = [
    { label: 'Daily Active Users', value: '2,847', change: '+12%', trend: 'up' },
    { label: 'Navigation Sessions', value: '1,652', change: '+8%', trend: 'up' },
    { label: 'Avg. Search Success', value: '94.2%', change: '+2.1%', trend: 'up' },
    { label: 'Revenue Impact', value: '+$4,230', change: '+15%', trend: 'up' }
  ]

  const topSearches = [
    { query: 'almond butter', searches: 156, success: 98 },
    { query: 'gluten free pasta', searches: 134, success: 78 },
    { query: 'organic milk', searches: 128, success: 95 },
    { query: 'tahini', searches: 98, success: 45 },
    { query: 'coconut oil', searches: 87, success: 92 }
  ]

  const recentActivity = [
    { time: '2 min ago', event: 'User found "quinoa" in 45 seconds', success: true },
    { time: '5 min ago', event: 'Failed search for "kimchi" - product not mapped', success: false },
    { time: '8 min ago', event: 'Route optimization saved user 8 minutes', success: true },
    { time: '12 min ago', event: 'New product mapping uploaded: 23 items', success: true },
    { time: '15 min ago', event: 'User completed 12-item shopping list', success: true }
  ]

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Sidebar */}
      <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        <div className="p-6">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Store Analytics</h1>
                <div className="flex items-center space-x-2 text-text-muted">
                  <Store className="w-4 h-4" />
                  <span>{selectedStore}</span>
                </div>
              </div>
              <div className="mt-4 lg:mt-0 flex space-x-3">
                <button className="bg-surface border border-border px-4 py-2 rounded-lg hover:bg-surface-alt transition-colors duration-200 flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Export Data</span>
                </button>
                <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors duration-200 flex items-center space-x-2">
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </button>
              </div>
            </div>
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-surface rounded-lg p-6 border border-border"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-text-muted text-sm mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                      </div>
                      <div className={`flex items-center space-x-1 text-sm ${
                        stat.trend === 'up' ? 'text-success' : 'text-error'
                      }`}>
                        <TrendingUp className="w-4 h-4" />
                        <span>{stat.change}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Heatmap */}
              <div className="bg-surface rounded-lg border border-border overflow-hidden">
                <div className="p-6 border-b border-border">
                  <h2 className="text-xl font-semibold">Store Traffic Heatmap</h2>
                  <p className="text-text-muted">Last 7 days</p>
                </div>
                <div className="p-6">
                  <HeatmapOverlay variant="traffic" />
                </div>
              </div>

              {/* Bottom Grid */}
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Top Searches */}
                <div className="bg-surface rounded-lg border border-border">
                  <div className="p-6 border-b border-border">
                    <h3 className="text-lg font-semibold flex items-center space-x-2">
                      <Search className="w-5 h-5" />
                      <span>Top Product Searches</span>
                    </h3>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      {topSearches.map((search, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="font-medium">{search.query}</div>
                            <div className="text-sm text-text-muted">{search.searches} searches</div>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-sm ${
                            search.success >= 90 
                              ? 'bg-success/20 text-success' 
                              : search.success >= 70 
                              ? 'bg-amber-500/20 text-amber-600'
                              : 'bg-error/20 text-error'
                          }`}>
                            {search.success}% success
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-surface rounded-lg border border-border">
                  <div className="p-6 border-b border-border">
                    <h3 className="text-lg font-semibold flex items-center space-x-2">
                      <Eye className="w-5 h-5" />
                      <span>Recent Activity</span>
                    </h3>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                            activity.success ? 'bg-success' : 'bg-error'
                          }`}></div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm">{activity.event}</p>
                            <p className="text-xs text-text-muted">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'heatmap' && (
            <div className="space-y-6">
              <div className="bg-surface rounded-lg border border-border overflow-hidden">
                <div className="p-6 border-b border-border">
                  <h2 className="text-xl font-semibold">Detailed Store Heatmap</h2>
                  <p className="text-text-muted">Traffic patterns and search density</p>
                </div>
                <div className="p-6">
                  <HeatmapOverlay variant="detailed" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'map-builder' && (
            <div className="space-y-6">
              <div className="bg-surface rounded-lg border border-border">
                <div className="p-6 border-b border-border">
                  <h2 className="text-xl font-semibold">Store Map Builder</h2>
                  <p className="text-text-muted">Upload and configure your store layout</p>
                </div>
                <div className="p-6">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-text-muted" />
                    <h3 className="text-lg font-medium mb-2">Upload Store Floor Plan</h3>
                    <p className="text-text-muted mb-4">Drag and drop your floor plan image or click to browse</p>
                    <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-hover transition-colors duration-200">
                      Choose File
                    </button>
                  </div>
                  
                  <div className="mt-8 grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Quick Setup Steps:</h4>
                      <ol className="space-y-2 text-sm text-text-muted">
                        <li>1. Upload your store floor plan (JPG/PNG)</li>
                        <li>2. Mark aisle boundaries and entrances</li>
                        <li>3. Upload product catalog (CSV format)</li>
                        <li>4. Map products to shelf locations</li>
                        <li>5. Test navigation and go live</li>
                      </ol>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Current Progress:</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Floor plan uploaded</span>
                          <div className="w-4 h-4 bg-success rounded-full"></div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Aisles mapped</span>
                          <div className="w-4 h-4 bg-success rounded-full"></div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Products cataloged</span>
                          <div className="w-4 h-4 bg-amber-500 rounded-full"></div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Navigation tested</span>
                          <div className="w-4 h-4 bg-border rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
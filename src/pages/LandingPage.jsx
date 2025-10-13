import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Navigation, Clock, TrendingUp, MapPin, Smartphone, Users, BarChart3 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function LandingPage() {
  const features = [
    {
      icon: <Navigation className="w-6 h-6" />,
      title: "AR Pathfinding",
      description: "See directional arrows overlaid on your camera view leading directly to any product in under 60 seconds."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Route Optimization",
      description: "Turn a 45-minute grocery run into 25 minutes with intelligent multi-stop path planning."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Store Analytics",
      description: "Help stores increase revenue 3-8% by optimizing product placement and reducing lost sales."
    }
  ]

  const stats = [
    { value: "60s", label: "Average time to find any product" },
    { value: "25min", label: "Optimized shopping trip duration" },
    { value: "8%", label: "Revenue increase for partner stores" },
    { value: "99%", label: "Success rate finding products" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl lg:text-6xl font-bold tracking-tight mb-6"
            >
              Never get lost in a store
              <span className="text-primary block">again</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl text-text-muted max-w-3xl mx-auto mb-8 leading-relaxed"
            >
              AR navigation straight to your cart. Find any product in under 60 seconds with augmented reality arrows that guide you directly to the shelf.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link 
                to="/app" 
                className="bg-primary text-white px-8 py-4 rounded-lg font-medium hover:bg-primary-hover transition-colors duration-200 flex items-center space-x-2 shadow-card hover:shadow-card-hover"
              >
                <Smartphone className="w-5 h-5" />
                <span>Try Consumer App</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <Link 
                to="/admin" 
                className="bg-surface-alt text-text px-8 py-4 rounded-lg font-medium hover:bg-border transition-colors duration-200 flex items-center space-x-2 border border-border"
              >
                <BarChart3 className="w-5 h-5" />
                <span>Store Admin Portal</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* AR Demo Visualization */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-5xl mx-auto px-4 sm:px-6 pb-20"
        >
          <div className="relative bg-surface rounded-2xl shadow-card overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-blue-500 to-blue-600 relative">
              {/* Simulated Store View */}
              <div className="absolute inset-0 opacity-20">
                <div className="grid grid-cols-6 h-full gap-2 p-4">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div key={i} className="bg-white/30 rounded"></div>
                  ))}
                </div>
              </div>
              
              {/* AR Arrows */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex space-x-4">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0.6, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 1.5, 
                        delay: i * 0.3, 
                        repeat: Infinity, 
                        repeatType: "reverse" 
                      }}
                      className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-ar-element"
                    >
                      <ArrowRight className="w-5 h-5 text-primary" />
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* Destination Marker */}
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="absolute top-1/2 right-8 transform -translate-y-1/2"
              >
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-ar-element">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
              </motion.div>
            </div>
            
            <div className="p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">AR Navigation in Action</h3>
              <p className="text-text-muted">Blue arrows guide you directly to your target product with real-time positioning</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-surface-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-text-muted text-sm lg:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">How Pathfinder Works</h2>
            <p className="text-xl text-text-muted max-w-3xl mx-auto">
              Advanced AR technology meets intelligent routing to transform the shopping experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-text-muted leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to revolutionize shopping?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of shoppers and hundreds of stores already using Pathfinder
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/app" 
              className="bg-white text-primary px-8 py-4 rounded-lg font-medium hover:bg-blue-50 transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <Users className="w-5 h-5" />
              <span>Start Shopping</span>
            </Link>
            
            <Link 
              to="/admin" 
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white hover:text-primary transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <BarChart3 className="w-5 h-5" />
              <span>Partner with Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
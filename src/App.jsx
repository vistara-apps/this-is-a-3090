import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import ConsumerApp from './pages/ConsumerApp'
import AdminDashboard from './pages/AdminDashboard'
import Navigation from './components/Navigation'

function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Navigation />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<ConsumerApp />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </div>
  )
}

export default App
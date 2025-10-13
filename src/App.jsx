import React from 'react'
import { Routes, Route } from 'react-router-dom'
import ConsumerApp from './components/ConsumerApp'
import AdminPortal from './components/AdminPortal'
import Navigation from './components/Navigation'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Navigation />
      <Routes>
        <Route path="/" element={<ConsumerApp />} />
        <Route path="/admin/*" element={<AdminPortal />} />
      </Routes>
    </div>
  )
}

export default App
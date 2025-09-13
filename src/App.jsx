import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Events from './pages/Events'
import Vendors from './pages/Vendors'
import Venues from './pages/Venues'
import Tasks from './pages/Tasks'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/events" element={<Events />} />
            <Route path="/vendors" element={<Vendors />} />
            <Route path="/venues" element={<Venues />} />
            <Route path="/tasks" element={<Tasks />} />
          </Routes>
        </AppShell>
      </div>
    </AppProvider>
  )
}

export default App
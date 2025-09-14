import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import NewShipment from './pages/NewShipment'
import Shipments from './pages/Shipments'
import Documents from './pages/Documents'
import Login from './pages/Login'
import { AppProvider } from './context/AppContext'

function App() {
  const [user, setUser] = useState(null)

  if (!user) {
    return <Login onLogin={setUser} />
  }

  return (
    <AppProvider>
      <AppShell user={user} onLogout={() => setUser(null)}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/new-shipment" element={<NewShipment />} />
          <Route path="/shipments" element={<Shipments />} />
          <Route path="/documents" element={<Documents />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App
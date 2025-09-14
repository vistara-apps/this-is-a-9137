import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Package, 
  FileText, 
  BarChart3, 
  Plus, 
  Menu, 
  X, 
  LogOut,
  Truck
} from 'lucide-react'
import UserAvatar from './UserAvatar'

function AppShell({ children, user, onLogout }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Dashboard', href: '/', icon: BarChart3 },
    { name: 'New Shipment', href: '/new-shipment', icon: Plus },
    { name: 'Shipments', href: '/shipments', icon: Package },
    { name: 'Documents', href: '/documents', icon: FileText },
  ]

  const isActive = (href) => location.pathname === href

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-surface shadow-card transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:inset-0
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-lg border-b border-border">
            <div className="flex items-center space-x-2">
              <Truck className="h-8 w-8 text-primary" />
              <span className="text-xl font-semibold text-text-primary">ShipSwift AI</span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="lg:hidden p-1 rounded-md hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-lg space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                    ${isActive(item.href)
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* User section */}
          <div className="p-lg border-t border-border">
            <div className="flex items-center justify-between">
              <UserAvatar user={user} />
              <button
                onClick={onLogout}
                className="p-2 text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-lg"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="bg-surface shadow-sm border-b border-border">
          <div className="flex items-center justify-between px-lg py-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100"
            >
              <Menu className="h-5 w-5" />
            </button>
            
            <div className="flex-1 lg:flex lg:items-center lg:justify-between">
              <h1 className="text-2xl font-semibold text-text-primary ml-4 lg:ml-0">
                {navigation.find(item => isActive(item.href))?.name || 'ShipSwift AI'}
              </h1>
              
              <div className="hidden lg:flex items-center space-x-4">
                <span className="text-sm text-text-secondary">
                  Welcome back, {user?.companyName}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-lg max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppShell
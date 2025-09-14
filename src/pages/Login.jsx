import React, { useState } from 'react'
import { Truck, Mail, Lock } from 'lucide-react'
import InputGroup from '../components/InputGroup'

function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock authentication
    onLogin({
      userId: '1',
      email: email || 'demo@shipswift.ai',
      companyName: 'Demo Logistics Inc.',
      subscriptionTier: 'Pro'
    })
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-surface rounded-lg shadow-modal p-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Truck className="h-10 w-10 text-primary" />
            <span className="text-3xl font-bold text-text-primary">ShipSwift AI</span>
          </div>
          <p className="text-text-secondary">AI-powered freight optimization for SMBs</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <InputGroup
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="Enter your email"
            required
          />
          
          <InputGroup
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="Enter your password"
            required
          />

          <button
            type="submit"
            className="w-full bg-primary hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition-colors"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800 font-medium mb-2">Demo Access</p>
          <p className="text-xs text-blue-700">
            Use any email/password combination to access the demo platform.
            This is a demonstration version with mock data.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
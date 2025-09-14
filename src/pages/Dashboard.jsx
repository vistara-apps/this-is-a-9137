import React from 'react'
import { Package, FileText, DollarSign, Clock, TrendingUp } from 'lucide-react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import ProgressTracker from '../components/ProgressTracker'
import { useApp } from '../context/AppContext'

function Dashboard() {
  const { state } = useApp()
  const { shipments, documents } = state

  const stats = [
    {
      name: 'Active Shipments',
      value: shipments.filter(s => s.status !== 'Delivered').length,
      icon: Package,
      color: 'text-blue-600'
    },
    {
      name: 'Total Documents',
      value: documents.length,
      icon: FileText,
      color: 'text-green-600'
    },
    {
      name: 'Avg Savings',
      value: '18%',
      icon: DollarSign,
      color: 'text-purple-600'
    },
    {
      name: 'Avg Transit Time',
      value: '4.2 days',
      icon: Clock,
      color: 'text-orange-600'
    }
  ]

  const recentShipments = shipments.slice(0, 3)

  const shipmentColumns = [
    { key: 'shipmentId', header: 'ID' },
    { key: 'originAddress', header: 'Origin' },
    { key: 'destinationAddress', header: 'Destination' },
    { 
      key: 'status', 
      header: 'Status',
      render: (status) => (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
          status === 'Delivered' ? 'bg-green-100 text-green-800' :
          status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {status}
        </span>
      )
    },
    { key: 'estimatedDeliveryDate', header: 'ETA' }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <Card className="p-lg gradient-bg text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome to ShipSwift AI</h1>
            <p className="text-blue-100">
              Your AI-powered freight optimization platform. Track shipments, manage documents, and optimize routes.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <TrendingUp className="h-16 w-16 text-blue-200" />
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.name} className="p-lg">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg bg-gray-100 ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                  <p className="text-2xl font-semibold text-text-primary">{stat.value}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Shipments</h2>
          <DataTable
            data={recentShipments}
            columns={shipmentColumns}
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">Shipment Progress</h2>
          {recentShipments.length > 0 ? (
            <ProgressTracker shipment={recentShipments[0]} />
          ) : (
            <Card className="p-lg text-center">
              <p className="text-text-secondary">No active shipments to track</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
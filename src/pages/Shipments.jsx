import React, { useState } from 'react'
import { Package, Search, Filter, Eye } from 'lucide-react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import ProgressTracker from '../components/ProgressTracker'
import InputGroup from '../components/InputGroup'
import { useApp } from '../context/AppContext'

function Shipments() {
  const { state } = useApp()
  const { shipments } = state
  
  const [selectedShipment, setSelectedShipment] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const statusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'Created', label: 'Created' },
    { value: 'Picked Up', label: 'Picked Up' },
    { value: 'In Transit', label: 'In Transit' },
    { value: 'Out for Delivery', label: 'Out for Delivery' },
    { value: 'Delivered', label: 'Delivered' }
  ]

  const filteredShipments = shipments.filter(shipment => {
    const matchesSearch = searchTerm === '' || 
      shipment.shipmentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.originAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.destinationAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === '' || shipment.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const shipmentColumns = [
    { key: 'shipmentId', header: 'Shipment ID' },
    { key: 'trackingNumber', header: 'Tracking #' },
    { key: 'originAddress', header: 'Origin' },
    { key: 'destinationAddress', header: 'Destination' },
    { 
      key: 'status', 
      header: 'Status',
      render: (status) => (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
          status === 'Delivered' ? 'bg-green-100 text-green-800' :
          status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
          status === 'Out for Delivery' ? 'bg-orange-100 text-orange-800' :
          status === 'Picked Up' ? 'bg-purple-100 text-purple-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {status}
        </span>
      )
    },
    { 
      key: 'weight', 
      header: 'Weight',
      render: (weight) => `${weight} lbs`
    },
    { key: 'estimatedDeliveryDate', header: 'ETA' },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, shipment) => (
        <button
          onClick={(e) => {
            e.stopPropagation()
            setSelectedShipment(shipment)
          }}
          className="text-primary hover:text-blue-700 font-medium text-sm flex items-center space-x-1"
        >
          <Eye className="h-4 w-4" />
          <span>View</span>
        </button>
      )
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center space-x-3 mb-4 sm:mb-0">
          <Package className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-semibold text-text-primary">Shipments</h1>
        </div>
        
        <div className="text-sm text-text-secondary">
          {filteredShipments.length} of {shipments.length} shipments
        </div>
      </div>

      {/* Filters */}
      <Card className="p-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputGroup
            label="Search Shipments"
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by ID, tracking, origin, or destination..."
          />
          
          <InputGroup
            label="Filter by Status"
            type="select"
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusOptions}
            variant="withDropdown"
          />
        </div>
      </Card>

      {/* Shipments Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <DataTable
            data={filteredShipments}
            columns={shipmentColumns}
            variant="sortable"
            onRowClick={setSelectedShipment}
          />
        </div>

        {/* Shipment Details Sidebar */}
        <div>
          {selectedShipment ? (
            <div className="space-y-4">
              <Card className="p-lg">
                <h3 className="text-lg font-medium text-text-primary mb-4">Shipment Details</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-text-secondary">Shipment ID</p>
                    <p className="font-medium text-text-primary">{selectedShipment.shipmentId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Commodity</p>
                    <p className="font-medium text-text-primary">{selectedShipment.commodity}</p>
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Dimensions</p>
                    <p className="font-medium text-text-primary">{selectedShipment.dimensions}</p>
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Created</p>
                    <p className="font-medium text-text-primary">{selectedShipment.createdAt}</p>
                  </div>
                </div>
              </Card>
              
              <ProgressTracker shipment={selectedShipment} />
            </div>
          ) : (
            <Card className="p-lg text-center">
              <Package className="h-12 w-12 text-text-secondary mx-auto mb-3" />
              <p className="text-text-secondary">Select a shipment to view details and tracking progress</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default Shipments
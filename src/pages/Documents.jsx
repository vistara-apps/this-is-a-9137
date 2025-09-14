import React, { useState } from 'react'
import { FileText, Download, Eye, Upload as UploadIcon } from 'lucide-react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import DocumentUploader from '../components/DocumentUploader'
import InputGroup from '../components/InputGroup'
import { useApp } from '../context/AppContext'

function Documents() {
  const { state, dispatch } = useApp()
  const { documents, shipments } = state
  
  const [searchTerm, setSearchTerm] = useState('')
  const [documentTypeFilter, setDocumentTypeFilter] = useState('')
  const [selectedShipmentFilter, setSelectedShipmentFilter] = useState('')
  const [showUploader, setShowUploader] = useState(false)

  const documentTypeOptions = [
    { value: '', label: 'All Types' },
    { value: 'Bill of Lading', label: 'Bill of Lading' },
    { value: 'Invoice', label: 'Invoice' },
    { value: 'Photo', label: 'Photo' },
    { value: 'Document', label: 'Other Document' }
  ]

  const shipmentOptions = [
    { value: '', label: 'All Shipments' },
    ...shipments.map(shipment => ({
      value: shipment.shipmentId,
      label: `${shipment.shipmentId} - ${shipment.originAddress} to ${shipment.destinationAddress}`
    }))
  ]

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = searchTerm === '' || 
      doc.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.documentType.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = documentTypeFilter === '' || doc.documentType === documentTypeFilter
    const matchesShipment = selectedShipmentFilter === '' || doc.shipmentId === selectedShipmentFilter
    
    return matchesSearch && matchesType && matchesShipment
  })

  const handleDocumentUpload = (uploadedDocument) => {
    const newDocument = {
      ...uploadedDocument,
      shipmentId: selectedShipmentFilter || (shipments[0]?.shipmentId || ''),
      userId: '1'
    }
    
    dispatch({ type: 'ADD_DOCUMENT', payload: newDocument })
    setShowUploader(false)
  }

  const handleDownload = (document) => {
    // In a real app, this would download the actual file
    alert(`Downloading ${document.fileName}`)
  }

  const handleView = (document) => {
    // In a real app, this would open the document in a viewer
    alert(`Opening ${document.fileName}`)
  }

  const documentColumns = [
    { key: 'fileName', header: 'File Name' },
    { key: 'documentType', header: 'Type' },
    { 
      key: 'shipmentId', 
      header: 'Shipment',
      render: (shipmentId) => {
        const shipment = shipments.find(s => s.shipmentId === shipmentId)
        return shipment ? `${shipmentId} (${shipment.status})` : shipmentId
      }
    },
    { key: 'uploadedAt', header: 'Upload Date' },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, document) => (
        <div className="flex space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              handleView(document)
            }}
            className="text-primary hover:text-blue-700 p-1"
            title="View Document"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              handleDownload(document)
            }}
            className="text-accent hover:text-green-700 p-1"
            title="Download Document"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      )
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center space-x-3 mb-4 sm:mb-0">
          <FileText className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-semibold text-text-primary">Document Hub</h1>
        </div>
        
        <button
          onClick={() => setShowUploader(!showUploader)}
          className="bg-primary hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors flex items-center space-x-2"
        >
          <UploadIcon className="h-4 w-4" />
          <span>Upload Documents</span>
        </button>
      </div>

      {/* Document Uploader */}
      {showUploader && (
        <DocumentUploader
          onUpload={handleDocumentUpload}
          variant="multi"
        />
      )}

      {/* Filters */}
      <Card className="p-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InputGroup
            label="Search Documents"
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by filename or type..."
          />
          
          <InputGroup
            label="Filter by Type"
            type="select"
            value={documentTypeFilter}
            onChange={setDocumentTypeFilter}
            options={documentTypeOptions}
            variant="withDropdown"
          />
          
          <InputGroup
            label="Filter by Shipment"
            type="select"
            value={selectedShipmentFilter}
            onChange={setSelectedShipmentFilter}
            options={shipmentOptions}
            variant="withDropdown"
          />
        </div>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-lg text-center">
          <FileText className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <p className="text-2xl font-semibold text-text-primary">{documents.length}</p>
          <p className="text-sm text-text-secondary">Total Documents</p>
        </Card>
        
        <Card className="p-lg text-center">
          <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <span className="text-green-600 font-semibold text-sm">BOL</span>
          </div>
          <p className="text-2xl font-semibold text-text-primary">
            {documents.filter(d => d.documentType === 'Bill of Lading').length}
          </p>
          <p className="text-sm text-text-secondary">Bills of Lading</p>
        </Card>
        
        <Card className="p-lg text-center">
          <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <span className="text-purple-600 font-semibold text-sm">INV</span>
          </div>
          <p className="text-2xl font-semibold text-text-primary">
            {documents.filter(d => d.documentType === 'Invoice').length}
          </p>
          <p className="text-sm text-text-secondary">Invoices</p>
        </Card>
      </div>

      {/* Documents Table */}
      <DataTable
        data={filteredDocuments}
        columns={documentColumns}
        variant="withPagination"
      />

      {filteredDocuments.length === 0 && (
        <Card className="p-lg text-center">
          <FileText className="h-12 w-12 text-text-secondary mx-auto mb-3" />
          <p className="text-text-secondary mb-2">No documents found</p>
          <p className="text-sm text-text-secondary">
            {documents.length === 0 
              ? 'Upload your first document to get started'
              : 'Try adjusting your search or filter criteria'
            }
          </p>
        </Card>
      )}
    </div>
  )
}

export default Documents
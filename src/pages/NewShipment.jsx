import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Truck, Zap } from 'lucide-react'
import Card from '../components/Card'
import InputGroup from '../components/InputGroup'
import AIQuoteDisplay from '../components/AIQuoteDisplay'
import { useApp } from '../context/AppContext'

function NewShipment() {
  const navigate = useNavigate()
  const { dispatch } = useApp()
  
  const [formData, setFormData] = useState({
    originAddress: '',
    destinationAddress: '',
    weight: '',
    dimensions: '',
    commodity: ''
  })
  
  const [quotes, setQuotes] = useState([])
  const [isLoadingQuotes, setIsLoadingQuotes] = useState(false)

  const commodityOptions = [
    { value: 'electronics', label: 'Electronics' },
    { value: 'machinery', label: 'Machinery' },
    { value: 'textiles', label: 'Textiles' },
    { value: 'automotive', label: 'Automotive Parts' },
    { value: 'food', label: 'Food & Beverages' },
    { value: 'chemicals', label: 'Chemicals' },
    { value: 'other', label: 'Other' }
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const generateMockQuotes = () => {
    // Mock AI-generated quotes
    return [
      {
        quoteId: `quote_${Date.now()}_1`,
        carrierName: 'FreightCorp Express',
        serviceLevel: 'Standard LTL',
        estimatedCost: 485,
        estimatedTransitTime: 3,
        reliabilityScore: 94
      },
      {
        quoteId: `quote_${Date.now()}_2`,
        carrierName: 'Swift Logistics',
        serviceLevel: 'Expedited',
        estimatedCost: 650,
        estimatedTransitTime: 2,
        reliabilityScore: 89
      },
      {
        quoteId: `quote_${Date.now()}_3`,
        carrierName: 'EconoHaul',
        serviceLevel: 'Economy',
        estimatedCost: 395,
        estimatedTransitTime: 5,
        reliabilityScore: 91
      },
      {
        quoteId: `quote_${Date.now()}_4`,
        carrierName: 'Premium Freight',
        serviceLevel: 'White Glove',
        estimatedCost: 780,
        estimatedTransitTime: 2,
        reliabilityScore: 97
      }
    ]
  }

  const handleGetRates = async () => {
    if (!formData.originAddress || !formData.destinationAddress || !formData.weight) {
      alert('Please fill in origin, destination, and weight')
      return
    }

    setIsLoadingQuotes(true)
    
    // Simulate API call delay
    setTimeout(() => {
      const mockQuotes = generateMockQuotes()
      setQuotes(mockQuotes)
      dispatch({ type: 'ADD_RATE_QUOTES', payload: mockQuotes })
      setIsLoadingQuotes(false)
    }, 2000)
  }

  const handleCreateShipment = (selectedQuote) => {
    const newShipment = {
      shipmentId: `ship_${Date.now()}`,
      userId: '1',
      ...formData,
      status: 'Created',
      estimatedDeliveryDate: new Date(Date.now() + selectedQuote.estimatedTransitTime * 24 * 60 * 60 * 1000)
        .toISOString().split('T')[0],
      createdAt: new Date().toISOString().split('T')[0],
      trackingNumber: `TRK${Date.now().toString().slice(-9)}`
    }

    dispatch({ type: 'ADD_SHIPMENT', payload: newShipment })
    navigate('/shipments')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <Truck className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-semibold text-text-primary">Create New Shipment</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Shipment Form */}
        <Card className="p-lg">
          <h2 className="text-xl font-medium text-text-primary mb-6">Shipment Details</h2>
          
          <div className="space-y-4">
            <InputGroup
              label="Origin Address"
              value={formData.originAddress}
              onChange={(value) => handleInputChange('originAddress', value)}
              placeholder="Enter pickup address"
              required
            />
            
            <InputGroup
              label="Destination Address"
              value={formData.destinationAddress}
              onChange={(value) => handleInputChange('destinationAddress', value)}
              placeholder="Enter delivery address"
              required
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputGroup
                label="Weight (lbs)"
                type="number"
                value={formData.weight}
                onChange={(value) => handleInputChange('weight', value)}
                placeholder="e.g. 1500"
                required
              />
              
              <InputGroup
                label="Dimensions (LxWxH)"
                value={formData.dimensions}
                onChange={(value) => handleInputChange('dimensions', value)}
                placeholder="e.g. 48x40x36"
              />
            </div>
            
            <InputGroup
              label="Commodity Type"
              type="select"
              value={formData.commodity}
              onChange={(value) => handleInputChange('commodity', value)}
              placeholder="Select commodity type"
              options={commodityOptions}
              variant="withDropdown"
              required
            />
          </div>

          <button
            onClick={handleGetRates}
            disabled={isLoadingQuotes}
            className="w-full mt-6 bg-primary hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-md transition-colors flex items-center justify-center space-x-2"
          >
            <Zap className="h-4 w-4" />
            <span>{isLoadingQuotes ? 'Getting AI Quotes...' : 'Get AI-Optimized Rates'}</span>
          </button>
        </Card>

        {/* AI Quotes Display */}
        <div className="space-y-4">
          {isLoadingQuotes && (
            <Card className="p-lg text-center">
              <div className="animate-pulse">
                <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">AI is analyzing rates...</h3>
                <p className="text-text-secondary">Comparing carriers and optimizing your options</p>
              </div>
            </Card>
          )}

          {quotes.length > 0 && (
            <>
              <AIQuoteDisplay quotes={quotes} variant="summary" />
              <AIQuoteDisplay quotes={quotes} variant="detailed" />
              
              <Card className="p-lg">
                <h3 className="text-lg font-medium text-text-primary mb-4">Select Your Preferred Option</h3>
                <div className="space-y-2">
                  {quotes.slice(0, 3).map((quote) => (
                    <button
                      key={quote.quoteId}
                      onClick={() => handleCreateShipment(quote)}
                      className="w-full text-left p-3 border border-border rounded-lg hover:border-primary hover:bg-blue-50 transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-text-primary">{quote.carrierName}</p>
                          <p className="text-sm text-text-secondary">{quote.serviceLevel}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-text-primary">${quote.estimatedCost}</p>
                          <p className="text-sm text-text-secondary">{quote.estimatedTransitTime} days</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default NewShipment
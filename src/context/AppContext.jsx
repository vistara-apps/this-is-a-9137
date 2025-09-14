import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

// Mock data for demonstration
const initialState = {
  shipments: [
    {
      shipmentId: '1',
      originAddress: 'Los Angeles, CA',
      destinationAddress: 'New York, NY',
      weight: 1500,
      dimensions: '48x40x36',
      commodity: 'Electronics',
      status: 'In Transit',
      estimatedDeliveryDate: '2024-01-15',
      createdAt: '2024-01-10',
      trackingNumber: 'TRK123456789'
    },
    {
      shipmentId: '2',
      originAddress: 'Chicago, IL',
      destinationAddress: 'Miami, FL',
      weight: 2200,
      dimensions: '60x48x42',
      commodity: 'Machinery',
      status: 'Delivered',
      estimatedDeliveryDate: '2024-01-12',
      createdAt: '2024-01-08',
      trackingNumber: 'TRK987654321'
    }
  ],
  documents: [
    {
      documentId: '1',
      shipmentId: '1',
      fileName: 'bill-of-lading.pdf',
      documentType: 'Bill of Lading',
      uploadedAt: '2024-01-10'
    }
  ],
  rateQuotes: [],
  user: {
    userId: '1',
    email: 'demo@shipswift.ai',
    companyName: 'Demo Logistics Inc.',
    subscriptionTier: 'Pro'
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_SHIPMENT':
      return {
        ...state,
        shipments: [...state.shipments, action.payload]
      }
    case 'ADD_RATE_QUOTES':
      return {
        ...state,
        rateQuotes: action.payload
      }
    case 'ADD_DOCUMENT':
      return {
        ...state,
        documents: [...state.documents, action.payload]
      }
    case 'UPDATE_SHIPMENT_STATUS':
      return {
        ...state,
        shipments: state.shipments.map(shipment =>
          shipment.shipmentId === action.payload.shipmentId
            ? { ...shipment, ...action.payload.updates }
            : shipment
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
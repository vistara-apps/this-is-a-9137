import React from 'react'
import { CheckCircle, Circle, Truck, Package, MapPin } from 'lucide-react'
import Card from './Card'

function ProgressTracker({ shipment, variant = 'shipment' }) {
  const getShipmentSteps = (status) => {
    const steps = [
      { id: 'created', label: 'Order Created', icon: Package, completed: true },
      { id: 'picked-up', label: 'Picked Up', icon: Truck, completed: ['Picked Up', 'In Transit', 'Out for Delivery', 'Delivered'].includes(status) },
      { id: 'in-transit', label: 'In Transit', icon: MapPin, completed: ['In Transit', 'Out for Delivery', 'Delivered'].includes(status) },
      { id: 'out-for-delivery', label: 'Out for Delivery', icon: Truck, completed: ['Out for Delivery', 'Delivered'].includes(status) },
      { id: 'delivered', label: 'Delivered', icon: CheckCircle, completed: status === 'Delivered' }
    ]
    return steps
  }

  const steps = getShipmentSteps(shipment.status)
  const currentStepIndex = steps.findIndex(step => !step.completed)

  return (
    <Card className="p-lg">
      <h3 className="text-lg font-medium text-text-primary mb-4">Shipment Progress</h3>
      <div className="space-y-4">
        {steps.map((step, index) => {
          const Icon = step.icon
          const isActive = index === currentStepIndex
          const isCompleted = step.completed

          return (
            <div key={step.id} className="flex items-center space-x-3">
              <div className={`
                flex items-center justify-center w-8 h-8 rounded-full border-2
                ${isCompleted 
                  ? 'bg-accent border-accent text-white' 
                  : isActive 
                    ? 'border-primary text-primary bg-blue-50'
                    : 'border-gray-300 text-gray-400'
                }
              `}>
                {isCompleted ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <Icon className="h-4 w-4" />
                )}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium ${
                  isCompleted ? 'text-text-primary' : isActive ? 'text-primary' : 'text-text-secondary'
                }`}>
                  {step.label}
                </p>
                {isActive && (
                  <p className="text-xs text-text-secondary">Current status</p>
                )}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-0.5 h-8 -ml-4 -mb-4 ${
                  isCompleted ? 'bg-accent' : 'bg-gray-300'
                }`} />
              )}
            </div>
          )
        })}
      </div>
      
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-text-secondary">Tracking Number</p>
            <p className="font-medium text-text-primary">{shipment.trackingNumber}</p>
          </div>
          <div>
            <p className="text-text-secondary">Estimated Delivery</p>
            <p className="font-medium text-text-primary">{shipment.estimatedDeliveryDate}</p>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default ProgressTracker
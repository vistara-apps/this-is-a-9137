import React from 'react'
import { Truck, Clock, DollarSign, Star } from 'lucide-react'
import Card from './Card'

function AIQuoteDisplay({ quotes, variant = 'summary' }) {
  if (!quotes || quotes.length === 0) {
    return (
      <Card className="p-lg text-center">
        <p className="text-text-secondary">No quotes available yet. Get rates to see AI recommendations.</p>
      </Card>
    )
  }

  const bestCost = quotes.reduce((best, quote) => 
    quote.estimatedCost < best.estimatedCost ? quote : best
  )
  
  const bestTime = quotes.reduce((best, quote) => 
    quote.estimatedTransitTime < best.estimatedTransitTime ? quote : best
  )

  const bestReliability = quotes.reduce((best, quote) => 
    quote.reliabilityScore > best.reliabilityScore ? quote : best
  )

  if (variant === 'summary') {
    return (
      <Card className="p-lg">
        <h3 className="text-xl font-medium text-text-primary mb-4 flex items-center">
          <Star className="h-5 w-5 text-accent mr-2" />
          AI Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <DollarSign className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-green-800">Best Cost</p>
            <p className="text-lg font-semibold text-green-900">${bestCost.estimatedCost}</p>
            <p className="text-sm text-green-700">{bestCost.carrierName}</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <Clock className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-blue-800">Fastest</p>
            <p className="text-lg font-semibold text-blue-900">{bestTime.estimatedTransitTime} days</p>
            <p className="text-sm text-blue-700">{bestTime.carrierName}</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
            <Star className="h-6 w-6 text-purple-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-purple-800">Most Reliable</p>
            <p className="text-lg font-semibold text-purple-900">{bestReliability.reliabilityScore}%</p>
            <p className="text-sm text-purple-700">{bestReliability.carrierName}</p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-lg">
      <h3 className="text-xl font-medium text-text-primary mb-4">All Rate Quotes</h3>
      <div className="space-y-4">
        {quotes.map((quote) => (
          <div key={quote.quoteId} className="border border-border rounded-lg p-4 hover:shadow-card transition-shadow">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center space-x-3 mb-2 sm:mb-0">
                <Truck className="h-5 w-5 text-text-secondary" />
                <div>
                  <p className="font-medium text-text-primary">{quote.carrierName}</p>
                  <p className="text-sm text-text-secondary">{quote.serviceLevel}</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-2 sm:space-y-0">
                <div className="text-center">
                  <p className="text-sm text-text-secondary">Cost</p>
                  <p className="font-semibold text-text-primary">${quote.estimatedCost}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-text-secondary">Transit Time</p>
                  <p className="font-semibold text-text-primary">{quote.estimatedTransitTime} days</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-text-secondary">Reliability</p>
                  <p className="font-semibold text-text-primary">{quote.reliabilityScore}%</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default AIQuoteDisplay
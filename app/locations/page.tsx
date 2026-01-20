'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Building2 } from 'lucide-react'

const locations = [
  {
    id: 1,
    name: 'Building A',
    address: '123 Main Street',
    units: 45,
    ready: 42,
    pending: 2,
    expired: 1,
  },
  {
    id: 2,
    name: 'Building B',
    address: '456 Oak Avenue',
    units: 38,
    ready: 35,
    pending: 2,
    expired: 1,
  },
  {
    id: 3,
    name: 'Building C',
    address: '789 Pine Road',
    units: 35,
    ready: 32,
    pending: 1,
    expired: 2,
  },
  {
    id: 4,
    name: 'Building D',
    address: '321 Elm Street',
    units: 24,
    ready: 24,
    pending: 0,
    expired: 0,
  },
  {
    id: 5,
    name: 'Warehouse',
    address: '555 Industrial Drive',
    units: 14,
    ready: 9,
    pending: 5,
    expired: 0,
  },
]

export default function Locations() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Locations</h1>
          <p className="text-muted-foreground mt-2">Manage fire extinguisher storage locations</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          Add Location
        </Button>
      </div>

      {/* Location Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {locations.map((location) => (
          <Card key={location.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{location.name}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" />
                    {location.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Status Summary */}
            <div className="space-y-3 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total Units</span>
                <span className="font-semibold text-foreground">{location.units}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Ready</span>
                <span className="font-semibold text-green-600">{location.ready}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Pending</span>
                <span className="font-semibold text-yellow-600">{location.pending}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Expired</span>
                <span className="font-semibold text-red-600">{location.expired}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Compliance Status</span>
                <span className="font-semibold text-foreground">
                  {Math.round((location.ready / location.units) * 100)}%
                </span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-600 transition-all"
                  style={{ width: `${(location.ready / location.units) * 100}%` }}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4">
              <Button variant="outline" className="flex-1 text-xs h-8 bg-transparent">
                View Details
              </Button>
              <Button variant="outline" className="flex-1 text-xs h-8 bg-transparent">
                Floor Plan
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Map View Section */}
      <Card className="p-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Map View (Coming Soon)</h2>
        <div className="bg-muted h-96 rounded-lg flex items-center justify-center border-2 border-dashed border-border">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">Interactive floor plan with real-time unit status indicators</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

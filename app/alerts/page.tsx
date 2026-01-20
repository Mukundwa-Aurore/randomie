'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AlertCircle, AlertTriangle, Clock, TrendingDown } from 'lucide-react'

const alerts = [
  {
    id: 1,
    type: 'expired',
    unit: 'EXT-089',
    location: 'Building A - Floor 1',
    message: 'Extinguisher expired',
    date: '2024-01-18',
    severity: 'critical',
  },
  {
    id: 2,
    type: 'expiring-soon',
    unit: 'EXT-012',
    location: 'Building B - Floor 2',
    message: 'Expires in 15 days',
    date: '2024-01-19',
    severity: 'warning',
  },
  {
    id: 3,
    type: 'pending',
    unit: 'EXT-045',
    location: 'Building C - Floor 3',
    message: 'Pending inspection for 7 days',
    date: '2024-01-12',
    severity: 'warning',
  },
  {
    id: 4,
    type: 'expiring-soon',
    unit: 'EXT-056',
    location: 'Building D - Floor 1',
    message: 'Expires in 22 days',
    date: '2024-01-19',
    severity: 'info',
  },
  {
    id: 5,
    type: 'pending',
    unit: 'EXT-067',
    location: 'Warehouse - Section B',
    message: 'Pending inspection for 3 days',
    date: '2024-01-16',
    severity: 'info',
  },
]

export default function Alerts() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground">Alerts & Expiry</h1>
        <p className="text-muted-foreground mt-2">Track units requiring attention and maintenance</p>
      </div>

      {/* Alert Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Expired</p>
              <p className="text-3xl font-bold text-red-600 mt-2">4</p>
            </div>
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Expiring Soon (30 days)</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">12</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pending Inspection</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">8</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-orange-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Needs Service</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">3</p>
            </div>
            <TrendingDown className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
      </div>

      {/* Alert Filters */}
      <div className="flex gap-2 flex-wrap">
        <Button className="bg-red-600 hover:bg-red-700">Expired (4)</Button>
        <Button variant="outline">Expiring Soon (12)</Button>
        <Button variant="outline">Pending Inspection (8)</Button>
        <Button variant="outline">Needs Service (3)</Button>
      </div>

      {/* Alerts List */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Active Alerts</h2>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border-l-4 flex items-start justify-between ${
                alert.severity === 'critical'
                  ? 'bg-red-50 border-red-600'
                  : alert.severity === 'warning'
                  ? 'bg-yellow-50 border-yellow-600'
                  : 'bg-blue-50 border-blue-600'
              }`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-foreground">{alert.unit}</span>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      alert.severity === 'critical'
                        ? 'bg-red-200 text-red-700'
                        : alert.severity === 'warning'
                        ? 'bg-yellow-200 text-yellow-700'
                        : 'bg-blue-200 text-blue-700'
                    }`}
                  >
                    {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm">{alert.location}</p>
                <p className="text-foreground font-medium mt-1">{alert.message}</p>
                <p className="text-xs text-muted-foreground mt-2">Reported: {alert.date}</p>
              </div>
              <div className="flex gap-2 ml-4">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-xs">
                  Take Action
                </Button>
                <Button size="sm" variant="outline" className="text-xs bg-transparent">
                  Dismiss
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Notification Settings */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Notification Settings</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 border border-border rounded-lg">
            <div>
              <p className="font-medium text-foreground">Email Alerts</p>
              <p className="text-xs text-muted-foreground">Receive daily expiry notifications</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between p-3 border border-border rounded-lg">
            <div>
              <p className="font-medium text-foreground">SMS Alerts</p>
              <p className="text-xs text-muted-foreground">Critical alerts via text message</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between p-3 border border-border rounded-lg">
            <div>
              <p className="font-medium text-foreground">In-App Notifications</p>
              <p className="text-xs text-muted-foreground">Show alerts in the dashboard</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
        </div>
      </Card>
    </div>
  )
}

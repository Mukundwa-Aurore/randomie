'use client'

import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { Card } from '@/components/ui/card'
import { AlertCircle, CheckCircle2, Clock, TrendingUp } from 'lucide-react'

const kpiData = [
  { label: 'Total Units', value: 156, icon: TrendingUp, color: 'text-blue-600' },
  { label: 'Ready for Use', value: 142, icon: CheckCircle2, color: 'text-green-600' },
  { label: 'Pending Inspection', value: 10, icon: Clock, color: 'text-yellow-600' },
  { label: 'Expired', value: 4, icon: AlertCircle, color: 'text-red-600' },
]

const statusData = [
  { name: 'Ready', value: 142, fill: '#22c55e' },
  { name: 'Pending', value: 10, fill: '#eab308' },
  { name: 'Expired', value: 4, fill: '#ef4444' },
]

const locationData = [
  { name: 'Building A', ready: 45, pending: 3, expired: 1 },
  { name: 'Building B', ready: 38, pending: 2, expired: 1 },
  { name: 'Building C', ready: 35, pending: 3, expired: 2 },
  { name: 'Building D', ready: 24, pending: 2, expired: 0 },
]

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Fire Extinguisher Management System - Control Room</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi) => {
          const Icon = kpi.icon
          return (
            <Card key={kpi.label} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{kpi.label}</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{kpi.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${kpi.color}`} />
              </div>
            </Card>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Status Distribution Pie Chart */}
        <Card className="p-6 lg:col-span-1">
          <h2 className="text-lg font-semibold text-foreground mb-4">Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Units by Location Bar Chart */}
        <Card className="p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-foreground mb-4">Extinguishers by Location</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={locationData}>
              <Tooltip />
              <Legend />
              <Bar dataKey="ready" fill="#22c55e" name="Ready" />
              <Bar dataKey="pending" fill="#eab308" name="Pending" />
              <Bar dataKey="expired" fill="#ef4444" name="Expired" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Inspections Table */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Inspections</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Unit ID</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Location</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Inspector</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'EXT-001', location: 'Building A - Floor 2', inspector: 'John Smith', date: '2024-01-18', status: 'Pass' },
                { id: 'EXT-012', location: 'Building B - Floor 1', inspector: 'Jane Doe', date: '2024-01-17', status: 'Pass' },
                { id: 'EXT-045', location: 'Building C - Floor 3', inspector: 'John Smith', date: '2024-01-16', status: 'Needs Service' },
                { id: 'EXT-089', location: 'Building D - Floor 1', inspector: 'Mike Johnson', date: '2024-01-15', status: 'Pass' },
                { id: 'EXT-102', location: 'Building A - Floor 1', inspector: 'Jane Doe', date: '2024-01-14', status: 'Pass' },
              ].map((inspection) => (
                <tr key={inspection.id} className="border-b border-border hover:bg-muted">
                  <td className="py-3 px-4 text-foreground font-medium">{inspection.id}</td>
                  <td className="py-3 px-4 text-muted-foreground">{inspection.location}</td>
                  <td className="py-3 px-4 text-muted-foreground">{inspection.inspector}</td>
                  <td className="py-3 px-4 text-muted-foreground">{inspection.date}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      inspection.status === 'Pass' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {inspection.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

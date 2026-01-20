'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FileText, BarChart3, Download, Calendar } from 'lucide-react'

const reports = [
  {
    id: 1,
    name: 'Monthly Compliance Report - January 2024',
    type: 'compliance',
    date: '2024-01-18',
    size: '2.4 MB',
  },
  {
    id: 2,
    name: 'Quarterly Inspection Summary',
    type: 'inspection',
    date: '2024-01-15',
    size: '1.8 MB',
  },
  {
    id: 3,
    name: 'Building A - Floor Plan Inventory',
    type: 'inventory',
    date: '2024-01-10',
    size: '890 KB',
  },
  {
    id: 4,
    name: 'Annual Audit Report - 2023',
    type: 'audit',
    date: '2024-01-05',
    size: '3.2 MB',
  },
]

export default function Reports() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground mt-2">Generate compliance documentation and audit reports</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          Generate Report
        </Button>
      </div>

      {/* Report Generator */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-6">Generate New Report</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div>
            <Label htmlFor="reportType">Report Type</Label>
            <select
              id="reportType"
              className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground mt-2"
            >
              <option>Compliance Audit</option>
              <option>Inspection Summary</option>
              <option>Location Inventory</option>
              <option>Expiry Schedule</option>
              <option>Custom Report</option>
            </select>
          </div>

          <div>
            <Label htmlFor="dateFrom">Date From</Label>
            <Input
              id="dateFrom"
              type="date"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="dateTo">Date To</Label>
            <Input
              id="dateTo"
              type="date"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="location">Location Filter</Label>
            <select
              id="location"
              className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground mt-2"
            >
              <option>All Locations</option>
              <option>Building A</option>
              <option>Building B</option>
              <option>Building C</option>
              <option>Building D</option>
              <option>Warehouse</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2">
          <Button className="bg-green-600 hover:bg-green-700">
            <BarChart3 className="w-4 h-4 mr-2" />
            Generate PDF Report
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export as CSV
          </Button>
        </div>
      </Card>

      {/* Recent Reports */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Reports</h2>
        <div className="grid gap-4">
          {reports.map((report) => (
            <Card key={report.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{report.name}</p>
                    <div className="flex gap-4 text-xs text-muted-foreground mt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {report.date}
                      </span>
                      <span>{report.size}</span>
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                        {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    Share
                  </Button>
                  <Button size="sm" variant="outline">
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Report Templates */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Report Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              name: 'OSHA Compliance',
              desc: 'Fire safety compliance audit template',
            },
            {
              name: 'Insurance Audit',
              desc: 'Documentation for insurance requirements',
            },
            {
              name: 'Monthly Snapshot',
              desc: 'Quick status overview for management',
            },
          ].map((template) => (
            <Card key={template.name} className="p-4 cursor-pointer hover:border-blue-600 transition-colors">
              <FileText className="w-6 h-6 text-blue-600 mb-2" />
              <p className="font-semibold text-foreground">{template.name}</p>
              <p className="text-xs text-muted-foreground mt-1">{template.desc}</p>
              <Button size="sm" className="w-full mt-3 bg-blue-600 hover:bg-blue-700">
                Use Template
              </Button>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  )
}

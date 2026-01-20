'use client'

import React from "react"

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useState } from 'react'
import { AlertCircle } from 'lucide-react'

export default function Register() {
  const [formData, setFormData] = useState({
    serialNumber: '',
    type: 'CO2',
    location: '',
    expiryDate: '',
    weight: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Registering unit:', formData)
    // TODO: Connect to API
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground">Register New Unit</h1>
        <p className="text-muted-foreground mt-2">Add a new fire extinguisher to the system</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="serialNumber">Serial Number</Label>
              <Input
                id="serialNumber"
                name="serialNumber"
                placeholder="EXT-001"
                value={formData.serialNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <Label htmlFor="type">Extinguisher Type</Label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground"
              >
                <option>CO2</option>
                <option>Water</option>
                <option>Powder</option>
                <option>Foam</option>
                <option>Wet Chemical</option>
              </select>
            </div>

            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="Building A - Floor 2"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input
                id="expiryDate"
                name="expiryDate"
                type="date"
                value={formData.expiryDate}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                name="weight"
                placeholder="5"
                type="number"
                value={formData.weight}
                onChange={handleChange}
              />
            </div>

            <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
              Register Unit & Generate QR Code
            </Button>
          </form>
        </Card>

        <div className="space-y-6">
          <Card className="p-4 border-blue-200 bg-blue-50">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-blue-900">Auto-Generated QR Code</p>
                <p className="text-sm text-blue-700 mt-1">A unique QR code will be generated automatically. Print it to attach to the physical unit.</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 border-green-200 bg-green-50">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900">Database Ready</p>
                <p className="text-sm text-green-700 mt-1">New unit data is instantly stored and can be inspected immediately.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

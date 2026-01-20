'use client'

import React from "react"

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useState } from 'react'
import { Camera, Smartphone, CheckCircle2 } from 'lucide-react'

export default function Inspect() {
  const [qrScanned, setQrScanned] = useState(false)
  const [unitData, setUnitData] = useState({
    id: 'EXT-045',
    serial: 'SN-12345',
    type: 'CO2',
    location: 'Building A - Floor 2',
    lastInspected: '2023-12-15',
  })

  const [inspection, setInspection] = useState({
    pressure: 'pass',
    seal: 'pass',
    condition: 'good',
    remarks: '',
  })

  const handleInspectionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setInspection(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Submitting inspection:', inspection)
    // TODO: Connect to API
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground">Inspect Unit</h1>
        <p className="text-muted-foreground mt-2">Scan QR code and perform inspection</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Scanner & Input */}
        <Card className="p-6 lg:col-span-2 space-y-6">
          {!qrScanned ? (
            <div className="space-y-4">
              <div className="bg-muted p-8 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-border">
                <Smartphone className="w-16 h-16 text-muted-foreground mb-4" />
                <p className="text-center text-muted-foreground mb-4">
                  Use your mobile device camera to scan the QR code on the extinguisher unit.
                </p>
                <Button 
                  onClick={() => setQrScanned(true)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Simulate QR Scan
                </Button>
              </div>

              <div className="pt-4">
                <Label htmlFor="manualId">Or Enter Unit ID Manually</Label>
                <div className="flex gap-2 mt-2">
                  <Input
                    id="manualId"
                    placeholder="EXT-045"
                    className="flex-1"
                  />
                  <Button 
                    onClick={() => setQrScanned(true)}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Fetch
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Unit Details Display */}
              <Card className="p-4 bg-muted border-green-200">
                <p className="font-semibold text-foreground mb-2">Unit Found: {unitData.id}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Serial Number</p>
                    <p className="text-foreground font-medium">{unitData.serial}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Type</p>
                    <p className="text-foreground font-medium">{unitData.type}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Location</p>
                    <p className="text-foreground font-medium">{unitData.location}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Last Inspected</p>
                    <p className="text-foreground font-medium">{unitData.lastInspected}</p>
                  </div>
                </div>
              </Card>

              {/* Inspection Form */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Inspection Details</h3>

                <div>
                  <Label htmlFor="pressure">Pressure Status</Label>
                  <select
                    id="pressure"
                    name="pressure"
                    value={inspection.pressure}
                    onChange={handleInspectionChange}
                    className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground"
                  >
                    <option value="pass">Pass</option>
                    <option value="fail">Fail - Needs Recharge</option>
                    <option value="low">Low Pressure</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="seal">Seal Condition</Label>
                  <select
                    id="seal"
                    name="seal"
                    value={inspection.seal}
                    onChange={handleInspectionChange}
                    className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground"
                  >
                    <option value="pass">Good - Intact</option>
                    <option value="fail">Broken - Needs Replacement</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="condition">Overall Condition</Label>
                  <select
                    id="condition"
                    name="condition"
                    value={inspection.condition}
                    onChange={handleInspectionChange}
                    className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground"
                  >
                    <option value="good">Good</option>
                    <option value="fair">Fair - Minor Issues</option>
                    <option value="poor">Poor - Needs Service</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="remarks">Remarks (Optional)</Label>
                  <textarea
                    id="remarks"
                    name="remarks"
                    value={inspection.remarks}
                    onChange={handleInspectionChange}
                    placeholder="Add any additional notes..."
                    className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground"
                    rows={3}
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    type="submit"
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    Submit Inspection
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setQrScanned(false)}
                  >
                    Scan Another
                  </Button>
                </div>
              </div>
            </form>
          )}
        </Card>

        {/* Right: Quick Info */}
        <div className="space-y-4">
          <Card className="p-4 bg-blue-50 border-blue-200">
            <div className="flex gap-2 items-start">
              <Smartphone className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-blue-900 text-sm">Mobile Optimized</p>
                <p className="text-xs text-blue-700 mt-1">This interface is designed for use with one hand while wearing gloves.</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-green-50 border-green-200">
            <div className="flex gap-2 items-start">
              <Camera className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900 text-sm">Photo Evidence</p>
                <p className="text-xs text-green-700 mt-1">Inspectors can attach photos of damage or issues directly in the form.</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-purple-50 border-purple-200">
            <div className="flex gap-2 items-start">
              <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-purple-900 text-sm">Offline Capable</p>
                <p className="text-xs text-purple-700 mt-1">Inspections save locally and sync when connection returns.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

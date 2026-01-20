'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Settings, Lock, Bell, Users, Key } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-2">Configure system preferences and administration</p>
      </div>

      {/* Account Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Settings className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-foreground">Account Settings</h2>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              defaultValue="admin@company.com"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              defaultValue="Safety Administrator"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="company">Organization</Label>
            <Input
              id="company"
              defaultValue="Your Company Name"
              className="mt-2"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <Button className="bg-blue-600 hover:bg-blue-700">Save Changes</Button>
            <Button variant="outline">Cancel</Button>
          </div>
        </div>
      </Card>

      {/* Security Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Lock className="w-5 h-5 text-red-600" />
          <h2 className="text-lg font-semibold text-foreground">Security</h2>
        </div>

        <div className="space-y-4">
          <div className="p-4 border border-border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-foreground">Password</p>
              <Button size="sm" variant="outline">Change Password</Button>
            </div>
            <p className="text-xs text-muted-foreground">Last changed 45 days ago</p>
          </div>

          <div className="p-4 border border-border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-foreground">Two-Factor Authentication</p>
              <Button size="sm" className="bg-green-600 hover:bg-green-700">Enable 2FA</Button>
            </div>
            <p className="text-xs text-muted-foreground">Protect your account with two-factor authentication</p>
          </div>

          <div className="p-4 border border-border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-foreground">Active Sessions</p>
              <Button size="sm" variant="outline">View Sessions</Button>
            </div>
            <p className="text-xs text-muted-foreground">1 active session from this device</p>
          </div>
        </div>
      </Card>

      {/* Notification Preferences */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-5 h-5 text-yellow-600" />
          <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
        </div>

        <div className="space-y-3">
          {[
            { label: 'Email alerts for expired units', checked: true },
            { label: 'SMS alerts for critical issues', checked: true },
            { label: 'Daily inspection summary', checked: false },
            { label: 'Weekly compliance report', checked: true },
            { label: 'New user notifications', checked: false },
          ].map((pref) => (
            <div key={pref.label} className="flex items-center justify-between p-3 border border-border rounded-lg">
              <p className="text-foreground text-sm">{pref.label}</p>
              <input type="checkbox" defaultChecked={pref.checked} className="w-5 h-5" />
            </div>
          ))}
        </div>
      </Card>

      {/* User Management */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold text-foreground">User Management</h2>
          </div>
          <Button className="bg-green-600 hover:bg-green-700">Add User</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Role</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'You', email: 'admin@company.com', role: 'Admin', status: 'Active' },
                { name: 'John Inspector', email: 'john@company.com', role: 'Inspector', status: 'Active' },
                { name: 'Jane Inspector', email: 'jane@company.com', role: 'Inspector', status: 'Active' },
                { name: 'Mike Safety Manager', email: 'mike@company.com', role: 'Manager', status: 'Active' },
              ].map((user, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted">
                  <td className="py-3 px-4 text-foreground font-medium">{user.name}</td>
                  <td className="py-3 px-4 text-muted-foreground">{user.email}</td>
                  <td className="py-3 px-4 text-muted-foreground">{user.role}</td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded">
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-xs bg-transparent">Edit</Button>
                      <Button size="sm" variant="outline" className="text-xs bg-transparent">Deactivate</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* API Keys */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Key className="w-5 h-5 text-purple-600" />
          <h2 className="text-lg font-semibold text-foreground">API Keys</h2>
        </div>

        <div className="space-y-3">
          <div className="p-4 border border-border rounded-lg bg-muted">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Mobile App API Key</p>
                <p className="text-xs text-muted-foreground mt-1">fems_key_xxxxxxxxxxxxxxxxxxxx</p>
              </div>
              <Button size="sm" variant="outline">Regenerate</Button>
            </div>
          </div>

          <div className="p-4 border border-border rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Third-Party Integration</p>
                <p className="text-xs text-muted-foreground mt-1">No API key generated yet</p>
              </div>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Generate Key</Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Backup & Export */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-6">Backup & Export</h2>
        <div className="flex gap-2">
          <Button className="bg-blue-600 hover:bg-blue-700">
            Download Database Backup
          </Button>
          <Button variant="outline">
            Schedule Auto-Backup
          </Button>
        </div>
      </Card>
    </div>
  )
}

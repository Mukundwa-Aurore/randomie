"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2, Clock, XCircle } from "lucide-react"
import { DashboardNav } from "@/components/dashboard-nav"
import {
  addNotification,
  appendActivity,
  listLicenses,
  updateLicenseStatus,
  updatePermissionRequestStatus,
  type LicenseGrant,
} from "@/lib/kura-storage"

export default function RequestsPage() {
  const router = useRouter()
  const [licenses, setLicenses] = useState<LicenseGrant[]>([])

  useEffect(() => {
    const userRaw = localStorage.getItem("kurachain_user")
    if (!userRaw) {
      router.push("/auth?type=viewer")
      return
    }
    const user = JSON.parse(userRaw)
    if (user.userType !== "viewer") {
      router.push("/auth?type=viewer")
      return
    }

    setLicenses(listLicenses().filter((l) => l.viewerId === user.id))
  }, [router])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle2 className="w-5 h-5 text-green-500" />
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-500" />
      case "rejected":
        return <XCircle className="w-5 h-5 text-red-500" />
      case "cancelled":
        return <XCircle className="w-5 h-5 text-muted-foreground" />
    }
  }

  const handleCancel = (license: LicenseGrant) => {
    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null
    if (!user) return

    updateLicenseStatus({ licenseId: license.id, status: "cancelled" })
    if (license.requestId) {
      updatePermissionRequestStatus({ requestId: license.requestId, status: "cancelled" })
    }

    appendActivity({
      seed: `permission_cancelled_${user.id}_${license.artworkId}_${license.id}_${Date.now()}`,
      artworkId: license.artworkId,
      artworkTitle: license.artworkTitle,
      creatorId: license.creatorId,
      creatorUsername: license.creatorUsername,
      actorId: user.id,
      actorUsername: user.username,
      actionType: "permission_cancelled",
      details: {
        licenseId: license.id,
        requestId: license.requestId,
      },
    })

    if (license.creatorId) {
      addNotification({
        seed: `not_permission_cancelled_${user.id}_${license.artworkId}_${license.id}_${Date.now()}`,
        recipientId: license.creatorId,
        recipientType: "creator",
        artworkId: license.artworkId,
        artworkTitle: license.artworkTitle,
        actionType: "permission_cancelled",
        actorId: user.id,
        actorUsername: user.username,
      })
    }

    setLicenses(listLicenses().filter((l) => l.viewerId === user.id))
  }

  return (
    <>
      <DashboardNav userType="viewer" />
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/viewer-dashboard" className="flex items-center gap-2 mb-8 text-primary hover:text-primary/90">
            <ArrowLeft className="w-4 h-4" />
            Back to Gallery
          </Link>

          <h1 className="text-4xl font-bold mb-2">My Licenses</h1>
          <p className="text-muted-foreground mb-8">Track your artwork usage rights and permissions</p>

          <div className="space-y-4">
            {licenses.map((license) => (
              <Card key={license.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getStatusIcon(license.status)}
                        <div>
                          <h3 className="font-semibold text-lg">{license.artworkTitle || "(unknown artwork)"}</h3>
                          <p className="text-sm text-muted-foreground">by {license.creatorUsername || "creator"}</p>
                        </div>
                      </div>
                      <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">License Type</span>
                          <p className="font-semibold">{license.type === "paid" ? "Paid License" : "Permission Required"}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Status</span>
                          <p className="font-semibold capitalize">{license.status}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Expires</span>
                          <p className="font-semibold">{new Date(new Date(license.createdAt).getTime() + 365 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                    {license.status === "pending" && license.type === "permission" && (
                      <Button variant="outline" size="sm" onClick={() => handleCancel(license)}>
                        Cancel Request
                      </Button>
                    )}
                    {license.status === "approved" && (
                      <Link href={`/artwork/${license.artworkId}`}>
                        <Button className="bg-secondary hover:bg-secondary/90" size="sm">
                          Download
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

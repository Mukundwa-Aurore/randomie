"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { DashboardNav } from "@/components/dashboard-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, CheckCircle2, Clock, XCircle } from "lucide-react"
import {
  addNotification,
  appendActivity,
  listLicenses,
  listPermissionRequests,
  updateLicenseStatus,
  updatePermissionRequestStatus,
  type PermissionRequest,
} from "@/lib/kura-storage"

function getStatusIcon(status: PermissionRequest["status"]) {
  switch (status) {
    case "approved":
      return <CheckCircle2 className="w-5 h-5 text-green-500" />
    case "rejected":
      return <XCircle className="w-5 h-5 text-red-500" />
    case "needs_more_details":
      return <Clock className="w-5 h-5 text-yellow-500" />
    case "cancelled":
      return <XCircle className="w-5 h-5 text-muted-foreground" />
    default:
      return <Clock className="w-5 h-5 text-yellow-500" />
  }
}

export default function CreatorRequestsPage() {
  const router = useRouter()
  const [requests, setRequests] = useState<PermissionRequest[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [messageById, setMessageById] = useState<Record<string, string>>({})

  useEffect(() => {
    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null
    if (!user || user.userType !== "creator") {
      router.push("/auth?type=creator")
      return
    }

    const all = listPermissionRequests().filter((r) => r.creatorId === user.id)
    setRequests(all)
    setIsLoading(false)
  }, [router])

  const licensesByRequest = useMemo(() => {
    const all = listLicenses()
    const map: Record<string, string> = {}
    for (const l of all) {
      if (l.requestId) map[l.requestId] = l.id
    }
    return map
  }, [])

  const updateLocal = (updated: PermissionRequest) => {
    setRequests((prev) => prev.map((r) => (r.id === updated.id ? updated : r)))
  }

  const handleAction = (request: PermissionRequest, action: "approved" | "rejected" | "needs_more_details") => {
    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null
    if (!user) return

    const creatorMessage = messageById[request.id]

    const updated = updatePermissionRequestStatus({
      requestId: request.id,
      status: action,
      creatorMessage: creatorMessage || undefined,
    })

    if (!updated) return

    const licenseId = licensesByRequest[request.id]
    if (licenseId) {
      if (action === "approved") updateLicenseStatus({ licenseId, status: "approved" })
      if (action === "rejected") updateLicenseStatus({ licenseId, status: "rejected" })
    }

    appendActivity({
      seed: `permission_${action}_${user.id}_${request.artworkId}_${request.id}_${Date.now()}`,
      artworkId: request.artworkId,
      artworkHash: request.artworkHash,
      artworkTitle: request.artworkTitle,
      creatorId: request.creatorId,
      creatorUsername: request.creatorUsername,
      actorId: user.id,
      actorUsername: user.username,
      actionType:
        action === "approved" ? "permission_approved" : action === "rejected" ? "permission_rejected" : "permission_more_details",
      details: {
        requestId: request.id,
      },
    })

    addNotification({
      seed: `not_permission_${action}_${request.viewerId}_${request.artworkId}_${request.id}_${Date.now()}`,
      recipientId: request.viewerId,
      recipientType: "viewer",
      artworkId: request.artworkId,
      artworkTitle: request.artworkTitle,
      actionType:
        action === "approved" ? "permission_approved" : action === "rejected" ? "permission_rejected" : "permission_more_details",
      actorId: user.id,
      actorUsername: user.username,
    })

    updateLocal(updated)
  }

  if (isLoading) return <div className="min-h-screen bg-background" />

  return (
    <>
      <DashboardNav userType="creator" />
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4 max-w-5xl">
          <Link href="/creator-dashboard" className="flex items-center gap-2 mb-8 text-primary hover:text-primary/90">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          <h1 className="text-4xl font-bold mb-2">Permission Requests</h1>
          <p className="text-muted-foreground mb-8">Approve, reject, or request more details — all actions are logged on-chain.</p>

          {requests.length === 0 ? (
            <Card>
              <CardContent className="pt-12 pb-12 text-center">
                <p className="text-muted-foreground">No permission requests yet.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {requests.map((r) => (
                <Card key={r.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          {getStatusIcon(r.status)}
                          <div>
                            <div className="font-semibold text-lg">{r.artworkTitle || "(unknown artwork)"}</div>
                            <div className="text-sm text-muted-foreground">
                              Requested by {r.viewerUsername || "viewer"} • {new Date(r.createdAt).toLocaleString()}
                            </div>
                          </div>
                        </div>

                        {r.viewerMessage && (
                          <div className="mt-4 text-sm">
                            <div className="text-muted-foreground mb-1">Viewer message</div>
                            <div className="rounded border border-border bg-muted/40 p-3">{r.viewerMessage}</div>
                          </div>
                        )}

                        <div className="mt-4 text-xs text-muted-foreground flex items-center justify-between">
                          <span>Status: <span className="capitalize">{r.status.replaceAll("_", " ")}</span></span>
                          <span className="font-mono">{r.blockchain.txHash}</span>
                        </div>

                        {r.status === "pending" && (
                          <div className="mt-4 space-y-3">
                            <Textarea
                              placeholder="Optional: message to the viewer"
                              value={messageById[r.id] || ""}
                              onChange={(e) => setMessageById((p) => ({ ...p, [r.id]: e.target.value }))}
                            />
                            <div className="flex flex-wrap gap-2">
                              <Button className="bg-secondary hover:bg-secondary/90" onClick={() => handleAction(r, "approved")}
                                >Approve</Button>
                              <Button variant="outline" onClick={() => handleAction(r, "needs_more_details")}
                                >Request more details</Button>
                              <Button className="bg-destructive hover:bg-destructive/90" onClick={() => handleAction(r, "rejected")}
                                >Reject</Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

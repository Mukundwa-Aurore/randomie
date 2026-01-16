"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { DashboardNav } from "@/components/dashboard-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2, Eye, Download, Hand, CreditCard, Repeat2, XCircle } from "lucide-react"
import { listNotifications, markNotificationRead, type Notification } from "@/lib/kura-storage"

function getActionLabel(actionType: Notification["actionType"]) {
  switch (actionType) {
    case "view":
      return { label: "Artwork viewed", icon: Eye }
    case "download":
      return { label: "Content downloaded", icon: Download }
    case "permission_request":
      return { label: "Permission requested", icon: Hand }
    case "license_purchase":
      return { label: "Paid license purchased", icon: CreditCard }
    case "reuse_reference":
      return { label: "Artwork reused / referenced", icon: Repeat2 }
    case "permission_approved":
      return { label: "Permission approved", icon: CheckCircle2 }
    case "permission_rejected":
      return { label: "Permission rejected", icon: CheckCircle2 }
    case "permission_more_details":
      return { label: "More details requested", icon: Hand }
    case "permission_cancelled":
      return { label: "Request cancelled", icon: XCircle }
    default:
      return { label: "Activity", icon: Eye }
  }
}

export default function CreatorNotificationsPage() {
  const router = useRouter()
  const [items, setItems] = useState<Notification[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null
    if (!user || user.userType !== "creator") {
      router.push("/auth?type=creator")
      return
    }

    const all = listNotifications().filter((n) => n.recipientId === user.id)
    setItems(all)
    setIsLoading(false)
  }, [router])

  const handleMarkRead = (id: string) => {
    markNotificationRead(id)
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)))
  }

  if (isLoading) return <div className="min-h-screen bg-background" />

  return (
    <>
      <DashboardNav userType="creator" />
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/creator-dashboard" className="flex items-center gap-2 mb-8 text-primary hover:text-primary/90">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          <h1 className="text-4xl font-bold mb-2">Notifications</h1>
          <p className="text-muted-foreground mb-8">Real-time alerts about views, downloads, requests, and licensing</p>

          {items.length === 0 ? (
            <Card>
              <CardContent className="pt-12 pb-12 text-center">
                <p className="text-muted-foreground">No notifications yet.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {items.map((n) => {
                const meta = getActionLabel(n.actionType)
                const Icon = meta.icon
                return (
                  <Card key={n.id} className={n.isRead ? "opacity-80" : ""}>
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Icon className="w-5 h-5 text-secondary" />
                          {meta.label}
                        </span>
                        {!n.isRead && <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">New</span>}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-sm">
                        <div>
                          <span className="text-muted-foreground">Artwork</span>
                          <div className="font-semibold">{n.artworkTitle || "(unknown)"}</div>
                        </div>
                        <div className="mt-2">
                          <span className="text-muted-foreground">Viewer</span>
                          <div className="font-semibold">{n.actorUsername || "anonymous"}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{new Date(n.timestamp).toLocaleString()}</span>
                        <span className="font-mono">{n.blockchain.txHash}</span>
                      </div>

                      <div className="flex justify-end gap-2">
                        {!n.isRead && (
                          <Button variant="outline" size="sm" onClick={() => handleMarkRead(n.id)}>
                            Mark read
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

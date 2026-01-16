"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { DashboardNav } from "@/components/dashboard-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { listActivity, listPermissionRequests, type ActivityRecord } from "@/lib/kura-storage"

interface Artwork {
  id: string
  title: string
  views: number
  downloads: number
  hash: string
  creatorId?: string
  creatorUsername?: string
}

export default function CreatorActivityPage() {
  const router = useRouter()
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [activity, setActivity] = useState<ActivityRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null
    if (!user || user.userType !== "creator") {
      router.push("/auth?type=creator")
      return
    }

    const stored = localStorage.getItem("creator_artworks")
    const allArtworks: Artwork[] = stored ? JSON.parse(stored) : []
    const mine = allArtworks.filter((a) => a.creatorId === user.id)
    setArtworks(mine)

    const mineActivity = listActivity().filter((a) => a.creatorId === user.id)
    setActivity(mineActivity)

    setIsLoading(false)
  }, [router])

  const stats = useMemo(() => {
    const views = activity.filter((a) => a.actionType === "view").length
    const downloads = activity.filter((a) => a.actionType === "download").length
    const permissionRequests = activity.filter((a) => a.actionType === "permission_request").length
    const purchases = activity.filter((a) => a.actionType === "license_purchase").length
    const reuse = activity.filter((a) => a.actionType === "reuse_reference").length
    const pr = listPermissionRequests().filter((r) => artworks.some((a) => a.id === r.artworkId))
    const approved = pr.filter((r) => r.status === "approved").length
    const rejected = pr.filter((r) => r.status === "rejected").length

    return {
      views,
      downloads,
      permissionRequests,
      approved,
      rejected,
      purchases,
      reuse,
    }
  }, [activity, artworks])

  const perArtwork = useMemo(() => {
    const byId: Record<string, { views: number; downloads: number; requests: number; purchases: number; reuse: number }> = {}
    for (const a of artworks) {
      byId[a.id] = { views: 0, downloads: 0, requests: 0, purchases: 0, reuse: 0 }
    }
    for (const ev of activity) {
      const bucket = byId[ev.artworkId]
      if (!bucket) continue
      if (ev.actionType === "view") bucket.views++
      if (ev.actionType === "download") bucket.downloads++
      if (ev.actionType === "permission_request") bucket.requests++
      if (ev.actionType === "license_purchase") bucket.purchases++
      if (ev.actionType === "reuse_reference") bucket.reuse++
    }
    return byId
  }, [activity, artworks])

  if (isLoading) return <div className="min-h-screen bg-background" />

  return (
    <>
      <DashboardNav userType="creator" />
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4">
          <Link href="/creator-dashboard" className="flex items-center gap-2 mb-8 text-primary hover:text-primary/90">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Creator Activity Dashboard</h1>
            <p className="text-muted-foreground">Transparent engagement + immutable blockchain-style records</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-10">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Views</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.views.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Logged on-chain</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Downloads</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.downloads.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Authorized uses</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Permission Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.permissionRequests.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Approved {stats.approved} • Rejected {stats.rejected}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">License Purchases</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.purchases.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Reuse reports {stats.reuse}</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Per Artwork Summary</CardTitle>
              </CardHeader>
              <CardContent>
                {artworks.length === 0 ? (
                  <div className="text-muted-foreground">No artworks yet.</div>
                ) : (
                  <div className="space-y-4">
                    {artworks.map((a) => (
                      <div key={a.id} className="rounded border border-border p-4">
                        <div className="font-semibold">{a.title}</div>
                        <div className="mt-2 grid grid-cols-5 gap-2 text-sm">
                          <div>
                            <div className="text-muted-foreground">Views</div>
                            <div className="font-semibold">{perArtwork[a.id]?.views ?? 0}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Downloads</div>
                            <div className="font-semibold">{perArtwork[a.id]?.downloads ?? 0}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Requests</div>
                            <div className="font-semibold">{perArtwork[a.id]?.requests ?? 0}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Purchases</div>
                            <div className="font-semibold">{perArtwork[a.id]?.purchases ?? 0}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Reuse</div>
                            <div className="font-semibold">{perArtwork[a.id]?.reuse ?? 0}</div>
                          </div>
                        </div>
                        <div className="mt-3 text-xs text-muted-foreground font-mono truncate">{a.hash}</div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Latest On-Chain Events</CardTitle>
              </CardHeader>
              <CardContent>
                {activity.length === 0 ? (
                  <div className="text-muted-foreground">No logged activity yet.</div>
                ) : (
                  <div className="space-y-3">
                    {activity.slice(0, 20).map((ev) => (
                      <div key={ev.id} className="rounded border border-border p-3">
                        <div className="flex items-center justify-between">
                          <div className="font-semibold">{ev.actionType.replaceAll("_", " ")}</div>
                          <div className="text-xs text-muted-foreground">{new Date(ev.blockchain.timestamp).toLocaleString()}</div>
                        </div>
                        <div className="text-sm text-muted-foreground">{ev.artworkTitle || ev.artworkId}</div>
                        <div className="mt-1 text-xs text-muted-foreground">Actor: {ev.actorUsername || "anonymous"}</div>
                        <div className="mt-2 text-xs font-mono text-muted-foreground truncate">{ev.blockchain.txHash}</div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}

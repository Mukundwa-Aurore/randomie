"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Upload } from "lucide-react"
import { DashboardNav } from "@/components/dashboard-nav"
import { listPermissionRequests } from "@/lib/kura-storage"

interface Artwork {
  id: string
  title: string
  license: "free" | "free-with-credit" | "paid" | "permission"
  views: number
  downloads: number
  image: string
  hash: string
  createdAt: string
  description: string
}

export default function CreatorDashboard() {
  const router = useRouter()
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [pendingRequests, setPendingRequests] = useState(0)

  useEffect(() => {
    const userRaw = localStorage.getItem("kurachain_user")
    if (!userRaw) {
      router.push("/auth?type=creator")
      return
    }
    const user = JSON.parse(userRaw)
    if (user.userType !== "creator") {
      router.push("/auth?type=creator")
      return
    }

    const stored = localStorage.getItem("creator_artworks")
    if (stored) {
      setArtworks(JSON.parse(stored))
    }

    const pending = listPermissionRequests().filter((r) => r.creatorId === user.id && r.status === "pending").length
    setPendingRequests(pending)
    setIsLoading(false)
  }, [router])

  if (isLoading) return <div className="min-h-screen bg-background" />

  const totalViews = artworks.reduce((sum, a) => sum + a.views, 0)
  const totalDownloads = artworks.reduce((sum, a) => sum + a.downloads, 0)

  return (
    <>
      <DashboardNav userType="creator" />
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Creator Dashboard</h1>
              <p className="text-muted-foreground">Manage and monetize your creative work</p>
            </div>
            <div className="flex gap-3">
              <Link href="/creator-dashboard/upload">
                <Button className="bg-accent hover:bg-accent/90">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Artwork
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Artworks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{artworks.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Blockchain verified</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Views</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{totalViews.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">All time</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Downloads</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{totalDownloads.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Authorized uses</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Pending Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {pendingRequests}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Permission requests</p>
              </CardContent>
            </Card>
          </div>

          {/* Artworks */}
          {artworks.length === 0 ? (
            <Card>
              <CardContent className="pt-12 pb-12 text-center">
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No artworks yet</h3>
                <p className="text-muted-foreground mb-6">Start by uploading your first artwork to the blockchain</p>
                <Link href="/creator-dashboard/upload">
                  <Button className="bg-primary hover:bg-primary/90">Upload Your First Artwork</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div>
              <h2 className="text-2xl font-bold mb-6">Your Artworks</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {artworks.map((artwork) => (
                  <Link key={artwork.id} href={`/artwork/${artwork.id}`}>
                    <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="relative overflow-hidden rounded-t-lg bg-muted h-48">
                        <img
                          src={artwork.image || "/placeholder.svg"}
                          alt={artwork.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform"
                        />
                        <div className="absolute top-3 right-3 px-3 py-1 bg-green-500/90 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          Verified
                        </div>
                      </div>
                      <CardContent className="pt-4">
                        <h3 className="font-semibold text-lg mb-1 line-clamp-1">{artwork.title}</h3>
                        <p className="text-xs text-muted-foreground mb-4">{artwork.description}</p>
                        <div className="flex items-center justify-between text-xs mb-3">
                          <span className="bg-primary/10 text-primary px-2 py-1 rounded capitalize">
                            {artwork.license.replace("-", " ")}
                          </span>
                          <span className="text-muted-foreground">{artwork.views} views</span>
                        </div>
                        <div className="text-xs text-muted-foreground font-mono truncate">{artwork.hash}</div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

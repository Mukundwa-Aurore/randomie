"use client"

import { Suspense, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { CheckCircle2, Search, Filter } from "lucide-react"
import { DashboardNav } from "@/components/dashboard-nav"

interface Artwork {
  id: string
  title: string
  creator: string
  license: "free" | "free-with-credit" | "paid" | "permission"
  views: number
  downloads: number
  image: string
  hash: string
  createdAt: string
  description: string
}

function ViewerDashboardContent() {
  const router = useRouter()
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [licenseFilter, setLicenseFilter] = useState<string>("all")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const user = localStorage.getItem("kurachain_user")
    if (!user) {
      router.push("/auth?type=viewer")
      return
    }

    const stored = localStorage.getItem("creator_artworks")
    if (stored) {
      const allArtworks = JSON.parse(stored)
      const withCreator = allArtworks.map((a: any, i: number) => ({
        ...a,
        creator: a.creatorUsername || `Creator ${i % 3}`,
      }))
      setArtworks(withCreator)
    }
    setIsLoading(false)
  }, [router])

  const filteredArtworks = artworks
    .filter((a) => licenseFilter === "all" || a.license === licenseFilter)
    .filter((a) => a.title.toLowerCase().includes(searchQuery.toLowerCase()))

  if (isLoading) return <div className="min-h-screen bg-background" />

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Browse Artworks</h1>
          <p className="text-muted-foreground">Discover and license creative work from talented creators</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search artworks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-3 w-5 h-5 text-muted-foreground pointer-events-none" />
              <select
                value={licenseFilter}
                onChange={(e) => setLicenseFilter(e.target.value)}
                className="pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary appearance-none bg-card text-foreground cursor-pointer"
              >
                <option value="all">All Licenses</option>
                <option value="free-with-credit">Free with Credit</option>
                <option value="free">Free to View</option>
                <option value="paid">Paid License</option>
                <option value="permission">Permission Required</option>
              </select>
            </div>
          </div>
        </div>

        {/* Artworks Grid */}
        {filteredArtworks.length === 0 ? (
          <Card>
            <CardContent className="pt-12 pb-12 text-center">
              <h3 className="text-lg font-semibold mb-2">No artworks found</h3>
              <p className="text-muted-foreground">
                {searchQuery ? "Try adjusting your search or filters" : "Check back soon for amazing artworks"}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-4 gap-6">
            {filteredArtworks.map((artwork) => (
              <Link key={artwork.id} href={`/artwork/${artwork.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="relative overflow-hidden rounded-t-lg bg-muted h-48">
                    <img
                      src={artwork.image || "/placeholder.svg"}
                      alt={artwork.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 bg-primary/90 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Verified
                    </div>
                  </div>
                  <CardContent className="pt-4">
                    <h3 className="font-semibold text-lg mb-1 line-clamp-1">{artwork.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">by {artwork.creator}</p>
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="bg-secondary/10 text-secondary px-2 py-1 rounded capitalize">
                        {artwork.license === "free-with-credit" ? "Free + Credit" : artwork.license.replace("-", " ")}
                      </span>
                      <span className="text-muted-foreground">{artwork.views} views</span>
                    </div>
                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-white" size="sm">
                      {artwork.license === "paid"
                        ? "Buy License"
                        : artwork.license === "permission"
                          ? "Request Access"
                          : "View Details"}
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function ViewerDashboard() {
  return (
    <>
      <DashboardNav userType="viewer" />
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <ViewerDashboardContent />
      </Suspense>
    </>
  )
}

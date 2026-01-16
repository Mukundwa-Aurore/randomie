"use client"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Sparkles } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

interface Artwork {
  id: string
  title: string
  creator: string
  license: string
  image: string
  views: number
}

function BrowseContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [artworks, setArtworks] = useState<Artwork[]>([])

  useEffect(() => {
    const stored = localStorage.getItem("creator_artworks")
    if (stored) {
      const all = JSON.parse(stored)
      const withCreator = all.map((a: any, i: number) => ({
        ...a,
        creator: a.creatorUsername || `Creator ${i}`,
      }))
      setArtworks(withCreator)
    }
  }, [])

  const filteredArtworks = artworks.filter((a) => a.title.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <main className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-secondary" />
            <span className="text-sm font-semibold text-secondary">Discover Verified Artworks</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">Browse the Gallery</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Explore thousands of blockchain-verified artworks from talented creators worldwide
          </p>
        </div>

        {/* Search */}
        <div className="mb-8 flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search artworks by title or creator..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Grid */}
        {filteredArtworks.length === 0 ? (
          <Card>
            <CardContent className="pt-16 pb-16 text-center">
              <h3 className="text-lg font-semibold mb-2">No artworks found</h3>
              <p className="text-muted-foreground">Create an account and upload your first artwork today!</p>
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
                  </div>
                  <CardContent className="pt-4">
                    <h3 className="font-semibold line-clamp-1">{artwork.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">by {artwork.creator}</p>
                    <Button className="w-full bg-secondary hover:bg-secondary/90" size="sm">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default function BrowsePage() {
  return (
    <>
      <Header />
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <BrowseContent />
      </Suspense>
      <Footer />
    </>
  )
}

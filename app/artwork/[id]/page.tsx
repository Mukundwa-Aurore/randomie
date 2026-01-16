"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Check, Copy, Download, Heart } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Textarea } from "@/components/ui/textarea"
import {
  addNotification,
  appendActivity,
  createLicense,
  createPermissionRequest,
  listLicenses,
} from "@/lib/kura-storage"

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
  creatorId?: string
  creatorUsername?: string
}

export default function ArtworkPage() {
  const router = useRouter()
  const params = useParams()
  const [artwork, setArtwork] = useState<Artwork | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isFavorited, setIsFavorited] = useState(false)
  const [showCopiedNotification, setShowCopiedNotification] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")
  const [viewerMessage, setViewerMessage] = useState("")
  const [hasPaidLicense, setHasPaidLicense] = useState(false)
  const [reuseUrl, setReuseUrl] = useState("")

  useEffect(() => {
    const stored = localStorage.getItem("creator_artworks")
    if (stored) {
      const artworks = JSON.parse(stored)
      const found = artworks.find((a: any) => a.id === params.id)
      if (found) {
        setArtwork({
          ...found,
          creator: found.creatorUsername || "Creator " + Math.floor(Math.random() * 10),
        })
      }
    }
    setIsLoading(false)
  }, [params.id])

  const handleReportReuse = async () => {
    if (!artwork) return

    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null
    const actorId = user?.id
    const actorUsername = user?.username || "anonymous"

    if (!reuseUrl.trim()) {
      setShowSuccess(true)
      setSuccessMessage("Please provide a platform link or reference.")
      setTimeout(() => setShowSuccess(false), 2500)
      return
    }

    appendActivity({
      seed: `reuse_reference_${actorId || actorUsername}_${artwork.id}_${Date.now()}`,
      artworkId: artwork.id,
      artworkHash: artwork.hash,
      artworkTitle: artwork.title,
      creatorId: artwork.creatorId,
      creatorUsername: artwork.creatorUsername,
      actorId,
      actorUsername,
      actionType: "reuse_reference",
      details: {
        url: reuseUrl.trim(),
      },
    })

    if (artwork.creatorId) {
      addNotification({
        seed: `not_reuse_reference_${actorId || actorUsername}_${artwork.id}_${Date.now()}`,
        recipientId: artwork.creatorId,
        recipientType: "creator",
        artworkId: artwork.id,
        artworkTitle: artwork.title,
        actionType: "reuse_reference",
        actorId,
        actorUsername,
      })
    }

    setReuseUrl("")
    setShowSuccess(true)
    setSuccessMessage("Reuse/reference recorded on-chain and sent to the creator.")
    setTimeout(() => setShowSuccess(false), 3000)
  }

  useEffect(() => {
    if (!artwork) return

    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null

    const paid = listLicenses().some(
      (l) => l.artworkId === artwork.id && l.viewerId === user?.id && l.type === "paid" && l.status === "approved",
    )
    setHasPaidLicense(paid)
  }, [artwork])

  useEffect(() => {
    if (!artwork) return

    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null
    const actorId = user?.id
    const actorUsername = user?.username || "anonymous"

    const stored = localStorage.getItem("creator_artworks")
    const artworks = stored ? JSON.parse(stored) : []
    const idx = artworks.findIndex((a: any) => a.id === artwork.id)
    if (idx >= 0) {
      artworks[idx] = { ...artworks[idx], views: (artworks[idx].views || 0) + 1 }
      localStorage.setItem("creator_artworks", JSON.stringify(artworks))
      setArtwork((prev) => (prev ? { ...prev, views: prev.views + 1 } : prev))
    }

    appendActivity({
      seed: `view_${actorId || actorUsername}_${artwork.id}_${Date.now()}`,
      artworkId: artwork.id,
      artworkHash: artwork.hash,
      artworkTitle: artwork.title,
      creatorId: artwork.creatorId,
      creatorUsername: artwork.creatorUsername,
      actorId,
      actorUsername,
      actionType: "view",
    })

    if (artwork.creatorId) {
      addNotification({
        seed: `not_view_${actorId || actorUsername}_${artwork.id}_${Date.now()}`,
        recipientId: artwork.creatorId,
        recipientType: "creator",
        artworkId: artwork.id,
        artworkTitle: artwork.title,
        actionType: "view",
        actorId,
        actorUsername,
      })
    }
  }, [artwork])

  const handleCopyHash = () => {
    if (artwork) {
      navigator.clipboard.writeText(artwork.hash)
      setShowCopiedNotification(true)
      setTimeout(() => setShowCopiedNotification(false), 2000)
    }
  }

  const handleRequestPermission = async () => {
    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null
    if (!user || user.userType !== "viewer") {
      router.push("/auth?type=viewer")
      return
    }

    if (!artwork?.creatorId) {
      setShowSuccess(true)
      setSuccessMessage("This artwork is missing creator information. Re-upload it as the creator to enable requests.")
      setTimeout(() => setShowSuccess(false), 3500)
      return
    }

    const req = createPermissionRequest({
      artworkId: artwork.id,
      artworkTitle: artwork.title,
      artworkHash: artwork.hash,
      creatorId: artwork.creatorId,
      creatorUsername: artwork.creatorUsername,
      viewerId: user.id,
      viewerUsername: user.username,
      viewerMessage: viewerMessage || undefined,
    })

    createLicense({
      artworkId: artwork.id,
      artworkTitle: artwork.title,
      creatorId: artwork.creatorId,
      creatorUsername: artwork.creatorUsername,
      viewerId: user.id,
      viewerUsername: user.username,
      requestId: req.id,
      type: "permission",
      status: "pending",
      seed: `lic_permission_${user.id}_${artwork.id}_${req.id}`,
    })

    appendActivity({
      seed: `permission_request_${user.id}_${artwork.id}_${req.id}`,
      artworkId: artwork.id,
      artworkHash: artwork.hash,
      artworkTitle: artwork.title,
      creatorId: artwork.creatorId,
      creatorUsername: artwork.creatorUsername,
      actorId: user.id,
      actorUsername: user.username,
      actionType: "permission_request",
      details: {
        requestId: req.id,
      },
    })

    addNotification({
      seed: `not_permission_request_${user.id}_${artwork.id}_${req.id}`,
      recipientId: artwork.creatorId,
      recipientType: "creator",
      artworkId: artwork.id,
      artworkTitle: artwork.title,
      actionType: "permission_request",
      actorId: user.id,
      actorUsername: user.username,
    })

    setShowSuccess(true)
    setSuccessMessage("Permission request sent to creator. You'll be notified when they respond.")
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const handleBuyLicense = async () => {
    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null
    if (!user || user.userType !== "viewer") {
      router.push("/auth?type=viewer")
      return
    }

    if (artwork?.creatorId) {
      createLicense({
        artworkId: artwork.id,
        artworkTitle: artwork.title,
        creatorId: artwork.creatorId,
        creatorUsername: artwork.creatorUsername,
        viewerId: user.id,
        viewerUsername: user.username,
        type: "paid",
        status: "approved",
        seed: `lic_paid_${user.id}_${artwork.id}_${Date.now()}`,
      })

      appendActivity({
        seed: `license_purchase_${user.id}_${artwork.id}_${Date.now()}`,
        artworkId: artwork.id,
        artworkHash: artwork.hash,
        artworkTitle: artwork.title,
        creatorId: artwork.creatorId,
        creatorUsername: artwork.creatorUsername,
        actorId: user.id,
        actorUsername: user.username,
        actionType: "license_purchase",
      })

      addNotification({
        seed: `not_license_purchase_${user.id}_${artwork.id}_${Date.now()}`,
        recipientId: artwork.creatorId,
        recipientType: "creator",
        artworkId: artwork.id,
        artworkTitle: artwork.title,
        actionType: "license_purchase",
        actorId: user.id,
        actorUsername: user.username,
      })
    }

    setHasPaidLicense(true)
    setShowSuccess(true)
    setSuccessMessage("License purchased! Your download is ready.")
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const handleDownload = async () => {
    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null
    const actorId = user?.id
    const actorUsername = user?.username || "anonymous"

    const stored = localStorage.getItem("creator_artworks")
    const artworks = stored ? JSON.parse(stored) : []
    const idx = artworks.findIndex((a: any) => a.id === artwork.id)
    if (idx >= 0) {
      artworks[idx] = { ...artworks[idx], downloads: (artworks[idx].downloads || 0) + 1 }
      localStorage.setItem("creator_artworks", JSON.stringify(artworks))
      setArtwork((prev) => (prev ? { ...prev, downloads: prev.downloads + 1 } : prev))
    }

    appendActivity({
      seed: `download_${actorId || actorUsername}_${artwork.id}_${Date.now()}`,
      artworkId: artwork.id,
      artworkHash: artwork.hash,
      artworkTitle: artwork.title,
      creatorId: artwork.creatorId,
      creatorUsername: artwork.creatorUsername,
      actorId,
      actorUsername,
      actionType: "download",
    })

    if (artwork.creatorId) {
      addNotification({
        seed: `not_download_${actorId || actorUsername}_${artwork.id}_${Date.now()}`,
        recipientId: artwork.creatorId,
        recipientType: "creator",
        artworkId: artwork.id,
        artworkTitle: artwork.title,
        actionType: "download",
        actorId,
        actorUsername,
      })
    }

    setShowSuccess(true)
    setSuccessMessage("Artwork downloaded successfully. Remember to credit the creator!")
    setTimeout(() => setShowSuccess(false), 3000)
  }

  if (isLoading) return <div className="min-h-screen bg-background" />

  if (!artwork) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Artwork not found</h1>
            <Link href="/">
              <Button className="bg-primary hover:bg-primary/90">Go back home</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  const licenseDescriptions = {
    "free-with-credit": "Anyone can use this work if they provide proper credit",
    free: "This work is free to view but not for download or commercial use",
    paid: "A paid license is required to use this work",
    permission: "The creator must approve each use of this work",
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4">
          <Link href="/viewer-dashboard" className="flex items-center gap-2 mb-8 text-primary hover:text-primary/90">
            <ArrowLeft className="w-4 h-4" />
            Back to Gallery
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Success Message */}
              {showSuccess && (
                <div className="p-4 bg-green-500/10 text-green-400 rounded-lg border border-green-500/30">
                  {successMessage}
                </div>
              )}

              {/* Image */}
              <div className="rounded-lg overflow-hidden bg-muted h-96 md:h-[500px]">
                <img
                  src={artwork.image || "/placeholder.svg"}
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title & Creator */}
              <div>
                <h1 className="text-5xl font-bold mb-2">{artwork.title}</h1>
                <p className="text-xl text-muted-foreground">Created by {artwork.creator}</p>
              </div>

              {/* Description */}
              <div className="prose prose-invert max-w-none">
                <h2 className="text-2xl font-semibold mb-4">About this work</h2>
                <p className="text-muted-foreground leading-relaxed">{artwork.description}</p>
              </div>

              {/* Blockchain Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    Blockchain Verification
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Blockchain Hash</p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 px-3 py-2 bg-muted rounded font-mono text-sm break-all">
                        {artwork.hash}
                      </code>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleCopyHash}
                        className="shrink-0 bg-transparent"
                      >
                        {showCopiedNotification ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Uploaded</p>
                      <p className="font-semibold">{new Date(artwork.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Views</p>
                      <p className="font-semibold">{artwork.views}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Downloads</p>
                      <p className="font-semibold">{artwork.downloads}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* License Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">License & Usage</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">License Type</p>
                    <p className="font-semibold capitalize text-lg">
                      {artwork.license === "free-with-credit" ? "Free with Credit" : artwork.license.replace("-", " ")}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground border-t border-border pt-4">
                    {licenseDescriptions[artwork.license]}
                  </p>

                  <div className="space-y-3 pt-4">
                    {artwork.license === "free-with-credit" && (
                      <Button className="w-full bg-secondary hover:bg-secondary/90" onClick={handleDownload} size="lg">
                        <Download className="w-4 h-4 mr-2" />
                        Download (Free)
                      </Button>
                    )}
                    {artwork.license === "free" && (
                      <Button className="w-full bg-muted hover:bg-muted/90 text-foreground" disabled size="lg">
                        View Only
                      </Button>
                    )}
                    {artwork.license === "paid" && (
                      <>
                        <div className="text-2xl font-bold">$29.99</div>
                        {hasPaidLicense ? (
                          <Button className="w-full bg-secondary hover:bg-secondary/90" onClick={handleDownload} size="lg">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        ) : (
                          <Button className="w-full bg-accent hover:bg-accent/90" onClick={handleBuyLicense} size="lg">
                            Buy License
                          </Button>
                        )}
                      </>
                    )}
                    {artwork.license === "permission" && (
                      <div className="space-y-3">
                        <Textarea
                          placeholder="Optional: describe how you want to use this artwork"
                          value={viewerMessage}
                          onChange={(e) => setViewerMessage(e.target.value)}
                        />
                        <Button
                          className="w-full bg-primary hover:bg-primary/90"
                          onClick={handleRequestPermission}
                          size="lg"
                        >
                          Request Permission
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Favorite Button */}
              <Button
                variant="outline"
                className="w-full border-secondary text-secondary hover:bg-secondary/10 bg-transparent"
                onClick={() => setIsFavorited(!isFavorited)}
                size="lg"
              >
                <Heart className={`w-4 h-4 mr-2 ${isFavorited ? "fill-current" : ""}`} />
                {isFavorited ? "Added to Favorites" : "Add to Favorites"}
              </Button>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Report Reuse / Reference</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Textarea
                    placeholder="Paste a link where this artwork is used/referenced (optional feature)"
                    value={reuseUrl}
                    onChange={(e) => setReuseUrl(e.target.value)}
                  />
                  <Button className="w-full bg-muted hover:bg-muted/90 text-foreground" onClick={handleReportReuse}>
                    Record Reuse on Blockchain
                  </Button>
                </CardContent>
              </Card>

              {/* Creator Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Creator</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold mb-4">{artwork.creator}</p>
                  <Button className="w-full bg-primary hover:bg-primary/90" size="sm">
                    View Creator Profile
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

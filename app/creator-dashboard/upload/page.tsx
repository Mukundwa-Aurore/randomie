"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Cloud, AlertCircle } from "lucide-react"
import { DashboardNav } from "@/components/dashboard-nav"

export default function UploadPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    license: "free-with-credit" as const,
    file: null as File | null,
  })
  const [preview, setPreview] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const user = localStorage.getItem("kurachain_user")
    if (!user) {
      router.push("/auth?type=creator")
    }
  }, [router])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData({ ...formData, file })
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const generateBlockchainHash = () => {
    return (
      "0x" +
      Array.from(crypto.getRandomValues(new Uint8Array(32)))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const userRaw = localStorage.getItem("kurachain_user")
    const user = userRaw ? JSON.parse(userRaw) : null
    if (!user || user.userType !== "creator") {
      router.push("/auth?type=creator")
      return
    }

    if (!formData.title || !formData.description || !formData.file) {
      setError("Please fill in all fields and select an image")
      return
    }

    setIsLoading(true)

    // Simulate blockchain upload
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const artwork = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      file: undefined,
      image: preview,
      hash: generateBlockchainHash(),
      creatorId: user.id,
      creatorUsername: user.username,
      views: 0,
      downloads: 0,
      createdAt: new Date().toISOString(),
    }

    const stored = localStorage.getItem("creator_artworks") || "[]"
    const artworks = JSON.parse(stored)
    artworks.unshift(artwork)
    localStorage.setItem("creator_artworks", JSON.stringify(artworks))

    setSuccess(true)
    setTimeout(() => {
      router.push("/creator-dashboard")
    }, 2000)
  }

  return (
    <>
      <DashboardNav userType="creator" />
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4 max-w-2xl">
          <Link href="/creator-dashboard" className="flex items-center gap-2 mb-8 text-primary hover:text-primary/90">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">Upload Artwork</CardTitle>
              <CardDescription>Add your creative work to the blockchain and set licensing terms</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-4 bg-destructive/10 text-destructive rounded-lg flex gap-3 border border-destructive/30">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <p>{error}</p>
                  </div>
                )}

                {success && (
                  <div className="p-4 bg-green-500/10 text-green-400 rounded-lg border border-green-500/30">
                    <p className="font-semibold">Artwork uploaded and verified on blockchain!</p>
                    <p className="text-sm mt-1">Redirecting to your dashboard...</p>
                  </div>
                )}

                {/* File Upload */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Upload Image</label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-secondary transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-upload"
                      disabled={isLoading}
                    />
                    {preview ? (
                      <div>
                        <img
                          src={preview || "/placeholder.svg"}
                          alt="Preview"
                          className="w-full h-64 object-cover rounded-lg mb-4"
                        />
                        <label htmlFor="file-upload" className="text-sm text-secondary cursor-pointer hover:underline">
                          Change image
                        </label>
                      </div>
                    ) : (
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <Cloud className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-50" />
                        <p className="font-medium mb-1">Click to upload or drag and drop</p>
                        <p className="text-sm text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
                      </label>
                    )}
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Artwork Title</label>
                  <Input
                    placeholder="e.g., Digital Sunset"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    disabled={isLoading}
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Description</label>
                  <textarea
                    placeholder="Tell the story of your artwork..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={4}
                    disabled={isLoading}
                  />
                </div>

                {/* License Type */}
                <div>
                  <label className="text-sm font-medium mb-2 block">License Type</label>
                  <select
                    value={formData.license}
                    onChange={(e) => setFormData({ ...formData, license: e.target.value as any })}
                    disabled={isLoading}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="free-with-credit">Free to Use (with credit)</option>
                    <option value="free">Free to View Only</option>
                    <option value="paid">Paid License</option>
                    <option value="permission">Permission Required</option>
                  </select>
                  <p className="text-xs text-muted-foreground mt-2">
                    {
                      {
                        "free-with-credit": "Anyone can use your work if they credit you",
                        free: "Users can only view, not download or use",
                        paid: "Users must pay to license your work",
                        permission: "You approve each use request individually",
                      }[formData.license]
                    }
                  </p>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 h-12" disabled={isLoading}>
                  {isLoading ? "Uploading to blockchain..." : "Upload & Record on Blockchain"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}

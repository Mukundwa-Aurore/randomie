"use client"

export function FeaturedArtworks() {
  const artworks = [
    {
      id: 1,
      title: "Digital Sunset",
      creator: "Sarah Chen",
      license: "Free with Credit",
      views: 1240,
      image: "/abstract-digital-art-sunset.jpg",
    },
    {
      id: 2,
      title: "Synthwave Dreams",
      creator: "Alex Rivera",
      license: "Paid License",
      views: 856,
      image: "/synthwave-neon-art.jpg",
    },
    {
      id: 3,
      title: "Geometric Harmony",
      creator: "Jordan Lee",
      license: "Permission Only",
      views: 542,
      image: "/geometric-abstract-shapes.jpg",
    },
    {
      id: 4,
      title: "Neural Network",
      creator: "Taylor White",
      license: "Free to View",
      views: 2103,
      image: "/neural-network-visualization.png",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-4">Featured Artworks</h2>
        <p className="text-muted-foreground mb-12">Discover incredible digital creations from talented artists</p>
        <div className="grid md:grid-cols-4 gap-6">
          {artworks.map((artwork) => (
            <div key={artwork.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 bg-muted h-64">
                <img
                  src={artwork.image || "/placeholder.svg"}
                  alt={artwork.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="px-6 py-2 bg-accent text-white rounded-lg font-semibold">View Details</button>
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-1">{artwork.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">by {artwork.creator}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs bg-secondary/10 text-secondary px-3 py-1 rounded-full">{artwork.license}</span>
                <span className="text-xs text-muted-foreground">{artwork.views} views</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Lock, Zap, Globe, Gift, Eye, CreditCard, Hand } from "lucide-react"
import { Header } from "@/components/header"
import { FeaturedArtworks } from "@/components/featured-artworks"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative bg-background flex items-center overflow-hidden min-h-[calc(100vh-72px)] min-h-[calc(100svh-72px)]">
          <div className="pointer-events-none absolute inset-0">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="kc-node kc-float"
                style={{
                  left: `${(i * 83) % 100}%`,
                  top: `${(i * 47) % 100}%`,
                  animationDelay: `${-i * 0.6}s`,
                  animationDuration: `${10 + (i % 5) * 2}s`,
                  opacity: 0.08 + (i % 4) * 0.03,
                  ['--kc-scale' as any]: 0.6 + (i % 5) * 0.15,
                }}
              />
            ))}
          </div>

          <div className="container mx-auto px-4 py-12 relative">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
                  Protect and Share Your Digital Art
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Own your creative work with blockchain verification. Control how others use it. Get rewarded fairly.
                  KuraChain Hub makes it simple.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/auth?type=creator">
                    <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                      Sign Up as Creator
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/auth?type=viewer">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto border-secondary text-secondary hover:bg-secondary/10 bg-transparent"
                    >
                      Sign Up as Viewer
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="relative mx-auto w-full max-w-xl aspect-[4/3]">
                  <div className="absolute inset-0 rounded-2xl border border-border bg-card overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/18 via-accent/10 to-secondary/18" />
                  </div>

                  <div className="absolute inset-0">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="rounded-full border border-border bg-background/70 p-4 shadow-lg backdrop-blur-sm">
                        <Image src="/Logo.png" alt="KuraChain Hub" width={92} height={92} className="rounded-full" />
                      </div>
                    </div>

                    <div className="absolute left-6 top-6 w-[240px] rounded-xl border border-border bg-background/55 p-4 backdrop-blur-sm shadow-sm">
                      <div className="flex items-start gap-3">
                        <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-foreground">Verified Ownership</h3>
                          <p className="text-sm text-muted-foreground">Immutable blockchain proof</p>
                        </div>
                      </div>
                    </div>

                    <div className="absolute right-6 top-6 w-[240px] rounded-xl border border-border bg-background/55 p-4 backdrop-blur-sm shadow-sm">
                      <div className="flex items-start gap-3">
                        <Zap className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-foreground">Smart Licensing</h3>
                          <p className="text-sm text-muted-foreground">Control usage rights easily</p>
                        </div>
                      </div>
                    </div>

                    <div className="absolute left-1/2 bottom-6 -translate-x-1/2 w-[260px] rounded-xl border border-border bg-background/55 p-4 backdrop-blur-sm shadow-sm">
                      <div className="flex items-start gap-3">
                        <Globe className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-foreground">Global Market</h3>
                          <p className="text-sm text-muted-foreground">Connect with creators worldwide</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 border border-border rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white font-bold mb-4">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-3">Upload Your Work</h3>
                <p className="text-muted-foreground">
                  Creators upload images, music, code, videos, and more. Every upload gets a unique blockchain
                  fingerprint.
                </p>
              </div>
              <div className="p-8 border border-border rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white font-bold mb-4">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-3">Set License Terms</h3>
                <p className="text-muted-foreground">
                  Choose how your work can be used: free with credit, view-only, paid license, or permission required.
                </p>
              </div>
              <div className="p-8 border border-border rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white font-bold mb-4">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-3">Track & Earn</h3>
                <p className="text-muted-foreground">
                  See who viewed, used, or requested permission for your work. Earn from licenses automatically.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* License Options */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-4">Flexible License Options</h2>
            <p className="text-center text-muted-foreground text-lg mb-16 max-w-2xl mx-auto">
              Control exactly how others can use your creative work
            </p>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { title: "Free to Use", icon: Gift, desc: "Anyone can use it with credit", iconClassName: "text-primary" },
                { title: "Free to View", icon: Eye, desc: "View only, no copying", iconClassName: "text-secondary" },
                { title: "Paid License", icon: CreditCard, desc: "Users pay for access", iconClassName: "text-accent" },
                { title: "Permission Only", icon: Hand, desc: "You approve each use", iconClassName: "text-muted-foreground" },
              ].map((option, i) => (
                <div
                  key={i}
                  className="p-6 bg-card border border-border rounded-lg text-center hover:border-secondary transition-colors"
                >
                  <div className="mb-3 flex justify-center">
                    <option.icon className={`w-10 h-10 ${option.iconClassName}`} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{option.title}</h3>
                  <p className="text-sm text-muted-foreground">{option.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Artworks */}
        <FeaturedArtworks />
      </main>
      <Footer />
    </>
  )
}

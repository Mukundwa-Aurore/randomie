"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/Logo.png" alt="KuraChain Hub" width={40} height={40} priority />
          <span className="font-bold text-xl hidden sm:inline">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">
              KuraChain
            </span>{" "}
            <span className="text-foreground">Hub</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/browse" className="text-foreground hover:text-primary transition-colors">
            Browse
          </Link>
          <Link href="#" className="text-foreground hover:text-primary transition-colors">
            About
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/auth?type=creator">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex bg-transparent">
              Login
            </Button>
          </Link>
          <Link href="/auth?type=creator">
            <Button size="sm" className="bg-accent hover:bg-accent/90">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}

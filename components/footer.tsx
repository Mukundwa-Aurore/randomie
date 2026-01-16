"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-card text-foreground py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4 text-lg">KuraChain Hub</h3>
            <p className="text-sm opacity-75">Protecting creative work through blockchain technology.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <Link href="/" className="hover:text-secondary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/browse" className="hover:text-secondary">
                  Browse Artworks
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-secondary">
                  Creator Dashboard
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <Link href="#" className="hover:text-secondary">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-secondary">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-secondary">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <Link href="#" className="hover:text-secondary">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-secondary">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-secondary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-sm opacity-75">
          <p>&copy; 2025 KuraChain Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

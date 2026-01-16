"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { useEffect, useState } from "react"
import { countUnreadNotifications } from "@/lib/kura-storage"

export function DashboardNav({ userType }: { userType: "creator" | "viewer" }) {
  const router = useRouter()
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    const refresh = () => {
      const userRaw = localStorage.getItem("kurachain_user")
      if (!userRaw) return
      const user = JSON.parse(userRaw)
      setUnreadCount(countUnreadNotifications(user.id))
    }

    refresh()
    const interval = window.setInterval(refresh, 2000)
    window.addEventListener("storage", refresh)
    return () => {
      window.clearInterval(interval)
      window.removeEventListener("storage", refresh)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("kurachain_user")
    router.push("/")
  }

  return (
    <nav className="sticky top-0 z-40 bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/Logo.png" alt="KuraChain" width={40} height={40} priority />
          <span className="font-bold text-xl hidden sm:inline">KuraChain</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {userType === "creator" ? (
            <>
              <Link href="/creator-dashboard" className="text-foreground hover:text-primary transition-colors">
                My Dashboard
              </Link>
              <Link href="/creator-dashboard/upload" className="text-foreground hover:text-primary transition-colors">
                Upload
              </Link>
              <Link href="/creator-dashboard/requests" className="text-foreground hover:text-primary transition-colors">
                Requests
              </Link>
              <Link href="/creator-dashboard/activity" className="text-foreground hover:text-primary transition-colors">
                Activity
              </Link>
              <Link href="/creator-dashboard/notifications" className="text-foreground hover:text-primary transition-colors">
                <span className="relative">
                  Notifications
                  {unreadCount > 0 && (
                    <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 rounded-full bg-destructive text-white text-xs flex items-center justify-center">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </span>
              </Link>
            </>
          ) : (
            <>
              <Link href="/viewer-dashboard" className="text-foreground hover:text-primary transition-colors">
                Browse Gallery
              </Link>
              <Link href="/viewer-dashboard/requests" className="text-foreground hover:text-primary transition-colors">
                My Licenses
              </Link>
              <Link href="/viewer-dashboard/notifications" className="text-foreground hover:text-primary transition-colors">
                <span className="relative">
                  Notifications
                  {unreadCount > 0 && (
                    <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 rounded-full bg-destructive text-white text-xs flex items-center justify-center">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </span>
              </Link>
            </>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleLogout}
          className="border-destructive/40 text-destructive hover:bg-destructive/10 bg-transparent"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </nav>
  )
}

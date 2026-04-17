"use client"

import { Navbar } from "./Navbar"
import { MobileNav } from "./MobileNav"

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-[100dvh] w-full flex flex-col overflow-hidden bg-transparent pt-28">
      {/* Universal Top Navigation */}
      <Navbar />

      <div className="flex-1 w-full flex items-center justify-center p-4 md:p-8 md:pt-4 overflow-hidden">
        {/* Main Glass Window (The core of the ref-ui.jpg look) */}
        <main className="glass-container flex-1 h-full max-w-7xl w-full flex flex-col relative z-10">
          <div className="flex-1 overflow-y-auto overflow-x-hidden relative h-full p-6 md:p-12 custom-scrollbar">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Navigation (Persistent for touch users) */}
      <MobileNav />
    </div>
  )
}

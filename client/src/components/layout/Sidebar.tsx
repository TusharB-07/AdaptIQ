"use client"

import { cn } from "@/lib/utils"
import { BarChart2, BookOpen, Layout, MessageSquare, User, LogOut } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { icon: Layout, label: "Dashboard", href: "/dashboard" },
  { icon: BookOpen, label: "Learn", href: "/learn" },
  { icon: MessageSquare, label: "Chat", href: "/chat" },
  { icon: BarChart2, label: "Educator", href: "/educator" },
]

export function Sidebar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/dashboard' && pathname === '/dashboard') return true
    return pathname.startsWith(href)
  }

  return (
    <aside className="glass-pill flex flex-col items-center justify-between py-6 px-3 h-full">
      <div className="flex flex-col gap-6 items-center w-full">
        {/* App Logo / Avatar */}
        <Link href="/" className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-[0_0_20px_rgba(0,212,255,0.4)] mb-4 hover:scale-110 transition-transform">
          <span className="font-heading font-bold text-white text-lg">A</span>
        </Link>

        {/* Navigation Icons */}
        <nav className="flex flex-col gap-4 w-full">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={cn(
                "w-12 h-12 flex items-center justify-center rounded-2xl transition-all group relative",
                isActive(item.href) 
                  ? "bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]" 
                  : "hover:bg-white/5"
              )}
            >
              <item.icon 
                className={cn(
                  "w-5 h-5 transition-colors", 
                  isActive(item.href) ? "text-white" : "text-white/50 group-hover:text-white"
                )} 
                strokeWidth={isActive(item.href) ? 2.5 : 2}
              />
              
              {/* Notification dot (like in the reference) */}
              {item.label === 'Chat' && (
                <div className="absolute top-3 right-3 w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_rgba(212,175,55,1)]" />
              )}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-4 w-full items-center">
        {/* Profile */}
        <Link 
          href="/profile" 
          title="Profile"
          className={cn(
            "w-12 h-12 flex items-center justify-center rounded-2xl transition-all group relative",
            isActive('/profile') 
              ? "bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] text-white" 
              : "text-white/50 hover:text-white hover:bg-white/5"
          )}
        >
          <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
        </Link>

        {/* Logout */}
        <button 
          title="Logout"
          className="w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-red-500/10 transition-all text-white/30 hover:text-red-500 group"
        >
          <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </aside>
  )
}

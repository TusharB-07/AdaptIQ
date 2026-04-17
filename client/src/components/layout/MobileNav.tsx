"use client"

import { cn } from "@/lib/utils"
import { BarChart2, BookOpen, Layout, MessageSquare, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { icon: Layout, label: "Dashboard", href: "/dashboard" },
  { icon: BookOpen, label: "Learn", href: "/learn" },
  { icon: MessageSquare, label: "Chat", href: "/chat" },
  { icon: BarChart2, label: "Educator", href: "/educator" },
  { icon: User, label: "Profile", href: "/profile" },
]

export function MobileNav() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/dashboard' && pathname === '/dashboard') return true
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <nav className="md:hidden fixed bottom-6 left-6 right-6 z-50">
      <div className="glass-pill flex items-center justify-around p-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "p-3 rounded-full transition-all relative",
              isActive(item.href) 
                ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]" 
                : "text-white/50 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon 
              className="w-5 h-5" 
              strokeWidth={isActive(item.href) ? 2.5 : 2}
            />
            {isActive(item.href) && (
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_rgba(212,175,55,1)]" />
            )}
          </Link>
        ))}
      </div>
    </nav>
  )
}

"use client"

import { cn } from "@/lib/utils"
import { BarChart2, BookOpen, Layout, MessageSquare, User, LogOut, Sparkles } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "../ui/Button"

const navItems = [
  { icon: Layout, label: "Dashboard", href: "/dashboard" },
  { icon: BookOpen, label: "Learn", href: "/learn" },
  { icon: MessageSquare, label: "Chat", href: "/chat" },
  { icon: BarChart2, label: "Educator", href: "/educator" },
]

export function Navbar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/dashboard' && pathname === '/dashboard') return true
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const isInternal = pathname !== '/'

  return (
    <nav className="fixed top-0 w-full z-50 px-4 py-6 md:px-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between backdrop-blur-xl bg-black/20 border border-white/10 px-6 md:px-10 py-4 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl md:text-2xl font-bold font-heading bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:scale-105 transition-transform">
            AdaptIQ
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          {isInternal ? (
            <>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-5 py-2.5 rounded-full text-sm font-medium transition-all relative group",
                    isActive(item.href)
                      ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <item.icon className={cn("w-4 h-4", isActive(item.href) ? "text-primary" : "text-white/40 group-hover:text-white/60")} />
                    {item.label}
                  </div>
                  {isActive(item.href) && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_rgba(212,175,55,1)]" />
                  )}
                </Link>
              ))}
            </>
          ) : (
            <div className="hidden md:flex items-center gap-10 mr-10">
              {[
                { label: 'Features', href: '#features' },
                { label: 'Methodology', href: '#methodology' },
                { label: 'Pricing', href: '#pricing' },
                { label: 'About', href: '#about' }
              ].map((item) => (
                <a key={item.label} href={item.href} className="text-sm font-medium text-white/50 hover:text-white transition-colors">
                  {item.label}
                </a>
              ))}
            </div>

          )}
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-3">
          {isInternal ? (
            <>
              <Link href="/profile" className={cn(
                "w-10 h-10 flex items-center justify-center rounded-full transition-all",
                isActive('/profile') ? "bg-primary text-background" : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
              )}>
                <User className="w-5 h-5" />
              </Link>
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-red-500/10 text-red-500/50 hover:bg-red-500/20 hover:text-red-500 transition-all">
                <LogOut className="w-5 h-5" />
              </button>
            </>
          ) : (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" className="hidden sm:block text-sm py-2 px-6">Log In</Button>
              </Link>
              <Link href="/dashboard">
                <Button className="text-sm py-2 px-8 flex items-center gap-2">
                  Get Started <Sparkles className="w-4 h-4" />
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

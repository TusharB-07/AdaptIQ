"use client"

import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card } from "@/components/ui/Card"
import { User, Mail, Settings, Bell, Shield, LogOut } from "lucide-react"

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <header className="mb-12 stagger-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold mb-2 font-heading">Your Profile</h1>
        <p className="text-white/60 font-sans">Manage your account settings and preferences.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 stagger-fade-in">
        <Card className="p-8 flex flex-col items-center text-center bg-white/[0.02] border-white/5">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-5xl font-bold text-white mb-6 shadow-neon-gold">
            A
          </div>
          <h2 className="text-2xl font-bold font-heading mb-1">Alex Johnson</h2>
          <p className="text-white/40 text-sm mb-6">Premium Learner • Level 24</p>
          <button className="w-full py-3 rounded-2xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all">
            Edit Avatar
          </button>
        </Card>

        <div className="lg:col-span-2 space-y-8">
          <Card className="p-8 bg-white/[0.02] border-white/5">
            <h3 className="text-xl font-bold mb-6 font-heading flex items-center gap-2">
              <User className="w-5 h-5 text-primary" /> Personal Information
            </h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1.5 block ml-1">Full Name</label>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white/90">Alex Johnson</div>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1.5 block ml-1">Email Address</label>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white/90 flex items-center justify-between">
                    <span>alex.j@example.com</span>
                    <Mail className="w-4 h-4 text-white/20" />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-white/[0.02] border-white/5">
            <h3 className="text-xl font-bold mb-6 font-heading flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" /> Preferences
            </h3>
            <div className="space-y-2">
              {[
                { icon: Bell, label: "Email Notifications", status: "Enabled" },
                { icon: Shield, label: "Two-Factor Authentication", status: "Disabled" },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                  <div className="flex items-center gap-4">
                    <pref.icon className="w-5 h-5 text-white/40" />
                    <span className="font-medium">{pref.label}</span>
                  </div>
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">{pref.status}</span>
                </div>
              ))}
            </div>
          </Card>

          <button className="w-full flex items-center justify-center gap-3 p-5 rounded-3xl bg-red-500/10 border border-red-500/20 text-red-500 font-bold hover:bg-red-500/20 transition-all shadow-[0_0_20px_rgba(239,68,68,0.1)]">
            <LogOut className="w-5 h-5" /> Sign Out
          </button>
        </div>
      </div>
    </DashboardLayout>
  )
}

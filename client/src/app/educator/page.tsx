"use client"

import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Users, AlertCircle, TrendingUp, Book, Search, Filter, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const students = [
  { id: 1, name: "Jason Miller", score: 88, risk: "Low", lastActive: "2m ago", trends: "up" },
  { id: 2, name: "Sarah Chen", score: 92, risk: "Low", lastActive: "1h ago", trends: "up" },
  { id: 3, name: "Michael Scott", score: 64, risk: "High", lastActive: "3 days ago", trends: "down" },
  { id: 4, name: "Emma Wilson", score: 76, risk: "Medium", lastActive: "5h ago", trends: "neutral" },
  { id: 5, name: "Chris Pratt", score: 81, risk: "Low", lastActive: "10m ago", trends: "up" },
]

export default function EducatorDashboard() {
  return (
    <DashboardLayout>
      <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 stagger-fade-in">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2 font-heading tracking-tight">Educator Console</h1>
          <p className="text-white/40 font-sans">Class: Advanced Linear Algebra • Section B</p>
        </div>
        <Button className="px-10 py-4 shadow-neon-gold">Broadcast Announcement</Button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 stagger-fade-in">
        {[
          { label: "Active Students", value: "142", icon: Users, color: "text-primary" },
          { label: "Avg. Proficiency", value: "78%", icon: TrendingUp, color: "text-secondary" },
          { label: "At Risk", value: "12", icon: AlertCircle, color: "text-red-500" },
          { label: "Modules Completed", value: "842", icon: Book, color: "text-green-500" },
        ].map((stat, i) => (
          <Card key={i} className="p-8 bg-white/[0.02] border-white/5 relative overflow-hidden group">
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div className={cn("p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform", stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-[10px] text-green-500 bg-green-500/10 px-2.5 py-1 rounded-full font-bold tracking-widest border border-green-500/20">+12%</div>
            </div>
            <p className="text-white/40 text-xs uppercase tracking-widest mb-1 font-bold relative z-10">{stat.label}</p>
            <h4 className="text-4xl font-bold font-heading relative z-10">{stat.value}</h4>
            <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-white/[0.02] blur-2xl rounded-full group-hover:bg-primary/5 transition-colors" />
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden bg-white/[0.02] border-white/5 p-0 stagger-fade-in">
        <div className="p-8 border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 bg-white/[0.01]">
          <h3 className="text-2xl font-bold font-heading">Student Performance</h3>
          <div className="flex gap-4 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
              <input
                type="text"
                placeholder="Find student..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-all"
              />
            </div>
            <Button variant="ghost" className="py-2.5 px-5 flex gap-2 border border-white/10 hover:border-white/20">
              <Filter className="w-4 h-4" /> Filter
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="p-8 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Student Name</th>
                <th className="p-8 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Proficiency Score</th>
                <th className="p-8 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">AI Dropout Risk</th>
                <th className="p-8 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Last Activity</th>
                <th className="p-8 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-sans">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="p-8">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-sm text-background shadow-neon-gold">
                        {student.name.charAt(0)}
                      </div>
                      <span className="font-bold text-white/90">{student.name}</span>
                    </div>
                  </td>
                  <td className="p-8">
                    <div className="flex items-center gap-4">
                      <div className="w-32 bg-white/5 h-2 rounded-full overflow-hidden border border-white/10">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${student.score}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={cn(
                            "h-full rounded-full",
                            student.score > 80 ? "bg-primary shadow-neon-gold" : student.score > 70 ? "bg-secondary shadow-neon-violet" : "bg-red-500"
                          )} 
                        />
                      </div>
                      <span className="text-sm font-bold text-white/80">{student.score}%</span>
                    </div>
                  </td>
                  <td className="p-8">
                    <span className={cn(
                      "px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] border",
                      student.risk === 'Low' ? "bg-green-500/5 text-green-500 border-green-500/20" : 
                      student.risk === 'Medium' ? "bg-amber-500/5 text-amber-500 border-amber-500/20" : "bg-red-500/5 text-red-500 border-red-500/20"
                    )}>
                      {student.risk}
                    </span>
                  </td>
                  <td className="p-8 text-sm text-white/40 font-medium">{student.lastActive}</td>
                  <td className="p-8 text-right">
                    <button className="p-3 rounded-2xl hover:bg-white/5 text-white/20 hover:text-primary transition-all border border-transparent hover:border-white/10">
                      <ArrowUpRight className="w-6 h-6" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  )
}

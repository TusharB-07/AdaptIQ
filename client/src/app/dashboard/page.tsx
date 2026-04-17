"use client"

import { Card } from "@/components/ui/Card"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer 
} from 'recharts'
import { Flame, AlertTriangle, CheckCircle2, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const skillData = [
  { subject: 'Math', A: 80, fullMark: 100 },
  { subject: 'Logic', A: 90, fullMark: 100 },
  { subject: 'Coding', A: 70, fullMark: 100 },
  { subject: 'UI/UX', A: 60, fullMark: 100 },
  { subject: 'Science', A: 75, fullMark: 100 },
]

const learningPath = [
  { id: 1, title: "Introduction to Advanced Calculus", status: "completed", time: "2h" },
  { id: 2, title: "Matrix Transformations", status: "active", time: "4h" },
  { id: 3, title: "Eigenvectors & Eigenvalues", status: "locked", time: "3h" },
]

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <header className="mb-12 stagger-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold mb-2 font-heading">Welcome back, Alex 👋</h1>
        <p className="text-white/60 font-sans">Your AI tutor has updated your learning path based on yesterday&apos;s progress.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 stagger-fade-in">
        {/* Skill Radar */}
        <Card className="p-8 lg:col-span-2 bg-white/[0.02] border-white/5">
          <h3 className="text-xl font-bold mb-8 font-heading">Skill Proficiency</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                <PolarGrid stroke="rgba(255,255,255,0.05)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: 500 }} />
                <Radar
                  name="Alex"
                  dataKey="A"
                  stroke="#D4AF37"
                  fill="#D4AF37"
                  fillOpacity={0.15}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Stats Column */}
        <div className="space-y-8">
          <Card className="p-6 flex items-center justify-between group overflow-hidden relative border-orange-500/10 bg-orange-500/[0.02]">
            <div className="relative z-10">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1 font-medium">Current Streak</p>
              <h4 className="text-4xl font-bold font-heading">12 Days</h4>
            </div>
            <div className="p-4 rounded-2xl bg-orange-500/10 relative z-10 border border-orange-500/20">
              <Flame className="w-8 h-8 text-orange-500 animate-pulse" />
            </div>
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-orange-500/10 blur-[60px] rounded-full" />
          </Card>

          <Card className="p-6 flex items-center justify-between group overflow-hidden relative border-amber-500/10 bg-amber-500/[0.02]">
            <div className="relative z-10">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1 font-medium">AI Risk Alert</p>
              <h4 className="text-4xl font-bold font-heading text-amber-500">Medium</h4>
            </div>
            <div className="p-4 rounded-2xl bg-amber-500/10 relative z-10 border border-amber-500/20">
              <AlertTriangle className="w-8 h-8 text-amber-500" />
            </div>
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/10 blur-[60px] rounded-full" />
          </Card>
        </div>

        {/* Learning Path Timeline */}
        <Card className="p-10 lg:col-span-3 bg-white/[0.02] border-white/5">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-2xl font-bold font-heading">Personalized Path</h3>
            <div className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary font-bold tracking-widest uppercase">
              Module 2 Active
            </div>
          </div>

          <div className="space-y-10 relative">
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-white/10 to-transparent" />
            
            {learningPath.map((step, i) => (
              <div key={step.id} className="flex items-start gap-8 group relative z-10">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0 transition-all duration-500",
                  step.status === 'completed' ? "bg-primary border-primary shadow-neon-gold" : 
                  step.status === 'active' ? "bg-background border-primary text-primary shadow-neon-gold" : "bg-background border-white/10 text-white/20"
                )}>
                  {step.status === 'completed' ? <CheckCircle2 className="w-5 h-5 text-background stroke-[3px]" /> : <span className="text-sm font-bold font-heading">{i + 1}</span>}
                </div>

                <div className={cn(
                  "flex-1 p-6 rounded-2xl border transition-all duration-500",
                  step.status === 'active' ? "bg-white/[0.05] border-white/20 shadow-glass" : "bg-transparent border-transparent"
                )}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h4 className={cn("text-lg font-bold font-heading mb-1", step.status === 'locked' && "text-white/20")}>
                        {step.title}
                      </h4>
                      <p className={cn("text-sm font-sans", step.status === 'locked' ? "text-white/10" : "text-white/40")}>
                        {step.status === 'completed' ? "Successfully mastered this concept." : 
                         step.status === 'active' ? "Current focus. Complete the quiz to unlock next step." : "Prerequisites required."}
                      </p>
                    </div>
                    <div className={cn("flex items-center gap-2 text-xs font-bold tracking-widest uppercase", step.status === 'locked' ? "text-white/10" : "text-white/40")}>
                      <Clock className="w-4 h-4" />
                      {step.time}
                    </div>
                  </div>

                  {step.status === 'active' && (
                    <div className="mt-6">
                      <div className="flex justify-between text-[10px] uppercase tracking-widest mb-2 font-bold text-primary">
                        <span>Current Progress</span>
                        <span>35%</span>
                      </div>
                      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: "35%" }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="bg-primary h-full rounded-full shadow-neon-gold" 
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}

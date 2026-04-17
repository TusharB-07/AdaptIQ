"use client"

import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { StarCanvas } from "@/components/ui/StarCanvas"
import { motion } from "framer-motion"
import { ArrowRight, Brain, Target, Zap, Sparkles, Check, Cpu, Globe, Shield, Activity } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

import { Navbar } from "@/components/layout/Navbar"

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <StarCanvas />
      
      {/* Universal Top Navigation */}
      <Navbar />

      {/* Background Glow Halos */}
      <div className="glow-halo-cyan top-[10%] left-[10%]" />
      <div className="glow-halo-light bottom-[10%] right-[10%]" />

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-white/70 tracking-wide uppercase">Next-Gen Adaptive Learning</span>
          </div>

          <h1 className="text-7xl md:text-9xl font-bold tracking-tight mb-8 leading-[0.9]">
            Learn at the speed of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">AI.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/60 mb-12 font-sans max-w-2xl mx-auto leading-relaxed">
            AdaptIQ detects your skill gaps in real-time and auto-builds an editorial learning journey tailored to your unique pace.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/learn" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto text-lg px-10 py-5">
                Start Learning <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Button variant="ghost" className="w-full sm:w-auto text-lg px-10 py-5">
              Watch Demo
            </Button>
          </div>
        </motion.div>

        {/* Floating Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 max-w-4xl w-full border-t border-white/10 pt-12"
        >
          {[
            { label: "Engagement Lift", val: "70%" },
            { label: "AI Accuracy", val: "99.2%" },
            { label: "Active Learners", val: "12k+" },
            { label: "Courses", val: "450+" }
          ].map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl font-bold text-white mb-1 font-heading">{s.val}</p>
              <p className="text-xs uppercase tracking-widest text-white/40">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="relative z-10 px-6 py-32 max-w-7xl mx-auto scroll-mt-20">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6">Cognitive Features</h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">Hyper-specialized tools designed to eliminate learning friction and maximize retention.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-fade-in">
          {[
            {
              title: "Neural Skill Mapping",
              desc: "Our AI maps your brain's unique topology to find the fastest path to mastery.",
              icon: Brain,
              color: "text-primary"
            },
            {
              title: "Predictive Analytics",
              desc: "Stop burnout before it starts. AdaptIQ predicts dropout risk with high precision.",
              icon: Zap,
              color: "text-secondary"
            },
            {
              title: "Radar Dashboards",
              desc: "Visualize your growth with immersive, real-time 3D skill charts.",
              icon: Target,
              color: "text-white"
            }
          ].map((feature, i) => (
            <Card key={i} className="p-10 flex flex-col items-start border-white/5 bg-white/[0.02]">
              <div className="p-4 rounded-2xl bg-white/5 mb-8">
                <feature.icon className={cn("w-10 h-10", feature.color)} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-heading">{feature.title}</h3>
              <p className="text-white/50 leading-relaxed font-sans text-lg">{feature.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="relative z-10 px-6 py-32 max-w-7xl mx-auto scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold font-heading mb-8 leading-[1.1]">The Science of <span className="text-primary">Adaptation.</span></h2>
            <p className="text-lg text-white/50 mb-12 font-sans leading-relaxed">
              We don&apos;t just serve content; we simulate a world-class mentor. Our methodology combines neuro-linguistic programming with generative AI to create a closed-loop learning environment.
            </p>
            <div className="space-y-8">
              {[
                { icon: Cpu, title: "Context-Aware Retrieval", desc: "AI pulls from a massive knowledge base based on your current project context." },
                { icon: Shield, title: "Spacing & Interleaving", desc: "Scientific review cycles that force long-term memory consolidation." },
                { icon: Globe, title: "Multi-Modal Delivery", desc: "Video, text, and interactive coding labs auto-generated for your learning style." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-heading mb-1">{item.title}</h4>
                    <p className="text-white/40 text-sm font-sans">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full group-hover:bg-primary/30 transition-colors duration-1000" />
            <Card className="p-1 relative z-10 bg-white/5 border-white/10 rounded-[40px] overflow-hidden">
               <div className="aspect-square rounded-[38px] bg-black/40 flex items-center justify-center overflow-hidden">
                 {/* Methodology Visualization Mockup */}
                 <div className="relative w-full h-full p-12 flex flex-col items-center justify-center">
                    <div className="w-32 h-32 rounded-full border-4 border-dashed border-primary/30 animate-[spin_20s_linear_infinite] flex items-center justify-center">
                       <Brain className="w-12 h-12 text-primary" />
                    </div>
                    <div className="absolute top-20 right-20 p-4 rounded-2xl bg-white/5 border border-white/10 shadow-glass">
                      <Zap className="w-6 h-6 text-secondary" />
                    </div>
                    <div className="absolute bottom-20 left-20 p-4 rounded-2xl bg-white/5 border border-white/10 shadow-glass">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <div className="mt-12 text-center">
                      <p className="font-heading font-bold text-lg mb-2">Closed-Loop AI</p>
                      <div className="flex gap-2 justify-center">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse [animation-delay:200ms]" />
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse [animation-delay:400ms]" />
                      </div>
                    </div>
                 </div>
               </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 px-6 py-32 max-w-7xl mx-auto scroll-mt-20">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6">Future-Proof Plans</h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">Scalable intelligence for individuals and organizations.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              name: "Pioneer", 
              price: "Free", 
              desc: "Perfect for casual learners exploring AI education.",
              features: ["3 AI Learning Paths", "Basic Skill Radar", "Community Access", "Public Profile"]
            },
            { 
              name: "Architect", 
              price: "$29", 
              featured: true,
              desc: "Deep-learning tools for serious mastery hunters.",
              features: ["Unlimited Paths", "Predictive Risk Analysis", "Advanced 3D Radar", "AI Professor (100 msgs/mo)", "Private Projects"]
            },
            { 
              name: "Institution", 
              price: "Custom", 
              desc: "For schools and corporate training centers.",
              features: ["Educator Console", "Bulk Student Analytics", "Custom Course Generation", "LMS Integration", "Priority Support"]
            }
          ].map((plan, i) => (
            <Card key={i} className={cn(
              "p-12 flex flex-col items-start relative overflow-hidden group",
              plan.featured ? "border-primary/40 bg-primary/[0.03] scale-105 shadow-[0_0_50px_rgba(212,175,55,0.1)]" : "border-white/5 bg-white/[0.02]"
            )}>
              {plan.featured && (
                <div className="absolute top-6 right-6 px-4 py-1 rounded-full bg-primary text-background font-bold text-[10px] uppercase tracking-widest">
                  Recommended
                </div>
              )}
              <h3 className="text-xl font-bold font-heading mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold font-heading">{plan.price}</span>
                {plan.price !== 'Free' && plan.price !== 'Custom' && <span className="text-white/40 text-sm font-sans">/mo</span>}
              </div>
              <p className="text-white/50 text-sm mb-8 font-sans leading-relaxed">{plan.desc}</p>
              
              <div className="space-y-4 mb-12 flex-1">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-center gap-3 text-sm font-medium">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-white/70">{f}</span>
                  </div>
                ))}
              </div>

              <Button className={cn("w-full", !plan.featured && "variant-ghost")}>
                {plan.price === 'Custom' ? "Contact Sales" : "Get Started"}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 px-6 py-32 max-w-5xl mx-auto scroll-mt-20 text-center">
        <div className="p-1 w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-10 overflow-hidden">
           <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
             <Brain className="w-10 h-10 text-primary" />
           </div>
        </div>
        <h2 className="text-4xl md:text-6xl font-bold font-heading mb-8">Our Mission</h2>
        <p className="text-2xl text-white/60 font-sans leading-relaxed mb-12">
          &quot;We believe that human potential is locked behind inefficient learning systems. AdaptIQ is the key—an autonomous interface that understands you better than you understand yourself, creating a path to mastery that feels like magic.&quot;
        </p>
        <div className="flex flex-wrap justify-center gap-12 text-white/30 font-bold uppercase tracking-[0.3em] text-[10px]">
           <span className="flex items-center gap-2"><Activity className="w-4 h-4" /> Real-time Tracking</span>
           <span className="flex items-center gap-2"><Shield className="w-4 h-4" /> Secure Infrastructure</span>
           <span className="flex items-center gap-2"><Globe className="w-4 h-4" /> Universal Access</span>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 px-6 py-32 max-w-7xl mx-auto">
        <Card className="p-16 md:p-24 text-center bg-gradient-to-br from-white/[0.05] to-transparent border-white/10 rounded-[60px] relative overflow-hidden">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
           <div className="relative z-10">
             <h2 className="text-5xl md:text-7xl font-bold font-heading mb-8 leading-tight">Ready to transcend?</h2>
             <p className="text-xl text-white/50 mb-12 max-w-2xl mx-auto">Join 12,000+ pioneers building the future of intelligence today.</p>
             <Link href="/dashboard">
                <Button className="text-xl px-12 py-6">Get Started for Free</Button>
             </Link>
           </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            AdaptIQ
          </h2>
          <p className="font-sans text-white/30 text-sm">
            Designed for the future of education. © 2026 AdaptIQ Labs.
          </p>
          <div className="flex gap-8 text-white/40 text-sm font-medium">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </main>
  )
}


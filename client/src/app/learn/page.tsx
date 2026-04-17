"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Send, Sparkles, Play, ChevronRight, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

export default function LearnPage() {
  const [activeVideo, setActiveVideo] = useState("HNLxSKKvtQM")
  const [playlistId, setPlaylistId] = useState("")
  const [customUrl, setCustomUrl] = useState("")
  const [isCustom, setIsCustom] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hello! I'm your AI Tutor. I see you're working on Matrix Transformations. Do you have any questions about today's lesson?" }
  ])
  const [input, setInput] = useState("")

  const defaultVideos = [
    { title: "1. Matrices Basics", duration: "15:20", id: "HNLxSKKvtQM" },
    { title: "2. Cayley Hamilton Theorem Part 1", duration: "12:45", id: "AitpZ707wos" },
    { title: "3. Cayley Hamilton Theorem Part 2", duration: "14:10", id: "3u_YVp16X8w" },
    { title: "4. Eigen Values and Eigen Vectors 2x2 Matrix", duration: "18:30", id: "N6S8o2Z8_I0" },
    { title: "5. Eigen Values and Eigen Vectors 3x3 Matrix", duration: "22:15", id: "e6o_1lU7Q4s" },
    { title: "6. Properties of Eigen Values and Eigen Vectors", duration: "11:50", id: "z7K6p3w6r9A" },
    { title: "7. Diagonalization of a Matrix", duration: "16:40", id: "K3z6vR2m6t8" },
    { title: "8. Orthogonal Transformation of a Symmetric Matrix", duration: "19:20", id: "l_v4I07z_7c" },
    { title: "9. Quadratic Form to Canonical Form", duration: "20:05", id: "9_p_n7J0iX4" },
    { title: "10. Nature of Quadratic Form", duration: "13:30", id: "0k_2t3G0E8Y" }
  ]

  const handleLoadPlaylist = () => {
    const match = customUrl.match(/[&?]list=([^&]+)/)
    if (match) {
      const id = match[1]
      setPlaylistId(id)
      setIsCustom(true)
      // Extract first video ID if present in URL
      const videoMatch = customUrl.match(/[&?]v=([^&]+)/)
      if (videoMatch) {
        setActiveVideo(videoMatch[1])
      }
      setMessages(prev => [...prev, { role: 'ai', content: `Success! I've loaded your custom playlist (ID: ${id}). I can now help you with any content from these videos.` }])
    }
  }

  const handleSend = () => {
    if (!input.trim()) return
    setMessages([...messages, { role: 'user', content: input }])
    setInput("")
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', content: "That's a great question! In a Markov Chain, the transition matrix P represents the probabilities of moving from one state to another. Each row must sum to 1." }])
    }, 1000)
  }

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 h-[calc(100vh-120px)] stagger-fade-in">
        {/* Main Content Area */}
        <div className="lg:col-span-7 space-y-8 overflow-y-auto pr-4 custom-scrollbar">
          <header className="mb-4">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-2">
              <BookOpen className="w-4 h-4" />
              <span>{isCustom ? "Advanced Concept • External Content" : "Module 2 • Linear Algebra"}</span>
            </div>
            <h1 className="text-4xl font-bold font-heading">{isCustom ? "User-Generated Syllabus" : "2.1 Matrix Transformations"}</h1>
          </header>

          <Card className="p-0 overflow-hidden border-white/10 bg-black/40 shadow-glass group">
            <div className="aspect-video w-full relative">
              <iframe 
                key={activeVideo}
                className="w-full h-full relative z-10"
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1${playlistId ? `&list=${playlistId}` : ''}`} 
                title="Lesson Player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
            </div>
          </Card>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h3 className="text-2xl font-bold font-heading">{isCustom ? "Playlist Content" : "Conceptual Syllabus"}</h3>
              <div className="flex w-full sm:w-auto gap-2">
                <input 
                  type="text" 
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="Paste YouTube Playlist URL..."
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary/50 w-full sm:w-64 transition-all"
                />
                <button 
                  onClick={handleLoadPlaylist}
                  className="bg-primary text-background font-bold text-[10px] uppercase tracking-widest px-4 py-2 rounded-xl hover:scale-105 active:scale-95 transition-all"
                >
                  Load
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {isCustom ? (
                <Card className="p-12 text-center border-dashed border-white/10 bg-white/[0.01]">
                   <p className="text-white/40 font-sans text-sm italic">
                     Custom playlist loaded. Use the controls inside the video player to browse and switch between all videos in the playlist.
                   </p>
                </Card>
              ) : (
                defaultVideos.map((video, idx) => (
                  <Card 
                    key={idx} 
                    onClick={() => setActiveVideo(video.id)}
                    className={cn(
                      "p-4 flex items-center justify-between group cursor-pointer transition-all",
                      activeVideo === video.id 
                        ? "bg-primary/10 border-primary/30 shadow-[0_0_20px_rgba(212,175,55,0.1)]" 
                        : "bg-white/[0.03] border-white/5 hover:bg-white/5"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-colors",
                        activeVideo === video.id ? "bg-primary text-background" : "bg-white/5 text-white/40 group-hover:text-primary"
                      )}>
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className={cn(
                          "font-bold text-sm tracking-wide transition-colors",
                          activeVideo === video.id ? "text-primary" : "text-white/90 group-hover:text-white"
                        )}>
                          {video.title}
                        </h4>
                        <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{video.duration}</p>
                      </div>
                    </div>
                    {activeVideo === video.id ? (
                      <div className="flex gap-1 items-end h-3">
                        <div className="w-0.5 h-full bg-primary animate-[bounce_0.6s_infinite]" />
                        <div className="w-0.5 h-2/3 bg-primary animate-[bounce_0.6s_0.1s_infinite]" />
                        <div className="w-0.5 h-full bg-primary animate-[bounce_0.6s_0.2s_infinite]" />
                      </div>
                    ) : (
                      <Play className="w-4 h-4 text-white/20 group-hover:text-primary group-hover:scale-110 transition-all" />
                    )}
                  </Card>
                ))
              )}
            </div>
          </div>

          <Card className="p-10 bg-white/[0.02] border-white/5">
            <h3 className="text-2xl font-bold mb-8 font-heading">Lesson Content</h3>
            <div className="prose prose-invert max-w-none text-white/60 leading-relaxed font-sans space-y-6 text-lg">
              <p>A transformation T from R^n to R^m is a rule that assigns to each vector x in R^n a vector T(x) in R^m. The domain of T is R^n, and the codomain is R^m.</p>
              <p>For every linear transformation T, there exists a unique matrix A such that T(x) = Ax for all x in the domain of T. This matrix A is called the standard matrix for the linear transformation T.</p>
              <div className="p-8 rounded-2xl bg-primary/5 border border-primary/20 my-10 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                   <Sparkles className="w-6 h-6 text-primary" />
                 </div>
                 <h4 className="text-primary font-bold mb-3 uppercase tracking-widest text-xs">AI Summary</h4>
                 <p className="text-white italic font-medium leading-relaxed">
                   "Think of a matrix transformation as a set of instructions that tells every point in space where to move. Whether it&apos;s a stretch, a rotation, or a flip—the matrix captures it all in one compact grid."
                 </p>
              </div>
            </div>
          </Card>
        </div>

        {/* AI Tutor Panel */}
        <Card className="lg:col-span-3 flex flex-col h-full border-primary/20 bg-primary/[0.03] shadow-neon-gold/5">
          <div className="p-6 border-b border-white/10 flex items-center gap-4 bg-white/5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-neon-gold">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-bold font-heading">AI Professor</h4>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Active Insight</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: msg.role === 'ai' ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className={cn(
                    "max-w-[90%] p-5 rounded-2xl text-sm font-sans leading-relaxed shadow-glass",
                    msg.role === 'ai' 
                      ? "bg-white/10 rounded-tl-none text-white/90 border border-white/5" 
                      : "bg-primary rounded-tr-none text-background ml-auto font-semibold"
                  )}
                >
                  {msg.content}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="p-6 bg-white/5 border-t border-white/10">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask your tutor anything..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-5 pr-14 text-sm focus:outline-none focus:border-primary/50 transition-all placeholder:text-white/20"
              />
              <button 
                onClick={handleSend}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-white/40 hover:text-primary transition-colors"
              >
                <Send className="w-6 h-6" />
              </button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}

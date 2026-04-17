"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Search, Send, Phone, Video, MoreHorizontal, Settings, MessageCircle, Store, Archive, ChevronDown, UserPlus, MicOff, MonitorUp, Volume2, PhoneOff, ArrowLeft, Hash } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const communities = [
  { id: 1, name: "UI/UX Designers", active: "2,922 active", color: "bg-blue-500" },
  { id: 2, name: "Web Developers", active: "1,432 active", color: "bg-green-500" },
  { id: 3, name: "AI Engineers", active: "892 active", color: "bg-purple-500" },
]

const stories = [
  { id: 1, name: "Lorena", img: "L" },
  { id: 2, name: "Jane", img: "J" },
  { id: 3, name: "Jacob", img: "J" },
  { id: 4, name: "Wade", img: "W" },
  { id: 5, name: "Esther", img: "E" },
]

const contacts = [
  { id: 1, name: "Wade Warren", lastMsg: "Wade called you.", time: "1:18 pm", active: true, unread: false },
  { id: 2, name: "Jane Cooper", lastMsg: "You sent 2 photos.", time: "1:18 pm", active: false, unread: false },
  { id: 3, name: "Jenny Wilson", lastMsg: "Jenny missed your video chat.", time: "1:18 pm", active: true, unread: true },
  { id: 4, name: "Robert Fox", lastMsg: "You sent 2 photos.", time: "1:18 pm", active: false, unread: false },
  { id: 5, name: "Jacob Jones", lastMsg: "You sent 2 photos.", time: "1:18 pm", active: true, unread: false },
  { id: 6, name: "Kristin Watson", lastMsg: "The video chat ended.", time: "Thu", active: false, unread: false },
]

export default function ChatPage() {
  const [selected, setSelected] = useState(contacts[0])

  return (
    <DashboardLayout>
      <div className="flex h-full w-full rounded-[32px] overflow-hidden stagger-fade-in text-white/90">
        
        {/* COLUMN 1: Navigation / Folders */}
        <div className="w-[280px] flex flex-col bg-transparent border-r border-white/5 pt-8 px-6">
          {/* User Profile Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold">
                T
              </div>
              <div className="flex items-center gap-1 cursor-pointer hover:text-white transition-colors">
                <span className="font-semibold text-[15px]">Tufayel Islam</span>
                <ChevronDown className="w-4 h-4 text-white/50" />
              </div>
            </div>
            <button className="text-white/50 hover:text-white transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>

          {/* Main Menu */}
          <div className="space-y-1 mb-8">
            <button className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-white/10 text-white font-medium transition-colors">
              <div className="flex items-center gap-4">
                <MessageCircle className="w-5 h-5 fill-current" />
                <span className="text-sm">Chats</span>
              </div>
              <span className="bg-primary text-background text-[10px] font-bold px-2.5 py-0.5 rounded-full">14</span>
            </button>
            <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-white/5 text-white/60 hover:text-white transition-colors font-medium">
              <Store className="w-5 h-5" />
              <span className="text-sm">Marketplace</span>
            </button>
            <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-white/5 text-white/60 hover:text-white transition-colors font-medium">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm">Message requests</span>
            </button>
            <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-white/5 text-white/60 hover:text-white transition-colors font-medium">
              <Archive className="w-5 h-5" />
              <span className="text-sm">Archive</span>
            </button>
          </div>

          {/* Communities */}
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 pb-4">
            <h4 className="text-xs font-bold text-white/40 mb-4 px-2">Communities</h4>
            <div className="space-y-1">
              {communities.map(comm => (
                <button key={comm.id} className="w-full flex items-center justify-between p-2 rounded-2xl hover:bg-white/5 transition-colors text-left group">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shadow-lg", comm.color)}>
                      <Hash className="w-5 h-5 text-white/50" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-xs truncate w-32 text-white/90 group-hover:text-white">{comm.name}</h5>
                      <p className="text-[10px] text-white/40">{comm.active}</p>
                    </div>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* COLUMN 2: Chat List */}
        <div className="w-[320px] flex flex-col bg-transparent border-r border-white/5 pt-8">
          {/* Search */}
          <div className="px-6 mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search"
                className="w-full bg-black/20 border border-transparent rounded-[20px] py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:bg-white/10 focus:border-white/10 transition-all placeholder:text-white/40"
              />
            </div>
          </div>

          {/* Stories/Active (Horizontal Scroll) */}
          <div className="flex gap-4 overflow-x-auto custom-scrollbar px-6 pb-6 border-b border-white/5">
            {stories.map(story => (
              <div key={story.id} className="flex flex-col items-center gap-2 cursor-pointer group shrink-0">
                <div className="w-12 h-12 rounded-full border-[2px] border-orange-400 p-[2px] relative">
                  <div className="w-full h-full rounded-full bg-white/10 flex items-center justify-center font-bold text-sm group-hover:bg-white/20 transition-colors">
                    {story.img}
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#1e1e1e] rounded-full" />
                </div>
                <span className="text-[10px] text-white/60 font-medium">{story.name}</span>
              </div>
            ))}
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
            {contacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => setSelected(contact)}
                className={cn(
                  "w-full py-3 px-4 flex gap-4 items-center rounded-2xl transition-all text-left",
                  selected.id === contact.id ? "bg-white/5" : "hover:bg-white/5"
                )}
              >
                <div className="relative shrink-0">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">
                    {contact.name.charAt(0)}
                  </div>
                  {contact.active && (
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#1e1e1e] rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <h4 className={cn("font-medium text-[13px] truncate", contact.unread ? "text-white" : "text-white/90")}>
                      {contact.name}
                    </h4>
                    {contact.unread && <div className="w-1.5 h-1.5 bg-primary rounded-full" />}
                  </div>
                  <p className={cn("text-[11px] truncate flex justify-between", contact.unread ? "text-white/80 font-medium" : "text-white/40")}>
                    <span>{contact.lastMsg}</span>
                    <span className="ml-2 shrink-0">{contact.time}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* COLUMN 3: Active View (Call/Chat) */}
        <div className="flex-1 flex flex-col relative bg-transparent">
          {/* Header Actions */}
          <div className="absolute top-0 w-full p-8 flex justify-between items-center z-20">
            <button className="text-white/60 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-4">
              <button className="text-white/60 hover:text-white transition-colors">
                <UserPlus className="w-5 h-5" />
              </button>
              <button className="text-white/60 hover:text-white transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Active Call Simulation (Matching Reference) */}
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div className="flex flex-col items-center gap-6 mt-10">
              <div className="w-32 h-32 rounded-[32px] bg-white/10 border border-white/5 shadow-2xl flex items-center justify-center text-4xl font-bold text-white/80 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                {selected.name.charAt(0)}
              </div>
              <div className="text-center space-y-1">
                <h2 className="text-2xl font-bold font-heading">{selected.name}</h2>
                <p className="text-white/60 text-[15px] font-medium">10:32</p>
              </div>
            </div>
          </div>

          {/* Call Controls Pill */}
          <div className="absolute bottom-10 w-full flex justify-center z-20">
            <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-[24px] px-6 py-3 flex items-center gap-5 shadow-2xl">
              <button className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors text-white/80 hover:text-white">
                <Video className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors text-white/80 hover:text-white">
                <MicOff className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors text-white/80 hover:text-white">
                <MonitorUp className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors text-white/80 hover:text-white">
                <Volume2 className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-colors text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]">
                <PhoneOff className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  )
}

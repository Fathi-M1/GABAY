"use client";
import React from 'react';
import { Mic, X, Train, MapPin, Zap, ChevronRight } from 'lucide-react'; // Added ChevronRight and fixed Train
import BottomNav from '../components/bottomnav';

export default function AiAgentPage() {
  return (
    <div className="relative h-screen bg-[#020617] text-white flex flex-col overflow-hidden font-sans">
      
      {/* 1. TOP HEADER (Minimalist Close) */}
      <div className="p-6 pt-12 flex justify-end items-center h-24">
        <button className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 active:scale-95 transition-all">
          <X size={20} />
        </button>
      </div>

      {/* 2. THE GABAY CORE (Listening State) */}
      <div className="flex-1 flex flex-col items-center justify-center px-10 gap-12 pb-32">
        
        {/* The G-Logo Portal (Enlarged and Glowing) */}
        <div className="relative group">
          {/* Intense Outer Glow */}
          <div className="absolute -inset-10 bg-blue-600 blur-3xl opacity-30 animate-pulse" />
          
          {/* The Core Orb */}
          <div className="relative h-44 w-44 bg-[#020617] border-4 border-blue-500/40 rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(59,130,246,0.5)] overflow-hidden">
            <img src="/gabay pngwhite.png" alt="G" className="w-24 h-24 object-contain brightness-200" />
            
            {/* Listening Wave Visualization */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1 h-6 opacity-60">
                {[30, 80, 50, 95, 45, 70, 40].map((h, i) => (
                    <div 
                      key={i} 
                      className="w-1 bg-blue-400 rounded-full animate-wave" 
                      style={{ height: `${h}%`, animationDelay: `${i * 100}ms` }} 
                    />
                ))}
            </div>
          </div>
        </div>

        {/* Greeting Text */}
        <div className="text-center space-y-2">
            <h2 className="text-3xl font-black uppercase tracking-tighter leading-none ">Gabay<span className="text-blue-500">. </span>Ai</h2>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 animate-pulse">Initializing Protocol...</p>
        </div>

        {/* QUICK START COMMANDS */}
        <div className="w-full space-y-3">
          {[
            { icon: Zap, text: "Show me the fastest route home" },
            { icon: Train, text: "Is the MRT-3 currently delayed?" },
            { icon: MapPin, text: "Find nearest standard platform exit" },
          ].map((item, i) => (
            <button key={i} className="w-full p-5 bg-[#0a101f] border border-white/5 rounded-2xl flex items-center justify-between group hover:border-blue-500/30 active:scale-98 transition-all">
              <div className="flex items-center gap-4">
                <item.icon size={16} className="text-white/20 group-hover:text-blue-400" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">{item.text}</span>
              </div>
              <ChevronRight size={16} className="text-white/10 group-hover:text-blue-400 transition-colors" />
            </button>
          ))}
        </div>

      </div>

      {/* 3. COMPACT INPUT BAR */}
      <div className="fixed bottom-36 left-0 right-0 px-8 z-10 flex justify-center">
        <div className="w-full max-w-[440px] bg-[#0a101f]/95 backdrop-blur-3xl border border-white/10 p-3 rounded-[2.5rem] shadow-2xl flex items-center gap-3">
            <input 
              autoFocus
              type="text"
              placeholder="Speak or type a command..."
              className="flex-1 bg-transparent px-4 text-[10px] font-black tracking-widest outline-none uppercase placeholder:text-white/10"
            />
            <button className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-xl shadow-blue-600/30 active:scale-95 transition-all group">
                <Mic size={20} className="text-white group-hover:scale-110 transition-transform" />
            </button>
        </div>
      </div>

      <BottomNav />

      {/* Animations */}
      <style jsx global>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(2.5); }
        }
        .animate-wave {
          animation: wave 1s ease-in-out infinite;
          transform-origin: bottom;
        }
      `}</style>
    </div>
  );
}
"use client";
import React, { useState } from 'react';
import { Search, MapPin, Train, Home, Briefcase, ShoppingBag, CreditCard, Activity, CloudSun, Navigation2 } from 'lucide-react';
import BottomNav from '../components/bottomnav';

export default function DashboardPage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="relative h-screen bg-[#020617] text-white flex flex-col overflow-hidden font-sans">
      
      {/* 1. STATUS BAR AREA WITH BRAND LOGO */}
      <div className="p-6 pt-12 flex justify-between items-center h-24">
        <div className="flex items-center gap-3">
          {/* LOGO REPLACEMENT */}
          <img 
            src="/gabay pngwhite.png" 
            alt="GABAY Logo" 
            className="h-10 w-10 object-contain drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" 
          />
          <div className="space-y-0.5">
            <p className="text-[8px] font-black uppercase tracking-[0.3em] text-white/20 leading-none">System Identity</p>
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-[0.15em] text-blue-400">Core Active</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => setIsSearchOpen(true)}
          className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 shadow-xl active:scale-90 transition-transform"
        >
          <Search size={20} />
        </button>
      </div>

      {/* 2. DYNAMIC BENTO GRID */}
      <div className="flex-1 px-6 pb-32 flex flex-col gap-4">
        
        {/* ROW 1: QUICK ORBITS */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: Home, label: 'Home', color: 'text-blue-400' },
            { icon: Briefcase, label: 'Work', color: 'text-purple-400' },
            { icon: ShoppingBag, label: 'Mall', color: 'text-yellow-400' },
            { icon: Navigation2, label: 'Rapid', color: 'text-red-400' }
          ].map((item, i) => (
            <button key={i} className="flex flex-col items-center gap-2 py-4 bg-white/5 border border-white/5 rounded-2xl active:scale-95 transition-all">
              <item.icon size={16} className={item.color} />
              <span className="text-[7px] font-black uppercase tracking-widest text-white/20">{item.label}</span>
            </button>
          ))}
        </div>

        {/* ROW 2: MINI LIVE MAP PREVIEW */}
        <div className="relative flex-1 bg-[#0a101f] border border-white/5 rounded-[2.5rem] overflow-hidden group">
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          
          <svg className="absolute inset-0 w-full h-full opacity-40">
            <path d="M-20 120 Q 150 160 400 60" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeDasharray="4 2" />
            <path d="M220 -20 Q 190 150 240 420" fill="none" stroke="#a855f7" strokeWidth="2.5" />
            <circle cx="215" cy="155" r="5" fill="#ffffff" className="animate-ping" />
          </svg>

          <div className="absolute bottom-6 left-6 flex items-center gap-3">
             <div className="h-10 w-10 rounded-xl bg-blue-500/20 backdrop-blur-md border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Activity size={18} />
             </div>
             <div>
                <p className="text-[9px] font-black uppercase tracking-widest leading-none">Sector View</p>
                <p className="text-[8px] font-bold text-white/30 uppercase tracking-tighter">Live Network Delta</p>
             </div>
          </div>
        </div>

        {/* ROW 3: WALLET & WEATHER */}
        <div className="h-32 grid grid-cols-2 gap-4">
          <div className="bg-[#0a101f] border border-white/5 rounded-[2.2rem] p-5 flex flex-col justify-between">
             <div className="flex justify-between items-start">
                <CreditCard size={16} className="text-blue-400" />
                <span className="text-[7px] font-black text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded">BEEP.V3</span>
             </div>
             <div>
                <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">Balance</p>
                <p className="text-xl font-black tracking-tighter">₱142.50</p>
             </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600/10 to-transparent border border-white/5 rounded-[2.2rem] p-5 flex flex-col justify-between">
             <div className="flex justify-between items-start">
                <CloudSun size={18} className="text-yellow-500" />
                <span className="text-[7px] font-black text-white/20 uppercase tracking-widest">Temp</span>
             </div>
             <div>
                <p className="text-[8px] font-black text-white/20 uppercase tracking-widest leading-none">Manila</p>
                <p className="text-xl font-black tracking-tighter">32°C</p>
             </div>
          </div>
        </div>

        {/* ROW 4: SYSTEM STATUS STRIP */}
        <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex justify-between items-center">
            <div className="flex gap-4">
               <div className="flex items-center gap-1.5"><div className="h-1.5 w-1.5 rounded-full bg-green-500" /><span className="text-[7px] font-black uppercase text-white/40">LRT1</span></div>
               <div className="flex items-center gap-1.5"><div className="h-1.5 w-1.5 rounded-full bg-yellow-500" /><span className="text-[7px] font-black uppercase text-white/40">MRT3</span></div>
               <div className="flex items-center gap-1.5"><div className="h-1.5 w-1.5 rounded-full bg-red-500" /><span className="text-[7px] font-black uppercase text-white/40">BUS</span></div>
            </div>
            <p className="text-[7px] font-black text-blue-400 uppercase tracking-widest">Secure Link</p>
        </div>

      </div>

      <BottomNav />
    </div>
  );
}
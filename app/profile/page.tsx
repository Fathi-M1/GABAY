"use client";
import React from 'react';
import { Award, ShieldCheck, Zap, LogOut, Star, Activity, Fingerprint, Shield, MapPin, ChevronRight, Navigation } from 'lucide-react';
import BottomNav from '../components/bottomnav';

export default function ProfilePage() {
  return (
    <div className="relative h-screen bg-[#020617] text-white flex flex-col overflow-hidden font-sans uppercase">
      
      {/* 1. TOP SECTION: NETWORK MILES */}
      <div className="pt-16 px-8 pb-6 bg-gradient-to-b from-blue-600/10 to-transparent border-b border-white/5">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <p className="text-[8px] font-black text-blue-500 tracking-[0.4em]">Total Network Distance</p>
            <h1 className="text-5xl font-black tracking-tighter">482.5<span className="text-sm text-white/40 ml-1 font-bold">KM</span></h1>
          </div>
          <div className="text-right pb-1">
            <p className="text-[8px] font-black text-white/20 tracking-widest">Status</p>
            <p className="text-xs font-black text-white">Active Commuter</p>
          </div>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full mt-4 overflow-hidden border border-white/5">
           <div className="h-full bg-blue-600 w-[60%] shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
        </div>
      </div>

      {/* 2. MIDDLE SECTION: USER ID BLOCK */}
      <div className="p-6">
        <div className="bg-[#0a101f] border border-white/10 rounded-3xl p-6 relative overflow-hidden flex items-center gap-6 shadow-2xl">
          <Fingerprint size={80} className="absolute -right-4 -bottom-4 text-white/[0.03] rotate-12" />
          <div className="h-20 w-20 bg-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-900/40">
            <span className="text-3xl font-black text-white">JD</span>
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-black tracking-tight leading-none">Juan Dela Cruz</h2>
            <p className="text-[8px] font-black text-white/40 tracking-widest mt-1">System ID: GBY-2026-912</p>
            <div className="flex gap-2 mt-3">
               <span className="text-[7px] font-black bg-green-500/10 text-green-500 px-2 py-1 rounded border border-green-500/20 flex items-center gap-1">
                 <Shield size={8} /> Verified User
               </span>
               <span className="text-[7px] font-black bg-white/5 text-white/40 px-2 py-1 rounded border border-white/10">PHL_MNL</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. RECAP & COMMUTE HISTORY */}
      <div className="flex-1 px-6 space-y-6 pb-48">
        
        {/* MONTHLY TRAVEL SUMMARY */}
        <div className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <p className="text-[8px] font-black text-white/20 tracking-[0.3em]">Monthly Travel Summary</p>
            <span className="text-[7px] font-black text-blue-500 tracking-widest">March 2026</span>
          </div>
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 flex justify-around items-center">
             <div className="text-center">
                <p className="text-xl font-black tracking-tight">42</p>
                <p className="text-[7px] font-black text-white/20 tracking-widest">Sessions</p>
             </div>
             <div className="h-8 w-px bg-white/5" />
             <div className="text-center">
                <p className="text-xl font-black tracking-tight text-blue-400">182<span className="text-[8px] ml-0.5">KM</span></p>
                <p className="text-[7px] font-black text-white/20 tracking-widest">Travelled</p>
             </div>
             <div className="h-8 w-px bg-white/5" />
             <div className="text-center">
                <p className="text-xl font-black tracking-tight text-green-500">98%</p>
                <p className="text-[7px] font-black text-white/20 tracking-widest">Efficiency</p>
             </div>
          </div>
        </div>

        {/* COMMUTE LOG (Reduced to 2 entries for perfect fit) */}
        <div className="space-y-3">
          <p className="text-[8px] font-black text-white/20 tracking-[0.3em]">Commute History Log</p>
          <div className="space-y-2">
            {[
              { route: 'LRT-1: Vito Cruz → Monumento', date: 'Mar 06, 2026', dist: '12.4 KM', time: '28m' },
              { route: 'MRT-3: Cubao → Ayala', date: 'Mar 05, 2026', dist: '8.2 KM', time: '15m' }
            ].map((log, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-[#0a101f] border border-white/5 rounded-2xl group transition-all active:bg-white/5 shadow-sm">
                 <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                       <Navigation size={16} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black tracking-tight">{log.route}</p>
                       <div className="flex items-center gap-2 mt-1">
                          <span className="text-[7px] font-black text-white/20">{log.date}</span>
                          <div className="h-1 w-1 rounded-full bg-white/10" />
                          <span className="text-[7px] font-black text-blue-500/60">{log.time} duration</span>
                       </div>
                    </div>
                 </div>
                 <div className="text-right shrink-0">
                    <p className="text-[10px] font-black text-white">{log.dist}</p>
                    <ChevronRight size={12} className="text-white/10 ml-auto mt-1" />
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* SIGN OUT BUTTON */}
        <button className="w-full py-5 border border-red-500/20 bg-red-500/5 rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all group">
          <LogOut size={16} className="text-red-500 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-black text-red-500 tracking-widest">Sign Out</span>
        </button>

      </div>

      <BottomNav />
    </div>
  );
}
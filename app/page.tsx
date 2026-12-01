"use client";
import React, { useState } from 'react';
import { 
  MapPin, ShieldCheck, Zap, Train, Navigation2, 
  Search, Clock, Footprints, Bike, Bus, 
  AlertTriangle 
} from 'lucide-react';

export default function DashboardPage() {
  const [directions, setDirections] = useState<Record<string, string>>({
    LRT1: 'NB', LRT2: 'WB', MRT3: 'NB', 'EDSA BUS': 'SB'
  });

  const transitData = [
    { id: 'LRT1', distance: '450m', time: '6 min', status: 'ON TIME', color: 'text-emerald-400', bg: 'bg-emerald-400/10', next: '2 min', d1: 'NB', d2: 'SB', schedule: '04:30 - 22:00' },
    { id: 'LRT2', distance: '2.8km', time: '12 min', status: 'ON TIME', color: 'text-yellow-400', bg: 'bg-yellow-400/10', next: '8 min', d1: 'EB', d2: 'WB', schedule: '05:00 - 21:30' },
    { id: 'MRT3', distance: '1.2km', time: '15 min', status: 'DELAYED', color: 'text-purple-500', bg: 'bg-purple-500/10', next: '14 min', d1: 'NB', d2: 'SB', schedule: '04:40 - 21:15' },
    { id: 'EDSA BUS', distance: '800m', time: '10 min', status: 'OPERATIONAL', color: 'text-red-500', bg: 'bg-red-500/10', next: '5 min', d1: 'NB', d2: 'SB', isBus: true, schedule: '24/7 ACTIVE' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] p-6 text-white font-sans animate-in fade-in duration-700 pb-64 overflow-x-hidden">
      
      {/* 1. EMERGENCY TICKER */}
      <div className="fixed top-0 left-0 w-full bg-yellow-500/10 border-b border-yellow-500/20 py-2 overflow-hidden whitespace-nowrap z-[100] backdrop-blur-md">
        <div className="flex animate-[marquee_25s_linear_infinite] gap-12 text-yellow-500 text-[9px] font-black uppercase">
          {[1,2,3].map(i => (
            <span key={i} className="flex items-center gap-2">
              <AlertTriangle size={12} /> ADVISORY: MRT-3 limited operations due to technical maintenance. System load: 88%.
            </span>
          ))}
        </div>
      </div>

      {/* 2. TOP NAV */}
      <div className="mt-12 mb-6 flex justify-between items-center px-1">
        <div className="flex items-center gap-3">
           <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
              <MapPin size={18} className="text-blue-500 animate-pulse" />
           </div>
           <div>
             <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] leading-none mb-1">G-Matrix Local</p>
             <h3 className="text-sm font-black uppercase tracking-tight italic">Makati Central</h3>
           </div>
        </div>
        <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
            <ShieldCheck size={18} className="text-blue-500" />
        </div>
      </div>

      {/* 3. THE BIG 4 MATRIX */}
      <div className="space-y-4 mb-8">
        <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] px-2 mb-4 italic">Nearby Intelligence</h4>
        {transitData.map((train) => (
          <div key={train.id} className="group relative">
            <div className="relative p-5 rounded-[2.2rem] border border-white/5 bg-gradient-to-br from-white/[0.04] to-transparent flex items-center justify-between shadow-2xl overflow-hidden active:scale-[0.97] transition-all">
              <div className="flex items-center gap-5">
                <div className={`h-14 w-14 ${train.bg} rounded-2xl flex flex-col items-center justify-center border border-white/5 shadow-inner`}>
                  {train.isBus ? <Bus size={20} className={train.color} /> : <Train size={20} className={train.color} />}
                  <span className={`text-[8px] font-black mt-1 ${train.color} text-center leading-tight tracking-tighter`}>{train.id}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[8px] font-black px-2 py-0.5 rounded-full border ${train.color} border-current opacity-80 uppercase tracking-tighter`}>{train.status}</span>
                    <span className="text-[9px] font-black text-white/20 uppercase flex items-center gap-1"><Clock size={10} /> {train.next}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-[1000] uppercase tracking-tighter italic">
                      {directions[train.id] === 'NB' ? 'Northbound' : directions[train.id] === 'SB' ? 'Southbound' : directions[train.id] === 'EB' ? 'Eastbound' : 'Westbound'}
                    </h3>
                    <button onClick={() => setDirections(p => ({...p, [train.id]: directions[train.id] === train.d1 ? train.d2 : train.d1}))} className="px-2 py-0.5 bg-blue-500/10 rounded-md text-[8px] font-black text-blue-400 uppercase border border-blue-500/20 hover:bg-blue-500/20 transition-colors">Switch</button>
                  </div>
                  <div className="flex items-center gap-3 text-[9px] text-white/40 font-bold uppercase mt-1">
                    <span className="flex items-center gap-1"><Navigation2 size={10} /> {train.distance}</span>
                    <span className="flex items-center gap-1"><Footprints size={12} /> {train.time}</span>
                    <span className="ml-2 px-1 bg-white/5 rounded text-white/20 tracking-tighter">{train.schedule}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 4. GO FAST SEARCH (Floating Above Nav) */}
      <div className="fixed bottom-32 left-6 right-6 z-[80]">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2.2rem] blur-xl opacity-20" />
          <div className="relative flex items-center bg-black/80 backdrop-blur-3xl border border-white/10 rounded-[2.2rem] p-5 gap-4 shadow-2xl">
            <Search size={22} className="text-white/40" />
            <input placeholder="ENTER DESTINATION TO GO FAST" className="bg-transparent border-none outline-none text-[12px] font-black uppercase placeholder:text-white/20 w-full tracking-widest" />
            <div className="flex items-center gap-2">
                <div className="bg-white/5 p-3 rounded-2xl border border-white/10 active:bg-white/10 transition-colors cursor-pointer"><Bike size={20} className="text-white/60" /></div>
                <div className="bg-blue-600 p-3 rounded-2xl shadow-lg active:scale-90 transition-transform cursor-pointer"><Zap size={20} className="text-white fill-white" /></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-100%); } }
      `}</style>
    </div>
  );
}
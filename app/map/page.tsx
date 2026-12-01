"use client";
import React, { useState, useEffect } from 'react';
import BottomNav from '../components/bottomnav';

export default function MapPage() {
  // We'll use a coordinate system of 0-800 for a detailed "NCR Grid"
  return (
    <div className="h-screen w-full bg-[#020617] relative overflow-hidden font-sans">
      
      {/* 1. TACTICAL GRID BACKGROUND */}
      <div className="absolute inset-0 opacity-20" 
           style={{ backgroundImage: 'linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* 2. THE MAP CANVAS */}
      <div className="relative w-full h-full flex items-center justify-center p-8">
        <svg viewBox="0 0 800 800" className="w-full h-full max-w-2xl drop-shadow-[0_0_30px_rgba(59,130,246,0.2)]">
          
          {/* DEFINITIONS FOR GLOWS */}
          <defs>
            <filter id="blue-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* MRT-3 (Blue Line) - Follows the EDSA curve */}
          <path id="mrt3" d="M 600,100 L 500,250 L 520,450 L 450,650 L 300,750" 
                fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" filter="url(#blue-glow)" />
          
          {/* LRT-1 (Green Line) - The North-South line */}
          <path id="lrt1" d="M 250,50 L 250,400 L 300,750" 
                fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" opacity="0.8" />

          {/* LRT-2 (Purple Line) - The East-West line */}
          <path id="lrt2" d="M 100,250 L 500,250 L 750,250" 
                fill="none" stroke="#a855f7" strokeWidth="4" strokeLinecap="round" opacity="0.8" />

          {/* EDSA BUS CAROUSEL (Red Dashed) */}
          <path d="M 610,90 L 510,240 L 530,440 L 460,640 L 310,740" 
                fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="10,8" opacity="0.6" />

          {/* ANIMATED TRAIN (The "Pip") */}
          <circle r="6" fill="#fff" className="shadow-2xl">
            <animateMotion dur="15s" repeatCount="indefinite">
              <mpath href="#mrt3" />
            </animateMotion>
          </circle>

          {/* STATION NODES (Interchanges) */}
          <g className="cursor-pointer">
            <circle cx="500" cy="250" r="8" fill="#0f172a" stroke="#fff" strokeWidth="2" />
            <text x="515" y="255" fill="#fff" fontSize="12" fontWeight="bold" className="uppercase tracking-tighter">CUBAO HUB</text>
          </g>
        </svg>
      </div>

      {/* 3. FLOATING HUD UI */}
      <div className="absolute top-12 left-8 right-8 flex justify-between items-start pointer-events-none">
        <div className="bg-black/40 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
          <h1 className="text-xs font-black text-white tracking-[0.3em] uppercase mb-1">NCR Regional Grid</h1>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
            <p className="text-[9px] font-bold text-blue-400/80 uppercase tracking-widest">System Offline / Local Mode</p>
          </div>
        </div>
        
        <div className="bg-blue-600/20 border border-blue-500/30 p-3 rounded-2xl backdrop-blur-md">
          <p className="text-[10px] font-black text-blue-400">14.599° N, 120.984° E</p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
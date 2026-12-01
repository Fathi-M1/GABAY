"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Mail, ChevronLeft, ShieldCheck } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#020617] flex flex-col items-center justify-between p-10 text-white overflow-hidden font-sans">
      
      {/* 1. BRANDING LAYER: Deep Background Text */}
      <div className="absolute inset-0 flex items-center justify-center -z-20 pointer-events-none opacity-[0.02]">
        <h1 className="text-[180px] font-black uppercase tracking-tighter select-none">
          Gabay
        </h1>
      </div>

      {/* 2. DYNAMIC BACKGROUND GLOWS */}
      <div className="absolute top-1/4 h-96 w-96 bg-blue-600/10 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-10 left-10 h-64 w-64 bg-cyan-500/10 blur-[100px] rounded-full -z-10" />

      {/* Spacer */}
      <div className="flex-1" />

      <div className={`w-full max-w-[400px] space-y-12 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        
        {/* 3. HEADER SECTION: Recovery Icon & Glowing Text */}
        <div className="text-center space-y-6">
          <div className="relative inline-flex items-center justify-center h-32 w-32 mb-2 group">
            {/* Ambient glows behind the icon */}
            <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full" />
            <div className="inline-flex items-center justify-center h-24 w-24 bg-[#0a101f] border border-blue-500/20 rounded-[2rem] shadow-2xl relative z-10">
              <ShieldCheck className="w-12 h-12 text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
            </div>
          </div>
          
          <div className="space-y-1">
            <h2 className="text-3xl font-black uppercase tracking-tighter">
              Reset <span className="text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]">Access</span>
            </h2>
            <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.3em]">
              Enter Registered Recovery Email
            </p>
          </div>
        </div>

        {/* 4. EMAIL FIELD */}
        <div className="space-y-4">
          <div className="group relative">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-400 transition-colors">
              <Mail size={16} />
            </div>
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS" 
              className="w-full bg-[#0a101f] border border-white/5 rounded-2xl py-6 pl-16 pr-6 text-[11px] font-bold tracking-[0.2em] focus:outline-none focus:border-blue-500/40 transition-all placeholder:text-white/10 uppercase shadow-inner"
            />
          </div>

          {/* BACK TO LOGIN LINK */}
          <div className="flex justify-start pl-2">
            <Link href="/login" className="flex items-center gap-2 text-[9px] font-black text-blue-500 underline underline-offset-4 uppercase tracking-widest hover:text-cyan-400 transition-all cursor-pointer decoration-blue-500/50">
              <ChevronLeft size={12} strokeWidth={3} />
              Return to Authentication
            </Link>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* 5. CONSISTENT BRIDGE BUTTON (The "Send Code" action) */}
      <div className={`w-full max-w-[340px] mb-8 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <button 
          onClick={() => setEmailSent(true)}
          className="group relative block w-full outline-none"
        >
          {/* Ambient Outer Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-40 transition duration-500" />
          
          {/* Inner Button Structure */}
          <div className="relative flex items-center justify-center h-20 bg-white/5 backdrop-blur-3xl rounded-[2.2rem] border border-white/10 overflow-hidden shadow-2xl transition-all duration-500 group-hover:border-white/20">
            {/* Blue Hover Fill */}
            <div className={`absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 transition-opacity duration-500 ${emailSent ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
            
            <div className="relative flex items-center gap-4">
              <span className="text-[12px] font-black uppercase tracking-[0.2em] text-white">
                {emailSent ? "Code Transmitted" : "Send Recovery Code"}
              </span>
              <div className={`h-1.5 w-1.5 bg-blue-400 rounded-full transition-all duration-500 shadow-[0_0_8px_white] ${emailSent ? 'scale-[2.5] bg-white' : 'group-hover:bg-white group-hover:scale-[2.5]'}`} />
            </div>
          </div>
        </button>
      </div>

    </div>
  );
}
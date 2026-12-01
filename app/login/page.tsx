"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { User, Lock } from 'lucide-react';

export default function LoginPage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#020617] flex flex-col items-center justify-between p-10 text-white overflow-hidden font-sans">
      
      {/* 1. BRANDING LAYER: Deep Background Text */}
      <div className="absolute inset-0 flex items-center justify-center -z-20 pointer-events-none opacity-[0.02]">
        <h1 className="text-[200px] font-black uppercase tracking-tighter select-none">
          Gabay
        </h1>
      </div>

      {/* 2. DYNAMIC BACKGROUND GLOWS */}
      <div className="absolute top-1/4 h-96 w-96 bg-blue-600/10 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-10 right-10 h-64 w-64 bg-cyan-500/10 blur-[100px] rounded-full -z-10" />

      {/* Spacer pushes content to center */}
      <div className="flex-1" />

      <div className={`w-full max-w-[400px] space-y-12 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        
        {/* 3. HEADER SECTION: Large Inverted Logo & Glowing Text */}
        <div className="text-center space-y-6">
          <div className="relative inline-flex items-center justify-center h-40 w-40 mb-2 group">
            {/* Multi-layered glow for the "Nuclear" effect */}
            <div className="absolute inset-0 bg-blue-600/30 blur-[40px] rounded-full animate-pulse" />
            <div className="absolute inset-0 bg-cyan-400/20 blur-[60px] rounded-full scale-125" />
            
            <Image 
              src="/gabay png.png" 
              alt="GABAY Logo" 
              width={180} 
              height={180}
              priority
              className="relative z-10 animate-float"
              style={{ 
                // invert(1) makes the G white and waves black
                filter: 'invert(1) brightness(2) contrast(1.1) drop-shadow(0 0 25px rgba(59, 130, 246, 1))' 
              }}
            />
          </div>
          
          <div className="space-y-1">
            <h2 className="text-3xl font-black uppercase tracking-tighter">
              Welcome <span className="text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]">Back</span>
            </h2>
            <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.3em]">
              Identity Verification Required
            </p>
          </div>
        </div>

        {/* 4. FORM FIELDS */}
        <div className="space-y-4">
          {/* Username */}
          <div className="group relative">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-400 transition-colors">
              <User size={16} />
            </div>
            <input 
              type="text" 
              placeholder="USERNAME" 
              className="w-full bg-[#0a101f] border border-white/5 rounded-2xl py-6 pl-16 pr-6 text-[11px] font-bold tracking-[0.2em] focus:outline-none focus:border-blue-500/40 transition-all placeholder:text-white/10 uppercase shadow-inner"
            />
          </div>

          {/* Password Group */}
          <div className="space-y-1.5">
            <div className="group relative">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-400 transition-colors">
                <Lock size={16} />
              </div>
              <input 
                type="password" 
                placeholder="PASSWORD" 
                className="w-full bg-[#0a101f] border border-white/5 rounded-2xl py-6 pl-16 pr-6 text-[11px] font-bold tracking-[0.2em] focus:outline-none focus:border-blue-500/40 transition-all placeholder:text-white/10 uppercase shadow-inner"
              />
            </div>
            
            {/* FORGOT PASSWORD - Blue & Underlined on the Right */}
            <div className="flex justify-end pr-4">
              <Link href="/forgot-password">
                <button className="text-[9px] font-black text-blue-500 underline underline-offset-4 uppercase tracking-widest hover:text-cyan-400 transition-all cursor-pointer decoration-blue-500/50">
                  Forgot Credentials?
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer pushes button to bottom */}
      <div className="flex-1" />

      {/* 5. ACTION AREA: Login Button & Register Link */}
      <div className="w-full max-w-[340px] flex flex-col items-center space-y-8">
        
        {/* Bridge Button (Matches Splash) */}
        <div className={`w-full transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link href="/dashboard" className="group relative block w-full">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-40 transition duration-500" />
            <div className="relative flex items-center justify-center h-20 bg-white/5 backdrop-blur-3xl rounded-[2.2rem] border border-white/10 overflow-hidden shadow-2xl transition-all duration-500 group-hover:border-white/20">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-center gap-4">
                <span className="text-[12px] font-black uppercase tracking-[0.2em] text-white">
                  Enter System
                </span>
                <div className="h-1.5 w-1.5 bg-blue-400 rounded-full group-hover:bg-white group-hover:scale-[2.5] transition-all duration-500 shadow-[0_0_8px_white]" />
              </div>
            </div>
          </Link>
        </div>

        {/* REGISTRATION LINK */}
        <div className={`transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">
            Don't have an account? {' '}
            <Link href="/signup" className="text-blue-500 underline underline-offset-4 hover:text-cyan-400 transition-colors cursor-pointer ml-1 decoration-blue-500/50">
              Register Now
            </Link>
          </p>
        </div>
      </div>

      {/* Custom Floating Animation */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-12px) scale(1.03); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
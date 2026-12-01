"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { User, Mail, Lock, Phone, Fingerprint } from 'lucide-react';

export default function RegisterPage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#020617] flex flex-col items-center justify-between p-8 text-white overflow-hidden font-sans">
      
      {/* 1. BRANDING LAYER */}
      <div className="absolute inset-0 flex items-center justify-center -z-20 pointer-events-none opacity-[0.02]">
        <h1 className="text-[180px] font-black uppercase tracking-tighter select-none">
          Gabay
        </h1>
      </div>

      {/* 2. DYNAMIC BACKGROUND GLOWS */}
      <div className="absolute top-1/4 h-96 w-96 bg-blue-600/10 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-10 left-10 h-64 w-64 bg-cyan-500/10 blur-[100px] rounded-full -z-10" />

      {/* Spacer */}
      <div className="flex-1 min-h-[40px]" />

      <div className={`w-full max-w-[400px] space-y-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        
        {/* 3. HEADER SECTION */}
        <div className="text-center space-y-4">
          <div className="relative inline-flex items-center justify-center h-24 w-24 mb-2 group">
            <div className="absolute inset-0 bg-blue-600/30 blur-[30px] rounded-full animate-pulse" />
            <Image 
              src="/gabay pngwhite.png" 
              alt="GABAY Logo" 
              width={100} 
              height={100}
              priority
              className="relative z-10 animate-float"
              style={{ filter: 'brightness(2) drop-shadow(0 0 15px rgba(59, 130, 246, 1))' }}
            />
          </div>
          
          <div className="space-y-1">
            <h2 className="text-2xl font-black uppercase tracking-tighter">
              Create<span className="text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]">account</span>
            </h2>
            <p className="text-white/20 text-[9px] font-bold uppercase tracking-[0.3em]">
              Initialize User Profile
            </p>
          </div>
        </div>

        {/* 4. THE 5 TEXT BOXES (Input Fields) */}
        <div className="space-y-3">
          {/* Full Name */}
          <div className="group relative">
            <User className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-400 transition-colors" size={14} />
            <input type="text" placeholder="FULL NAME" className="w-full bg-[#0a101f] border border-white/5 rounded-2xl py-5 pl-14 pr-6 text-[10px] font-bold tracking-[0.2em] focus:outline-none focus:border-blue-500/40 transition-all placeholder:text-white/10 uppercase shadow-inner" />
          </div>

          {/* Email Address */}
          <div className="group relative">
            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-400 transition-colors" size={14} />
            <input type="email" placeholder="EMAIL ADDRESS" className="w-full bg-[#0a101f] border border-white/5 rounded-2xl py-5 pl-14 pr-6 text-[10px] font-bold tracking-[0.2em] focus:outline-none focus:border-blue-500/40 transition-all placeholder:text-white/10 uppercase shadow-inner" />
          </div>

          {/* Phone Number */}
          <div className="group relative">
            <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-400 transition-colors" size={14} />
            <input type="tel" placeholder="MOBILE NUMBER" className="w-full bg-[#0a101f] border border-white/5 rounded-2xl py-5 pl-14 pr-6 text-[10px] font-bold tracking-[0.2em] focus:outline-none focus:border-blue-500/40 transition-all placeholder:text-white/10 uppercase shadow-inner" />
          </div>

          {/* Password */}
          <div className="group relative">
            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-400 transition-colors" size={14} />
            <input type="password" placeholder="CREATE PASSWORD" className="w-full bg-[#0a101f] border border-white/5 rounded-2xl py-5 pl-14 pr-6 text-[10px] font-bold tracking-[0.2em] focus:outline-none focus:border-blue-500/40 transition-all placeholder:text-white/10 uppercase shadow-inner" />
          </div>

          {/* Confirm Password */}
          <div className="group relative">
            <Fingerprint className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-400 transition-colors" size={14} />
            <input type="password" placeholder="CONFIRM PASSWORD" className="w-full bg-[#0a101f] border border-white/5 rounded-2xl py-5 pl-14 pr-6 text-[10px] font-bold tracking-[0.2em] focus:outline-none focus:border-blue-500/40 transition-all placeholder:text-white/10 uppercase shadow-inner" />
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1 min-h-[40px]" />

      {/* 5. ACTION AREA: Create Account Button & Login Link */}
      <div className="w-full max-w-[340px] flex flex-col items-center space-y-6">
        
        {/* Consistency Button (Matches Splash/Login) */}
        <div className={`w-full transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link href="/login" className="group relative block w-full">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-40 transition duration-500" />
            <div className="relative flex items-center justify-center h-20 bg-white/5 backdrop-blur-3xl rounded-[2.2rem] border border-white/10 overflow-hidden shadow-2xl transition-all duration-500 group-hover:border-white/20">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-center gap-4">
                <span className="text-[12px] font-black uppercase tracking-[0.2em] text-white">
                  Create Account
                </span>
                <div className="h-1.5 w-1.5 bg-blue-400 rounded-full group-hover:bg-white group-hover:scale-[2.5] transition-all duration-500 shadow-[0_0_8px_white]" />
              </div>
            </div>
          </Link>
        </div>

        {/* RETURN TO LOGIN */}
        <div className={`mb-6 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em]">
            Already verified? {' '}
            <Link href="/login" className="text-blue-500 underline underline-offset-4 hover:text-cyan-400 transition-colors cursor-pointer ml-1 decoration-blue-500/50">
              Back to Login
            </Link>
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-8px) scale(1.02); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
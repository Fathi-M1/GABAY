"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function SplashPage() {
  const [fill, setFill] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFill((prev) => (prev < 100 ? prev + 0.5 : 100));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-10 text-white font-sans overflow-hidden">
      
      {/* 1. THE LOGO ASSEMBLY */}
      <div className="relative flex flex-col items-center mb-40">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 bg-blue-500/10 blur-[120px] rounded-full animate-pulse" />

        {/* THE CORE CONTAINER */}
        <div className="relative h-40 w-40 bg-[#0a101f] rounded-[3.5rem] overflow-hidden border border-white/5 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.9)] flex items-center justify-center">
          
          {/* THE PROGRESS FLUID */}
          <div 
            className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-blue-700 via-blue-500 to-cyan-400 transition-all duration-100 ease-linear"
            style={{ height: `${fill}%` }}
          >
            {/* WAVE TOP SURFACE */}
            {fill > 0 && fill < 100 && (
              <div className="absolute top-0 left-[-50%] w-[200%] h-12 -translate-y-1/2">
                <div className="w-full h-full opacity-50 bg-cyan-300 blur-md animate-surface-wave" />
                <div className="absolute top-0 left-0 w-full h-full bg-cyan-400/30 animate-surface-wave-reverse" 
                     style={{ borderRadius: '40% 60% 50% 50%' }} />
              </div>
            )}
          </div>

          {/* THE LOGO - PERFECTLY CENTERED */}
          <div className="relative z-10 w-32 h-32 flex items-center justify-center"> 
            <div className={`relative transition-all duration-1000 ${fill > 50 ? 'scale-110' : 'scale-100'}`}>
              <Image 
                src="/gabay png.png" 
                alt="GABAY Logo" 
                width={128} 
                height={128}
                className={`transition-all duration-1000 object-contain
                  ${fill > 30 ? 'invert brightness-200' : 'invert opacity-20'}
                `}
                style={{ 
                  filter: fill === 100 
                    ? 'drop-shadow(0 0 15px rgba(59, 130, 246, 0.8))' 
                    : 'none'
                }}
              />
            </div>
          </div>
          
          {/* Surface Reflection */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none z-20" />
        </div>

        {/* BRANDING TEXT */}
        <div className="text-center mt-12 space-y-2">
          <h1 className={`text-4xl font-black uppercase tracking-tighter transition-all duration-1000 ${fill === 100 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            GABAY<span className="text-blue-500">.</span>
          </h1>
          <p className={`text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 transition-all duration-1000 delay-300 ${fill === 100 ? 'opacity-100' : 'opacity-0'}`}>
            Navigate the Pulse
          </p>
        </div>
      </div>

      {/* 2. AUTHENTICATION BRIDGE */}
      <div className={`absolute bottom-16 w-full max-w-[340px] transition-all duration-1000 ${fill === 100 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Link href="/dashboard" className="group relative block w-full">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-40 transition duration-500" />
          
          <div className="relative flex items-center justify-center h-20 bg-white/5 backdrop-blur-3xl rounded-[2.2rem] border border-white/10 overflow-hidden shadow-2xl transition-all duration-500 group-hover:border-white/20">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative flex items-center gap-4">
              <span className="text-[12px] font-black uppercase tracking-[0.2em] text-white">
                Get started
              </span>
              <div className="h-1.5 w-1.5 bg-blue-400 rounded-full group-hover:bg-white group-hover:scale-[2.5] transition-all duration-500" />
            </div>
          </div>
        </Link>
      </div>

      <style jsx global>{`
        @keyframes surface-wave {
          0% { transform: translateX(0) scaleY(1); }
          50% { transform: translateX(20%) scaleY(1.2); }
          100% { transform: translateX(0) scaleY(1); }
        }
        @keyframes surface-wave-reverse {
          0% { transform: translateX(0) rotate(0deg); }
          50% { transform: translateX(-15%) rotate(2deg); }
          100% { transform: translateX(0) rotate(0deg); }
        }
        .animate-surface-wave { animation: surface-wave 3s ease-in-out infinite; }
        .animate-surface-wave-reverse { animation: surface-wave-reverse 2.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
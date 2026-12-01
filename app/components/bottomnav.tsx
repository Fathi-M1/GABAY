"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, User } from 'lucide-react';

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { icon: LayoutDashboard, label: 'HOME', path: '/dashboard' },
    { label: 'GABAY', path: '/ai-agent', isCenter: true },
    { icon: User, label: 'PROFILE', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-8 left-0 right-0 px-4 z-50 flex justify-center">
      <div className="flex items-center justify-around w-full max-w-[320px] bg-[#0a101f]/90 backdrop-blur-3xl border border-white/10 p-2 pb-3 rounded-[2.5rem] shadow-2xl relative">
        
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;

          if (item.isCenter) {
            return (
              <Link key={item.path} href={item.path} className="relative -mt-10 group flex flex-col items-center">
                {/* Outer Portal Glow */}
                <div className="absolute -inset-4 bg-blue-500 blur-2xl opacity-20 group-hover:opacity-60 transition-opacity" />
                
                <div className="relative h-20 w-20 bg-[#020617] border-2 border-blue-500/40 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.4)] transform group-hover:scale-105 transition-all duration-500 overflow-hidden">
                  <img src="/gabay pngwhite.png" alt="G" className="w-12 h-12 object-contain brightness-200" />
                  <div className="absolute inset-0 border-2 border-blue-400/20 rounded-full animate-ping opacity-10" />
                </div>

                {/* Center Label */}
                <span className="text-[7px] font-black mt-2 tracking-[0.2em] text-blue-400">
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link key={item.path} href={item.path} className="flex flex-col items-center justify-center px-6 pt-4 group">
              <div className={`transition-all duration-300 ${isActive ? 'text-blue-400' : 'text-white/20 group-hover:text-white/50'}`}>
                {Icon && <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />}
              </div>
              
              <span className={`text-[7px] font-black mt-2 tracking-widest ${
                isActive ? 'text-blue-400' : 'text-white/40'
              }`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
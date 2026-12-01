"use client";
import React, { useState } from 'react';
import { CreditCard, History, Wallet as WalletIcon, Plus, Smartphone, ChevronRight } from 'lucide-react';
import BottomNav from '../components/bottomnav';

export default function WalletPage() {
  const [balance, setBalance] = useState(482.50);
  const [showTopUp, setShowTopUp] = useState(false);

  const transactions = [
    { id: 1, location: 'Ayala Station', line: 'MRT3', cost: -13.00, time: '08:42 AM', date: 'Today' },
    { id: 2, location: 'Cubao Hub', line: 'LRT2', cost: -20.00, time: 'Yesterday', date: '04:15 PM' },
    { id: 3, location: 'GCash Reload', line: 'TOPUP', cost: 500.00, time: '02 Mar', date: '11:20 AM', isReload: true },
    { id: 4, location: 'Taft Ave', line: 'LRT1', cost: -15.00, time: '01 Mar', date: '06:30 PM' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] p-6 text-white font-sans overflow-x-hidden pb-40">
      
      {/* 1. HEADER */}
      <div className="flex justify-between items-center mb-8 pt-4">
        <div className="animate-in slide-in-from-left duration-500">
          <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-1">Transit Credits</p>
          <h1 className="text-2xl font-black uppercase italic tracking-tighter">Digital Wallet</h1>
        </div>
        <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
          <WalletIcon size={20} className="text-blue-400" />
        </div>
      </div>

      {/* 2. THE FLOATING BEEP CARD */}
      <div className="relative group mb-10 animate-in fade-in zoom-in duration-700">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-[2.5rem] blur-2xl opacity-20 transition-opacity" />
        <div className="relative h-56 w-full rounded-[2.5rem] bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/20 p-8 flex flex-col justify-between overflow-hidden backdrop-blur-3xl shadow-2xl">
          
          {/* Subtle G Overlay (Low Opacity) */}
          <div className="absolute -top-10 -right-10 opacity-[0.03] select-none pointer-events-none">
            <span className="text-[250px] font-black italic leading-none">G</span>
          </div>

          <div className="flex justify-between items-start">
            <div className="z-10">
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">Active Balance</p>
              <h2 className="text-4xl font-black tracking-tighter ">₱{balance.toFixed(2)}</h2>
            </div>
            <div className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full z-10">
              <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Linked</span>
            </div>
          </div>

          <div className="flex justify-between items-end z-10">
            <div>
              <p className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-1">Card Serial</p>
              <p className="text-sm font-mono tracking-widest text-white/80">1204 • 8829 • 0091</p>
            </div>
            <div className="flex items-center gap-1 opacity-40">
                <div className="w-6 h-6 rounded-full bg-blue-500" />
                <div className="w-6 h-6 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      </div>

      {/* 3. QUICK ACTIONS */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <button 
          onClick={() => setShowTopUp(true)}
          className="flex flex-col items-center justify-center p-6 bg-blue-600 rounded-[2rem] shadow-lg active:scale-95 transition-all"
        >
          <Plus size={24} className="mb-2" />
          <span className="text-[10px] font-black uppercase tracking-widest">Reload</span>
        </button>
        <button className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-[2rem] active:scale-95 transition-all">
          <History size={24} className="mb-2 text-blue-400" />
          <span className="text-[10px] font-black uppercase tracking-widest">History</span>
        </button>
      </div>

      {/* 4. TRANSACTION LEDGER */}
      <div className="space-y-4">
        <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] px-2 ">Transactions</h4>

        {transactions.map((tx) => (
          <div key={tx.id} className="p-5 rounded-[2rem] border border-white/5 bg-white/[0.02] flex items-center justify-between group active:bg-white/[0.05] transition-colors">
            <div className="flex items-center gap-4">
              <div className={`h-12 w-12 rounded-2xl flex items-center justify-center border border-white/5 ${tx.isReload ? 'bg-emerald-500/10' : 'bg-blue-500/10'}`}>
                {tx.isReload ? <Smartphone size={18} className="text-emerald-400" /> : <CreditCard size={18} className="text-blue-400" />}
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-tight">{tx.location}</h3>
                <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest leading-none mt-1">{tx.line} • {tx.time}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm font-black ${tx.cost > 0 ? 'text-emerald-400' : 'text-white'}`}>
                {tx.cost > 0 ? '+' : ''}{tx.cost.toFixed(2)}
              </p>
              <p className="text-[8px] font-bold text-white/20 uppercase">{tx.date}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 5. GCASH RELOAD MODAL */}
      {showTopUp && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-10">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowTopUp(false)} />
          <div className="relative w-full max-w-md bg-[#020617] border border-blue-500/30 rounded-[3rem] p-8 shadow-2xl animate-in slide-in-from-bottom-20 duration-500">
            <div className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mb-8" />
            
            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-12 rounded-2xl bg-[#007DFE] flex items-center justify-center relative overflow-hidden">
                <span className="font-black italic text-white text-xl z-10">G</span>
                <div className="absolute inset-0 bg-white/10" />
              </div>
              <div>
                <h3 className="text-lg font-black uppercase tracking-tighter italic">GCash Bridge</h3>
                <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest leading-none">System Authorization Required</p>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              {[100, 200, 500].map((amount) => (
                <button 
                  key={amount}
                  onClick={() => {
                    setBalance(prev => prev + amount);
                    setShowTopUp(false);
                  }}
                  className="w-full p-6 rounded-3xl bg-white/5 border border-white/5 flex justify-between items-center hover:bg-blue-600/20 hover:border-blue-500/30 transition-all group"
                >
                  <span className="text-sm font-black tracking-[0.1em] text-white/60 group-hover:text-white uppercase italic">Reload ₱{amount}</span>
                  <ChevronRight size={18} className="text-white/20 group-hover:text-blue-400" />
                </button>
              ))}
            </div>

            <button onClick={() => setShowTopUp(false)} className="w-full py-2 text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Abort</button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
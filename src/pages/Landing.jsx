import React from 'react';
import { Link } from 'react-router-dom';
import { Palette, Zap, ArrowRight, Layers, Box, Scroll, MonitorDown, Square, Leaf } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-indigo-500 selection:text-white font-sans overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-rose-600/10 blur-[100px] rounded-full mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 flex flex-col min-h-screen justify-center">
        
        {/* Header Section */}
        <div className="text-center mb-24 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-4">
            <Layers size={14} className="text-indigo-400" />
            <span className="text-xs font-medium tracking-widest uppercase text-white/70">UI Protocol v3.0</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
            Visionary <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400">Design</span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed">
            Select an interactive prototype below to experience 6 highly distinct design architectures for the future digital campus.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative">
          
          {/* Design 1 Card */}
          <Link to="/design1" className="group relative bg-[#0A0A0A] rounded-3xl p-8 border border-white/10 hover:border-indigo-500/50 transition-all duration-500 overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                <Palette className="text-indigo-400" size={24} />
              </div>
              <div className="space-y-3 mb-8 flex-1">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-indigo-400">Concept I</span>
                <h2 className="text-2xl font-serif text-white group-hover:text-indigo-50 transition-colors">Classic Prestige</h2>
                <p className="text-white/50 text-sm font-light leading-relaxed">Authoritative serif typography, deep navy hues. Designed to convey heritage, trust, and enduring excellence.</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                <span className="text-xs font-medium text-white/70 group-hover:text-white transition-colors">Initialize</span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  <ArrowRight size={14} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </Link>

          {/* Design 2 Card */}
          <Link to="/design2" className="group relative bg-[#0A0A0A] rounded-3xl p-8 border border-white/10 hover:border-emerald-500/50 transition-all duration-500 overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                <Zap className="text-emerald-400" size={24} />
              </div>
              <div className="space-y-3 mb-8 flex-1">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-emerald-400">Concept II</span>
                <h2 className="text-2xl font-bold tracking-tight text-white group-hover:text-emerald-50 transition-colors">Modern Brutalist</h2>
                <p className="text-white/50 text-sm font-light leading-relaxed">High-contrast UI patterns, aggressive typography, vivid accents. Engineered for absolute modernity and disruption.</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                <span className="text-xs font-medium text-white/70 group-hover:text-white transition-colors">Initialize</span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <ArrowRight size={14} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </Link>

          {/* Design 3 Card */}
          <Link to="/design3" className="group relative bg-[#0A0A0A] rounded-3xl p-8 border border-white/10 hover:border-rose-500/50 transition-all duration-500 overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                <Scroll className="text-rose-400" size={24} />
              </div>
              <div className="space-y-3 mb-8 flex-1">
                 <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-rose-400">Concept III</span>
                <h2 className="text-2xl font-serif italic text-white group-hover:text-rose-50 transition-colors">Neo-Retro</h2>
                <p className="text-white/50 text-sm font-light leading-relaxed">Warm parchment tones combined with rigid classical structures. Emulating romantic academic literature.</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                <span className="text-xs font-medium text-white/70 group-hover:text-white transition-colors">Initialize</span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-colors">
                  <ArrowRight size={14} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </Link>

          {/* Design 4 Card */}
          <Link to="/design4" className="group relative bg-[#0A0A0A] rounded-3xl p-8 border border-white/10 hover:border-cyan-400/50 transition-all duration-500 overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                <MonitorDown className="text-cyan-400" size={24} />
              </div>
              <div className="space-y-3 mb-8 flex-1">
                 <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-cyan-400">Concept IV</span>
                <h2 className="text-2xl font-mono text-white group-hover:text-cyan-50 transition-colors">Cyber Tech</h2>
                <p className="text-white/50 text-sm font-light leading-relaxed">Systematic, grid-based aesthetic pulling from cybernetic user interfaces and terminal aesthetics.</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                <span className="text-xs font-medium text-white/70 group-hover:text-white transition-colors">Initialize</span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-black transition-colors">
                  <ArrowRight size={14} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </Link>

          {/* Design 5 Card */}
          <Link to="/design5" className="group relative bg-[#0A0A0A] rounded-3xl p-8 border border-white/10 hover:border-[#ff2a00]/50 transition-all duration-500 overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-br from-[#ff2a00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-[#ff2a00]/10 border border-[#ff2a00]/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                <Square className="text-[#ff2a00]" size={24} />
              </div>
              <div className="space-y-3 mb-8 flex-1">
                 <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#ff2a00]">Concept V</span>
                <h2 className="text-2xl font-black text-white group-hover:text-white transition-colors tracking-tighter">Swiss Minimalist</h2>
                <p className="text-white/50 text-sm font-light leading-relaxed">Vast white space, massive typography, strict alignment. Embracing functionality over decorative form.</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                <span className="text-xs font-medium text-white/70 group-hover:text-white transition-colors">Initialize</span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#ff2a00] group-hover:text-white transition-colors">
                  <ArrowRight size={14} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </Link>

          {/* Design 6 Card */}
          <Link to="/design6" className="group relative bg-[#0A0A0A] rounded-3xl p-8 border border-white/10 hover:border-green-500/50 transition-all duration-500 overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                <Leaf className="text-green-400" size={24} />
              </div>
              <div className="space-y-3 mb-8 flex-1">
                 <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-green-400">Concept VI</span>
                <h2 className="text-2xl font-bold text-white group-hover:text-green-50 transition-colors">Eco Organic</h2>
                <p className="text-white/50 text-sm font-light leading-relaxed">Rounded borders, soft earthy palettes, and nature-inspired typography for a sustainable, welcoming campus.</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                <span className="text-xs font-medium text-white/70 group-hover:text-white transition-colors">Initialize</span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-colors">
                  <ArrowRight size={14} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </Link>

          {/* Design 7 Card */}
          <Link to="/design7" className="group relative bg-[#0A0A0A] rounded-3xl p-8 border border-white/10 hover:border-green-500/50 transition-all duration-500 overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                <Leaf className="text-green-400" size={24} />
              </div>
              <div className="space-y-3 mb-8 flex-1">
                 <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-green-400">Concept VII</span>
                <h2 className="text-2xl font-bold text-white group-hover:text-green-50 transition-colors">EL'E-S-R</h2>
                <p className="text-white/50 text-sm font-light leading-relaxed">L'Enseignement Supérieur Redéfini, welcoming campus.</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                <span className="text-xs font-medium text-white/70 group-hover:text-white transition-colors">Initialize</span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-colors">
                  <ArrowRight size={14} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </Link>

        </div>
        
        {/* Footer/Navigation hint */}
        <div className="mt-16 text-center">
           <div className="inline-flex items-center gap-3 text-white/30 text-sm">
             <Box size={16} />
             <span>System running • v3.0.0</span>
           </div>
        </div>
      </div>
    </div>
  );
}
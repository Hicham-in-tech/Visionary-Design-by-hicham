import React from 'react';
import { Cpu, Terminal, ShieldAlert, Code2, ArrowRight } from 'lucide-react';

export default function Design4() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#00ffcc] font-mono selection:bg-[#ff003c] selection:text-white border-x-[1px] border-[#00ffcc]/20 relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,204,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,204,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <nav className="border-b border-[#00ffcc]/20 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Cpu className="text-[#ff003c]" />
            <span className="text-2xl font-bold tracking-widest">NEXUS<span className="text-white/50 pl-2">INSTITUTE</span></span>
          </div>
          <div className="hidden md:flex gap-8 text-xs tracking-[0.2em] relative">
            <a href="#" className="hover:text-white hover:shadow-[0_0_10px_#00ffcc] transition-all">SYSTEMS</a>
            <a href="#" className="hover:text-white hover:shadow-[0_0_10px_#00ffcc] transition-all">COURSES</a>
            <a href="#" className="hover:text-white hover:shadow-[0_0_10px_#00ffcc] transition-all">NETWORK</a>
          </div>
          <button className="px-4 py-2 bg-[#ff003c]/10 text-[#ff003c] border border-[#ff003c] text-xs tracking-widest hover:bg-[#ff003c] hover:text-white transition-all">
            LOGIN_
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block border border-[#00ffcc] px-3 py-1 text-xs tracking-widest bg-[#00ffcc]/5 animate-pulse">
              SYS_STATUS: ONLINE
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-tight">
              ENGINEER <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ffcc] to-[#ff003c]">TOMORROW.</span>
            </h1>
            <p className="text-[#00ffcc]/60 leading-relaxed max-w-lg text-sm md:text-base">
              Welcome to the premier destination for cybernetics, quantum computing, and synthetic intelligence. Initialization sequence ready.
            </p>
            <div className="flex gap-4">
              <button className="bg-[#00ffcc] text-black px-6 py-3 font-bold flex items-center gap-2 hover:bg-white transition-colors">
                EXECUTE <ArrowRight size={18} />
              </button>
              <button className="border border-[#00ffcc]/30 px-6 py-3 hover:bg-[#00ffcc]/10 transition-colors flex items-center gap-2">
                <Terminal size={18} /> READ_DOCS
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: ShieldAlert, title: "CYBERSEC", color: "text-[#ff003c]", border: "border-[#ff003c]" },
              { icon: Code2, title: "SOFTWARE", color: "text-[#00ffcc]", border: "border-[#00ffcc]" }
            ].map((mod, i) => (
              <div key={i} className={`p-6 border ${mod.border}/30 bg-black/50 backdrop-blur-md hover:${mod.border} transition-all cursor-crosshair group`}>
                <mod.icon size={32} className={`${mod.color} mb-4 group-hover:scale-110 transition-transform`} />
                <h3 className="text-white font-bold text-lg mb-2">{mod.title}</h3>
                <p className="text-xs text-white/40">Load module parameters and curriculum access.</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');
        body { font-family: 'Share Tech Mono', monospace; }
      `}</style>
    </div>
  );
}
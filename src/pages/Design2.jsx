import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, 
  Search, 
  Menu, 
  X, 
  Globe, 
  ArrowRight,
  MoveRight,
  Plus,
  Play
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed w-full z-[100] transition-all duration-1000 ${isScrolled ? 'py-4 bg-white/95 backdrop-blur-xl border-b border-slate-100' : 'py-10 bg-transparent'}`}>
        <div className="max-w-[1700px] mx-auto px-8 md:px-16 flex justify-between items-center">
          {/* Logo with vertical element */}
          <div className="flex items-center gap-6 group cursor-pointer">
            <div className={`h-10 w-[2px] transition-all duration-700 ${isScrolled ? 'bg-emerald-600' : 'bg-emerald-400 group-hover:h-14'}`} />
            <span className={`text-4xl font-black tracking-tighter transition-colors duration-500 ${isScrolled ? 'text-[#0C2340]' : 'text-white'}`}>
              EXCEL<span className="text-emerald-500 italic font-light tracking-widest">SIOR</span>
            </span>
          </div>

          {/* Navigation with refined spacing */}
          <div className="flex items-center gap-12">
            <div className={`hidden lg:flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.4em] ${isScrolled ? 'text-slate-400' : 'text-white/40'}`}>
              <a href="#" className="hover:text-emerald-500 transition-colors">Portals</a>
              <a href="#" className="hover:text-emerald-500 transition-colors">Directory</a>
              <a href="#" className="hover:text-emerald-500 transition-colors">Library</a>
            </div>
            
            <button 
              onClick={() => setMenuOpen(true)}
              className={`flex items-center gap-4 group relative ${isScrolled ? 'text-[#0C2340]' : 'text-white'}`}
            >
              <div className="overflow-hidden h-4 w-12 flex items-center">
                 <span className="text-[10px] font-black uppercase tracking-[0.3em] group-hover:-translate-y-10 transition-transform duration-500">Menu</span>
                 <span className="absolute text-[10px] font-black uppercase tracking-[0.3em] translate-y-10 group-hover:translate-y-0 transition-transform duration-500 text-emerald-500">Open</span>
              </div>
              <div className={`p-4 rounded-full border-2 transition-all duration-700 ${isScrolled ? 'border-[#0C2340] bg-[#0C2340] text-white' : 'border-white/20 hover:bg-emerald-500 hover:border-emerald-500'}`}>
                <Menu size={22} />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Menu Overlay */}
      <div className={`fixed inset-0 z-[110] bg-[#0C2340] flex transition-all duration-1000 ease-in-out ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="hidden lg:block w-1/2 relative overflow-hidden">
           <img src="https://images.unsplash.com/photo-1498462440456-0dba182e775b?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover opacity-30" alt="" />
           <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0C2340]" />
        </div>
        <div className="flex-1 p-12 md:p-24 flex flex-col justify-center relative">
          <button onClick={() => setMenuOpen(false)} className="absolute top-12 right-12 text-white/50 hover:text-emerald-400 transition-colors flex items-center gap-3 font-black text-xs tracking-widest">
            CLOSE <X size={24} />
          </button>
          <div className="space-y-6">
            {['The University', 'Academic Pulse', 'Innovation Hub', 'Global Impact', 'Giving'].map((item, i) => (
              <a key={item} href="#" className="text-5xl md:text-7xl font-black text-white hover:text-emerald-400 transition-all hover:pl-8 flex items-baseline gap-6 group">
                <span className="text-emerald-900 font-serif italic text-2xl group-hover:text-emerald-500">{i+1}</span>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

const Hero = () => (
  <section className="relative min-h-screen bg-[#0C2340] flex items-center overflow-hidden">
    {/* Geometric Accent */}
    <div className="absolute top-0 right-0 w-1/3 h-full bg-[#1E392A] -skew-x-12 translate-x-32 hidden xl:block" />
    
    <div className="max-w-[1700px] mx-auto px-8 md:px-16 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
      <div className="lg:col-span-8 space-y-12">
        <div className="flex items-center gap-4">
           <span className="w-12 h-[1px] bg-emerald-500" />
           <span className="text-emerald-400 text-[11px] font-black uppercase tracking-[0.5em]">Future of Discovery</span>
        </div>
        
        <h1 className="text-7xl md:text-[11rem] font-black text-white leading-[0.85] tracking-tighter">
          RADICAL <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-700">INQUIRY.</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
           <p className="text-slate-400 text-xl font-light leading-relaxed border-l-2 border-white/10 pl-8">
            Transcending traditional disciplines to solve the most pressing challenges of our planetary future.
           </p>
           <div className="flex gap-4">
              <button className="flex-1 bg-white hover:bg-emerald-500 hover:text-white text-[#0C2340] font-black py-6 px-10 rounded-sm transition-all duration-500 shadow-2xl flex items-center justify-between">
                APPLY <ArrowUpRight size={20} />
              </button>
              <button className="p-6 border border-white/20 text-white hover:border-emerald-500 transition-colors group">
                <Play size={20} className="fill-white group-hover:fill-emerald-500 group-hover:text-emerald-500" />
              </button>
           </div>
        </div>
      </div>

      <div className="lg:col-span-4 relative group">
        <div className="relative z-10 aspect-[3/4] overflow-hidden rounded-sm transform lg:translate-y-12 transition-transform duration-1000 group-hover:-translate-y-2">
          <img src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" alt="Main Architecture" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C2340]/80 to-transparent" />
        </div>
        <div className="absolute top-0 right-0 w-full h-full border-2 border-emerald-500/30 -translate-x-6 -translate-y-6 z-0" />
      </div>
    </div>
  </section>
);

const FeatureSection = () => (
  <section className="py-40 bg-white">
    <div className="max-w-[1700px] mx-auto px-8 md:px-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden">
            <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Student Life" />
          </div>
          <div className="absolute -bottom-16 -right-16 w-2/3 aspect-square overflow-hidden border-[16px] border-white hidden md:block">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Collaboration" />
          </div>
        </div>
        
        <div className="space-y-12">
          <div className="space-y-4">
            <span className="text-emerald-600 font-black text-sm tracking-[0.4em] uppercase">The Experience</span>
            <h2 className="text-6xl md:text-8xl font-black text-[#0C2340] leading-none tracking-tighter">
              A LIFE <br /> <span className="italic font-light text-slate-300 underline decoration-emerald-500 decoration-4">IMMERSIVE.</span>
            </h2>
          </div>
          <p className="text-2xl text-slate-500 font-light leading-relaxed">
            Education here is not a lecture. It’s a 24-hour cycle of discourse, experimentation, and cultural synthesis.
          </p>
          <div className="grid grid-cols-2 gap-12 pt-8">
            <div className="space-y-4">
              <div className="text-4xl font-black text-[#0C2340]">120+</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Collaborative Labs</div>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-black text-[#0C2340]">06</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Global Hubs</div>
            </div>
          </div>
          <button className="pt-8 group flex items-center gap-4 text-emerald-600 font-black text-xs tracking-widest uppercase">
            Learn about campus life <ArrowRight className="group-hover:translate-x-4 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  </section>
);

const DepartmentTicker = () => (
  <div className="bg-[#0C2340] py-10 overflow-hidden whitespace-nowrap border-y border-white/5">
    <div className="inline-block animate-marquee">
      {[
        "School of Engineering", "Institute of Advanced Design", "Faculty of Jurisprudence", "Center for Quantum Theory",
        "School of Engineering", "Institute of Advanced Design", "Faculty of Jurisprudence", "Center for Quantum Theory"
      ].map((dept, i) => (
        <span key={i} className="text-white/20 text-4xl font-black uppercase tracking-tighter mx-12 hover:text-emerald-500 transition-colors cursor-default">
          {dept} <span className="text-emerald-500 ml-12">•</span>
        </span>
      ))}
    </div>
  </div>
);

const NewsBlock = () => (
  <section className="py-40 bg-[#FBFBFC]">
    <div className="max-w-[1700px] mx-auto px-8 md:px-16">
      <div className="flex justify-between items-end mb-24 border-b border-slate-200 pb-12">
        <h2 className="text-5xl font-black text-[#0C2340] tracking-tighter">INTELLECTUAL <span className="text-emerald-600 font-serif italic font-light">Currents</span></h2>
        <a href="#" className="hidden md:block text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-[#0C2340]">Explore Archive</a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-slate-200">
        {[
          {
            title: "Navigating the Ethics of Bio-Synthetic Intelligence",
            tag: "Research",
            img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
          },
          {
            title: "Planetary Urbanism: Designing for the 22nd Century",
            tag: "Architecture",
            img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
          },
          {
            title: "Decentralized Governance and the Future of Statehood",
            tag: "Political Science",
            img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
          }
        ].map((item, i) => (
          <div key={i} className="bg-white group cursor-pointer overflow-hidden">
             <div className="relative aspect-square overflow-hidden">
                <img src={item.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="" />
                <div className="absolute inset-0 bg-emerald-600/0 group-hover:bg-emerald-600/20 transition-colors duration-500" />
             </div>
             <div className="p-12 space-y-6">
                <span className="text-emerald-600 font-black text-[10px] tracking-widest uppercase">{item.tag}</span>
                <h3 className="text-3xl font-black text-[#0C2340] leading-tight group-hover:text-emerald-700 transition-colors">{item.title}</h3>
                <div className="pt-6 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Read Article</span>
                   <MoveRight className="text-emerald-500" size={20} />
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#0C2340] text-white pt-32 pb-12 px-8 md:px-16 overflow-hidden">
    <div className="max-w-[1700px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start pb-32">
        <div className="lg:col-span-6 space-y-12">
          <h2 className="text-7xl md:text-9xl font-black tracking-tighter leading-none">
            E<span className="text-emerald-500 italic font-light lowercase">x</span> <br /> CELSIOR.
          </h2>
          <div className="flex gap-12">
            <div className="space-y-4">
              <div className="text-emerald-500 font-black text-[10px] tracking-widest uppercase">Office of Admissions</div>
              <p className="text-slate-400 text-sm">Cambridge, MA 02138 <br /> +1 617 555 0101</p>
            </div>
            <div className="space-y-4">
              <div className="text-emerald-500 font-black text-[10px] tracking-widest uppercase">Global Affairs</div>
              <p className="text-slate-400 text-sm">London • Tokyo • Berlin <br /> global@excelsior.edu</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-12">
           <div className="space-y-8">
              <span className="text-[10px] font-black tracking-widest text-white/30 uppercase">Knowledge</span>
              <ul className="space-y-4 text-xl font-light">
                {['Programs', 'Faculty', 'The Library', 'Research Labs'].map(l => (
                  <li key={l}><a href="#" className="hover:text-emerald-400 transition-colors">{l}</a></li>
                ))}
              </ul>
           </div>
           <div className="space-y-8">
              <span className="text-[10px] font-black tracking-widest text-white/30 uppercase">Community</span>
              <ul className="space-y-4 text-xl font-light">
                {['Campus Life', 'Alumni Hub', 'Career Portal', 'Make a Gift'].map(l => (
                  <li key={l}><a href="#" className="hover:text-emerald-400 transition-colors">{l}</a></li>
                ))}
              </ul>
           </div>
        </div>
      </div>

      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black tracking-[0.4em] text-white/20 uppercase">
        <p>© 2026 Excelsior — University of Perpetual Discovery</p>
        <div className="flex gap-10">
          <a href="#" className="hover:text-white">Accessibility</a>
          <a href="#" className="hover:text-white">Data Privacy</a>
          <a href="#" className="hover:text-white">Terms of Use</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function Design2() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-emerald-500 selection:text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <DepartmentTicker />
      <FeatureSection />
      
      {/* High Contrast Stats Section */}
      <section className="bg-emerald-600 py-32 overflow-hidden relative group">
        <div className="max-w-[1700px] mx-auto px-8 md:px-16 grid grid-cols-1 md:grid-cols-3 gap-24">
           <div className="space-y-4 border-l-2 border-white/20 pl-8">
             <div className="text-7xl font-black text-[#0C2340]">14</div>
             <div className="text-xs font-black uppercase tracking-widest text-[#0C2340]/60">Nobel Laureates</div>
           </div>
           <div className="space-y-4 border-l-2 border-white/20 pl-8">
             <div className="text-7xl font-black text-[#0C2340]">#01</div>
             <div className="text-xs font-black uppercase tracking-widest text-[#0C2340]/60">Sustainability Rank</div>
           </div>
           <div className="space-y-4 border-l-2 border-white/20 pl-8">
             <div className="text-7xl font-black text-[#0C2340]">98%</div>
             <div className="text-xs font-black uppercase tracking-widest text-[#0C2340]/60">Graduate Success</div>
           </div>
        </div>
      </section>

      <NewsBlock />

      {/* Modern Brutalist CTA */}
      <section className="py-40 bg-white px-8">
        <div className="max-w-[1700px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
          <div className="lg:col-span-8 bg-[#0C2340] p-16 md:p-32 space-y-12">
            <h2 className="text-5xl md:text-9xl font-black text-white leading-none tracking-tighter">
              BORN TO <br /> <span className="text-emerald-500 italic">Redefine.</span>
            </h2>
            <button className="bg-emerald-500 text-[#0C2340] font-black px-12 py-6 text-lg hover:scale-105 transition-transform flex items-center gap-4">
               START YOUR APPLICATION <Plus size={24} />
            </button>
          </div>
          <div className="lg:col-span-4 bg-slate-100 p-16 md:p-32 flex flex-col justify-center">
            <p className="text-xl font-light text-slate-500 mb-8 leading-relaxed">
              Applications for the Fall 2026 academic cycle are now open for all departments.
            </p>
            <a href="#" className="text-[#0C2340] font-black text-xs tracking-widest uppercase flex items-center gap-4 group">
               View Requirements <MoveRight className="group-hover:translate-x-4 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Inter:wght@300;400;700;900&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
          letter-spacing: -0.02em;
        }

        h1, h2, h3, h4, .font-black {
          font-family: 'Syne', sans-serif;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }

        ::-webkit-scrollbar {
          width: 10px;
        }
        ::-webkit-scrollbar-track {
          background: #0C2340;
        }
        ::-webkit-scrollbar-thumb {
          background: #10b981;
          border-radius: 5px;
        }
      `}</style>
    </div>
  );
}
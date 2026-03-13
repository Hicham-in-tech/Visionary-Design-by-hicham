import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  MapPin, 
  Clock,
  ArrowUpRight,
  ExternalLink,
  Globe
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Academics', items: ['Undergraduate', 'Graduate', 'Online Education', 'Global Learning'] },
    { name: 'Research', items: ['Innovation Hub', 'Libraries', 'Faculty Profiles', 'Centers & Institutes'] },
    { name: 'Admissions', items: ['How to Apply', 'Financial Aid', 'Visit Campus', 'Tuition'] },
    { name: 'About', items: ['Leadership', 'History', 'Impact', 'Careers'] }
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white shadow-sm py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
        {/* Shield & Wordmark */}
        <div className="flex items-center gap-4 cursor-pointer group">
          <div className={`w-10 h-12 flex items-center justify-center transition-all duration-500 ${isScrolled ? 'bg-[#002147]' : 'bg-white'}`}>
            <span className={`font-serif text-xl font-bold ${isScrolled ? 'text-white' : 'text-[#002147]'}`}>E</span>
          </div>
          <div className="flex flex-col">
            <span className={`text-2xl font-serif tracking-tight font-semibold transition-colors duration-500 ${isScrolled ? 'text-[#002147]' : 'text-white'}`}>
              EXCELSIOR
            </span>
            <span className={`text-[8px] font-bold tracking-[0.3em] uppercase transition-colors duration-500 ${isScrolled ? 'text-slate-500' : 'text-white/60'}`}>
              University
            </span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              <button className={`flex items-center gap-1 text-xs font-bold uppercase tracking-widest transition-colors ${isScrolled ? 'text-[#002147] hover:text-blue-600' : 'text-white hover:text-blue-200'}`}>
                {link.name} <ChevronDown size={14} />
              </button>
              <div className="absolute top-full left-0 mt-4 w-48 bg-white shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto border-t-2 border-[#002147] p-4">
                {link.items.map(item => (
                  <a key={item} href="#" className="block py-2 text-xs font-bold text-slate-600 hover:text-[#002147] transition-colors">{item}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-6">
          <Search size={18} className={isScrolled ? 'text-slate-400' : 'text-white/60'} />
          <button className={`hidden md:block px-6 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-sm ${isScrolled ? 'bg-[#002147] text-white hover:bg-blue-900' : 'bg-white text-[#002147] hover:bg-blue-50'}`}>
            Apply Now
          </button>
          <Menu className={`lg:hidden ${isScrolled ? 'text-[#002147]' : 'text-white'}`} />
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900">
    <img 
      src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=2000" 
      className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105"
      alt="University Hall"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-[#002147]/60 via-[#002147]/40 to-[#002147]/90" />
    
    <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
      <div className="mb-8 flex justify-center">
        <span className="inline-block h-[1px] w-12 bg-white/40 self-center" />
        <span className="mx-4 text-xs font-bold text-white tracking-[0.4em] uppercase">Founded MDCCCLXXXIV</span>
        <span className="inline-block h-[1px] w-12 bg-white/40 self-center" />
      </div>
      <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 leading-tight italic">
        The Pursuit of <br />
        <span className="not-italic font-bold">Excellence.</span>
      </h1>
      <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl mx-auto mb-12 leading-relaxed">
        Join a global community of scholars dedicated to rigorous inquiry, 
        innovative research, and the service of humanity.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="px-10 py-5 bg-[#C5B358] hover:bg-[#D4C475] text-[#002147] font-bold text-xs uppercase tracking-widest transition-all">
          Explore Admissions
        </button>
        <button className="px-10 py-5 border border-white/30 text-white hover:bg-white/10 font-bold text-xs uppercase tracking-widest transition-all">
          View Virtual Tour
        </button>
      </div>
    </div>

    {/* Scroll Indicator */}
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
      <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
    </div>
  </section>
);

const InfoBar = () => (
  <div className="bg-[#002147] text-white py-12 px-6">
    <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
      <div className="flex items-start gap-6">
        <MapPin className="text-[#C5B358] shrink-0" size={24} />
        <div>
          <h4 className="font-bold text-sm tracking-widest uppercase mb-1">Our Campus</h4>
          <p className="text-white/60 text-sm font-light">Cambridge, Massachusetts</p>
        </div>
      </div>
      <div className="flex items-start gap-6">
        <Clock className="text-[#C5B358] shrink-0" size={24} />
        <div>
          <h4 className="font-bold text-sm tracking-widest uppercase mb-1">Upcoming Deadline</h4>
          <p className="text-white/60 text-sm font-light">Regular Decision: Jan 15</p>
        </div>
      </div>
      <div className="flex items-start gap-6">
        <Globe className="text-[#C5B358] shrink-0" size={24} />
        <div>
          <h4 className="font-bold text-sm tracking-widest uppercase mb-1">Global Reach</h4>
          <p className="text-white/60 text-sm font-light">Over 140 countries represented</p>
        </div>
      </div>
    </div>
  </div>
);

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-16">
    <span className="text-[#C5B358] font-bold text-[10px] tracking-[0.5em] uppercase block mb-4">{subtitle}</span>
    <h2 className="text-4xl md:text-5xl font-serif text-[#002147] italic">{title}</h2>
    <div className="w-20 h-1 bg-[#002147] mt-8" />
  </div>
);

const Academics = () => (
  <section className="py-32 bg-[#F9F7F2]">
    <div className="max-w-[1400px] mx-auto px-6">
      <SectionHeader title="Academic Rigor" subtitle="Pathways to Success" />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {[
          {
            title: "Undergraduate Studies",
            desc: "A transformative liberal arts and sciences education that prepares you for a life of purpose.",
            img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
          },
          {
            title: "Graduate Research",
            desc: "Advanced degrees focused on pushing the boundaries of knowledge in science and humanities.",
            img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800"
          },
          {
            title: "Professional Schools",
            desc: "Leading professional education in law, medicine, business, and engineering.",
            img: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800"
          }
        ].map((item, i) => (
          <div key={i} className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
            <div className="h-64 overflow-hidden">
              <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" />
            </div>
            <div className="p-10 space-y-4">
              <h3 className="text-2xl font-serif text-[#002147]">{item.title}</h3>
              <p className="text-slate-500 font-light leading-relaxed">{item.desc}</p>
              <a href="#" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#002147] pt-4 group-hover:text-blue-600">
                View Programs <ArrowRight size={16} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const NewsUpdates = () => (
  <section className="py-32 bg-white">
    <div className="max-w-[1400px] mx-auto px-6">
      <div className="flex justify-between items-end mb-16">
        <SectionHeader title="University News" subtitle="Current Discourse" />
        <button className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#002147] border-b-2 border-[#002147] pb-1 hover:text-blue-600 hover:border-blue-600 transition-all">
          News Archive <ExternalLink size={14} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 group cursor-pointer">
          <div className="relative overflow-hidden mb-8">
            <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200" className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105" alt="" />
          </div>
          <span className="text-[10px] font-bold text-[#C5B358] tracking-widest uppercase">Science & Tech</span>
          <h3 className="text-4xl font-serif text-[#002147] mt-4 mb-6 leading-snug group-hover:underline">Groundbreaking Fusion Research Secures Federal Funding for Sustainability</h3>
          <p className="text-slate-500 font-light leading-relaxed max-w-2xl">The Department of Physics has been awarded a $45 million grant to lead the national consortium on clean energy technologies.</p>
        </div>

        <div className="lg:col-span-5 flex flex-col divide-y divide-slate-100">
          {[
            { title: "Announcing the 2026 Distinguished Alumni Awards", date: "Dec 04, 2025" },
            { title: "Global Health Initiative expands to Sub-Saharan Africa", date: "Nov 28, 2025" },
            { title: "Center for Ethics hosts summit on AI and Civil Liberties", date: "Nov 22, 2025" },
            { title: "New Gallery opening features faculty architectural work", date: "Nov 15, 2025" }
          ].map((news, i) => (
            <div key={i} className="py-6 first:pt-0 group cursor-pointer">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{news.date}</span>
              <h4 className="text-lg font-serif text-[#002147] mt-2 group-hover:text-blue-600 transition-colors">{news.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#002147] text-white pt-24 pb-12 px-6">
    <div className="max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
        <div className="md:col-span-4 space-y-8">
          <div className="flex items-center gap-4">
             <div className="w-12 h-14 bg-white flex items-center justify-center">
                <span className="font-serif text-[#002147] text-2xl font-bold">E</span>
             </div>
             <div className="flex flex-col">
               <span className="text-2xl font-serif tracking-tight font-semibold">EXCELSIOR</span>
               <span className="text-[8px] font-bold tracking-[0.3em] uppercase opacity-60">University</span>
             </div>
          </div>
          <p className="text-white/60 text-sm font-light leading-relaxed max-w-xs">
            A private research university in Cambridge, Massachusetts, established in 1884 to cultivate wisdom and character.
          </p>
          <div className="flex gap-4">
             {[1,2,3,4].map(i => (
               <div key={i} className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C5B358] cursor-pointer transition-colors flex items-center justify-center" />
             ))}
          </div>
        </div>

        <div className="md:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
           {[
             { title: "Academics", links: ["Undergraduate", "Graduate", "Schools", "Programs"] },
             { title: "Admission", links: ["Apply", "Financing", "Visits", "Request Info"] },
             { title: "Community", links: ["Alumni", "Faculty", "Students", "Staff"] },
             { title: "Links", links: ["A-Z Index", "Directory", "Library", "Contact"] }
           ].map(col => (
             <div key={col.title}>
               <h5 className="text-xs font-bold uppercase tracking-widest text-[#C5B358] mb-6">{col.title}</h5>
               <ul className="space-y-4">
                 {col.links.map(l => <li key={l}><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{l}</a></li>)}
               </ul>
             </div>
           ))}
        </div>
      </div>

      <div className="pt-12 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-white/40">
        <p>© 2026 Excelsior University. All Rights Reserved.</p>
        <div className="flex gap-10">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Accessibility</a>
          <a href="#" className="hover:text-white">Safety Reports</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function Design1() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#002147] selection:text-[#C5B358]">
      <Navbar />
      <Hero />
      <InfoBar />
      
      {/* President's Message Section */}
      <section className="py-32 px-6">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-5 relative">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" className="w-full h-auto shadow-2xl" alt="President" />
            <div className="absolute -bottom-10 -right-10 bg-[#C5B358] p-12 hidden lg:block">
              <span className="text-4xl font-serif italic text-[#002147]">"Veritas Vos Liberabit"</span>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-8">
            <span className="text-[#C5B358] font-bold text-[10px] tracking-[0.5em] uppercase">Leadership</span>
            <h2 className="text-4xl font-serif text-[#002147] italic">A Message from <br /> <span className="not-italic font-bold">President Elena Sterling</span></h2>
            <p className="text-xl text-slate-500 font-light leading-relaxed italic">
              "Our mission is simple yet profound: to cultivate the minds and characters of the next generation of global citizens. At Excelsior, we believe that education is the most powerful tool for social progress."
            </p>
            <button className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-[#002147] group">
              Read the Full Address <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <Academics />

      {/* Statistics Section (Refined) */}
      <section className="bg-white border-y border-slate-100">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-100">
          {[
            { label: "Faculty-Student Ratio", val: "1:7" },
            { label: "Research Investment", val: "$1.2B" },
            { label: "Financial Aid recipients", val: "54%" },
            { label: "Global Campus Centers", val: "12" }
          ].map((stat, i) => (
            <div key={i} className="py-20 px-12 text-center group hover:bg-[#F9F7F2] transition-colors">
              <div className="text-4xl font-serif text-[#002147] mb-2">{stat.val}</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <NewsUpdates />

      {/* Refined Call to Action */}
      <section className="py-32 bg-[#002147] text-white text-center px-6">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="w-16 h-1 bg-[#C5B358] mx-auto" />
          <h2 className="text-4xl md:text-6xl font-serif italic">Begin Your Journey <br /> <span className="not-italic font-bold text-white">at Excelsior.</span></h2>
          <p className="text-white/60 text-lg font-light">Join the Class of 2030 and be part of a tradition that spans over a century.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <button className="px-12 py-5 bg-[#C5B358] text-[#002147] font-bold text-xs uppercase tracking-widest hover:bg-[#D4C475] transition-all">
              Apply for Fall 2026
            </button>
            <button className="px-12 py-5 border border-white/20 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
              Request Information
            </button>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Montserrat:wght@300;400;700;900&display=swap');
        
        body {
          font-family: 'Montserrat', sans-serif;
          letter-spacing: -0.01em;
          -webkit-font-smoothing: antialiased;
        }

        h1, h2, h3, h4, .font-serif {
          font-family: 'Playfair Display', serif;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        ::-webkit-scrollbar-thumb {
          background: #002147;
        }
      `}</style>
    </div>
  );
}